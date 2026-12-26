import type { ReactNode } from 'react';
import { useTheme } from '@mui/material/styles';
import MuiChip, { type ChipProps as MuiChipProps } from '@mui/material/Chip';

// https://mui.com/components/chips/

interface ChipProps extends Omit<MuiChipProps, 'color'> {
  /** Avatar Element */
  avatar?: MuiChipProps['avatar'];
  /** Class overrides */
  classes?: MuiChipProps['classes'];
  /** Appears to be interactive on Click */
  clickable?: boolean;
  /** Color, primary or secondary */
  color?: 'primary' | 'secondary' | 'warning' | 'lightGrey' | 'mediumGrey' | 'alert' | 'success';
  /** String or Node to be rendered inside component */
  label: ReactNode;
  /** Function to fire when delete is clicked */
  onDelete?: MuiChipProps['onDelete'];
  /** Variant, filled or outlined */
  variant?: 'filled' | 'outlined';
  /** optional override for style */
  style?: MuiChipProps['style'];
}

function Chip({ clickable = true, color = 'primary', ...passedProps }: ChipProps) {
  const theme = useTheme();
  const style = {
    ...passedProps.style
  };
  if (color === 'primary' || color === 'secondary') {
    return <MuiChip {...passedProps} clickable={clickable} style={style} color={color} />;
  }
  style.backgroundColor = theme.palette[color].main;
  return <MuiChip {...passedProps} clickable={clickable} style={style} />;
}

export default Chip;
