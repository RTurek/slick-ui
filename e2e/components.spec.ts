import { expect, test, type Page } from '@playwright/test';

/** Opens a story without the Storybook UI around it */
async function openStory(page: Page, id: string) {
  await page.goto(`/iframe.html?id=${id}&viewMode=story`);
  return page.locator('#storybook-root');
}

test('Avatar falls back to initials when its image is broken', async ({ page }) => {
  await page.route('**/*.svg', route => route.abort());
  const story = await openStory(page, 'core-avatar--with-image');
  await expect(story.getByText('ES')).toBeVisible();
});

test('Badge shows its content', async ({ page }) => {
  const story = await openStory(page, 'core-badge--alert-text');
  await expect(story.getByText('NEW')).toBeVisible();
});

test('Button shows every variant, with text and with an icon', async ({ page }) => {
  const story = await openStory(page, 'core-button--button');
  for (const variant of ['contained', 'outlined', 'light', 'text']) {
    await expect(story.getByRole('button', { name: variant })).toBeVisible();
  }
  await expect(story.getByRole('button')).toHaveCount(8);
});

test('Checkbox turns the alert color when Space checks it', async ({ page }) => {
  const story = await openStory(page, 'inputs-checkbox--checkbox&args=color:alert;checked:!false');
  const checkbox = story.getByRole('checkbox', { name: 'Email me when there is a new release' });
  await checkbox.focus();
  await page.keyboard.press('Space');
  await expect(checkbox).toBeChecked();
  await expect(checkbox.locator('..')).toHaveCSS('color', 'rgb(255, 61, 127)');
});

test('Chip shows its label', async ({ page }) => {
  const story = await openStory(page, 'inputs-chip--contained-default');
  await expect(story.getByRole('button', { name: 'test@turekworks.com' })).toBeVisible();
});

test('CircularProgress draws its arc in the alert color with round ends', async ({ page }) => {
  const story = await openStory(page, 'core-circularprogress--circular-progress&args=color:alert;value:25');
  const progressbar = story.getByRole('progressbar', { name: 'Uploading quarterly-report.pdf' });
  await expect(story.getByText('25%')).toBeVisible();
  const arc = progressbar.locator('.MuiCircularProgress-circle');
  const track = progressbar.locator('.MuiCircularProgress-track');
  await expect(arc).toHaveCSS('stroke', 'rgb(255, 61, 127)');
  await expect(arc).toHaveCSS('stroke-linecap', 'round');
  await expect(track).toHaveCSS('opacity', '0.12');
  // Forced colors would leave the track too faint to see, and its system color can be close to the arc's
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(track).toHaveCSS('opacity', '1');
  await expect(track).toHaveCSS('stroke-width', '2px');
  await expect(track).not.toHaveCSS('stroke', 'rgb(0, 0, 0)');
});

test('CopyText copies its text to the clipboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const story = await openStory(page, 'novel-features-copytext--copy-text');
  await story.getByRole('button', { name: 'Copy Text' }).click();
  await expect(story.getByRole('button', { name: 'Copied!' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('123TEST');
});

test('Divider draws the line on both sides of its text in the alert color', async ({ page }) => {
  const story = await openStory(page, 'core-divider--with-text&args=color:alert;thickness:2');
  const divider = story.getByText('OR', { exact: true }).locator('..');
  await expect(divider).toBeVisible();
  for (const side of ['::before', '::after']) {
    await expect.poll(() => divider.evaluate((element, pseudo) => {
      const { borderTopColor, borderTopWidth } = getComputedStyle(element, pseudo);
      return { borderTopColor, borderTopWidth };
    }, side)).toEqual({ borderTopColor: 'rgb(255, 61, 127)', borderTopWidth: '2px' });
  }
});

test('LinearProgress fills the bar up to its value in the alert color', async ({ page }) => {
  const story = await openStory(page, 'core-linearprogress--linear-progress&args=color:alert;value:25');
  const progressbar = story.getByRole('progressbar', { name: 'Uploading quarterly-report.pdf' });
  await expect(story.getByText('25%')).toBeVisible();
  const bar = progressbar.locator('.MuiLinearProgress-bar1');
  await expect(bar).toHaveCSS('background-color', 'rgb(255, 61, 127)');
  const track = await progressbar.boundingBox();
  // The bar slides in from the left, so its right edge is where the progress is
  await expect.poll(async () => {
    const box = await bar.boundingBox();
    return box && track ? Math.round((box.x + box.width - track.x) / track.width * 100) : null;
  }).toBe(25);
  // Forced colors take away every background, so it has to draw the bar in a system color
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(bar).toHaveCSS('background-color', 'rgb(0, 0, 0)');
});

test('Radio moves to the next option in the alert color when ArrowDown is pressed', async ({ page }) => {
  const story = await openStory(page, 'inputs-radio--group&args=color:alert');
  const standard = story.getByRole('radio', { name: 'Standard, 3 to 5 days' });
  const express = story.getByRole('radio', { name: 'Express, 1 to 2 days' });
  await standard.focus();
  await page.keyboard.press('ArrowDown');
  await expect(express).toBeChecked();
  await expect(express).toBeFocused();
  await expect(standard).not.toBeChecked();
  await expect(express.locator('..')).toHaveCSS('color', 'rgb(255, 61, 127)');
});

test('Slider jumps to where its track is clicked and shows the value above its alert colored thumb', async ({ page }) => {
  const story = await openStory(page, 'inputs-slider--slider&args=color:alert');
  const slider = story.getByRole('slider', { name: 'Volume' });
  // The slider is 320px wide, so this is 75% of the way
  await story.locator('.MuiSlider-root').click({ position: { x: 240, y: 15 } });
  await expect(slider).toHaveAttribute('aria-valuenow', '75');
  await expect(story.locator('.MuiSlider-valueLabelOpen')).toHaveText('75');
  await expect(story.locator('.MuiSlider-thumb')).toHaveCSS('background-color', 'rgb(255, 61, 127)');
  // Forced colors take away the shadow that shows the focus
  await page.emulateMedia({ forcedColors: 'active' });
  await page.keyboard.press('ArrowRight');
  await expect(story.locator('.MuiSlider-thumb')).toHaveCSS('outline-style', 'solid');
});

test('Switch turns on when it is clicked', async ({ page }) => {
  const story = await openStory(page, 'inputs-switch--enabled-and-unchecked-switch');
  const toggle = story.getByRole('switch', { name: 'Switch Input Label:' });
  await expect(toggle).not.toBeChecked();
  await toggle.click();
  await expect(toggle).toBeChecked();
});

test('Tooltip shows its title in the alert color with dark text when the button is hovered', async ({ page }) => {
  const story = await openStory(page, 'core-tooltip--tooltip&args=color:alert');
  await story.getByRole('button', { name: 'Delete' }).hover();
  // The tooltip is rendered at the end of the page, outside of the story
  const tooltip = page.getByRole('tooltip').getByText('Delete');
  await expect(tooltip).toBeVisible();
  await expect(tooltip).toHaveCSS('background-color', 'rgb(255, 61, 127)');
  await expect(tooltip).toHaveCSS('color', 'rgb(10, 22, 55)');
});

test('Typography shows its headings', async ({ page }) => {
  const story = await openStory(page, 'core-typography--typography-list');
  await expect(story.getByRole('heading', { name: 'h1 Slick-UI' })).toBeVisible();
});
