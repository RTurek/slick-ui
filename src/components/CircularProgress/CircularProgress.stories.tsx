import { useId } from 'react';
import Typography from '@mui/material/Typography';
import preview from '../../../.storybook/preview';
import CircularProgress from './CircularProgress';
import circularProgressNotes from './circularProgressNotes.md';

const COLORS = ['primary', 'secondary', 'success', 'warning', 'alert', 'urgent', 'mediumGrey', 'darkGrey', 'darkGreen', 'darkOrange'] as const;
const SIZES = ['small', 'medium', 'large'] as const;
const VARIANTS = ['determinate', 'indeterminate'] as const;

const galleryStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
  gap: '24px 32px'
} as const;

const itemStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 8
} as const;

const meta = preview.meta({
  title: 'Core / CircularProgress',
  component: CircularProgress,
  parameters: {
    docs: { description: { component: circularProgressNotes } }
  },
  argTypes: {
    color: { control: 'select', options: COLORS },
    size: { control: 'select', options: SIZES },
    variant: { control: 'select', options: VARIANTS, table: { defaultValue: { summary: 'determinate with a value, indeterminate without' } } },
    value: { control: { type: 'range', min: 0, max: 100 } },
    thickness: { control: { type: 'range', min: 1, max: 10, step: 0.2 } }
  },
  args: {
    color: 'primary',
    size: 'medium',
    value: 60,
    showValue: true
  }
});

export const circularProgress = meta.story({
  render: function CircularProgressStory(args) {
    const labelId = useId();

    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <CircularProgress {...args} aria-labelledby={labelId} />
        <Typography id={labelId} variant="body2" color="textPrimary">Uploading quarterly-report.pdf</Typography>
      </div>
    );
  }
});

export const colors = meta.story({
  argTypes: {
    color: { control: false }
  },
  render: args => (
    <div style={galleryStyle}>
      {COLORS.map(color => (
        <div key={color} style={itemStyle}>
          <CircularProgress {...args} color={color} aria-labelledby={`color-${color}`} />
          <Typography id={`color-${color}`} variant="caption" color="textPrimary">{color}</Typography>
        </div>
      ))}
    </div>
  )
});

export const sizes = meta.story({
  argTypes: {
    size: { control: false }
  },
  render: args => (
    <div style={galleryStyle}>
      {SIZES.map(size => (
        <div key={size} style={itemStyle}>
          <CircularProgress {...args} size={size} aria-labelledby={`size-${size}`} />
          <Typography id={`size-${size}`} variant="caption" color="textPrimary">{size}</Typography>
        </div>
      ))}
    </div>
  )
});

export const variants = meta.story({
  argTypes: {
    variant: { control: false }
  },
  render: args => (
    <div style={galleryStyle}>
      {VARIANTS.map(variant => (
        <div key={variant} style={itemStyle}>
          <CircularProgress {...args} variant={variant} aria-labelledby={`variant-${variant}`} />
          <Typography id={`variant-${variant}`} variant="caption" color="textPrimary">{variant}</Typography>
        </div>
      ))}
    </div>
  )
});
