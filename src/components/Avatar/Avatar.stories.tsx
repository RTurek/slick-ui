import preview from '../../../.storybook/preview';
import kitten from '../../assets/svg/kitten.svg';
import { AVATAR_SIZE_OPTIONS } from '../../styles/sizes';
import Avatar from './Avatar';
import avatarNotes from './avatarNotes.md';

const meta = preview.meta({
  title: 'Core / Avatar',
  component: Avatar,
  parameters: {
    docs: { description: { component: avatarNotes } }
  },
  argTypes: {
    size: { control: 'select', options: AVATAR_SIZE_OPTIONS }
  },
  args: {
    size: 'small'
  }
});

export const sandbox = meta.story({
  args: {
    firstName: 'Sandbox',
    lastName: 'User',
    imageUrl: kitten
  }
});

export const withImage = meta.story({
  args: {
    firstName: 'Erwin',
    lastName: 'Schrödinger',
    imageUrl: kitten
  }
});

export const withInitials = meta.story({
  args: {
    firstName: 'Erwin',
    lastName: 'Schrödinger'
  }
});

// export const withSeasonalBadge = meta.story({
//   args: {
//     firstName: 'Santa',
//     lastName: 'Claus',
//     imageUrl: 'https://media.bizj.us/view/img/1586581/bloombergphotowillferrellelf*1200xx1388-777-0-354.jpg',
//     size: 'xxsmall'
//   },
//   render: args => (
//     <Badge invisible={false} customBadgeVariant="seasonal-badge-left">
//       <Avatar {...args} />
//     </Badge>
//   )
// });

export const placeholderSvg = meta.story({
  name: 'Placeholder SVG'
});
