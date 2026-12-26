# AGENTS.md

`slick-ui` is Ryan Turek's React component library. Each component wraps a Material UI component, adds some opinionated styling, and is documented in Storybook.

## Commands

- `npm install` - install dependencies (needs the Node version in `.nvmrc`)
- `npm test` - run Jest (`npm test -- Button` runs one component, `npm test -- -u` updates snapshots)
- `npm run typecheck` - check the types
- `npm run lint` - run ESLint
- `npm run lint:css` - run stylelint on the styled-components CSS
- `npm run build` - bundle the library into `dist/`
- `npm run storybook` - start Storybook locally
- `npm run build-storybook` - build the static Storybook into `static-storybook/`

Types, tests, both linters and the build should pass before you call something done. If you changed a component or a story, look at it in Storybook too.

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
- `.storybook/` - Storybook config and branding

## Code style

- Match the components that are already there. The code should look like one person wrote it by hand.
- Use function components, single quotes, semicolons, 2 spaces and no trailing commas.
- Describe props with an `interface`, and put a short `/** comment */` above each one. Storybook shows it in the props table.
- Give optional props their defaults in the function's parameters.
- Don't reach for `any` or a cast when a better type would fix it.
- Get colors and sizes from `src/styles` instead of hard-coding them.
- Keep it DRY, but don't add an abstraction that only gets used once.
- Only comment on code that would surprise someone. Leave the existing TODOs and Material UI links alone.

## Boundaries

- Never update a snapshot just to make a test pass. Read the diff first and be able to explain it.
- Ask before adding a dependency or changing what `src/index.ts` exports.
- Don't commit `dist/`, `coverage/` or `static-storybook/`.
- Don't push to `deploy-netlify-storybook`. Netlify deploys the live demo from that branch.
