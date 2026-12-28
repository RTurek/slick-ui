import { fireEvent, render } from '@testing-library/react';
import FormControl from '@mui/material/FormControl';
import RadioGroup from '@mui/material/RadioGroup';
import Typography from '@mui/material/Typography';
import Radio from './Radio';
import ThemeWrapper from '../../styles/ThemeWrapper';

test('Radio should render', () => {
  const { container } = render(<Radio label="Standard shipping" />, { wrapper: ThemeWrapper });
  expect(container.firstChild).toMatchSnapshot();
});

test('Radio should be picked when its label is clicked', () => {
  const onChange = jest.fn();
  const { getByRole, getByText } = render(<Radio label="Standard shipping" onChange={onChange} />, { wrapper: ThemeWrapper });
  fireEvent.click(getByText('Standard shipping'));
  expect(getByRole('radio')).toHaveProperty('checked', true);
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith(expect.anything(), true);
});

test('Radio should be named by its label', () => {
  const { getByRole } = render(<Radio label="Standard shipping" />, { wrapper: ThemeWrapper });
  expect(getByRole('radio', { name: 'Standard shipping' })).toBeTruthy();
});

test('Radio should put its label where labelPlacement says', () => {
  const { container } = render(<Radio label="Standard shipping" labelPlacement="start" />, { wrapper: ThemeWrapper });
  expect(container.firstElementChild?.className).toContain('MuiFormControlLabel-labelPlacementStart');
});

test('Radio should not keep the label margins without a label', () => {
  const { container } = render(<Radio slotProps={{ input: { 'aria-label': 'Pick row' } }} />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(container.firstElementChild as Element).margin).toBe('0px');
});

test('Radio should be checked when checked is set', () => {
  const { getByRole } = render(<Radio label="Standard shipping" checked onChange={() => {}} />, { wrapper: ThemeWrapper });
  expect(getByRole('radio')).toHaveProperty('checked', true);
});

test('Radio should give its value to its RadioGroup, which checks only the picked one', () => {
  const onChange = jest.fn();
  const { getByRole } = render(
    <RadioGroup name="shipping" defaultValue="standard" onChange={onChange}>
      <Radio value="standard" label="Standard" />
      <Radio value="express" label="Express" />
    </RadioGroup>,
    { wrapper: ThemeWrapper }
  );
  expect(getByRole('radio', { name: 'Standard' })).toHaveProperty('checked', true);
  fireEvent.click(getByRole('radio', { name: 'Express' }));
  expect(onChange).toHaveBeenCalledWith(expect.anything(), 'express');
  expect(getByRole('radio', { name: 'Express' })).toHaveProperty('checked', true);
  expect(getByRole('radio', { name: 'Standard' })).toHaveProperty('checked', false);
  expect(getByRole('radio', { name: 'Express' })).toHaveProperty('name', 'shipping');
});

test('Radio should use the theme color it is given', () => {
  const { container } = render(<Radio label="Standard shipping" color="alert" />, { wrapper: ThemeWrapper });
  expect(container.querySelector('.MuiRadio-root')?.className).toContain('MuiRadio-colorAlert');
});

test('Radio should use the primary color when the theme does not have its color', () => {
  const { container } = render(<Radio label="Standard shipping" color="alert" />);
  expect(container.querySelector('.MuiRadio-root')?.className).toContain('MuiRadio-colorPrimary');
});

test('Radio should use its size', () => {
  const { container } = render(<Radio label="Standard shipping" size="small" />, { wrapper: ThemeWrapper });
  expect(container.querySelector('.MuiRadio-root')?.className).toContain('MuiRadio-sizeSmall');
  expect(container.querySelector('svg')?.getAttribute('class')).toContain('MuiSvgIcon-fontSizeSmall');
});

test('Radio should have a large icon when its size is large', () => {
  const { container } = render(<Radio label="Standard shipping" size="large" />, { wrapper: ThemeWrapper });
  expect(container.querySelector('svg')?.getAttribute('class')).toContain('MuiSvgIcon-fontSizeLarge');
});

test('Radio should disable the button and its label when disabled', () => {
  const { container, getByRole } = render(<Radio label="Standard shipping" disabled />, { wrapper: ThemeWrapper });
  expect(getByRole('radio')).toHaveProperty('disabled', true);
  expect(container.querySelector('.MuiFormControlLabel-label')?.className).toContain('Mui-disabled');
});

test('Radio should take disabled from its FormControl', () => {
  const { getByRole } = render(
    <FormControl disabled>
      <Radio label="Standard shipping" />
    </FormControl>,
    { wrapper: ThemeWrapper }
  );
  expect(getByRole('radio')).toHaveProperty('disabled', true);
});

test('Radio should be required and show an asterisk when required', () => {
  const { getByRole, getByText } = render(<Radio label="Standard shipping" required />, { wrapper: ThemeWrapper });
  expect(getByRole('radio')).toHaveProperty('required', true);
  expect(getByText('*', { exact: false }).getAttribute('aria-hidden')).toBe('true');
});

test('Radio should keep the required asterisk on the line of its label', () => {
  const { getByText } = render(<Radio label={<Typography>Standard shipping</Typography>} required />, { wrapper: ThemeWrapper });
  expect(getComputedStyle(getByText('Standard shipping').parentElement as Element).display).toBe('flex');
  expect(getComputedStyle(getByText('*', { exact: false })).flexShrink).toBe('0');
});
