---
name: Daily Slick Component
description: Builds one new component a day, once the previous pull request has been approved and merged.
intent: Grow slick-ui by one reviewed component at a time.

on:
  schedule: daily
  workflow_dispatch:
    inputs:
      override:
        description: Carry on after a pull request that was closed, or merged without approval
        type: boolean
        default: false
  permissions:
    contents: read
    pull-requests: read
  steps:
    - uses: actions/checkout@v7.0.1
      with:
        persist-credentials: false
    - name: Check the previous pull request and pick a component
      id: gate
      uses: actions/github-script@v9.0.0
      env:
        OVERRIDE: ${{ inputs.override }}
      with:
        script: |
          const gate = require('./.github/daily-slick-component/gate.js');
          await gate({ github, context, core, override: process.env.OVERRIDE === 'true' });

if: needs.pre_activation.outputs.ready == 'true'

concurrency:
  job-discriminator: ${{ github.run_id }}

permissions:
  contents: read
  pull-requests: read

engine: copilot
timeout-minutes: 40
runtimes:
  node:
    version: "24"
network:
  allowed:
    - defaults
    - playwright
tools:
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
            const openIssue = require('./.github/daily-slick-component/issue.js');
            await openIssue({ github, context, core, component: process.env.COMPONENT });

steps:
  - name: Install dependencies
    # Newer npm versions cannot install this lock file.
    run: npx --yes npm@8.1.2 ci --no-audit --no-fund

post-steps:
  - name: Verify the component before anything is published
    env:
      COMPONENT: ${{ needs.tracking_issue.outputs.component }}
    run: |
      test -s /tmp/gh-aw/agent/screenshot.png || { echo "::error::There is no screenshot."; exit 1; }
      git show "$GITHUB_SHA:.github/daily-slick-component/verify.sh" > "$RUNNER_TEMP/verify.sh"
      bash "$RUNNER_TEMP/verify.sh" "$COMPONENT"

safe-outputs:
  require-agent-success: true
  upload-asset:
    branch: assets/daily-slick-component
  create-pull-request:
    branch-prefix: daily-component/
    draft: false
    fallback-as-issue: false
    reviewers: ${{ github.repository_owner }}
    labels: [enhancement]
    allowed-files:
      - src/components/**
      - src/index.js
      - src/index.ts
    normalize-closing-keywords: true
    body-footer: Lint, all tests, the library build and the Storybook build passed before this was opened. The next component starts after you approve **and** merge this one.
---

# Build a slick ${{ needs.pre_activation.outputs.component }}

slick-ui wraps Material UI components with its own look and documents them in Storybook. Build its `${{ needs.pre_activation.outputs.component }}` and open a pull request that closes issue #${{ needs.tracking_issue.outputs.number }}.

@${{ github.repository_owner }} reviews every one, and the next component is not started until this one is approved and merged. You are done when it could be merged as it is.

{{#if needs.pre_activation.outputs.previous}}
First read @${{ github.repository_owner }}'s reviews and comments on the previous component's pull request, #${{ needs.pre_activation.outputs.previous }}, and follow anything that would apply to this one too.
{{/if}}

## Write it

Read `src/components/Chip`, `src/components/Switch` and `src/styles`. The new component should look as if the same person wrote it: same file types and layout, naming, prop comments and story setup. MUI's props, class names and source for it are in `node_modules/@material-ui/core/${{ needs.pre_activation.outputs.component }}`. Dependencies are installed; do not add any.

Create these in `src/components/${{ needs.pre_activation.outputs.component }}/`, then export the component from `src/index`:

- **The component.** Give people a reason to use it over MUI's: the theme's extra colors where color makes sense, good defaults, and documented props for what they will actually change. Pass everything else through to MUI. Style it with `makeStyles`.
- **Stories**, under `Inputs / ` for form controls and `Core / ` for the rest. One default story with knobs for the main props, then one for each set worth seeing side by side, such as colors, sizes or states.
- **Tests** for how it renders (a snapshot), what each of its own props changes, what happens when it is used (clicking, typing, keyboard) if it is interactive, accessibility (`jest-axe`), and that every story renders (`composeStories` from `@storybook/testing-react`).
- **Notes** for its Storybook page, and an `index` file.

These will catch you out:

- `makeStyles` silently ignores a rule such as `'&$checked'` when its value is a function. Use MUI's global class instead: `'&.Mui-checked'`.
- Name stories with `myStory.storyName = 'Default'`. `composeStories` cannot load the `myStory.story = { name }` form in the older stories.
- Take the snapshot and the accessibility check from the `baseElement` that `render()` returns. Dialogs, menus and tooltips render outside `container`, so `axe` would pass without having checked anything, and `react-test-renderer` crashes on them.
- Write the snapshot with `TZ=UTC npx jest -u --coverage=false src/components/${{ needs.pre_activation.outputs.component }}/`, and never update another component's.

## Check it

Commit to a new branch called `daily-component/` followed by the component's name. Add only the component's folder and the `src/index` file, because other tools leave files in this checkout. Then run:

```bash
.github/daily-slick-component/verify.sh ${{ needs.pre_activation.outputs.component }}
```

It stops at the first problem. Fix the cause, commit, and run it again until it says the component is ready for review. It runs once more after you finish, and nothing is published if it fails.

Next, take a screenshot of the Storybook it built. This example opens the `outlined` story of `Inputs / Chip`:

```bash
timeout 120 python3 -m http.server 6006 --bind 127.0.0.1 --directory static-storybook > /tmp/gh-aw/agent/server.log 2>&1 &
curl -fsS --retry 10 --retry-connrefused --retry-delay 1 -o /dev/null http://127.0.0.1:6006/
playwright-cli open --browser=chromium "http://127.0.0.1:6006/?path=/story/inputs-chip--outlined"
playwright-cli resize 1440 900
playwright-cli screenshot --filename=/tmp/gh-aw/agent/screenshot.png
playwright-cli close
```

Show the story that says the most about the component, and if it only appears after a click, open it first. Then view the image. The component has to be in it, fully styled and not cut off, and colors or states that should differ have to look different. If anything is off, fix it and repeat this section.

## Open the pull request

Upload the screenshot with `upload_asset`, which returns its URL. Then call `create_pull_request` with the title `Add ${{ needs.pre_activation.outputs.component }} component` and this body:

```markdown
Closes #${{ needs.tracking_issue.outputs.number }}

<One or two sentences: what it is for, and what it adds to MUI's.>

![${{ needs.pre_activation.outputs.component }} in Storybook](<URL of the screenshot>)

**Stories:** <their names>
**Tests:** <what they cover>
**Your call:** <a choice the reviewer may want to change. Leave this line out if there is none.>
```

If the checks will not pass, or the installed MUI has no such component, call `report_incomplete` and say why. Do not open a pull request for something unfinished, and do not weaken a test to get it through.
