import { ComponentType, CSSProperties, PureComponent, SyntheticEvent } from 'react';
import MaterialAvatar from '@material-ui/core/Avatar';
import { withStyles } from '@material-ui/core/styles';
import { COLORS } from '../../styles/colors';
import Anonymous from '../../assets/svg/Anonymous';
import { hasFullName, getFirstLetter } from '../../utils/string';
import {
  AVATAR_SIZES,
  AVATAR_VIEWBOX_SIZES,
  AVATAR_FONT_SIZES,
  AvatarSize
} from '../../styles/sizes';

// TODO: Add a border with a few color variants
// TODO: refactor to be a functional component

interface AvatarProps {
  /** url of avatar image */
  imageUrl?: string;
  /** first name */
  firstName?: string;
  /** last name */
  lastName?: string;
  /** size options */
  size: AvatarSize;
  /** custom margin */
  margin?: string;
  /** show initials as default if image doesn't exist  */
  defaultToInitials?: boolean;
  /** onError function */
  onError: (e: SyntheticEvent) => void;
  /** optional override for style */
  style?: CSSProperties;
}

type StyledAvatarProps = AvatarProps & { classes: { root: string } };

function buildStyle(props: AvatarProps) {
  const backgroundColor = COLORS.primary;
  const textColor = COLORS.white;
  const style = {
    color: textColor,
    height: `${AVATAR_SIZES.get(props.size)}`,
    width: `${AVATAR_SIZES.get(props.size)}`,
    margin: props.margin ? props.margin : 'auto',
    fontSize: `${AVATAR_FONT_SIZES.get(props.size)}`,
    backgroundColor
  };
  return style;
}

class Avatar extends PureComponent<AvatarProps, { error: boolean }> {
  static defaultProps = {
    size: 'small',
    margin: 'auto',
    defaultToInitials: true,
    onError: () => {}
  };

  MaterialAvatar!: ComponentType<AvatarProps>;

  state = {
    error: false
  };

  styles = () => ({ root: buildStyle(this.props) });

  handleError = (e: SyntheticEvent) => {
    this.props.onError(e);
    this.setState({ error: true });
  };

  buildAvatar = () => {
    /* If there is an image URL, show the image.
     * If there is an error with the image, show the initials
     * If there are no initials (no first name OR no last name) show the default svg */
    const hasNoImageOrImageHasError = (!this.props.imageUrl || this.state.error) === true;
    const showImageAvatar = (this.props.imageUrl && !this.state.error) === true;
    const showInitialsAvatar =
      this.props.defaultToInitials &&
      hasNoImageOrImageHasError &&
      hasFullName(this.props.firstName, this.props.lastName);

    if (showImageAvatar) {
      const altInitials = '-';
      this.MaterialAvatar = withStyles(this.styles)((props: StyledAvatarProps) => {
        const { classes } = props;
        const height = AVATAR_SIZES.get(props.size);
        const width = height;
        return (
          <MaterialAvatar
            className="react-css"
            classes={{
              root: classes.root
            }}
            imgProps={{
              height,
              width
            }}
            onError={this.handleError}
            alt={altInitials}
            src={props.imageUrl}
            style={props.style}
          />
        );
      });
    } else if (showInitialsAvatar) {
      this.MaterialAvatar = withStyles(this.styles)((props: StyledAvatarProps) => {
        const { classes } = props;
        const initials = `${getFirstLetter(this.props.firstName)}${getFirstLetter(this.props.lastName)}`;
        return (
          <MaterialAvatar
            className="react-css"
            classes={{
              root: classes.root
            }}
            imgProps={{
              height: AVATAR_SIZES.get(props.size),
              width: AVATAR_SIZES.get(props.size)
            }}
            alt=""
            style={props.style}
          >
            {initials}
          </MaterialAvatar>
        );
      });
    } else {
      this.MaterialAvatar = withStyles(this.styles)((props: StyledAvatarProps) => (
        <Anonymous
          fill={COLORS.primary}
          height={AVATAR_SIZES.get(props.size)}
          width={AVATAR_SIZES.get(props.size)}
          viewBox={AVATAR_VIEWBOX_SIZES.get(props.size)}
        />
      ));
    }
  };

  render() {
    this.buildAvatar();
    return <this.MaterialAvatar {...this.props} />;
  }
}

export default Avatar;
