import { getContrastRatio, useTheme } from '@mui/material/styles';
import { mergeSlotProps } from '@mui/material/utils';
import MaterialTooltip, { type TooltipProps as MaterialTooltipProps } from '@mui/material/Tooltip';
import { COLORS } from '../../styles/colors';
import getColorFromTheme from '../../styles/getColorFromTheme';

// https://mui.com/components/tooltips/

const TOOLTIP_SIZES = {
  small: { fontSize: '0.6875rem', padding: '4px 8px' },
  medium: { fontSize: '0.8125rem', padding: '6px 10px' },
  large: { fontSize: '0.9375rem', padding: '8px 12px' }
};

interface TooltipProps extends Omit<MaterialTooltipProps, 'color'> {
  /** Text or Node shown in the tooltip. Nothing is shown when it is empty */
  title: MaterialTooltipProps['title'];
  /** The element that shows the tooltip on hover, focus or a long touch. It has to be able to hold a ref */
  children: MaterialTooltipProps['children'];
  /** Background color from the theme. The text is white or dark, whichever is easier to read on it */
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'alert' | 'urgent' | 'mediumGrey' | 'darkGrey' | 'darkGreen' | 'darkOrange';
  /** Size of the text and the padding around it */
  size?: keyof typeof TOOLTIP_SIZES;
  /** Side of the element that the tooltip is on. It flips when there is no room */
  placement?: MaterialTooltipProps['placement'];
  /** Shows an arrow that points at the element */
  arrow?: MaterialTooltipProps['arrow'];
  /** Open state, when you control it */
  open?: MaterialTooltipProps['open'];
  /** Fires when it opens, or wants to when you control `open` */
  onOpen?: MaterialTooltipProps['onOpen'];
  /** Fires when it closes, or wants to when you control `open` */
  onClose?: MaterialTooltipProps['onClose'];
  /** Uses the title as the description of the element instead of its name. Use it when the element already has a name */
  describeChild?: MaterialTooltipProps['describeChild'];
  /** Milliseconds to wait before it opens on hover or focus */
  enterDelay?: MaterialTooltipProps['enterDelay'];
}

function Tooltip({
  color = 'primary',
  size = 'medium',
  placement = 'top',
  arrow = true,
  slotProps,
  ...otherProps
}: TooltipProps) {
  const theme = useTheme();
  const backgroundColor = getColorFromTheme(theme, color) ?? theme.palette.primary.main;
  const { white } = theme.palette.common;
  // The theme's own text color is light in a dark theme
  const dark = COLORS.textPrimary;

  return (
    <MaterialTooltip
      {...otherProps}
      placement={placement}
      arrow={arrow}
      slotProps={{
        ...slotProps,
        tooltip: mergeSlotProps(slotProps?.tooltip, {
          sx: {
            backgroundColor,
            color: getContrastRatio(backgroundColor, white) >= getContrastRatio(backgroundColor, dark) ? white : dark,
            // Forced colors take away the background and the shadow, and show this instead
            outline: '1px solid transparent',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgb(0 0 0 / 20%)',
            lineHeight: 1.4,
            // Material UI has its own size for touch screens
            '&:not(.MuiTooltip-touch)': TOOLTIP_SIZES[size]
          }
        }),
        arrow: mergeSlotProps(slotProps?.arrow, { sx: { color: backgroundColor } })
      }}
    />
  );
}

export default Tooltip;
