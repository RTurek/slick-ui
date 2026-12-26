import MaterialSwitch, { type SwitchProps as MaterialSwitchProps } from '@mui/material/Switch';

// https://mui.com/components/switches

interface SwitchProps extends Omit<MaterialSwitchProps, 'color'> {
  /** id (use for accessibility or nav) */
  id: string;
  /** classes */
  classes?: MaterialSwitchProps['classes'];
  /** On Change Event handler (typically makes an API call and changes the checked value) */
  onChange: NonNullable<MaterialSwitchProps['onChange']>;
  /** Checked sets switch to true or false (right or left) */
  checked: boolean;
  /** Renders a disabled switch element */
  disabled?: boolean;
}

function Switch(props: SwitchProps) {
  return <MaterialSwitch {...props} color="success" />;
}

export default Switch;
