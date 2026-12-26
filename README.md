[![Netlify Status](https://api.netlify.com/api/v1/badges/73200f96-fc74-4825-98cd-a97f105e3155/deploy-status)](https://app.netlify.com/sites/slick-ui/deploys)
[![GitHub Actions](https://github.com/RTurek/slick-ui/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/RTurek/slick-ui/actions/workflows/ci.yml?query=branch%3Amain)
[![CircleCI](https://img.shields.io/circleci/project/github/RTurek/slick-ui/main.svg?style=flat&logo=circleci)](https://app.circleci.com/pipelines/github/RTurek/slick-ui?branch=main)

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
- CircleCI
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

# Daily Component Workflow

Once a day, [`daily-slick-component`](.github/workflows/daily-slick-component.md) adds a new component based on one of Material-UI's. It's a [GitHub Agentic Workflow](https://github.github.com/gh-aw/) that opens an issue, has Copilot build the component with stories and tests, and then opens a PR with a screenshot of it in Storybook. If lint, a test, or either build fails, the PR isn't opened.

**It only starts the next component once you have approved _and_ merged its last PR.** If you merged without approving, you can still approve it afterwards.

### Setup

1. Add a repository secret called `COPILOT_GITHUB_TOKEN`. It should be a fine-grained token owned by your own account, with the `Copilot Requests` permission ([this link](https://github.com/settings/personal-access-tokens/new?name=COPILOT_GITHUB_TOKEN&description=GitHub+Agentic+Workflows+-+Copilot+engine+authentication&user_copilot_requests=read) fills that in for you).
2. In `Settings > Actions > General`, turn on `Allow GitHub Actions to create and approve pull requests`.
3. If you don't want to wait for the first daily run, start one from `Actions > Daily Slick Component > Run workflow`.

### Making changes

| To... | Do this |
| --- | --- |
| choose what gets built next | Edit [`components.txt`](.github/daily-slick-component/components.txt). |
| carry on after closing a PR without merging it | Run the workflow from the `Actions` tab with its box checked. It will try the same component again, unless you delete it from `components.txt` first. |
| change how components are built | Comment on a PR, and the next component will take it into account. To make it permanent, edit the instructions in the [workflow file](.github/workflows/daily-slick-component.md). |
| change the workflow's settings | Edit the top part of the same file, between the `---` lines. Then run `gh aw compile daily-slick-component` and commit the `.lock.yml` file it updates. This needs `gh extension install github/gh-aw`. |
| spend less | Add `max-ai-credits: 500` to those settings. A credit is $0.01, and the default limit is 1000 per run. |

If a run fails, it opens an issue that explains why, and the next day's run tries the same component again.

_GitHub turns off scheduled workflows in public repos after 60 days without any activity. You can turn it back on from the `Actions` tab._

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
