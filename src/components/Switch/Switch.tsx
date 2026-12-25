import { Fragment } from 'react';
import { makeStyles, useTheme } from '@material-ui/core/styles';
import MuiSwitch, { SwitchProps as MuiSwitchProps } from '@material-ui/core/Switch';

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
  const { onChange, checked, disabled, ...otherProps } = props;

  const theme = useTheme();

  const useStyles = makeStyles({
    switchBase: {
      '&$checked': {
        color: theme?.palette?.success?.main
      },
      '&$checked + $track': {
        backgroundColor: theme?.palette?.success?.main
      }
    },
    checked: {},
    track: {}
  });

  const classes = useStyles(props);

  return (
    <Fragment>
      {!disabled &&
        <MuiSwitch
          {...otherProps}
          classes={classes}
          onChange={onChange}
          checked={checked}
        />
      }
      {disabled &&
        <MuiSwitch
          {...otherProps}
          classes={classes}
          checked={checked}
          disabled
        />
      }
    </Fragment>
  );
}

export default Switch;
