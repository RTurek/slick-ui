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

test('LinearProgress should use the theme color it is given', () => {
  const { getByRole } = render(<LinearProgress aria-label="Uploading" value={60} color="alert" />, { wrapper: ThemeWrapper });
  expect(getByRole('progressbar').className).toContain('MuiLinearProgress-colorAlert');
  expect(getComputedStyle(getByRole('progressbar').firstElementChild as Element).backgroundColor).toBe('rgb(255, 61, 127)');
});

test('LinearProgress should use the primary color when the theme does not have its color', () => {
  const { getByRole } = render(<LinearProgress aria-label="Uploading" value={60} color="alert" />);
  expect(getByRole('progressbar').className).toContain('MuiLinearProgress-colorPrimary');
});

test.each([
  ['small', '4px'],
  ['medium', '6px'],
  ['large', '10px']
] as const)('LinearProgress should be %s high and rounded when its size is %s', (size, height) => {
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

test('LinearProgress should keep the sx it is given', () => {
  const { getByRole } = render(<LinearProgress aria-label="Uploading" value={60} sx={{ height: 2, opacity: 0.5 }} />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getByRole('progressbar')).height).toBe('2px');
  expect(getComputedStyle(getByRole('progressbar')).opacity).toBe('0.5');
});

test('LinearProgress should show its value as a percentage when showValue is set', () => {
  const { getByText } = render(<LinearProgress aria-label="Uploading" value={60} showValue />, { wrapper: ThemeWrapper });
  expect(getByText('60%').getAttribute('aria-hidden')).toBe('true');
});

test('LinearProgress should show the percentage of its range between min and max', () => {
  const { getByText } = render(<LinearProgress aria-label="Steps" value={3} min={1} max={5} showValue />, { wrapper: ThemeWrapper });
  expect(getByText('50%')).toBeTruthy();
});

test('LinearProgress should not show its value without showValue', () => {
  const { container } = render(<LinearProgress aria-label="Uploading" value={60} />, { wrapper: ThemeWrapper });
  expect(container.textContent).toBe('');
});

test('LinearProgress should not show a value when it is indeterminate', () => {
  const { container } = render(<LinearProgress aria-label="Loading" variant="indeterminate" value={60} showValue />, { wrapper: ThemeWrapper });
  expect(container.textContent).toBe('');
});
