import { render } from '@testing-library/react';
import CircularProgress from './CircularProgress';
import ThemeWrapper from '../../styles/ThemeWrapper';

function getCircle(progressbar: HTMLElement) {
  return progressbar.querySelector('.MuiCircularProgress-circle') as SVGCircleElement;
}

test('CircularProgress should render', () => {
  const { container } = render(<CircularProgress aria-label="Uploading" value={60} showValue />, { wrapper: ThemeWrapper });
  expect(container.firstChild).toMatchSnapshot();
});

test('CircularProgress should be determinate and draw its value when it has one', () => {
  const { getByRole } = render(<CircularProgress aria-label="Uploading" value={75} />, { wrapper: ThemeWrapper });
  const progressbar = getByRole('progressbar', { name: 'Uploading' });
  expect(progressbar.className).toContain('MuiCircularProgress-determinate');
  expect(progressbar.getAttribute('aria-valuenow')).toBe('75');
  // A quarter of the circumference of a circle with a radius of (44 - 4) / 2
  expect(getCircle(progressbar).style.strokeDashoffset).toBe(`${(2 * Math.PI * 20 / 4).toFixed(3)}px`);
});

// Material UI only warns once, so this has to come before the other tests that are indeterminate
test('CircularProgress should not make Material UI warn about a max when it has no value yet', () => {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  render(<CircularProgress aria-label="Uploading" max={5} />, { wrapper: ThemeWrapper });
  expect(warn).not.toHaveBeenCalled();
  warn.mockRestore();
});

test('CircularProgress should be indeterminate when it has no value', () => {
  const { getByRole } = render(<CircularProgress aria-label="Loading" />, { wrapper: ThemeWrapper });
  const progressbar = getByRole('progressbar');
  expect(progressbar.className).toContain('MuiCircularProgress-indeterminate');
  expect(progressbar.getAttribute('aria-valuenow')).toBeNull();
});

test('CircularProgress should use the variant it is given', () => {
  const { getByRole } = render(<CircularProgress aria-label="Loading" variant="indeterminate" value={60} />, { wrapper: ThemeWrapper });
  const progressbar = getByRole('progressbar');
  expect(progressbar.className).toContain('MuiCircularProgress-indeterminate');
  expect(progressbar.getAttribute('aria-valuenow')).toBeNull();
});

test('CircularProgress should use the theme color it is given', () => {
  const { getByRole } = render(<CircularProgress aria-label="Uploading" value={60} color="alert" />, { wrapper: ThemeWrapper });
  expect(getByRole('progressbar').className).toContain('MuiCircularProgress-colorAlert');
  expect(getComputedStyle(getByRole('progressbar')).color).toBe('rgb(255, 61, 127)');
});

test('CircularProgress should use the primary color when the theme does not have its color', () => {
  const { getByRole } = render(<CircularProgress aria-label="Uploading" value={60} color="alert" />);
  expect(getByRole('progressbar').className).toContain('MuiCircularProgress-colorPrimary');
});

test('CircularProgress should take the color of its text when its color is inherit', () => {
  const { getByRole } = render(<CircularProgress aria-label="Uploading" value={60} color="inherit" />, { wrapper: ThemeWrapper });
  expect(getByRole('progressbar').className).toContain('MuiCircularProgress-colorInherit');
});

test.each([
  ['1.5rem', 'small'],
  ['2.5rem', 'medium'],
  ['3.5rem', 'large']
] as const)('CircularProgress should be %s wide when its size is %s', (width, size) => {
  const { getByRole } = render(<CircularProgress aria-label="Uploading" value={60} size={size} />, { wrapper: ThemeWrapper });
  const progressbar = getByRole('progressbar');
  expect(progressbar.style.width).toBe(width);
  expect(progressbar.style.height).toBe(width);
});

test('CircularProgress should be medium when it has no size', () => {
  const { getByRole } = render(<CircularProgress aria-label="Uploading" value={60} />, { wrapper: ThemeWrapper });
  expect(getByRole('progressbar').style.width).toBe('2.5rem');
});

test('CircularProgress should draw an arc 4 wide when it has no thickness', () => {
  const { getByRole } = render(<CircularProgress aria-label="Uploading" value={60} />, { wrapper: ThemeWrapper });
  expect(getCircle(getByRole('progressbar')).getAttribute('stroke-width')).toBe('4');
});

test('CircularProgress should use the thickness it is given', () => {
  const { getByRole } = render(<CircularProgress aria-label="Uploading" value={60} thickness={6} />, { wrapper: ThemeWrapper });
  expect(getCircle(getByRole('progressbar')).getAttribute('stroke-width')).toBe('6');
});

test('CircularProgress should show its track, unless enableTrackSlot is false', () => {
  const { getByRole } = render(
    <>
      <CircularProgress aria-label="Uploading" value={60} />
      <CircularProgress aria-label="Saving" value={60} enableTrackSlot={false} />
    </>,
    { wrapper: ThemeWrapper }
  );
  expect(getByRole('progressbar', { name: 'Uploading' }).querySelector('.MuiCircularProgress-track')?.getAttribute('stroke-width')).toBe('4');
  expect(getByRole('progressbar', { name: 'Saving' }).querySelector('.MuiCircularProgress-track')).toBeNull();
});

test('CircularProgress should keep the arc the same length when disableShrink is set', () => {
  const { getByRole } = render(<CircularProgress aria-label="Loading" disableShrink />, { wrapper: ThemeWrapper });
  expect(getCircle(getByRole('progressbar')).getAttribute('class')).toContain('MuiCircularProgress-circleDisableShrink');
});

test('CircularProgress should round the ends of its arc', () => {
  const { getByRole } = render(<CircularProgress aria-label="Uploading" value={60} />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getCircle(getByRole('progressbar'))).strokeLinecap).toBe('round');
});

test('CircularProgress should not draw a dot when it has no progress yet', () => {
  const { getByRole } = render(<CircularProgress aria-label="Uploading" value={0} />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getCircle(getByRole('progressbar'))).strokeLinecap).toBe('butt');
});

test.each([
  ['round', 96, 4],
  ['butt', 97, 4],
  ['butt', 100, 4],
  ['round', 94, 6],
  ['butt', 96, 6]
])('CircularProgress should have %s ends at %s%% with a thickness of %s', (linecap, value, thickness) => {
  const { getByRole } = render(<CircularProgress aria-label="Uploading" value={value} thickness={thickness} />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getCircle(getByRole('progressbar'))).strokeLinecap).toBe(linecap);
});

test('CircularProgress should keep the sx it is given', () => {
  const { getByRole } = render(<CircularProgress aria-label="Uploading" value={60} sx={{ opacity: 0.5 }} />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getByRole('progressbar')).opacity).toBe('0.5');
});

test('CircularProgress should keep every style of an sx array', () => {
  const { getByRole } = render(<CircularProgress aria-label="Uploading" value={60} sx={[{ margin: 2 }, { opacity: 0.5 }]} />, { wrapper: ThemeWrapper });
  const style = getComputedStyle(getByRole('progressbar'));
  expect(style.margin).toBe('16px');
  expect(style.opacity).toBe('0.5');
});

test('CircularProgress should show its value as a percentage in the middle of the circle when showValue is set', () => {
  const { getByText } = render(<CircularProgress aria-label="Uploading" value={60} showValue />, { wrapper: ThemeWrapper });
  const text = getByText('60%');
  const style = getComputedStyle(text);
  expect(text.getAttribute('aria-hidden')).toBe('true');
  expect(style.position).toBe('absolute');
  expect(style.inset).toBe('0');
  expect(style.alignItems).toBe('center');
  expect(style.justifyContent).toBe('center');
  const parentStyle = getComputedStyle(text.parentElement as Element);
  expect(parentStyle.position).toBe('relative');
  // A flex or grid parent would stretch it otherwise, and move the percentage out of the circle
  expect(parentStyle.width).toBe('fit-content');
  expect(parentStyle.height).toBe('fit-content');
});

test.each([
  ['small', '0.5rem'],
  ['medium', '0.6875rem'],
  ['large', '0.875rem']
] as const)('CircularProgress should fit its value in a %s circle', (size, fontSize) => {
  const { getByText } = render(<CircularProgress aria-label="Uploading" value={100} size={size} showValue />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getByText('100%')).fontSize).toBe(fontSize);
});

test('CircularProgress should show its value in the surrounding color when its color is inherit', () => {
  const { getByText } = render(
    <div style={{ color: 'rgb(255, 255, 255)' }}>
      <CircularProgress aria-label="Uploading" value={60} color="inherit" showValue />
    </div>,
    { wrapper: ThemeWrapper }
  );
  expect(getComputedStyle(getByText('60%')).color).toBe('rgb(255, 255, 255)');
});

test('CircularProgress should show the percentage of its range between min and max', () => {
  const { getByRole, getByText } = render(<CircularProgress aria-label="Steps" value={3} min={1} max={5} showValue />, { wrapper: ThemeWrapper });
  const progressbar = getByRole('progressbar');
  expect(getByText('50%')).toBeTruthy();
  expect(progressbar.getAttribute('aria-valuemin')).toBe('1');
  expect(progressbar.getAttribute('aria-valuemax')).toBe('5');
  expect(getCircle(progressbar).style.strokeDashoffset).toBe(`${(Math.PI * 20).toFixed(3)}px`);
});

test.each([
  [1, '33%'],
  [2, '67%']
])('CircularProgress should round %s out of 3 to %s', (value, percentage) => {
  const { container } = render(<CircularProgress aria-label="Steps" value={value} max={3} showValue />, { wrapper: ThemeWrapper });
  expect(container.textContent).toBe(percentage);
});

test('CircularProgress should show 0% when max is not above min', () => {
  // Material UI logs an error about this range, and draws an empty circle
  const error = jest.spyOn(console, 'error').mockImplementation(() => {});
  const { container } = render(<CircularProgress aria-label="Uploading" value={0} max={0} showValue />, { wrapper: ThemeWrapper });
  expect(container.textContent).toBe('0%');
  error.mockRestore();
});

test('CircularProgress should not show its value without showValue', () => {
  const { container } = render(<CircularProgress aria-label="Uploading" value={60} />, { wrapper: ThemeWrapper });
  expect(container.textContent).toBe('');
});

test('CircularProgress should not show a value when it is indeterminate', () => {
  const { container } = render(<CircularProgress aria-label="Loading" variant="indeterminate" value={60} showValue />, { wrapper: ThemeWrapper });
  expect(container.textContent).toBe('');
});
