// Theme Colors

export const COLORS = {
  textPrimary: '#0A1637',
  textSecondary: '#7E8E9F',

  primary: '#002856',
  secondary: '#00A0DF',

  alert: '#FF3D7F',
  urgent: '#FBC423',
  success: '#27B55A',
  warning: '#FB8B23',
  background: '#F2F4F6',
  lightGrey: '#C1CDD9',
  mediumGrey: '#7E8E9F',
  darkGrey: '#5f6b78',
  darkGreen: '#83C91F',
  darkOrange: '#f06000',

  binary: '#FFFFFF',
  white: '#F4F4F4',
  gray: '#929292',
  green: '#6CBF8B',
  blue: '#127CC3',
  orange: '#E89C30'
};

export const BUTTON_COLORS = [
  'inherit',
  'default',
  'primary',
  'secondary',
  'textPrimary',
  'textSecondary',
  'alert',
  'success',
  'warning',
  'backgroundColor',
  'mediumGrey',
  'lightGrey'
] as const;

export const BUTTON_TEXT_COLORS = [
  ...BUTTON_COLORS,
  'contrastPrimary',
  'contrastSecondary',
  'white',
  'black'
] as const;

export default {
  COLORS,
  BUTTON_COLORS,
  BUTTON_TEXT_COLORS
};
