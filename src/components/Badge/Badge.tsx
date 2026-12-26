import type { CSSProperties } from 'react';
import { rgba } from 'polished';
import MaterialBadge, { type BadgeProps as MaterialBadgeProps } from '@mui/material/Badge';
import { type Theme, useTheme } from '@mui/material/styles';
import { decagramWithBorderEncoded, santaHatEncoded } from '../../assets/encodedSVGs';

interface BadgeProps extends MaterialBadgeProps {
  /** customBadgeVariant of various types */
  customBadgeVariant?: 'alert-right' | 'grey-left' | 'decagram-left' | 'menu-dot' | 'mobile-dot' | 'dot' | 'point-progress' | 'bottom-right' | 'alert-top-right' | 'seasonal-badge-left';
  /** invisible true/false */
  invisible?: boolean;
  /** badgeContent typically a numerical value representing # of notifications, etc. */
  badgeContent?: MaterialBadgeProps['badgeContent'];
  /** max number to show in badge */
  max?: number;
}

function shadow(color: string) {
  return `0 2px 4px 0 ${rgba(color, 0.4)}`;
}

function variantStyle(variant: BadgeProps['customBadgeVariant'], { palette }: Theme): CSSProperties {
  switch (variant) {
    case 'dot':
      return { top: '0.2rem', right: '0.2rem', backgroundColor: palette.alert.main };
    case 'menu-dot':
      return { top: '0.7rem', right: '0.7rem', backgroundColor: palette.alert.main };
    case 'mobile-dot':
      return { top: '0.9rem', right: '35%', backgroundColor: palette.alert.main };
    case 'alert-top-right':
      return { top: '-10px', right: '0.8rem', fontSize: '0.7rem', backgroundColor: palette.alert.main };
    case 'point-progress':
      return {
        top: '-5px',
        right: '50px',
        backgroundColor: palette.secondary.main,
        boxShadow: shadow(palette.secondary.main)
      };
    case 'grey-left':
      return {
        top: '0rem',
        right: '2rem',
        height: '22px',
        width: '22px',
        boxShadow: 'none',
        borderRadius: '50%',
        fontSize: '0.8rem',
        backgroundColor: palette.mediumGrey.main
      };
    case 'decagram-left':
      return {
        top: '0.20rem',
        right: '1.80rem',
        height: '26px',
        width: '27px',
        boxShadow: 'none',
        borderRadius: '50%',
        fontSize: '0.8rem',
        backgroundImage: `url("data:image/svg+xml;base64,${decagramWithBorderEncoded}")`
      };
    case 'seasonal-badge-left':
      return {
        left: '-1.8rem',
        top: '0rem',
        width: '32px',
        height: '28px',
        borderRadius: '0px',
        padding: '0px',
        margin: '0px',
        boxShadow: 'none',
        color: palette.common.black,
        backgroundImage: `url("data:image/svg+xml;base64,${santaHatEncoded}")`
      };
    case 'bottom-right':
      return {
        right: '0',
        bottom: '0',
        top: 'unset !important',
        backgroundColor: palette.warning.main,
        transform: 'scale(1) translateX(50%)'
      };
    default: // alert-right
      return { top: '0.3rem', right: '0', backgroundColor: palette.alert.main };
  }
}

function Badge({ customBadgeVariant = 'alert-right', max = 9, style, ...otherProps }: BadgeProps) {
  const theme = useTheme();

  return (
    <MaterialBadge
      variant={customBadgeVariant.includes('dot') ? 'dot' : 'standard'}
      max={max}
      slotProps={{
        badge: {
          sx: {
            lineHeight: 1,
            boxShadow: shadow(theme.palette.alert.main),
            color: theme.palette.common.white,
            ...variantStyle(customBadgeVariant, theme),
            ...style
          }
        }
      }}
      {...otherProps}
    />
  );
}

export default Badge;
