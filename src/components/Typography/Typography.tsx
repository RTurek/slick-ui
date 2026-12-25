import MaterialTypography, { TypographyProps as MaterialTypographyProps } from '@material-ui/core/Typography';
import { useTheme } from '@material-ui/core/styles';

interface TypographyProps extends Omit<MaterialTypographyProps, 'color'> {
  /** color from the theme */
  color?: MaterialTypographyProps['color'] | 'success' | 'alert' | 'urgent' | 'warning' | 'lightGrey' | 'mediumGrey' | 'contrastPrimary' | 'contrastSecondary';
}

const Typography = ({ color = 'textPrimary', ...otherProps }: TypographyProps) => {
  const theme = useTheme();
  const style = {
    ...otherProps.style
  };
  switch (color) {
    case 'success':
    case 'alert':
    case 'urgent':
    case 'warning':
    case 'lightGrey':
    case 'mediumGrey':
      style.color = theme.palette[color].main;
      break;
    case 'contrastPrimary':
      style.color = theme.palette.primary.contrastText;
      break;
    case 'contrastSecondary':
      style.color = theme.palette.secondary.contrastText;
      break;
    default:
      return <MaterialTypography {...otherProps} color={color} />;
  }
  return <MaterialTypography {...otherProps} style={style} />;
};

export default Typography;
