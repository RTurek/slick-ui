import { render } from '@testing-library/react';
import LinearProgress from './LinearProgress';
import ThemeWrapper from '../../styles/ThemeWrapper';

test('LinearProgress should render', () => {
  const { container } = render(<LinearProgress aria-label="Uploading" value={60} showValue />, { wrapper: ThemeWrapper });
  expect(container.firstChild).toMatchSnapshot();
});

test('LinearProgress should be determinate and show its value when it has one', () => {
  const { getByRole } = render(<LinearProgress aria-label="Uploading" value={60} />, { wrapper: ThemeWrapper });
  const progressbar = getByRole('progressbar', { name: 'Uploading' });
  expect(progressbar.className).toContain('MuiLinearProgress-determinate');
  expect(progressbar.getAttribute('aria-valuenow')).toBe('60');
  expect(progressbar.querySelector<HTMLElement>('.MuiLinearProgress-bar1')?.style.transform).toBe('translateX(-40%)');
});

test('LinearProgress should be indeterminate when it has no value', () => {
  const { getByRole } = render(<LinearProgress aria-label="Loading" />, { wrapper: ThemeWrapper });
  const progressbar = getByRole('progressbar');
  expect(progressbar.className).toContain('MuiLinearProgress-indeterminate');
  expect(progressbar.getAttribute('aria-valuenow')).toBeNull();
});

test('LinearProgress should use the variant it is given', () => {
  const { getByRole } = render(<LinearProgress aria-label="Loading" variant="query" value={60} />, { wrapper: ThemeWrapper });
  const progressbar = getByRole('progressbar');
  expect(progressbar.className).toContain('MuiLinearProgress-query');
  expect(progressbar.getAttribute('aria-valuenow')).toBeNull();
});

test('LinearProgress should show how far the buffer variant has loaded', () => {
  const { getByRole } = render(
    <LinearProgress aria-label="Streaming" variant="buffer" value={30} valueBuffer={80} />,
    { wrapper: ThemeWrapper }
  );
  const progressbar = getByRole('progressbar');
  expect(progressbar.className).toContain('MuiLinearProgress-buffer');
  expect(progressbar.querySelector<HTMLElement>('.MuiLinearProgress-bar2')?.style.transform).toBe('translateX(-20%)');
});

test('LinearProgress should keep the dots of the buffer variant in the middle of a higher bar', () => {
  const { getByRole } = render(
    <LinearProgress aria-label="Streaming" variant="buffer" value={30} valueBuffer={80} size="large" />,
    { wrapper: ThemeWrapper }
  );
  const dashed = getByRole('progressbar').querySelector('.MuiLinearProgress-dashed') as Element;
  expect(getComputedStyle(dashed).height).toBe('4px');
  expect(getComputedStyle(dashed).top).toBe('calc(50% - 2px)');
});

test('LinearProgress should use the theme color it is given', () => {
  const { getByRole } = render(<LinearProgress aria-label="Uploading" value={60} color="alert" />, { wrapper: ThemeWrapper });
  expect(getByRole('progressbar').className).toContain('MuiLinearProgress-colorAlert');
  expect(getComputedStyle(getByRole('progressbar').firstElementChild as Element).backgroundColor).toBe('rgb(255, 61, 127)');
});

test('LinearProgress should use the primary color when the theme does not have its color', () => {
  const { getByRole } = render(<LinearProgress aria-label="Uploading" value={60} color="alert" />);
  expect(getByRole('progressbar').className).toContain('MuiLinearProgress-colorPrimary');
});

test('LinearProgress should take the color of its text when its color is inherit', () => {
  const { getByRole } = render(<LinearProgress aria-label="Uploading" value={60} color="inherit" />, { wrapper: ThemeWrapper });
  expect(getByRole('progressbar').className).toContain('MuiLinearProgress-colorInherit');
});

test.each([
  ['4px', 'small'],
  ['6px', 'medium'],
  ['10px', 'large']
] as const)('LinearProgress should be %s high and rounded when its size is %s', (height, size) => {
  const { getByRole } = render(<LinearProgress aria-label="Uploading" value={60} size={size} />, { wrapper: ThemeWrapper });
  const progressbar = getByRole('progressbar');
  expect(getComputedStyle(progressbar).height).toBe(height);
  expect(getComputedStyle(progressbar).borderRadius).toBe(height);
  expect(getComputedStyle(progressbar.firstElementChild as Element).borderRadius).toBe(height);
});

test('LinearProgress should be medium when it has no size', () => {
  const { getByRole } = render(<LinearProgress aria-label="Uploading" value={60} />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getByRole('progressbar')).height).toBe('6px');
});

test('LinearProgress should fill the line, unless it is given a width', () => {
  const { getByRole } = render(
    <>
      <LinearProgress aria-label="Uploading" value={60} />
      <LinearProgress aria-label="Saving" value={60} sx={{ width: 200 }} />
    </>,
    { wrapper: ThemeWrapper }
  );
  expect(getComputedStyle(getByRole('progressbar', { name: 'Uploading' })).width).toBe('100%');
  expect(getComputedStyle(getByRole('progressbar', { name: 'Saving' })).width).toBe('200px');
});

test('LinearProgress should keep the sx it is given', () => {
  const { getByRole } = render(<LinearProgress aria-label="Uploading" value={60} sx={{ height: 2, opacity: 0.5 }} />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getByRole('progressbar')).height).toBe('2px');
  expect(getComputedStyle(getByRole('progressbar')).opacity).toBe('0.5');
});

test('LinearProgress should keep every style of an sx array', () => {
  const { getByRole } = render(<LinearProgress aria-label="Uploading" value={60} sx={[{ height: 2 }, { opacity: 0.5 }]} />, { wrapper: ThemeWrapper });
  const style = getComputedStyle(getByRole('progressbar'));
  expect(style.height).toBe('2px');
  expect(style.opacity).toBe('0.5');
});

test('LinearProgress should put its value on the line of its bar', () => {
  const { container } = render(<LinearProgress aria-label="Uploading" value={60} showValue />, { wrapper: ThemeWrapper });
  const style = getComputedStyle(container.firstElementChild as Element);
  expect(style.display).toBe('flex');
  expect(style.alignItems).toBe('center');
  expect(style.gap).toBe('8px');
});

test('LinearProgress should show its value as a percentage when showValue is set', () => {
  const { getByText } = render(<LinearProgress aria-label="Uploading" value={60} showValue />, { wrapper: ThemeWrapper });
  expect(getByText('60%').getAttribute('aria-hidden')).toBe('true');
});

test('LinearProgress should show the value of the buffer variant, not its buffer', () => {
  const { container } = render(
    <LinearProgress aria-label="Streaming" variant="buffer" value={30} valueBuffer={80} showValue />,
    { wrapper: ThemeWrapper }
  );
  expect(container.textContent).toBe('30%');
});

test('LinearProgress should show its value in the surrounding color when its color is inherit', () => {
  const { getByText } = render(
    <div style={{ color: 'rgb(255, 255, 255)' }}>
      <LinearProgress aria-label="Uploading" value={60} color="inherit" showValue />
    </div>,
    { wrapper: ThemeWrapper }
  );
  expect(getComputedStyle(getByText('60%')).color).toBe('rgb(255, 255, 255)');
});

test('LinearProgress should show the percentage of its range between min and max', () => {
  const { getByRole, getByText } = render(<LinearProgress aria-label="Steps" value={3} min={1} max={5} showValue />, { wrapper: ThemeWrapper });
  const progressbar = getByRole('progressbar');
  expect(getByText('50%')).toBeTruthy();
  expect(progressbar.getAttribute('aria-valuemin')).toBe('1');
  expect(progressbar.getAttribute('aria-valuemax')).toBe('5');
  expect(progressbar.querySelector<HTMLElement>('.MuiLinearProgress-bar1')?.style.transform).toBe('translateX(-50%)');
});

test.each([
  [1, '33%'],
  [2, '67%']
])('LinearProgress should round %s out of 3 to %s', (value, percentage) => {
  const { container } = render(<LinearProgress aria-label="Steps" value={value} max={3} showValue />, { wrapper: ThemeWrapper });
  expect(container.textContent).toBe(percentage);
});

test('LinearProgress should show 0% when max is not above min', () => {
  // Material UI logs an error about this range, and draws an empty bar
  const error = jest.spyOn(console, 'error').mockImplementation(() => {});
  const { container } = render(<LinearProgress aria-label="Uploading" value={0} max={0} showValue />, { wrapper: ThemeWrapper });
  expect(container.textContent).toBe('0%');
  error.mockRestore();
});

test('LinearProgress should not make Material UI warn about a max when it has no value yet', () => {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  render(<LinearProgress aria-label="Uploading" max={5} />, { wrapper: ThemeWrapper });
  expect(warn).not.toHaveBeenCalled();
  warn.mockRestore();
});

test('LinearProgress should not show its value without showValue', () => {
  const { container } = render(<LinearProgress aria-label="Uploading" value={60} />, { wrapper: ThemeWrapper });
  expect(container.textContent).toBe('');
});

test.each(['indeterminate', 'query'] as const)('LinearProgress should not show a value when it is %s', variant => {
  const { container } = render(<LinearProgress aria-label="Loading" variant={variant} value={60} showValue />, { wrapper: ThemeWrapper });
  expect(container.textContent).toBe('');
});
