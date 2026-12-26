export const BUTTON_SIZES = {
  small: 'small',
  medium: 'medium',
  large: 'large'
} as const;

export type ButtonSize = keyof typeof BUTTON_SIZES;

export const AVATAR_SIZES = {
  xxsmall: '32px',
  xsmall: '48px',
  small: '60px',
  medium: '96px',
  large: '128px'
};

export type AvatarSize = keyof typeof AVATAR_SIZES;

export const AVATAR_FONT_SIZES: Record<AvatarSize, string> = {
  xxsmall: '1rem',
  xsmall: '1.5rem',
  small: '2rem',
  medium: '3rem',
  large: '4rem'
};
