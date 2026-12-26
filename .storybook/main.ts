import { defineMain } from '@storybook/react-webpack5/node';

export default defineMain({
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.tsx'
  ],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-webpack5-compiler-babel'
  ],
  framework: '@storybook/react-webpack5'
  // storySorts: [(a, b) => a.id.localeCompare(b.id)] // TODO: Play around with this more
});
