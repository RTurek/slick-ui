import type { ReactNode } from 'react';
import { useTheme } from '@mui/material/styles';
import MaterialCheckbox, { type CheckboxProps as MaterialCheckboxProps } from '@mui/material/Checkbox';
import FormControlLabel, { type FormControlLabelProps } from '@mui/material/FormControlLabel';

// https://mui.com/components/checkboxes/

declare module '@mui/material/Checkbox' {
  interface CheckboxPropsColorOverrides {
    alert: true;
    urgent: true;
    mediumGrey: true;
    darkGrey: true;
    darkGreen: true;
    darkOrange: true;
  }
}

interface CheckboxProps extends MaterialCheckboxProps {
  /** Text or Node shown next to the box. Clicking it toggles the box */
  label?: ReactNode;
  /** Side of the box that the label is on */
  labelPlacement?: FormControlLabelProps['labelPlacement'];
  /** Color from the theme, used when it is checked or indeterminate */
  color?: MaterialCheckboxProps['color'];
  /** Size of the box */
  size?: MaterialCheckboxProps['size'];
  /** Checked state, when you control it */
  checked?: MaterialCheckboxProps['checked'];
  /** Checked state to start with, when you don't control it */
  defaultChecked?: MaterialCheckboxProps['defaultChecked'];
  /** Shows a dash instead of a check, for a box that stands for a partly checked group */
  indeterminate?: MaterialCheckboxProps['indeterminate'];
  /** Fires with the event and the new checked state */
  onChange?: MaterialCheckboxProps['onChange'];
  /** Renders a disabled checkbox and greys out its label */
  disabled?: MaterialCheckboxProps['disabled'];
  /** Marks it as required and adds an asterisk to the label */
  required?: MaterialCheckboxProps['required'];
}

function Checkbox({ label, labelPlacement = 'end', color = 'primary', ...otherProps }: CheckboxProps) {
  const theme = useTheme();
  // The extra colors only exist inside of ThemeWrapper
  const themeColor = color === 'default' || color in theme.palette ? color : 'primary';

  return (
    <FormControlLabel
      label={label}
      labelPlacement={labelPlacement}
      sx={{
        margin: label ? undefined : 0,
        // ThemeWrapper makes Typography a block, which would put the required asterisk on its own line
        '&.Mui-required > div': { display: 'flex' },
        '& .MuiFormControlLabel-asterisk': { flexShrink: 0 }
      }}
      control={<MaterialCheckbox {...otherProps} color={themeColor} />}
    />
  );
}

export default Checkbox;
