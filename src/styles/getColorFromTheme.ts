import type { Theme } from '@mui/material/styles';

export default function getColorFromTheme(theme: Theme, color?: string) {
  switch (color) {
    case 'textSecondary':
      return theme.palette.text.secondary;
    case 'textPrimary':
      return theme.palette.text.primary;
    case 'primary':
    case 'secondary':
      return theme.palette[color].main;
    case 'contrastPrimary':
      return theme.palette.primary.contrastText;
    case 'contrastSecondary':
      return theme.palette.secondary.contrastText;
    case 'white':
    case 'black':
      return theme.palette.common[color];
    case 'alert':
    case 'warning':
    case 'urgent':
    case 'mediumGrey':
    case 'lightGrey':
    case 'success':
    case 'darkGrey':
    case 'darkOrange':
    case 'darkGreen':
    case 'backgroundColor':
      // Most of these only exist inside of ThemeWrapper
      return (theme.palette[color] ?? theme.palette.primary).main;
    default:
      return color;
  }
}
