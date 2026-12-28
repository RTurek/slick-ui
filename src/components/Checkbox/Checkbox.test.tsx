import { fireEvent, render } from '@testing-library/react';
import FormControl from '@mui/material/FormControl';
import Typography from '@mui/material/Typography';
import Checkbox from './Checkbox';
import ThemeWrapper from '../../styles/ThemeWrapper';

test('Checkbox should render', () => {
  const { container } = render(<Checkbox label="Remember me" />, { wrapper: ThemeWrapper });
  expect(container.firstChild).toMatchSnapshot();
});

test('Checkbox should toggle when its label is clicked', () => {
  const onChange = jest.fn();
  const { getByRole, getByText } = render(<Checkbox label="Remember me" onChange={onChange} />, { wrapper: ThemeWrapper });
  fireEvent.click(getByText('Remember me'));
  expect(getByRole('checkbox')).toHaveProperty('checked', true);
  expect(onChange).toHaveBeenCalledWith(expect.anything(), true);
  fireEvent.click(getByRole('checkbox'));
  expect(getByRole('checkbox')).toHaveProperty('checked', false);
  expect(onChange).toHaveBeenLastCalledWith(expect.anything(), false);
});

test('Checkbox should be named by its label', () => {
  const { getByRole } = render(<Checkbox label="Remember me" />, { wrapper: ThemeWrapper });
  expect(getByRole('checkbox', { name: 'Remember me' })).toBeTruthy();
});

test('Checkbox should put its label where labelPlacement says', () => {
  const { container } = render(<Checkbox label="Remember me" labelPlacement="start" />, { wrapper: ThemeWrapper });
  expect(container.firstElementChild?.className).toContain('MuiFormControlLabel-labelPlacementStart');
});

test('Checkbox should not keep the label margins without a label', () => {
  const { container } = render(<Checkbox slotProps={{ input: { 'aria-label': 'Select row' } }} />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(container.firstElementChild as Element).margin).toBe('0px');
});

test('Checkbox should be checked when checked is set', () => {
  const { getByRole } = render(<Checkbox label="Remember me" checked onChange={() => {}} />, { wrapper: ThemeWrapper });
  expect(getByRole('checkbox')).toHaveProperty('checked', true);
});

test('Checkbox should start checked when defaultChecked is set', () => {
  const { getByRole } = render(<Checkbox label="Remember me" defaultChecked />, { wrapper: ThemeWrapper });
  expect(getByRole('checkbox')).toHaveProperty('checked', true);
});

test('Checkbox should be indeterminate when indeterminate is set', () => {
  const { getByRole } = render(<Checkbox label="Select all" indeterminate />, { wrapper: ThemeWrapper });
  expect(getByRole('checkbox')).toHaveProperty('indeterminate', true);
});

test('Checkbox should use the theme color it is given', () => {
  const { container } = render(<Checkbox label="Remember me" color="alert" />, { wrapper: ThemeWrapper });
  expect(container.querySelector('.MuiCheckbox-root')?.className).toContain('MuiCheckbox-colorAlert');
});

test('Checkbox should use the primary color when the theme does not have its color', () => {
  const { container } = render(<Checkbox label="Remember me" color="alert" />);
  expect(container.querySelector('.MuiCheckbox-root')?.className).toContain('MuiCheckbox-colorPrimary');
});

test('Checkbox should use its size', () => {
  const { container } = render(<Checkbox label="Remember me" size="small" />, { wrapper: ThemeWrapper });
  expect(container.querySelector('.MuiCheckbox-root')?.className).toContain('MuiCheckbox-sizeSmall');
});

test('Checkbox should disable the box and its label when disabled', () => {
  const { container, getByRole } = render(<Checkbox label="Remember me" disabled />, { wrapper: ThemeWrapper });
  expect(getByRole('checkbox')).toHaveProperty('disabled', true);
  expect(container.querySelector('.MuiFormControlLabel-label')?.className).toContain('Mui-disabled');
});

test('Checkbox should take disabled from its FormControl', () => {
  const { getByRole } = render(
    <FormControl disabled>
      <Checkbox label="Remember me" />
    </FormControl>,
    { wrapper: ThemeWrapper }
  );
  expect(getByRole('checkbox')).toHaveProperty('disabled', true);
});

test('Checkbox should be required and show an asterisk when required', () => {
  const { getByRole, getByText } = render(<Checkbox label="I accept the terms" required />, { wrapper: ThemeWrapper });
  expect(getByRole('checkbox')).toHaveProperty('required', true);
  expect(getByText('*', { exact: false }).getAttribute('aria-hidden')).toBe('true');
});

test('Checkbox should keep the required asterisk on the line of its label', () => {
  const { getByText } = render(<Checkbox label={<Typography>I accept the terms</Typography>} required />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getByText('I accept the terms').parentElement as Element).display).toBe('flex');
  expect(getComputedStyle(getByText('*', { exact: false })).flexShrink).toBe('0');
});
