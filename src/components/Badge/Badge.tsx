import MaterialBadge, { BadgeProps as MaterialBadgeProps } from '@material-ui/core/Badge';
import { Theme, useTheme, withStyles } from '@material-ui/core/styles';
import { CSSProperties } from '@material-ui/core/styles/withStyles';
import hexToRgba from '../../utils/hexToRgba';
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

type VariantBadgeProps = BadgeProps & { classes: { badge: string } };

function buildStyle(props: BadgeProps & { theme: Theme }) {
  const style: CSSProperties = {
    lineHeight: 1,
    boxShadow: `0 2px 4px 0 ${hexToRgba(props.theme.palette.alert.main, 0.4)}`,
    color: props.theme.palette.common.white
  };

  if (props.customBadgeVariant === 'dot') {
    style.top = '0.2rem';
    style.right = '0.2rem';
    style.backgroundColor = props.theme.palette.alert.main;
  } else if (props.customBadgeVariant === 'menu-dot') {
    style.top = '0.7rem';
    style.right = '0.7rem';
    style.backgroundColor = props.theme.palette.alert.main;
  } else if (props.customBadgeVariant === 'mobile-dot') {
    style.top = '0.9rem';
    style.right = '35%';
    style.backgroundColor = props.theme.palette.alert.main;
  } else if (props.customBadgeVariant === 'alert-right') {
    style.top = '0.3rem';
    style.right = '0';
    style.backgroundColor = props.theme.palette.alert.main;
  } else if (props.customBadgeVariant === 'alert-top-right') {
    style.top = '-10px';
    style.right = '0.8rem';
    style.fontSize = '0.7rem';
    style.backgroundColor = props.theme.palette.alert.main;
  } else if (props.customBadgeVariant === 'point-progress') {
    style.top = '-5px';
    style.right = '50px';
    style.backgroundColor = props.theme.palette.secondary.main;
    style.boxShadow = `0 2px 4px 0 ${hexToRgba(props.theme.palette.secondary.main, 0.4)}`;
  } else if (props.customBadgeVariant === 'grey-left') {
    style.top = '0rem';
    style.right = '2rem';
    style.height = '22px';
    style.width = '22px';
    style.boxShadow = 'none';
    style.borderRadius = '50%';
    style.fontSize = '0.8rem';
    style.backgroundColor = props.theme.palette.mediumGrey.main;
  } else if (props.customBadgeVariant === 'decagram-left') {
    style.top = '0.20rem';
    style.right = '1.80rem';
    style.height = '26px';
    style.width = '27px';
    style.boxShadow = 'none';
    style.borderRadius = '50%';
    style.fontSize = '0.8rem';
    style.backgroundImage = `url("data:image/svg+xml;base64,${decagramWithBorderEncoded}")`;
  } else if (props.customBadgeVariant === 'seasonal-badge-left') {
    style.left = '-1.8rem';
    style.top = '0rem';
    style.width = '32px';
    style.height = '28px';
    style.borderRadius = '0px';
    style.padding = '0px';
    style.margin = '0px';
    style.boxShadow = 'none';
    style.color = props.theme.palette.common.black;
    style.backgroundImage = `url("data:image/svg+xml;base64,${santaHatEncoded}")`;
  } else if (props.customBadgeVariant === 'bottom-right') {
    style.right = '0';
    style.bottom = '0';
    style.top = 'unset !important';
    style.backgroundColor = props.theme.palette.warning.main;
    style.transform = 'scale(1) translateX(50%)';
  }

  return {
    ...style,
    ...props.style
  } as CSSProperties;
}

function Badge({ customBadgeVariant = 'alert-right', max = 9, ...otherProps }: BadgeProps) {
  const props = { ...otherProps, customBadgeVariant, max };
  const styles = {
    badge: buildStyle({
      ...props,
      theme: useTheme()
    })
  };

  const VariantBadge = withStyles(styles)((variantProps: VariantBadgeProps) => {
    const {
      classes,
      children,
      style,
      customBadgeVariant: badgeVariant,
      ...badgeProps
    } = variantProps;

    return (
      <MaterialBadge
        variant={badgeVariant?.includes('dot') ? 'dot' : 'standard'}
        classes={{
          badge: classes.badge
        }}
        {...badgeProps}
      >
        {children}
      </MaterialBadge>
    );
  });

  return (
    <VariantBadge {...props} />
  );
}

export default Badge;
