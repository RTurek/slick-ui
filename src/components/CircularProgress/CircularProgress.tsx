import { useTheme } from '@mui/material/styles';
import { styled } from 'styled-components';
import MaterialCircularProgress, { type CircularProgressProps as MaterialCircularProgressProps } from '@mui/material/CircularProgress';
import MaterialTypography from '@mui/material/Typography';

// https://mui.com/components/progress/

declare module '@mui/material/CircularProgress' {
  interface CircularProgressPropsColorOverrides {
    alert: true;
    urgent: true;
    mediumGrey: true;
    darkGrey: true;
    darkGreen: true;
    darkOrange: true;
  }
}

// In rem, so that the circle grows along with the percentage inside it
const SIZES = {
  small: '1.5rem',
  medium: '2.5rem',
  large: '3.5rem'
};

const FONT_SIZES: Record<keyof typeof SIZES, string> = {
  small: '0.5rem',
  medium: '0.6875rem',
  large: '0.875rem'
};

const StyledCircularProgress = styled.span`
  position: relative;
  display: inline-flex;
  width: fit-content;
  height: fit-content;
  vertical-align: middle;
`;

interface CircularProgressProps extends MaterialCircularProgressProps {
  /** Color from the theme, used for the arc. The track behind it is a lighter shade of it */
  color?: MaterialCircularProgressProps['color'];
  /** Width and height of the circle: 24px, 40px or 56px at the default font size */
  size?: keyof typeof SIZES;
  /** Width of the arc, relative to the size of the circle */
  thickness?: MaterialCircularProgressProps['thickness'];
  /** determinate shows the value, indeterminate keeps turning. Defaults to determinate when there is a value, and to indeterminate when there is not */
  variant?: MaterialCircularProgressProps['variant'];
  /** Progress so far, between min and max */
  value?: MaterialCircularProgressProps['value'];
  /** Value of an empty circle */
  min?: MaterialCircularProgressProps['min'];
  /** Value of a full circle */
  max?: MaterialCircularProgressProps['max'];
  /** Shows the track, a faint full circle behind the arc */
  enableTrackSlot?: MaterialCircularProgressProps['enableTrackSlot'];
  /** Keeps the arc of the indeterminate variant the same length while it turns */
  disableShrink?: MaterialCircularProgressProps['disableShrink'];
  /** Shows the value as a percentage in the middle of the circle, when it has one */
  showValue?: boolean;
}

function CircularProgress({
  color = 'primary',
  size = 'medium',
  thickness = 4,
  value,
  variant = value === undefined ? 'indeterminate' : 'determinate',
  min = 0,
  max = 100,
  enableTrackSlot = true,
  showValue = false,
  sx,
  ...otherProps
}: CircularProgressProps) {
  const theme = useTheme();
  // The extra colors only exist inside of ThemeWrapper
  const themeColor = color === 'inherit' || color in theme.palette ? color : 'primary';
  // Material UI ignores the value, min and max of the indeterminate variant, and warns about a min or max
  const isDeterminate = variant === 'determinate';
  const hasValue = value !== undefined && isDeterminate;
  const progress = hasValue && max > min ? (value - min) / (max - min) : 0;
  // How much longer the round ends make the arc. Material UI draws it in a 44px wide viewBox
  const roundEnds = thickness / (Math.PI * (44 - thickness));

  return (
    <StyledCircularProgress>
      <MaterialCircularProgress
        {...otherProps}
        color={themeColor}
        size={SIZES[size]}
        thickness={thickness}
        value={value}
        variant={variant}
        min={isDeterminate ? min : undefined}
        max={isDeterminate ? max : undefined}
        enableTrackSlot={enableTrackSlot}
        sx={[
          {
            // Round ends could draw a dot when there is no progress yet, and would close the circle just before it is done
            '& .MuiCircularProgress-circle': { strokeLinecap: isDeterminate && (progress <= 0 || progress > 1 - roundEnds) ? 'butt' : 'round' },
            // Material UI only stops these when the theme has motion.reducedMotion. Turning is enough to show that it is busy
            '@media (prefers-reduced-motion: reduce)': {
              '& .MuiCircularProgress-circle': { animation: 'none' }
            },
            // The track is too faint to see against a system background. Some system colors are close to each other, so it is thinner too
            '@media (forced-colors: active)': {
              '& .MuiCircularProgress-track': { stroke: 'GrayText', opacity: 1, strokeWidth: thickness / 2 },
              '& .MuiCircularProgress-circle': { stroke: 'CanvasText' }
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
          variant="caption"
          color={color === 'inherit' ? 'inherit' : 'textPrimary'}
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: FONT_SIZES[size],
            letterSpacing: 0,
            fontVariantNumeric: 'tabular-nums'
          }}
        >
          {`${Math.round(progress * 100)}%`}
        </MaterialTypography>
      )}
    </StyledCircularProgress>
  );
}

export default CircularProgress;
