import type { ReactNode } from 'react';
import { useTheme } from '@mui/material/styles';
import MaterialRadio, { type RadioProps as MaterialRadioProps } from '@mui/material/Radio';
import FormControlLabel, { type FormControlLabelProps } from '@mui/material/FormControlLabel';

// https://mui.com/components/radio-buttons/

declare module '@mui/material/Radio' {
  interface RadioPropsColorOverrides {
    alert: true;
    urgent: true;
    mediumGrey: true;
    darkGrey: true;
    darkGreen: true;
    darkOrange: true;
  }
  // Material Radio passes its size on to the icon, which already has a large size
  interface RadioPropsSizeOverrides {
    large: true;
  }
}

interface RadioProps extends MaterialRadioProps {
  /** Text or Node shown next to the button. Clicking it picks the button */
  label?: ReactNode;
  /** Side of the button that the label is on */
  labelPlacement?: FormControlLabelProps['labelPlacement'];
  /** Value that a RadioGroup gets when this button is picked */
  value?: MaterialRadioProps['value'];
  /** Color from the theme, used when it is checked */
  color?: MaterialRadioProps['color'];
  /** Size of the button */
  size?: MaterialRadioProps['size'];
  /** Checked state, when you control it. Inside a RadioGroup, it comes from the group's value */
  checked?: MaterialRadioProps['checked'];
  /** Fires with the event and true when it gets picked */
  onChange?: MaterialRadioProps['onChange'];
  /** Renders a disabled button and greys out its label */
  disabled?: MaterialRadioProps['disabled'];
  /** Marks it as required and adds an asterisk to the label */
  required?: MaterialRadioProps['required'];
}

function Radio({ label, labelPlacement = 'end', color = 'primary', ...otherProps }: RadioProps) {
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
      control={<MaterialRadio {...otherProps} color={themeColor} />}
    />
  );
}

export default Radio;
