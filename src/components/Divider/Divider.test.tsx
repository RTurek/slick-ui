import { render } from '@testing-library/react';
import Divider from './Divider';
import ThemeWrapper from '../../styles/ThemeWrapper';

// jsdom cannot compute the styles of ::before and ::after, so the tests of those read the rules themselves
function getRules() {
  return Array.from(document.styleSheets).flatMap(sheet => Array.from(sheet.cssRules)).map(rule => rule.cssText);
}

test('Divider should render', () => {
  const { container } = render(<Divider />, { wrapper: ThemeWrapper });
  expect(container.firstChild).toMatchSnapshot();
});

test('Divider should be a lightGrey line, 1px thick, by default', () => {
  const { getByRole } = render(<Divider />, { wrapper: ThemeWrapper });
  const style = getComputedStyle(getByRole('separator'));
  expect(style.borderColor).toBe('rgb(193, 205, 217)');
  expect(style.borderBottomWidth).toBe('1px');
});

test('Divider should use the theme color it is given', () => {
  const { getByRole } = render(<Divider color="alert" />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getByRole('separator')).borderColor).toBe('rgb(255, 61, 127)');
});

test('Divider should use the divider color when the theme does not have its color', () => {
  const { getByRole } = render(<Divider color="alert" />);
  expect(getComputedStyle(getByRole('separator')).borderColor).toBe('rgba(0, 0, 0, 0.12)');
});

test('Divider should use its thickness', () => {
  const { getByRole } = render(<Divider thickness={4} />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getByRole('separator')).borderBottomWidth).toBe('4px');
});

test('Divider should draw a vertical line on its right side', () => {
  const { getByRole } = render(<Divider orientation="vertical" thickness={2} />, { wrapper: ThemeWrapper });
  const separator = getByRole('separator');
  expect(separator.getAttribute('aria-orientation')).toBe('vertical');
  expect(getComputedStyle(separator).borderRightWidth).toBe('2px');
  expect(getComputedStyle(separator).borderBottomWidth).toBe('0px');
});

test('Divider should keep its sx styles', () => {
  const { getByRole } = render(<Divider sx={{ marginTop: '8px' }} />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getByRole('separator')).marginTop).toBe('8px');
});

test('Divider should keep every style of an sx array', () => {
  const { getByRole } = render(<Divider sx={[{ marginTop: '8px' }, { marginBottom: '4px' }]} />, { wrapper: ThemeWrapper });
  const style = getComputedStyle(getByRole('separator'));
  expect(style.marginTop).toBe('8px');
  expect(style.marginBottom).toBe('4px');
});

test('Divider should let sx override its line', () => {
  const { getByRole } = render(<Divider sx={{ borderBottomWidth: '3px' }} />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getByRole('separator')).borderBottomWidth).toBe('3px');
});

test('Divider should show its children to screen readers', () => {
  const { container, getByText } = render(<Divider>OR</Divider>, { wrapper: ThemeWrapper });
  expect(getByText('OR')).toBeTruthy();
  expect(container.firstElementChild?.getAttribute('role')).toBe('presentation');
});

test('Divider should show its children in the font of the theme', () => {
  const { getByRole } = render(<Divider>OR</Divider>, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getByRole('presentation')).fontSize).toBe('0.875rem');
});

test('Divider should draw the line on both sides of its children', () => {
  const { getByRole } = render(<Divider color="alert" thickness={2}>OR</Divider>, { wrapper: ThemeWrapper });
  const className = Array.from(getByRole('presentation').classList).pop();
  expect(getRules()).toContain(`.${className}::before,.${className}::after {border-top-color: #FF3D7F; border-top-width: 2px;}`);
});

test('Divider should draw a vertical line on both sides of its children', () => {
  const { getByRole } = render(<Divider orientation="vertical" color="alert" thickness={2}>OR</Divider>, { wrapper: ThemeWrapper });
  const className = Array.from(getByRole('presentation').classList).pop();
  expect(getRules()).toContain(`.${className}::before,.${className}::after {border-left-color: #FF3D7F; border-left-width: 2px;}`);
});

test('Divider should put its children where textAlign says', () => {
  const { container } = render(<Divider textAlign="left">OR</Divider>, { wrapper: ThemeWrapper });
  expect(container.firstElementChild?.className).toContain('MuiDivider-textAlignLeft');
});

test('Divider should indent the line by its variant', () => {
  const { container } = render(<Divider variant="inset" />, { wrapper: ThemeWrapper });
  expect(container.firstElementChild?.className).toContain('MuiDivider-inset');
});

test('Divider should stretch in a flex row when flexItem is set', () => {
  const { container } = render(<Divider orientation="vertical" flexItem />, { wrapper: ThemeWrapper });
  expect(container.firstElementChild?.className).toContain('MuiDivider-flexItem');
});

test('Divider should keep its element when it gets children', () => {
  const { container, rerender } = render(<Divider />, { wrapper: ThemeWrapper });
  const element = container.firstElementChild;
  expect(element?.tagName).toBe('DIV');
  rerender(<Divider>OR</Divider>);
  expect(container.firstElementChild).toBe(element);
});

test('Divider should render the component it is given', () => {
  const { getByRole } = render(<Divider component="li" />, { wrapper: ThemeWrapper });
  expect(getByRole('separator').tagName).toBe('LI');
});
