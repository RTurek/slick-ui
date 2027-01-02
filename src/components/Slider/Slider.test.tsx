import { fireEvent, render } from '@testing-library/react';
import Slider from './Slider';
import ThemeWrapper from '../../styles/ThemeWrapper';

test('Slider should render', () => {
  const { container } = render(<Slider aria-label="Volume" defaultValue={30} />, { wrapper: ThemeWrapper });
  expect(container.firstChild).toMatchSnapshot();
});

test('Slider should move up by one step when ArrowRight is pressed', () => {
  const onChange = jest.fn();
  const onChangeCommitted = jest.fn();
  const { getByRole } = render(
    <Slider aria-label="Volume" defaultValue={30} onChange={onChange} onChangeCommitted={onChangeCommitted} />,
    { wrapper: ThemeWrapper }
  );
  fireEvent.keyDown(getByRole('slider'), { key: 'ArrowRight' });
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith(expect.anything(), 31, 0);
  expect(onChangeCommitted).toHaveBeenCalledWith(expect.anything(), 31);
  expect(getByRole('slider').getAttribute('aria-valuenow')).toBe('31');
});

test('Slider should keep its value when it is controlled', () => {
  const onChange = jest.fn();
  const { getByRole } = render(<Slider aria-label="Volume" value={30} onChange={onChange} />, { wrapper: ThemeWrapper });
  fireEvent.keyDown(getByRole('slider'), { key: 'ArrowLeft' });
  expect(onChange).toHaveBeenCalledWith(expect.anything(), 29, 0);
  expect(getByRole('slider').getAttribute('aria-valuenow')).toBe('30');
});

test('Slider should stay between min and max and move by its step', () => {
  const { getByRole } = render(<Slider aria-label="Temperature" defaultValue={20} min={10} max={30} step={5} />, { wrapper: ThemeWrapper });
  const slider = getByRole('slider');
  expect(slider.getAttribute('aria-valuemin')).toBe('10');
  expect(slider.getAttribute('aria-valuemax')).toBe('30');
  fireEvent.keyDown(slider, { key: 'ArrowRight' });
  expect(slider.getAttribute('aria-valuenow')).toBe('25');
  fireEvent.keyDown(slider, { key: 'End' });
  expect(slider.getAttribute('aria-valuenow')).toBe('30');
});

test('Slider should have two thumbs when its value has two numbers', () => {
  const { getAllByRole, getByRole } = render(
    <Slider getAriaLabel={index => (index === 0 ? 'Lowest price' : 'Highest price')} defaultValue={[20, 80]} />,
    { wrapper: ThemeWrapper }
  );
  expect(getAllByRole('slider')).toHaveLength(2);
  expect(getByRole('slider', { name: 'Lowest price' }).getAttribute('aria-valuenow')).toBe('20');
  expect(getByRole('slider', { name: 'Highest price' }).getAttribute('aria-valuenow')).toBe('80');
});

test('Slider should show its value above the thumb on hover by default', () => {
  const { container } = render(<Slider aria-label="Volume" defaultValue={30} />, { wrapper: ThemeWrapper });
  const valueLabel = container.querySelector('.MuiSlider-valueLabel');
  expect(valueLabel?.textContent).toBe('30');
  expect(valueLabel?.className).not.toContain('MuiSlider-valueLabelOpen');
  fireEvent.mouseOver(container.querySelector('.MuiSlider-thumb') as Element);
  expect(valueLabel?.className).toContain('MuiSlider-valueLabelOpen');
});

test('Slider should always show its value when valueLabelDisplay is on', () => {
  const { container } = render(<Slider aria-label="Volume" defaultValue={30} valueLabelDisplay="on" />, { wrapper: ThemeWrapper });
  expect(container.querySelector('.MuiSlider-valueLabel')?.className).toContain('MuiSlider-valueLabelOpen');
});

test('Slider should not show its value when valueLabelDisplay is off', () => {
  const { container } = render(<Slider aria-label="Volume" defaultValue={30} valueLabelDisplay="off" />, { wrapper: ThemeWrapper });
  expect(container.querySelector('.MuiSlider-valueLabel')).toBeNull();
});

test('Slider should show and read out the text of valueLabelFormat', () => {
  const { container, getByRole } = render(
    <Slider aria-label="Temperature" defaultValue={20} valueLabelFormat={value => `${value}°C`} />,
    { wrapper: ThemeWrapper }
  );
  expect(container.querySelector('.MuiSlider-valueLabel')?.textContent).toBe('20°C');
  expect(getByRole('slider').getAttribute('aria-valuetext')).toBe('20°C');
  fireEvent.keyDown(getByRole('slider'), { key: 'ArrowRight' });
  expect(getByRole('slider').getAttribute('aria-valuetext')).toBe('21°C');
});

test('Slider should read out the text of each thumb of a range', () => {
  const { getByRole } = render(
    <Slider
      getAriaLabel={index => (index === 0 ? 'Lowest price' : 'Highest price')}
      defaultValue={[20, 80]}
      valueLabelFormat={(value, index) => `${index === 0 ? 'From' : 'To'} $${value}`}
    />,
    { wrapper: ThemeWrapper }
  );
  expect(getByRole('slider', { name: 'Lowest price' }).getAttribute('aria-valuetext')).toBe('From $20');
  expect(getByRole('slider', { name: 'Highest price' }).getAttribute('aria-valuetext')).toBe('To $80');
});

test('Slider should read out the number that valueLabelFormat returns', () => {
  const { getByRole } = render(
    <Slider aria-label="Opacity" defaultValue={0.5} max={1} step={0.1} valueLabelFormat={value => value * 100} />,
    { wrapper: ThemeWrapper }
  );
  expect(getByRole('slider').getAttribute('aria-valuetext')).toBe('50');
});

test('Slider should read out the value when valueLabelFormat does not return text', () => {
  const { getByRole } = render(
    <Slider aria-label="Temperature" defaultValue={20} valueLabelFormat={value => <strong>{value}</strong>} />,
    { wrapper: ThemeWrapper }
  );
  expect(getByRole('slider').getAttribute('aria-valuetext')).toBe('20');
});

test('Slider should not add a valuetext without a valueLabelFormat function', () => {
  const { getByRole } = render(<Slider aria-label="Temperature" defaultValue={20} valueLabelFormat="Warm" />, { wrapper: ThemeWrapper });
  expect(getByRole('slider').getAttribute('aria-valuetext')).toBeNull();
});

test('Slider should read out the getAriaValueText it is given instead of valueLabelFormat', () => {
  const { getByRole } = render(
    <Slider
      aria-label="Temperature"
      defaultValue={20}
      valueLabelFormat={value => `${value}°C`}
      getAriaValueText={value => `${value} degrees Celsius`}
    />,
    { wrapper: ThemeWrapper }
  );
  expect(getByRole('slider').getAttribute('aria-valuetext')).toBe('20 degrees Celsius');
});

test('Slider should read out the aria-valuetext it is given instead of valueLabelFormat', () => {
  const { getByRole } = render(
    <Slider aria-label="Temperature" aria-valuetext="Comfortable" defaultValue={20} valueLabelFormat={value => `${value}°C`} />,
    { wrapper: ThemeWrapper }
  );
  expect(getByRole('slider').getAttribute('aria-valuetext')).toBe('Comfortable');
});

test('Slider should show its marks and their labels', () => {
  const { container, getByText } = render(
    <Slider aria-label="Temperature" defaultValue={20} min={10} max={30} marks={[{ value: 10, label: '10°C' }, { value: 30, label: '30°C' }]} />,
    { wrapper: ThemeWrapper }
  );
  expect(container.querySelectorAll('.MuiSlider-mark')).toHaveLength(2);
  expect(getByText('10°C').className).toContain('MuiSlider-markLabel');
  expect(getByText('30°C').className).toContain('MuiSlider-markLabel');
});

test('Slider should use the theme color it is given', () => {
  const { container } = render(<Slider aria-label="Volume" color="alert" />, { wrapper: ThemeWrapper });
  const root = container.firstElementChild as Element;
  expect(root.className).toContain('MuiSlider-colorAlert');
  expect(getComputedStyle(root).color).toBe('rgb(255, 61, 127)');
});

test('Slider should use the primary color by default', () => {
  const { container } = render(<Slider aria-label="Volume" />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(container.firstElementChild as Element).color).toBe('rgb(0, 40, 86)');
});

test('Slider should use the primary color when the theme does not have its color', () => {
  const { container } = render(<Slider aria-label="Volume" color="alert" />);
  expect(container.firstElementChild?.className).toContain('MuiSlider-colorPrimary');
});

test('Slider should use its size', () => {
  const { container } = render(<Slider aria-label="Volume" size="small" />, { wrapper: ThemeWrapper });
  expect(container.firstElementChild?.className).toContain('MuiSlider-sizeSmall');
  expect(getComputedStyle(container.querySelector('.MuiSlider-thumb') as Element).width).toBe('12px');
});

test('Slider should be medium when it has no size', () => {
  const { container } = render(<Slider aria-label="Volume" />, { wrapper: ThemeWrapper });
  expect(container.firstElementChild?.className).toContain('MuiSlider-sizeMedium');
});

test('Slider should be vertical when its orientation is vertical', () => {
  const { container, getByRole } = render(<Slider aria-label="Bass" orientation="vertical" />, { wrapper: ThemeWrapper });
  expect(container.firstElementChild?.className).toContain('MuiSlider-vertical');
  expect(getByRole('slider').getAttribute('aria-orientation')).toBe('vertical');
});

test('Slider should fill in the part of the track that track says', () => {
  const { container, rerender } = render(<Slider aria-label="Volume" track="inverted" />, { wrapper: ThemeWrapper });
  expect(container.firstElementChild?.className).toContain('MuiSlider-trackInverted');
  rerender(<Slider aria-label="Volume" track={false} />);
  expect(container.firstElementChild?.className).toContain('MuiSlider-trackFalse');
});

test('Slider should disable its thumb and grey out when disabled', () => {
  const { container, getByRole } = render(<Slider aria-label="Volume" color="alert" defaultValue={30} disabled />, { wrapper: ThemeWrapper });
  expect(getByRole('slider')).toHaveProperty('disabled', true);
  expect(container.firstElementChild?.className).toContain('Mui-disabled');
  expect(getComputedStyle(container.firstElementChild as Element).color).toBe('rgb(189, 189, 189)');
});

test('Slider should keep the sx it is given', () => {
  const { container } = render(<Slider aria-label="Volume" sx={{ opacity: 0.5 }} />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(container.firstElementChild as Element).opacity).toBe('0.5');
});

test('Slider should keep every style of an sx array', () => {
  const { container } = render(<Slider aria-label="Volume" sx={[{ margin: 2 }, { opacity: 0.5 }]} />, { wrapper: ThemeWrapper });
  const style = getComputedStyle(container.firstElementChild as Element);
  expect(style.margin).toBe('16px');
  expect(style.opacity).toBe('0.5');
});

test('Slider should pass other props on to the Material Slider', () => {
  const { getByRole } = render(<Slider aria-label="Volume" name="volume" defaultValue={30} />, { wrapper: ThemeWrapper });
  expect(getByRole('slider')).toHaveProperty('name', 'volume');
  expect(getByRole('slider')).toHaveProperty('value', '30');
});
