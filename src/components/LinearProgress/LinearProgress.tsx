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
  /** Shows the value as a percentage next to the bar, when it has one */
  showValue?: boolean;
}

function LinearProgress({
  color = 'primary',
  size = 'medium',
  value,
  variant = value === undefined ? 'indeterminate' : 'determinate',
  showValue = false,
  sx,
  ...otherProps
}: LinearProgressProps) {
  const theme = useTheme();
  // The extra colors only exist inside of ThemeWrapper
  const themeColor = color === 'inherit' || color in theme.palette ? color : 'primary';
  // Material UI ignores the value of the other variants
  const hasValue = value !== undefined && (variant === 'determinate' || variant === 'buffer');
  // Material UI's defaults. Passing them on would make it warn for the variants without a value
  const { min = 0, max = 100 } = otherProps;

  return (
    <StyledLinearProgress>
      <MaterialLinearProgress
        {...otherProps}
        color={themeColor}
        value={value}
        variant={variant}
        sx={[
          {
            flexGrow: 1,
            height: HEIGHTS[size],
            borderRadius: HEIGHTS[size],
            '& .MuiLinearProgress-bar': { borderRadius: HEIGHTS[size] }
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
          color="textPrimary"
          sx={{ minWidth: '2.5rem', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}
        >
          {`${Math.round((value - min) / (max - min) * 100)}%`}
        </MaterialTypography>
      )}
    </StyledLinearProgress>
  );
}

export default LinearProgress;
