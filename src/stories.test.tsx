import { globSync } from 'node:fs';
import path from 'node:path';
import { act, render } from '@testing-library/react';
import axe from 'axe-core';
import type { ComponentType } from 'react';

type Stories = Record<string, { Component: ComponentType }>;

// TODO: Fix these. Everything else has to pass.
const KNOWN_ISSUES: Record<string, string[]> = {
  'Button button': ['button-name'],
  'CopyText copyText': ['label-title-only']
};

const axeOptions = {
  rules: {
    // These look at what is drawn, and jsdom doesn't draw anything
    'color-contrast': { enabled: false },
    'label-content-name-mismatch': { enabled: false },
    // A story is only a part of a page
    region: { enabled: false }
  }
};

const stories = globSync('components/*/*.stories.tsx', { cwd: __dirname }).sort().flatMap(file => (
  Object.entries(jest.requireActual<Stories>(path.join(__dirname, file))).map(([name, { Component }]) => ({
    name: `${path.basename(file, '.stories.tsx')} ${name}`,
    Component
  }))
));

test.each(stories)('Story should render and be accessible: $name', async ({ name, Component }) => {
  const { baseElement } = render(<Component />);
  // Transitions can still be running at this point, for example in a story with an open dialog
  const { violations } = await act(() => axe.run(baseElement, axeOptions));
  const issues = violations.filter(({ id }) => !KNOWN_ISSUES[name]?.includes(id));
  expect(issues.map(({ id, help, nodes }) => ({ id, help, html: nodes.map(node => node.html) }))).toEqual([]);
});
