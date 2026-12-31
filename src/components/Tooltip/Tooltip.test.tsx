import { act, fireEvent, render } from '@testing-library/react';
import IconButton from '@mui/material/IconButton';
import { ThemeProvider, type Theme } from '@mui/material/styles';
import Tooltip from './Tooltip';
import ThemeWrapper from '../../styles/ThemeWrapper';

afterEach(() => {
  jest.useRealTimers();
});

function tooltipStyle(baseElement: HTMLElement) {
  return getComputedStyle(baseElement.querySelector('.MuiTooltip-tooltip') as Element);
}

test('Tooltip should render', () => {
  const { baseElement } = render(
    <Tooltip title="Delete" id="delete-tooltip" open>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(baseElement).toMatchSnapshot();
});

test('Tooltip should open on hover after its enterDelay and close on Escape', () => {
  jest.useFakeTimers();
  const { getByRole, queryByRole } = render(
    <Tooltip title="Delete" enterDelay={500}>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  fireEvent.mouseOver(getByRole('button'));
  act(() => jest.advanceTimersByTime(400));
  expect(queryByRole('tooltip')).toBeNull();
  act(() => jest.advanceTimersByTime(100));
  expect(getByRole('tooltip').textContent).toBe('Delete');
  fireEvent.keyDown(document.body, { key: 'Escape' });
  act(() => jest.runAllTimers());
  expect(queryByRole('tooltip')).toBeNull();
});

test('Tooltip should open when its element is focused with the keyboard', async () => {
  jest.useFakeTimers();
  const { getByRole, queryByRole } = render(
    <Tooltip title="Delete">
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(queryByRole('tooltip')).toBeNull();
  // The button starts its focus ripple in a promise
  await act(async () => getByRole('button').focus());
  act(() => jest.runAllTimers());
  expect(getByRole('tooltip').textContent).toBe('Delete');
});

test('Tooltip should ask to open and close when you control it', () => {
  jest.useFakeTimers();
  const onOpen = jest.fn();
  const onClose = jest.fn();
  const renderTooltip = (open: boolean) => (
    <Tooltip title="Delete" open={open} enterDelay={0} onOpen={onOpen} onClose={onClose}>
      <IconButton>x</IconButton>
    </Tooltip>
  );
  const { getByRole, queryByRole, rerender } = render(renderTooltip(false), { wrapper: ThemeWrapper });
  fireEvent.mouseOver(getByRole('button'));
  act(() => jest.runAllTimers());
  expect(onOpen).toHaveBeenCalledTimes(1);
  expect(queryByRole('tooltip')).toBeNull();
  rerender(renderTooltip(true));
  fireEvent.mouseLeave(getByRole('button'));
  act(() => jest.runAllTimers());
  expect(onClose).toHaveBeenCalledTimes(1);
  expect(getByRole('tooltip').textContent).toBe('Delete');
});

test('Tooltip should name its element with its title', () => {
  const { getByRole } = render(
    <Tooltip title="Delete">
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(getByRole('button').getAttribute('aria-label')).toBe('Delete');
});

test('Tooltip should describe its element with its title when describeChild is set', () => {
  const { getByRole } = render(
    <Tooltip title="Saved as a draft" describeChild open>
      <IconButton>Save</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(getByRole('button', { name: 'Save', description: 'Saved as a draft' })).toBeTruthy();
});

test('Tooltip should be primary with white text by default', () => {
  const { baseElement } = render(
    <Tooltip title="Delete" open>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(tooltipStyle(baseElement).backgroundColor).toBe('rgb(0, 40, 86)');
  expect(tooltipStyle(baseElement).color).toBe('rgb(255, 255, 255)');
  expect(getComputedStyle(baseElement.querySelector('.MuiTooltip-arrow') as Element).color).toBe('rgb(0, 40, 86)');
});

test('Tooltip should use the theme color it is given, with dark text when that is easier to read', () => {
  const { baseElement } = render(
    <Tooltip title="Delete" color="urgent" open>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(tooltipStyle(baseElement).backgroundColor).toBe('rgb(251, 196, 35)');
  expect(tooltipStyle(baseElement).color).toBe('rgb(10, 22, 55)');
  expect(getComputedStyle(baseElement.querySelector('.MuiTooltip-arrow') as Element).color).toBe('rgb(251, 196, 35)');
});

test('Tooltip should keep white text on a color that is dark enough for it', () => {
  const { baseElement } = render(
    <Tooltip title="Delete" color="darkGrey" open>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(tooltipStyle(baseElement).backgroundColor).toBe('rgb(95, 107, 120)');
  expect(tooltipStyle(baseElement).color).toBe('rgb(255, 255, 255)');
});

test('Tooltip should keep its dark text dark in a theme with light text', () => {
  const { baseElement } = render(
    <ThemeWrapper>
      <ThemeProvider theme={(theme: Theme) => ({ ...theme, palette: { ...theme.palette, text: { ...theme.palette.text, primary: '#fff' } } })}>
        <Tooltip title="Delete" color="urgent" open>
          <IconButton>x</IconButton>
        </Tooltip>
      </ThemeProvider>
    </ThemeWrapper>
  );
  expect(tooltipStyle(baseElement).color).toBe('rgb(10, 22, 55)');
});

test('Tooltip should use the primary color when the theme does not have its color', () => {
  const { baseElement } = render(
    <Tooltip title="Delete" color="alert" open>
      <IconButton>x</IconButton>
    </Tooltip>
  );
  expect(tooltipStyle(baseElement).backgroundColor).toBe('rgb(25, 118, 210)');
});

test('Tooltip should use its size', () => {
  const { baseElement } = render(
    <Tooltip title="Delete" size="large" open>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(tooltipStyle(baseElement).fontSize).toBe('0.9375rem');
  expect(tooltipStyle(baseElement).padding).toBe('8px 12px');
});

test('Tooltip should be medium by default', () => {
  const { baseElement } = render(
    <Tooltip title="Delete" open>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(tooltipStyle(baseElement).fontSize).toBe('0.8125rem');
  expect(tooltipStyle(baseElement).padding).toBe('6px 10px');
});

test('Tooltip should be small when its size is small', () => {
  const { baseElement } = render(
    <Tooltip title="Delete" size="small" open>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(tooltipStyle(baseElement).fontSize).toBe('0.6875rem');
  expect(tooltipStyle(baseElement).padding).toBe('4px 8px');
});

test('Tooltip should leave its size to Material UI after a long touch', () => {
  jest.useFakeTimers();
  const { baseElement, getByRole } = render(
    <Tooltip title="Delete" size="large">
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  fireEvent.touchStart(getByRole('button'));
  act(() => jest.runAllTimers());
  expect(getByRole('tooltip').textContent).toBe('Delete');
  expect(tooltipStyle(baseElement).fontSize).toBe('0.875rem');
  expect(tooltipStyle(baseElement).padding).toBe('8px 16px');
});

test('Tooltip should have its rounded corners, shadow and line height', () => {
  const { baseElement } = render(
    <Tooltip title="Delete" open>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(tooltipStyle(baseElement).borderRadius).toBe('8px');
  expect(tooltipStyle(baseElement).boxShadow).toBe('0 2px 8px rgb(0 0 0 / 20%)');
  expect(tooltipStyle(baseElement).lineHeight).toBe('1.4');
});

test('Tooltip should keep an outline for forced colors, which take its background away', () => {
  const { baseElement } = render(
    <Tooltip title="Delete" open>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(tooltipStyle(baseElement).outline).toBe('1px solid transparent');
});

test('Tooltip should be above its element with an arrow by default', () => {
  const { baseElement } = render(
    <Tooltip title="Delete" open>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(baseElement.querySelector('.MuiTooltip-tooltip')?.className).toContain('MuiTooltip-tooltipPlacementTop');
  expect(baseElement.querySelector('.MuiTooltip-arrow')).not.toBeNull();
});

test('Tooltip should use its placement and leave out the arrow when arrow is false', () => {
  const { baseElement } = render(
    <Tooltip title="Delete" placement="right" arrow={false} open>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(baseElement.querySelector('.MuiTooltip-tooltip')?.className).toContain('MuiTooltip-tooltipPlacementRight');
  expect(baseElement.querySelector('.MuiTooltip-arrow')).toBeNull();
});

test('Tooltip should give its className to its element and keep its own styles next to slotProps', () => {
  const { baseElement, getByRole } = render(
    <Tooltip title="Delete" className="delete-button" slotProps={{ tooltip: { sx: { maxWidth: 120, borderRadius: '2px' } } }} open>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(getByRole('button').className).toContain('delete-button');
  expect(tooltipStyle(baseElement).maxWidth).toBe('120px');
  expect(tooltipStyle(baseElement).borderRadius).toBe('2px');
  expect(tooltipStyle(baseElement).backgroundColor).toBe('rgb(0, 40, 86)');
});

test('Tooltip should pass the other slotProps on and keep the color of its arrow next to them', () => {
  const { baseElement, getByRole } = render(
    <Tooltip title="Delete" slotProps={{ popper: { className: 'above-dialog' }, arrow: { className: 'delete-arrow' } }} open>
      <IconButton>x</IconButton>
    </Tooltip>,
    { wrapper: ThemeWrapper }
  );
  expect(getByRole('tooltip').className).toContain('above-dialog');
  expect(getComputedStyle(baseElement.querySelector('.delete-arrow') as Element).color).toBe('rgb(0, 40, 86)');
});
