import { useId } from 'react';
import Typography from '@mui/material/Typography';
import preview from '../../../.storybook/preview';
import LinearProgress from './LinearProgress';
import linearProgressNotes from './linearProgressNotes.md';

const COLORS = ['primary', 'secondary', 'success', 'warning', 'alert', 'urgent', 'mediumGrey', 'darkGrey', 'darkGreen', 'darkOrange'] as const;
const SIZES = ['small', 'medium', 'large'] as const;
const VARIANTS = ['determinate', 'buffer', 'indeterminate', 'query'] as const;

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'auto minmax(0, 320px)',
  alignItems: 'center',
  gap: '16px 24px'
};

const meta = preview.meta({
  title: 'Core / LinearProgress',
  component: LinearProgress,
  parameters: {
    docs: { description: { component: linearProgressNotes } }
  },
  argTypes: {
    color: { control: 'select', options: COLORS },
    size: { control: 'select', options: SIZES },
    variant: { control: 'select', options: VARIANTS, table: { defaultValue: { summary: 'determinate with a value, indeterminate without' } } },
    value: { control: { type: 'range', min: 0, max: 100 } },
    valueBuffer: { control: { type: 'range', min: 0, max: 100 } }
  },
  args: {
    color: 'primary',
    size: 'medium',
    value: 60,
    showValue: true
  }
});

export const linearProgress = meta.story({
  render: function LinearProgressStory(args) {
    const labelId = useId();

    return (
      <div style={{ width: 360 }}>
        <Typography id={labelId} variant="body2" color="textPrimary" gutterBottom>Uploading quarterly-report.pdf</Typography>
        <LinearProgress {...args} aria-labelledby={labelId} />
      </div>
    );
  }
});

export const colors = meta.story({
  argTypes: {
    color: { control: false }
  },
  render: args => (
    <div style={gridStyle}>
      {COLORS.flatMap(color => [
        <Typography key={color} id={`color-${color}`} variant="body2" color="textPrimary">{color}</Typography>,
        <LinearProgress key={`${color}-bar`} {...args} color={color} aria-labelledby={`color-${color}`} />
      ])}
    </div>
  )
});

export const sizes = meta.story({
  argTypes: {
    size: { control: false }
  },
  render: args => (
    <div style={gridStyle}>
      {SIZES.flatMap(size => [
        <Typography key={size} id={`size-${size}`} variant="body2" color="textPrimary">{size}</Typography>,
        <LinearProgress key={`${size}-bar`} {...args} size={size} aria-labelledby={`size-${size}`} />
      ])}
    </div>
  )
});

export const variants = meta.story({
  argTypes: {
    variant: { control: false }
  },
  args: {
    valueBuffer: 80,
    showValue: false
  },
  render: args => (
    <div style={gridStyle}>
      {VARIANTS.flatMap(variant => [
        <Typography key={variant} id={`variant-${variant}`} variant="body2" color="textPrimary">{variant}</Typography>,
        <LinearProgress key={`${variant}-bar`} {...args} variant={variant} aria-labelledby={`variant-${variant}`} />
      ])}
    </div>
  )
});
