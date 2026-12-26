import type { ReactNode } from 'react';
import { useTheme } from '@mui/material/styles';
import MaterialChip, { type ChipProps as MaterialChipProps } from '@mui/material/Chip';
import getColorFromTheme from '../../styles/getColorFromTheme';

// https://mui.com/components/chips/

interface ChipProps extends Omit<MaterialChipProps, 'color'> {
  /** Avatar Element */
  avatar?: MaterialChipProps['avatar'];
  /** Class overrides */
  classes?: MaterialChipProps['classes'];
  /** Appears to be interactive on Click */
  clickable?: boolean;
  /** Color from the theme */
  color?: 'primary' | 'secondary' | 'warning' | 'lightGrey' | 'mediumGrey' | 'alert' | 'success';
  /** String or Node to be rendered inside component */
  label: ReactNode;
  /** Function to fire when delete is clicked */
  onDelete?: MaterialChipProps['onDelete'];
  /** Variant, filled or outlined */
  variant?: 'filled' | 'outlined';
  /** optional override for style */
  style?: MaterialChipProps['style'];
}

function Chip({ clickable = true, color = 'primary', style, ...otherProps }: ChipProps) {
  const theme = useTheme();

  if (color === 'primary' || color === 'secondary') {
    return <MaterialChip {...otherProps} clickable={clickable} color={color} style={style} />;
  }
  return (
    <MaterialChip
      {...otherProps}
      clickable={clickable}
      style={{ ...style, backgroundColor: getColorFromTheme(theme, color) }}
    />
  );
}

export default Chip;
