import { useTheme } from '@mui/material/styles';
import MaterialDivider, { type DividerProps as MaterialDividerProps } from '@mui/material/Divider';
import getColorFromTheme from '../../styles/getColorFromTheme';

// https://mui.com/components/dividers/

interface DividerProps extends Omit<MaterialDividerProps, 'color'> {
  /** Text or Node shown in the middle of the line, such as "OR" */
  children?: MaterialDividerProps['children'];
  /** Color of the line, from the theme */
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'alert' | 'urgent' | 'lightGrey' | 'mediumGrey' | 'darkGrey' | 'darkGreen' | 'darkOrange';
  /** Thickness of the line in pixels */
  thickness?: number;
  /** Horizontal line across, or vertical line between items in a row */
  orientation?: MaterialDividerProps['orientation'];
  /** fullWidth, inset (indented on the left, as for a list with icons) or middle (indented on both ends) */
  variant?: MaterialDividerProps['variant'];
  /** Where the children sit on a horizontal line */
  textAlign?: MaterialDividerProps['textAlign'];
  /** Stretches a vertical line to the height of its flex row. Without it, it has no height there */
  flexItem?: MaterialDividerProps['flexItem'];
  /** The system prop for extra styles */
  sx?: MaterialDividerProps['sx'];
}

function Divider({
  color = 'lightGrey',
  thickness = 1,
  orientation = 'horizontal',
  children,
  sx,
  ...otherProps
}: DividerProps) {
  const theme = useTheme();
  // Most of the colors only exist inside of ThemeWrapper
  const lineColor = color in theme.palette ? getColorFromTheme(theme, color) : theme.palette.divider;
  const width = `${thickness}px`;
  const vertical = orientation === 'vertical';
  // With children, Material UI draws the line on both sides of them
  const lineSx = children
    ? { '&::before, &::after': vertical ? { borderLeftColor: lineColor, borderLeftWidth: width } : { borderTopColor: lineColor, borderTopWidth: width } }
    : { borderColor: lineColor, [vertical ? 'borderRightWidth' : 'borderBottomWidth']: width };

  return (
    <MaterialDivider
      component="div"
      // A separator hides what is inside it from screen readers
      role={children ? 'presentation' : undefined}
      {...otherProps}
      orientation={orientation}
      sx={[lineSx, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      {children}
    </MaterialDivider>
  );
}

export default Divider;
