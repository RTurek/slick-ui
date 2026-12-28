[![Netlify Status](https://api.netlify.com/api/v1/badges/73200f96-fc74-4825-98cd-a97f105e3155/deploy-status)](https://app.netlify.com/sites/slick-ui/deploys)
[![GitHub Actions](https://github.com/RTurek/slick-ui/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/RTurek/slick-ui/actions/workflows/ci.yml?query=branch%3Amain)

<!-- [![Coverage Status](https://img.shields.io/codecov/c/github/RTurek/slick-ui/main.svg)](https://codecov.io/gh/RTurek/slick-ui/branch/main) -->

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/RTurek/slick-ui/blob/main/LICENSE)
[![Follow on Twitter](https://img.shields.io/twitter/follow/rjturek.svg?label=follow+rjturek)](https://twitter.com/rjturek)

# slick-ui (alpha)
`slick-ui` is a component library based on Material-UI and the Material Design System. At the moment this is just a side project for fun, practice, and teaching.

![The Button component in Storybook, in every variant, with text and with an icon](docs/storybook.png)

This library is a collection of work I've done over the last few years that demonstrates my ui development capabilities. It's meant for use on my other side projects, not necessarily for use by the general public.

Frontend architecture, ui component development, accessibility, clean and maintainable code, user experience, documentation, and ui testing are my passions as a developer. I like to live where all of those things come together!

_Things I'm playing around with for this project just to practice and learn..._
- React.js
- TypeScript
- Material-UI
- Semantic HTML
- styled-components (css-in-js)
- Jest and storybook testing
- Playwright (browser testing)
- eslint / stylelint
- Storybook
- Netlify
- GitHub Actions
- Codecov
- GitHub Agentic Workflows
- (not yet) tailwindcss (utility based css)
- (not yet) Custom HTML Elements (web components)
- Accessibility testing

# Demo
https://slick-ui.netlify.app/

# Instructions for LOCAL development

### Quick start

You need `git` and [nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

  ```shell
    git clone https://github.com/RTurek/slick-ui.git
    cd slick-ui
    nvm install
    npm ci
    npm run storybook
  ```

Open http://localhost:6006 to see Storybook. It updates when you save a file, and there is nothing else to configure. When you open a new terminal, run `nvm use` first to get the right version of Node.

_Working with an AI agent? Ask it to "set up this project". It will find the steps in [AGENTS.md](AGENTS.md)._

### Dependencies:

_The project might work with previous versions, but I can only guarantee it works on these versions_
- node v26.15.1 (`nvm install` reads the version from `.nvmrc`)
- npm v11.21.3 (comes with node)

### Tests

Run tests
  ```shell
    npm run test
  ```

Update Snapshots
  ```shell
    npm test -- -u
  ```

Coverage report should be generated at `coverage/lcov-report/index.html`

### Browser Tests

Download the browser (only once, and again after upgrading Playwright)
  ```shell
    npx playwright install chromium
  ```

Build Storybook and test it with Playwright
  ```shell
    npm run test:e2e
  ```

Run them in Playwright's UI instead
  ```shell
    npm run test:e2e -- --ui
  ```

Open the report of the last run
  ```shell
    npx playwright show-report
  ```

### Types

  ```shell
    npm run typecheck
  ```

### Lint

  ```shell
    npm run lint
  ```

  ```shell
    npm run lint:css
  ```

### Build

Bundle the library into `dist/`
  ```shell
    npm run build
  ```

### CI

GitHub Actions runs the types, lint, tests, build and browser tests on every pull request, and on every push to `main`. The steps are in `.github/workflows/ci.yml`.

## Storybook

### Local Development
  ```shell
    npm run storybook
  ```

### Static Build
  ```shell
    npm run build-storybook
  ```

### Upgrade Storybook

  ```shell
    npx storybook@latest upgrade
  ```

# New Component Workflow

Every day, [`new-slick-component`](.github/workflows/new-slick-component.md) adds a new component based on one of Material-UI's. It's a [GitHub Agentic Workflow](https://github.github.com/gh-aw/) that opens an issue, has Claude build the component with stories and tests, opens a PR with a few screenshots of it in Storybook, and then asks Copilot to review it. If the types, lint, a test, or either build fails, the PR isn't opened.

**It doesn't wait for you to merge its last PR**, so several can be open at once. Merge them in any order: after each one, [`update-component-prs`](.github/workflows/update-component-prs.yml) brings the others up to date, because they all add lines to the same two files. If you close a PR without merging it, that component is skipped, so close its issue too.

GitHub doesn't run the `CI` workflow on these PRs until you click `Approve workflows to run`. The same checks passed before the PR was opened, so you only need to do that if it has been brought up to date since.

### Setup

1. Create an API key in the [Claude Console](https://console.anthropic.com/settings/keys), and add it as a repository secret called `ANTHROPIC_API_KEY`. Each run is billed to that Anthropic account.
2. In `Settings > Actions > General`, turn on `Allow GitHub Actions to create and approve pull requests`.
3. Create a [fine-grained token](https://github.com/settings/personal-access-tokens/new?name=slick-ui+Copilot+review&expires_in=366&pull_requests=write) for only this repo with the `Pull requests: Read and write` permission, and add it as a repository secret called `COPILOT_REVIEW_TOKEN`. In a personal repo, a workflow can't ask Copilot for a review itself, so it asks as you. Each review uses about $0.25 of your Copilot plan's credits, and it has to be a paid plan.
4. If you don't want to wait for the first scheduled run, start one from `Actions > New Slick Component > Run workflow`.

### Making changes

| To... | Do this |
| --- | --- |
| choose what gets built next | Edit [`components.txt`](.github/new-slick-component/components.txt). |
| have a component built again after closing its PR | Run the workflow from the `Actions` tab, and type the component's name in the box. |
| change how components are built | Comment on a PR, and the next components will take it into account. To make it permanent, edit the instructions in the [workflow file](.github/workflows/new-slick-component.md). |
| change the schedule or other settings | Edit the top part of the same file, between the `---` lines. Then run `gh aw compile new-slick-component` and commit the `.lock.yml` file it updates. This needs `gh extension install github/gh-aw`. |
| spend less | Change `model` in those settings, or add `max-ai-credits: 500`. A credit is $0.01, and the default limit is 1000 per run. The security check of each PR has its own limit of 400. |
| have Copilot review more thoroughly | Change `review_effort` in those settings from `lite` to `balanced`. Each review then costs about $1.50. |

If Claude can't finish a component, an issue explains why, and the next run tries the same one again. The others wait for it, so if it keeps failing, move it down or delete it in [`components.txt`](.github/new-slick-component/components.txt).

Other problems, such as a mistake in `components.txt`, only show up as a failed run in the `Actions` tab. If only the `copilot_review` job failed, the PR is fine. Fix the problem, such as an expired token, and re-run that job.

_GitHub turns off scheduled workflows in public repos after 60 days without any activity. You can turn it back on from the `Actions` tab._

_GitHub can also start a scheduled run hours late, or skip it. So the workflow is scheduled at 10:19 and again at 22:19 UTC. A scheduled run stops right away if the workflow already opened a PR that day (UTC), even from a run you started by hand. If the first run failed without opening one, the second tries again, so a component that keeps failing costs two runs a day._

# Netlify Deployment

[![Netlify Status](https://api.netlify.com/api/v1/badges/73200f96-fc74-4825-98cd-a97f105e3155/deploy-status)](https://app.netlify.com/sites/slick-ui/deploys)

https://slick-ui.netlify.app/

Netlify pulls from the `deploy-netlify-storybook` branch in this repo to deploy to the URL above. To start a new deploy, you should get `deploy-netlify-storybook` up to date with `main` OR push whatever changes you'd like to test to the deploy branch, and Netlify will automatically run the storybook static build and publish the updates when the branch is updated on GitHub.

  ```shell
    git checkout deploy-netlify-storybook
    git rebase main
    git push
  ```


<!--
NOTE: This is from an old repo that I wrote, and may not work for slick-ui but I'm leaving it here for now.

- Yarn Linking
  - Because of shared dev and peer dependencies (like `react` and `material-ui`), you have to do some special things locally to point your application towards the `slick-ui` library for local Slick development in conjunction with your application.
  - Delete `node_modules` in both the `slick-ui` and `modernmsg/client` directories (or wherever your local app is)
  - run `yarn install` in `modernmsg/client`
  - run `yarn link` in `slick-ui`
  - run `yarn link @slick-ui/core` in `modernmsg/client`
  - DO NOT run `yarn install` again or the link may be broken and you will have to repeat these steps. You should just be able to build either or both projects from here on out.
- Hot-Reloading For ModernMsg/Client
  - Run the application in watch mode a you normally would (e.g. `foreman s -f Procfile.hot` etc.)
  - In the slick-ui repo, run `yarn build` to re-build the distributed files on file changes (you'll need to do this manually), and foreman should pick up the updates immediately and re-build the app. This is because Yarn Link is pointing to the new build in the slick repo
 -->

# Playwright

The browser tests in Playwright's UI (`npm run test:e2e -- --ui`)

![Playwright's UI, with all of the browser tests passing and the Button test open](docs/playwright.png)

A closer look at the test that opens a story in Storybook, with the button it checks highlighted

![The Button story in Storybook, inside Playwright's browser frame, with the contained button highlighted](docs/playwright-storybook.png)
