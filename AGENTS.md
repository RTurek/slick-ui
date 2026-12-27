# AGENTS.md

`slick-ui` is Ryan Turek's React component library. Each component wraps a Material UI component, adds some opinionated styling, and is documented in Storybook.

## Setup

Run this from the root of the repo to set up a local dev environment:

```shell
. ~/.nvm/nvm.sh --no-use && nvm install    # installs and uses the Node version in .nvmrc
npm ci                                     # installs exactly what is in package-lock.json
npx playwright install chromium            # the browser for npm run test:e2e
```

Run the first line again in every new shell, for example `. ~/.nvm/nvm.sh --no-use && nvm install && npm test`. Otherwise you get the wrong version of Node. Keep the `--no-use`, because without it the line stops before `nvm install` if that version isn't installed yet.

Then check that everything works:

```shell
npm run typecheck && npm run lint && npm run lint:css && npm test && npm run build && npm run test:build && npm run test:e2e
```

Start Storybook with `npm run storybook -- --ci`, so it never stops to ask a question. It keeps running, so start it in the background, wait for http://localhost:6006 to respond, and give the user that link.

- There are no environment variables, secrets, databases or other services.
- If `~/.nvm` doesn't exist, ask before installing nvm. Any other way to get the Node version in `.nvmrc` is fine too.
- `npm ci` prints a few warnings about deprecated packages and install scripts. They are harmless, so don't try to fix them.
- If something fails to install or start, check `node --version` first. Don't pipe `nvm install` into another command, because then it can't change the version for your shell.

## Commands

- `npm test` - run Jest (`npm test -- Button` runs one component, `npm test -- -u` updates snapshots)
- `npm run test:e2e` - build Storybook and test it with Playwright (add `-- -g Button` to run one test)
- `npm run typecheck` - check the types
- `npm run lint` - run ESLint
- `npm run lint:css` - run stylelint on the styled-components CSS
- `npm run build` - bundle the library into `dist/`
- `npm run test:build` - render a component from `dist/`, after building it
- `npm run storybook` - start Storybook at http://localhost:6006
- `npm run build-storybook` - build the static Storybook into `static-storybook/`

All of the checks should pass before you call something done, and `.github/workflows/ci.yml` runs them again on every pull request. If you changed a component or a story, look at it in Storybook too.

## Project layout

Each component has its own folder, `src/components/<Name>/`:

- `<Name>.tsx` - the component
- `<Name>.stories.tsx` - its stories
- `<Name>.test.tsx` - its tests
- `<name>Notes.md` - the notes shown in Storybook
- `index.ts` - re-exports the component

Shared code:

- `src/styles/` - colors, sizes, and the `ThemeWrapper` that builds the Material UI theme
- `src/utils/` and `src/assets/` - small helpers and SVGs
- `src/index.ts` - the public API of the library
- `src/stories.test.tsx` - renders every story and checks its accessibility
- `.storybook/` - Storybook config and branding
- `e2e/` - Playwright tests, which open the stories in a real browser
- `.github/workflows/new-slick-component.md` - the agentic workflow that adds a component every day. After editing it, compile it as described in the README. Its scripts are in `.github/new-slick-component/`, and `update-component-prs.yml` keeps its open PRs mergeable.

## Code style

- Match the components that are already there. The code should look like one person wrote it by hand.
- Use function components, single quotes, semicolons, 2 spaces and no trailing commas.
- Describe props with an `interface`, and put a short `/** comment */` above each one. Storybook shows it in the props table.
- Give optional props their defaults in the function's parameters.
- Don't reach for `any` or a cast when a better type would fix it.
- Import `styled` by name, `import { styled } from 'styled-components'`. The default import breaks the ES module build in Node.
- Get colors and sizes from `src/styles` instead of hard-coding them.
- Keep it DRY, but don't add an abstraction that only gets used once.
- Only comment on code that would surprise someone. Leave the existing TODOs and Material UI links alone.

## Playwright tests

- Keep them simple: one test per component, for something you can only trust in a real browser.
- Find elements by role or text, and use assertions that wait, like `toBeVisible()`. Don't use timeouts.
- Don't depend on the network. Block or mock it with `page.route()`.

## Boundaries

- Never update a snapshot just to make a test pass. Read the diff first and be able to explain it.
- Ask before adding a dependency or changing what `src/index.ts` exports.
- Don't commit `dist/`, `coverage/`, `static-storybook/`, `playwright-report/` or `test-results/`.
- Don't push to `deploy-netlify-storybook`. Netlify deploys the live demo from that branch.
