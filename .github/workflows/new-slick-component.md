---
name: New Slick Component
description: Builds one new component every day, whether or not the previous pull requests have been merged.
intent: Grow slick-ui by one reviewed component at a time.

on:
  # GitHub sometimes drops a scheduled run, so the second time is there to catch up.
  # The gate skips it when the first one already opened a pull request that day.
  schedule:
    - cron: "19 10 * * *"
    - cron: "19 22 * * *"
  workflow_dispatch:
    inputs:
      component:
        description: Build this one instead of the next on the list, such as one whose pull request you closed
        type: string
  permissions:
    contents: read
    pull-requests: read
  steps:
    - uses: actions/checkout@v7.0.1
      with:
        persist-credentials: false
    - name: Pick a component
      id: gate
      uses: actions/github-script@v9.0.0
      env:
        REQUESTED: ${{ inputs.component }}
      with:
        script: |
          const gate = require('./.github/new-slick-component/gate.js');
          await gate({ github, context, core, requested: process.env.REQUESTED.trim() });

if: needs.pre_activation.outputs.ready == 'true'

concurrency:
  job-discriminator: ${{ github.run_id }}

permissions:
  contents: read
  pull-requests: read

engine: claude
model: claude-opus-5-5
timeout-minutes: 40
runtimes:
  node:
    version: "26" # Keep in step with .nvmrc
network:
  allowed:
    - defaults
    - playwright
tools:
  timeout: 600 # The default stops any command after a minute, and verify.sh takes longer.
  github:
    mode: gh-proxy
    toolsets: [pull_requests]
  playwright:

jobs:
  pre-activation:
    outputs:
      ready: ${{ steps.gate.outputs.ready }}
      component: ${{ steps.gate.outputs.component }}
      previous: ${{ steps.gate.outputs.previous }}
  tracking_issue:
    needs: [pre_activation, activation]
    runs-on: ubuntu-latest
    permissions:
      contents: read
      issues: write
    outputs:
      number: ${{ steps.issue.outputs.number }}
      component: ${{ needs.pre_activation.outputs.component }}
    steps:
      - uses: actions/checkout@v7.0.1
        with:
          persist-credentials: false
      - name: Open the issue
        id: issue
        uses: actions/github-script@v9.0.0
        env:
          COMPONENT: ${{ needs.pre_activation.outputs.component }}
        with:
          script: |
            const openIssue = require('./.github/new-slick-component/issue.js');
            await openIssue({ github, context, core, component: process.env.COMPONENT });
  copilot_review:
    needs: safe_outputs
    if: always() && needs.safe_outputs.outputs.created_pr_number
    detection-gate: status-only # Otherwise a pull request that the security check warns about would not get a review.
    runs-on: ubuntu-latest
    permissions: {}
    steps:
      # Adding copilot to the reviewers below does nothing, because GitHub ignores it when a bot asks.
      - name: Ask for a review as the owner of COPILOT_REVIEW_TOKEN
        run: gh api --method POST "repos/$GITHUB_REPOSITORY/pulls/$NUMBER/copilot-code-review" -f review_effort=lite
        env:
          GH_TOKEN: ${{ secrets.COPILOT_REVIEW_TOKEN }}
          NUMBER: ${{ needs.safe_outputs.outputs.created_pr_number }}

steps:
  - name: Install dependencies
    run: npm ci --no-audit --no-fund
  - name: Install the browser for npm run test:e2e
    # gh-aw only installs the one that playwright-cli needs, which is another version.
    run: npx playwright install chromium
    env:
      PLAYWRIGHT_BROWSERS_PATH: ${{ runner.temp }}/gh-aw/playwright-browsers

post-steps:
  - name: Verify the component before anything is published
    # If the agent gave up, failing here would hide its reason.
    if: contains(steps.collect_output.outputs.output_types, 'create_pull_request')
    env:
      COMPONENT: ${{ needs.tracking_issue.outputs.component }}
      PLAYWRIGHT_BROWSERS_PATH: ${{ runner.temp }}/gh-aw/playwright-browsers
    run: |
      count=$(find /tmp/gh-aw/agent/screenshots -name '*.png' -size +0 | wc -l)
      [ "$count" -ge 3 ] || { echo "::error::There should be at least 3 screenshots, but there are $count."; exit 1; }
      git show "$GITHUB_SHA:.github/new-slick-component/verify.sh" > "$RUNNER_TEMP/verify.sh"
      bash "$RUNNER_TEMP/verify.sh" "$COMPONENT"

safe-outputs:
  require-agent-success: true
  report-failed-jobs: false # Otherwise every run opens another issue for as long as copilot_review keeps failing.
  upload-asset:
    branch: assets/new-slick-component
  create-pull-request:
    branch-prefix: new-component/
    draft: false
    fallback-as-issue: false
    reviewers: ${{ github.repository_owner }}
    labels: [enhancement]
    allowed-files:
      - src/components/**
      - src/index.ts
      - e2e/components.spec.ts
    normalize-closing-keywords: true
    body-footer: The types, lint, Jest tests, browser tests, library build and Storybook build passed before this was opened.
---

# Build a slick ${{ needs.pre_activation.outputs.component }}

slick-ui wraps Material UI components with its own look and documents them in Storybook. Build its `${{ needs.pre_activation.outputs.component }}` and open a pull request that closes issue #${{ needs.tracking_issue.outputs.number }}.

@${{ github.repository_owner }} reviews every one. You are done when it could be merged as it is.

{{#if needs.pre_activation.outputs.previous}}
First read @${{ github.repository_owner }}'s reviews and comments on the pull requests of the previous components (${{ needs.pre_activation.outputs.previous }}), and follow anything that would apply to this one too. Some of them may not be merged yet, so do not rely on their code.
{{/if}}

## Write it

Follow `AGENTS.md`, except for its Setup section: Node, the dependencies and the browsers are already installed. You have permission to export this component from `src/index.ts`. Do not add dependencies.

Read all of `src/components/Chip`, `src/components/Switch` and `src/styles`, and `src/components/Button/Button.tsx` for how to use styled-components. The new component should look as if the same person wrote it: same files, naming, prop comments and story setup. MUI's props, class names and source for it are in `node_modules/@mui/material/${{ needs.pre_activation.outputs.component }}`.

Create these in `src/components/${{ needs.pre_activation.outputs.component }}/`, then export the component from `src/index.ts`:

- **The component.** Give people a reason to use it over MUI's: the theme's extra colors where color makes sense, good defaults, and documented props for what they will actually change. Pass everything else through to MUI. When you redeclare one of MUI's props to document it, keep MUI's type, like `MaterialChipProps['onDelete']`. Every documented prop has to do what its comment says, also with your defaults. Do not give a default to a prop that MUI takes from a parent when it is left out, such as `disabled` in a `FormControl`. Always render the same element, because switching to another one when a prop changes loses its state and focus.
- **Stories**, under `Inputs / ` for form controls and `Core / ` for the rest. One default story with controls for the main props, then one for each set worth seeing side by side, such as colors, sizes or states. Make them realistic, because people copy them. Turn off the control of a prop that takes an element (`children: { control: false }` in `argTypes`), or the props table fills up with its source. If it opens on a click, add a story where it is already open. If that covers the page, give it `parameters: { docs: { story: { inline: false, height: '400px' } } }`, because the docs page shows all the stories at once.
- **Tests** for how it renders (a snapshot), what each of its own props changes, and what happens when it is used (clicking, typing, keyboard) if it is interactive. Use `fireEvent` and Jest's own matchers, because `user-event` and `jest-dom` are not installed. You can check an element without a cast: `expect(getByRole('checkbox')).toHaveProperty('checked', true)`. Expect exact values, so that a test fails when the code it covers is removed. `src/stories.test.tsx` already renders every story and checks its accessibility, so do not repeat that.
- **Notes** for its Storybook page, and an `index.ts` file.

Then add one test to `e2e/components.spec.ts`, in alphabetical order, with a name that starts with `${{ needs.pre_activation.outputs.component }} `. Pick something that only a real browser can show. If the component overrides MUI's CSS, that is the resulting color, because jsdom does not reliably pick the winning style. A story's id comes from the name of its export: `outlined` in `Inputs / Chip` is `inputs-chip--outlined`.

These will catch you out:

- Many MUI components take the theme's extra colors, such as `alert` and `mediumGrey`, as their `color`, even though their types do not say so. Try that first, and add the colors to the types by extending an interface such as `CheckboxPropsColorOverrides`, the way `ThemeWrapper.tsx` extends `Palette`. It does not work where MUI needs more than the `main` shade, which is all they have. Only then style them yourself, with `getColorFromTheme`. Accept only the names of theme colors, as Chip does, because MUI's color helpers crash on some CSS colors, such as `red`. They have to behave like MUI's own in every state: a rule that is strong enough to override MUI's color often overrides its disabled and hover styles too.
- Outside `ThemeWrapper` the extra colors do not exist. Render with `{ wrapper: ThemeWrapper }` in tests, as the others do.
- Dialogs, menus and tooltips render outside `container`, so take their snapshot from the `baseElement` that `render()` returns.
- Run Jest through npm, because the stories do not load without the flag it sets: `npm test -- --coverage=false components/${{ needs.pre_activation.outputs.component }}/`. Add `-u` to write the snapshot, and never update another component's.

## Check it

Commit to a new branch called `new-component/` followed by the component's name. Add only the component's folder, `src/index.ts` and `e2e/components.spec.ts`, because other tools leave files in this checkout. Then run:

```bash
.github/new-slick-component/verify.sh ${{ needs.pre_activation.outputs.component }}
```

It stops at the first problem. Fix the cause, commit, and run it again until it says the component is ready for review. It runs once more after you finish, and nothing is published if it fails.

Next, take 3 to 5 screenshots of the Storybook it built, so that the reviewer can judge the component without running it. The first shows the default story inside Storybook. The others show only a story, so that it is easy to see up close. This example uses the `chip` and `outlined` stories of `Inputs / Chip`:

```bash
timeout 600 python3 -m http.server 6006 --bind 127.0.0.1 --directory static-storybook > /tmp/gh-aw/agent/server.log 2>&1 &
curl -fsS --retry 10 --retry-connrefused --retry-delay 1 -o /dev/null http://127.0.0.1:6006/
mkdir -p /tmp/gh-aw/agent/screenshots
playwright-cli open --browser=chromium "http://127.0.0.1:6006/?path=/story/inputs-chip--chip"
playwright-cli resize 1440 900
playwright-cli screenshot --filename=/tmp/gh-aw/agent/screenshots/chip.png
playwright-cli goto "http://127.0.0.1:6006/iframe.html?id=inputs-chip--outlined&viewMode=story"
playwright-cli resize 800 400
playwright-cli screenshot --filename=/tmp/gh-aw/agent/screenshots/outlined.png
playwright-cli close
```

Between them, show everything a reviewer would want to see: the colors, the sizes, the states, and anything that only appears after a click, hover or key press. For those, click, hover or press the key before the screenshot, using a ref from `playwright-cli snapshot`, and then `sleep 1` so that it has finished appearing. If there are too few stories for that, show one of them in another state, but not just in one more color. Make the window just big enough for each story. Then view every image. The component has to be in it, fully styled and not cut off, and colors or states that should differ have to look different. Delete any image that you do not use.

Also look at its docs page, which for Chip is `iframe.html?id=inputs-chip--docs&viewMode=docs` (`screenshot --full-page` gets all of it), and at a disabled one in an extra color next to one in MUI's own, if it has those. Check that the notes, the props table and every story can be read, work and make sense, and that the page does not scroll sideways. If anything is off, fix it and repeat this section.

## Open the pull request

Upload each screenshot with `upload_asset`, which returns its URL. Then call `create_pull_request` with the title `Add ${{ needs.pre_activation.outputs.component }} component` and this body:

```markdown
Closes #${{ needs.tracking_issue.outputs.number }}

<One or two sentences: what it is for, and what it adds to MUI's.>

![${{ needs.pre_activation.outputs.component }} in Storybook](<URL of the first screenshot>)

**<Its name, such as Colors>:** <what can be seen in it, and anything that may look wrong but is not>

![<Its name>](<URL of the next screenshot>)

<The same for each of the others.>

**Stories:** <their names>
**Tests:** <what they cover>
**Your call:** <a choice the reviewer may want to change. Leave this line out if there is none.>
```

Do not commit anything after that, because it would not be in the pull request.

If the checks will not pass, or the installed MUI has no such component, call `report_incomplete` and say why. Do not open a pull request for something unfinished, and do not weaken a test to get it through.
