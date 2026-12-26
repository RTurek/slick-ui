import MuiSwitch, { type SwitchProps as MuiSwitchProps } from '@mui/material/Switch';

// https://mui.com/components/switches

interface SwitchProps extends MuiSwitchProps {
  /** id (use for accessibility or nav) */
  id: string;
  /** classes */
  classes?: MuiSwitchProps['classes'];
  /** On Change Event handler (typically makes an API call and changes the checked value) */
  onChange: NonNullable<MuiSwitchProps['onChange']>;
  /** Checked sets switch to true or false (right or left) */
  checked: boolean;
  /** Renders a disabled switch element */
  disabled?: boolean;
}

function Switch(props: SwitchProps) {
  return <MuiSwitch {...props} color="success" />;
}

export default Switch;
