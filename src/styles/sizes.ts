export const BUTTON_SIZES = {
  small: 'small',
  medium: 'medium',
  large: 'large'
} as const;

export type ButtonSize = keyof typeof BUTTON_SIZES;

export const AVATAR_SIZE_OPTIONS = [
  'xxsmall',
  'xsmall',
  'small',
  'medium',
  'large'
] as const;

export type AvatarSize = typeof AVATAR_SIZE_OPTIONS[number];

export const AVATAR_SIZES = new Map<AvatarSize, string>([
  ['xxsmall', '32px'],
  ['xsmall', '48px'],
  ['small', '60px'],
  ['medium', '96px'],
  ['large', '128px']
]);

export const AVATAR_VIEWBOX_SIZES = new Map<AvatarSize, string>([
  ['xxsmall', '0 0 64 64'],
  ['xsmall', '0 0 64 64'],
  ['small', '0 0 64 64'],
  ['medium', '0 0 64 64'],
  ['large', '0 0 64 64']
]);

export const AVATAR_FONT_SIZES = new Map<AvatarSize, string>([
  ['xxsmall', '1rem'],
  ['xsmall', '1.5rem'],
  ['small', '2rem'],
  ['medium', '3rem'],
  ['large', '4rem']
]);

export default {
  BUTTON_SIZES,
  AVATAR_SIZE_OPTIONS,
  AVATAR_SIZES,
  AVATAR_VIEWBOX_SIZES,
  AVATAR_FONT_SIZES
};
