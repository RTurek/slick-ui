import type { ReactNode } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { COLORS } from './colors';

/** Colors that slick-ui adds to the Material UI palette */
interface CustomColors {
  alert: { main: string };
  urgent: { main: string };
  backgroundColor: { main: string };
  mediumGrey: { main: string };
  lightGrey: { main: string };
  darkGreen: { main: string };
  darkGrey: { main: string };
  darkOrange: { main: string };
}

declare module '@mui/material/styles' {
  interface Palette extends CustomColors {}
  interface PaletteOptions extends CustomColors {}
}

const muiTheme = createTheme({
  typography: {
    // fontFamily: primaryFontFamily,
    h1: {
      letterSpacing: '-1.5px'
    },
    h2: {
      letterSpacing: '-0.5px'
    },
    h3: {
      lineHeight: 1,
      letterSpacing: '0px',
      fontWeight: 300
    },
    h4: {
      fontSize: '1.875rem',
      letterSpacing: '0.25px',
      lineHeight: 1.0667
    },
    h5: {
      letterSpacing: '0px',
      lineHeight: 1.0833
    },
    h6: {
      letterSpacing: '0.15px',
      lineHeight: 1.1
    },
    subtitle1: {
      letterSpacing: '0.15px',
      lineHeight: 1.125
    },
    subtitle2: {
      letterSpacing: '0.1px',
      lineHeight: 1.1428
    },
    body1: {
      letterSpacing: '0.25px',
      lineHeight: 1.25
    },
    body2: {
      letterSpacing: '0.15px',
      lineHeight: 1.28571
    },
    button: {
      fontWeight: 700,
      letterSpacing: '1.25px'
    },
    caption: {
      letterSpacing: '0.2px',
      lineHeight: 1.33333
    },
    overline: {
      fontWeight: 600,
      fontSize: '0.625rem',
      letterSpacing: '1.5px',
      lineHeight: 1.4
    },
    fontWeightLight: 300,
    fontWeightMedium: 600,
    fontWeightRegular: 400
  },
  palette: {
    primary: {
      main: COLORS.primary
    },
    secondary: {
      main: COLORS.secondary,
      contrastText: '#FFF'
    },
    error: {
      main: COLORS.alert
    },
    text: {
      primary: COLORS.textPrimary,
      secondary: COLORS.textSecondary
    },
    alert: {
      main: COLORS.alert
    },
    urgent: {
      main: COLORS.urgent
    },
    success: {
      main: COLORS.success
    },
    warning: {
      main: COLORS.warning
    },
    backgroundColor: {
      main: COLORS.background
    },
    mediumGrey: {
      main: COLORS.mediumGrey
    },
    lightGrey: {
      main: COLORS.lightGrey
    },
    darkGreen: {
      main: COLORS.darkGreen
    },
    darkGrey: {
      main: COLORS.darkGrey
    },
    darkOrange: {
      main: COLORS.darkOrange
    }
  },
  components: {
    MuiTypography: {
      styleOverrides: {
        root: {
          display: 'block'
        }
      }
    },
    MuiButtonBase: {
      defaultProps: {
        TouchRippleProps: {
          style: {
            color: COLORS.lightGrey
          }
        }
      }
    }
  }
});

interface ThemeWrapperProps {
  children?: ReactNode;
}

const ThemeWrapper = (props: ThemeWrapperProps) => (
  <ThemeProvider theme={muiTheme}>
    {props.children}
  </ThemeProvider>
);

export default ThemeWrapper;
