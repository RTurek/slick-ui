import { useTheme } from '@mui/material/styles';
import { styled } from 'styled-components';
import MaterialLinearProgress, { type LinearProgressProps as MaterialLinearProgressProps } from '@mui/material/LinearProgress';
import MaterialTypography from '@mui/material/Typography';

// https://mui.com/components/progress/

declare module '@mui/material/LinearProgress' {
  interface LinearProgressPropsColorOverrides {
    alert: true;
    urgent: true;
    mediumGrey: true;
    darkGrey: true;
    darkGreen: true;
    darkOrange: true;
  }
}

const HEIGHTS = {
  small: '4px',
  medium: '6px',
  large: '10px'
};

const StyledLinearProgress = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
`;

interface LinearProgressProps extends MaterialLinearProgressProps {
  /** Color from the theme, used for the bar. The track behind it is a lighter shade of it */
  color?: MaterialLinearProgressProps['color'];
  /** Height of the bar */
  size?: keyof typeof HEIGHTS;
  /** determinate and buffer show the value, indeterminate and query keep moving. Defaults to determinate when there is a value, and to indeterminate when there is not */
  variant?: MaterialLinearProgressProps['variant'];
  /** Progress so far, between min and max */
  value?: MaterialLinearProgressProps['value'];
  /** How far the buffer variant has loaded, between value and max */
  valueBuffer?: MaterialLinearProgressProps['valueBuffer'];
  /** Value of an empty bar */
  min?: MaterialLinearProgressProps['min'];
  /** Value of a full bar */
  max?: MaterialLinearProgressProps['max'];
  /** Shows the value as a percentage next to the bar, when it has one */
  showValue?: boolean;
}

function LinearProgress({
  color = 'primary',
  size = 'medium',
  value,
  variant = value === undefined ? 'indeterminate' : 'determinate',
  min = 0,
  max = 100,
  showValue = false,
  sx,
  ...otherProps
}: LinearProgressProps) {
  const theme = useTheme();
  // The extra colors only exist inside of ThemeWrapper
  const themeColor = color === 'inherit' || color in theme.palette ? color : 'primary';
  // Material UI ignores the value, min and max of the other variants, and warns about a min or max
  const hasRange = variant === 'determinate' || variant === 'buffer';
  const hasValue = value !== undefined && hasRange;

  return (
    <StyledLinearProgress>
      <MaterialLinearProgress
        {...otherProps}
        color={themeColor}
        value={value}
        variant={variant}
        min={hasRange ? min : undefined}
        max={hasRange ? max : undefined}
        sx={[
          {
            width: '100%',
            height: HEIGHTS[size],
            borderRadius: HEIGHTS[size],
            '& .MuiLinearProgress-bar': { borderRadius: HEIGHTS[size] },
            // Material UI draws the dots of the buffer variant for a 4px bar
            '& .MuiLinearProgress-dashed': { top: 'calc(50% - 2px)', height: 4 },
            // Material UI only stops these when the theme has motion.reducedMotion
            '@media (prefers-reduced-motion: reduce)': {
              '& .MuiLinearProgress-dashed, & .MuiLinearProgress-bar': { animation: 'none' },
              '&.MuiLinearProgress-indeterminate .MuiLinearProgress-bar1, &.MuiLinearProgress-query .MuiLinearProgress-bar1': { left: '30%', width: '40%' }
            },
            // Forced colors take away every background, which is all that Material UI draws it with
            '@media (forced-colors: active)': {
              outline: '1px solid CanvasText',
              '& .MuiLinearProgress-bar': { backgroundColor: 'CanvasText' },
              '&.MuiLinearProgress-buffer .MuiLinearProgress-bar2': { backgroundColor: 'GrayText' }
            }
          },
          ...(Array.isArray(sx) ? sx : [sx])
        ]}
      />
      {showValue && hasValue && (
        // The progressbar already tells screen readers its value
        <MaterialTypography
          aria-hidden
          component="span"
          variant="body2"
          color={color === 'inherit' ? 'inherit' : 'textPrimary'}
          sx={{ flexShrink: 0, minWidth: '2.5rem', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}
        >
          {`${max > min ? Math.round((value - min) / (max - min) * 100) : 0}%`}
        </MaterialTypography>
      )}
    </StyledLinearProgress>
  );
}

export default LinearProgress;
