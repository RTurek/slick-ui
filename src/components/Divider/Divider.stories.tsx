import Typography from '@mui/material/Typography';
import preview from '../../../.storybook/preview';
import { COLORS as THEME_COLORS } from '../../styles/colors';
import Divider from './Divider';
import dividerNotes from './dividerNotes.md';

const COLORS = ['lightGrey', 'mediumGrey', 'darkGrey', 'primary', 'secondary', 'success', 'warning', 'alert', 'urgent', 'darkGreen', 'darkOrange'] as const;
const THICKNESSES = [1, 2, 4] as const;

const meta = preview.meta({
  title: 'Core / Divider',
  component: Divider,
  parameters: {
    docs: { description: { component: dividerNotes } }
  },
  argTypes: {
    color: { control: 'select', options: COLORS },
    thickness: { control: { type: 'number', min: 1, max: 8 } },
    variant: { control: 'select', options: ['fullWidth', 'inset', 'middle'] },
    textAlign: { control: 'select', options: ['left', 'center', 'right'] },
    children: { control: 'text' }
  },
  args: {
    color: 'lightGrey',
    thickness: 1,
    variant: 'fullWidth',
    textAlign: 'center'
  }
});

export const divider = meta.story({
  argTypes: {
    orientation: { control: false },
    flexItem: { control: false }
  },
  render: args => (
    <div style={{ width: '360px' }}>
      <Typography variant="h6">Order #1042</Typography>
      <Typography variant="body2" color="textSecondary">Placed on March 3</Typography>
      <Divider {...args} sx={{ my: 2 }} />
      <Typography variant="body1">2 items, shipped to Chicago</Typography>
    </div>
  )
});

export const withText = meta.story({
  args: { children: 'OR' },
  argTypes: {
    orientation: { control: false },
    flexItem: { control: false }
  },
  render: args => (
    <div style={{ width: '360px' }}>
      <Typography variant="body1">Sign in with your email</Typography>
      <Divider {...args} sx={{ my: 2 }} />
      <Typography variant="body1">Sign in with Google</Typography>
    </div>
  )
});

export const vertical = meta.story({
  args: { orientation: 'vertical', flexItem: true },
  argTypes: {
    textAlign: { control: false },
    children: { control: false }
  },
  render: args => (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <Typography variant="body2">Home</Typography>
      <Divider {...args} />
      <Typography variant="body2">Orders</Typography>
      <Divider {...args} />
      <Typography variant="body2">Settings</Typography>
    </div>
  )
});

export const colors = meta.story({
  argTypes: {
    color: { control: false }
  },
  render: args => (
    <div style={{ width: '360px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {COLORS.map(color => (
        <Divider key={color} {...args} color={color}>{color}</Divider>
      ))}
    </div>
  )
});

export const thicknesses = meta.story({
  argTypes: {
    thickness: { control: false }
  },
  render: args => (
    <div style={{ width: '360px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {THICKNESSES.map(thickness => (
        <Divider key={thickness} {...args} thickness={thickness}>{`${thickness}px`}</Divider>
      ))}
    </div>
  )
});

export const variants = meta.story({
  argTypes: {
    variant: { control: false }
  },
  render: args => (
    <div style={{ width: '360px', border: `1px solid ${THEME_COLORS.lightGrey}`, borderRadius: '8px', padding: '16px 0' }}>
      {(['fullWidth', 'inset', 'middle'] as const).map(variant => (
        <div key={variant}>
          <Typography variant="body2" sx={{ px: 2, py: 1 }}>{variant}</Typography>
          <Divider {...args} variant={variant} />
        </div>
      ))}
    </div>
  )
});
