import MaterialTypography, { type TypographyProps as MaterialTypographyProps } from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import getColorFromTheme from '../../styles/getColorFromTheme';

interface TypographyProps extends Omit<MaterialTypographyProps, 'color'> {
  /** color from the theme */
  color?: 'inherit' | 'primary' | 'secondary' | 'textPrimary' | 'textSecondary' | 'error' | 'success' | 'alert' | 'urgent' | 'warning' | 'lightGrey' | 'mediumGrey' | 'contrastPrimary' | 'contrastSecondary';
}

function Typography({ color = 'textPrimary', style, ...otherProps }: TypographyProps) {
  const theme = useTheme();

  // Material UI finds every other color in the theme by itself
  if (color === 'contrastPrimary' || color === 'contrastSecondary') {
    return <MaterialTypography {...otherProps} style={{ ...style, color: getColorFromTheme(theme, color) }} />;
  }
  return <MaterialTypography {...otherProps} color={color} style={style} />;
}

export default Typography;
