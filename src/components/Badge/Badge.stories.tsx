import AccountCircle from '@mui/icons-material/AccountCircle';
import preview from '../../../.storybook/preview';
import Badge from './Badge';
import badgeNotes from './badgeNotes.md';

const meta = preview.meta({
  title: 'Core / Badge',
  component: Badge,
  parameters: {
    docs: { description: { component: badgeNotes } }
  },
  args: {
    invisible: false
  },
  render: args => (
    <Badge {...args}>
      <AccountCircle fontSize="large" />
    </Badge>
  )
});

export const alertRight = meta.story({
  args: { badgeContent: 1, customBadgeVariant: 'alert-right' }
});

export const alertText = meta.story({
  args: { badgeContent: 'NEW', customBadgeVariant: 'alert-right' }
});

export const alertDot = meta.story({
  args: { customBadgeVariant: 'dot' }
});

export const greyLeft = meta.story({
  args: { badgeContent: 3, customBadgeVariant: 'grey-left' }
});

export const decagramLeft = meta.story({
  args: { badgeContent: 3, customBadgeVariant: 'decagram-left' }
});

export const seasonalBadgeLeft = meta.story({
  args: { badgeContent: 3, customBadgeVariant: 'seasonal-badge-left' }
});

export const bottomRight = meta.story({
  args: { badgeContent: 3, customBadgeVariant: 'bottom-right' }
});
