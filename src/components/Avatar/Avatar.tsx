import { type CSSProperties, type SyntheticEvent, useState } from 'react';
import MaterialAvatar from '@mui/material/Avatar';
import { COLORS } from '../../styles/colors';
import Anonymous from '../../assets/svg/Anonymous';
import { hasFullName, getFirstLetter } from '../../utils/string';
import {
  AVATAR_SIZES,
  AVATAR_VIEWBOX_SIZES,
  AVATAR_FONT_SIZES,
  type AvatarSize
} from '../../styles/sizes';

// TODO: Add a border with a few color variants

interface AvatarProps {
  /** url of avatar image */
  imageUrl?: string;
  /** first name */
  firstName?: string;
  /** last name */
  lastName?: string;
  /** size options */
  size?: AvatarSize;
  /** custom margin */
  margin?: string;
  /** show initials as default if image doesn't exist  */
  defaultToInitials?: boolean;
  /** onError function */
  onError?: (e: SyntheticEvent) => void;
  /** optional override for style */
  style?: CSSProperties;
}

function Avatar({
  imageUrl,
  firstName,
  lastName,
  size = 'small',
  margin = 'auto',
  defaultToInitials = true,
  onError = () => {},
  style
}: AvatarProps) {
  const [failedUrl, setFailedUrl] = useState<string>();

  const handleError = (e: SyntheticEvent) => {
    onError(e);
    setFailedUrl(imageUrl);
  };

  /* If there is an image URL, show the image.
   * If there is an error with the image, show the initials
   * If there are no initials (no first name OR no last name) show the default svg */
  const showImage = imageUrl && imageUrl !== failedUrl;
  const showInitials = defaultToInitials && hasFullName(firstName, lastName);

  const height = AVATAR_SIZES.get(size);
  const width = height;

  if (!showImage && !showInitials) {
    return (
      <Anonymous
        fill={COLORS.primary}
        height={height}
        width={width}
        viewBox={AVATAR_VIEWBOX_SIZES.get(size)}
      />
    );
  }

  return (
    <MaterialAvatar
      className="react-css"
      alt="-"
      src={showImage ? imageUrl : undefined}
      slotProps={{
        img: { height, width, onError: handleError }
      }}
      sx={{
        color: COLORS.white,
        backgroundColor: COLORS.primary,
        fontSize: AVATAR_FONT_SIZES.get(size),
        height,
        width,
        margin
      }}
      style={style}
    >
      {showInitials && `${getFirstLetter(firstName)}${getFirstLetter(lastName)}`}
    </MaterialAvatar>
  );
}

export default Avatar;
