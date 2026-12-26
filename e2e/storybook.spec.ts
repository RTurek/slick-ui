import { expect, test } from '@playwright/test';

test('Storybook opens the docs and the story of a component', async ({ page }) => {
  await page.goto('/');
  const sidebar = page.getByRole('treegrid', { name: 'Stories' });
  const preview = page.frameLocator('#storybook-preview-iframe');

  await sidebar.getByRole('button', { name: 'Expand Button' }).click();
  await sidebar.getByRole('row', { name: 'Docs' }).click();
  await expect(preview.getByText('This is a wrapper component for Material Button.')).toBeVisible();

  await sidebar.getByRole('row', { name: 'Button', level: 3 }).click();
  await expect(preview.locator('#storybook-root').getByRole('button', { name: 'contained' })).toBeVisible();
});
