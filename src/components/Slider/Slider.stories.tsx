import { useId, useState } from 'react';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import Typography from '@mui/material/Typography';
import preview from '../../../.storybook/preview';
import Slider from './Slider';
import sliderNotes from './sliderNotes.md';

const COLORS = ['primary', 'secondary', 'success', 'warning', 'alert', 'urgent', 'mediumGrey', 'darkGrey', 'darkGreen', 'darkOrange'] as const;
const SIZES = ['small', 'medium'] as const;

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'auto minmax(0, 320px)',
  alignItems: 'center',
  gap: '8px 24px'
};

const meta = preview.meta({
  title: 'Inputs / Slider',
  component: Slider,
  parameters: {
    docs: { description: { component: sliderNotes } }
  },
  argTypes: {
    color: { control: 'select', options: COLORS },
    size: { control: 'select', options: SIZES },
    valueLabelDisplay: { control: 'select', options: ['auto', 'on', 'off'] },
    track: { control: 'select', options: ['normal', 'inverted', false] },
    // A vertical slider needs a parent with a height, which only the Vertical story has
    orientation: { control: false },
    value: { control: false },
    defaultValue: { control: false },
    marks: { control: false },
    valueLabelFormat: { control: false },
    getAriaValueText: { control: false, table: { defaultValue: { summary: 'valueLabelFormat, when it is a function that returns text' } } },
    step: { control: 'number' }
  },
  args: {
    color: 'primary',
    size: 'medium',
    valueLabelDisplay: 'auto',
    track: 'normal',
    disabled: false,
    onChange: fn(),
    onChangeCommitted: fn()
  }
});

export const slider = meta.story({
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } }
  },
  args: {
    value: 30
  },
  render: function SliderStory({ onChange, ...args }) {
    const [, updateArgs] = useArgs();
    const labelId = useId();

    return (
      <div style={{ width: 320, maxWidth: '100%' }}>
        <Typography id={labelId} variant="body2" color="textPrimary" sx={{ mb: 4 }}>Volume</Typography>
        <Slider
          {...args}
          aria-labelledby={labelId}
          onChange={(event, value, activeThumb) => {
            updateArgs({ value });
            onChange?.(event, value, activeThumb);
          }}
        />
      </div>
    );
  }
});

export const range = meta.story({
  args: {
    min: 0,
    max: 1000,
    step: 50,
    shiftStep: 100
  },
  render: function RangeStory({ onChange, ...args }) {
    const [price, setPrice] = useState([200, 800]);
    const labelId = useId();

    return (
      <div role="group" aria-labelledby={labelId} style={{ width: 320, maxWidth: '100%' }}>
        <Typography id={labelId} variant="body2" color="textPrimary" sx={{ mb: 4 }}>Price</Typography>
        <Slider
          {...args}
          getAriaLabel={index => (index === 0 ? 'Lowest price' : 'Highest price')}
          valueLabelFormat={value => `$${value}`}
          value={price}
          onChange={(event, value, activeThumb) => {
            if (Array.isArray(value)) {
              setPrice(value);
            }
            onChange?.(event, value, activeThumb);
          }}
        />
        <Typography variant="body2" color="textSecondary">{`$${price[0]} to $${price[1]}`}</Typography>
      </div>
    );
  }
});

export const marks = meta.story({
  args: {
    min: 10,
    max: 30,
    step: 1
  },
  render: function MarksStory(args) {
    const labelId = useId();

    return (
      <div style={{ width: 320, maxWidth: '100%', padding: '0 16px' }}>
        <Typography id={labelId} variant="body2" color="textPrimary" sx={{ mb: 4 }}>Thermostat</Typography>
        <Slider
          {...args}
          aria-labelledby={labelId}
          defaultValue={20}
          marks={[10, 15, 20, 25, 30].map(value => ({ value, label: `${value}°C` }))}
          valueLabelFormat={value => `${value}°C`}
        />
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
        <Slider key={`${color}-slider`} {...args} color={color} defaultValue={60} aria-labelledby={`color-${color}`} />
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
        <Slider key={`${size}-slider`} {...args} size={size} defaultValue={60} aria-labelledby={`size-${size}`} />
      ])}
    </div>
  )
});

export const states = meta.story({
  argTypes: {
    disabled: { control: false },
    valueLabelDisplay: { control: false },
    track: { control: false }
  },
  render: args => (
    <div style={{ ...gridStyle, rowGap: 40, paddingTop: 32 }}>
      <Typography id="state-enabled" variant="body2" color="textPrimary">Enabled</Typography>
      <Slider {...args} defaultValue={60} aria-labelledby="state-enabled" />
      <Typography id="state-disabled" variant="body2" color="textPrimary">Disabled</Typography>
      <Slider {...args} defaultValue={60} disabled aria-labelledby="state-disabled" />
      <Typography id="state-value-label" variant="body2" color="textPrimary">Value always shown</Typography>
      <Slider {...args} defaultValue={60} valueLabelDisplay="on" aria-labelledby="state-value-label" />
      <Typography id="state-inverted" variant="body2" color="textPrimary">Inverted track</Typography>
      <Slider {...args} defaultValue={60} track="inverted" aria-labelledby="state-inverted" />
      <Typography id="state-no-track" variant="body2" color="textPrimary">No track</Typography>
      <Slider {...args} defaultValue={60} track={false} aria-labelledby="state-no-track" />
    </div>
  )
});

export const vertical = meta.story({
  args: {
    min: -12,
    max: 12
  },
  render: args => (
    <div style={{ display: 'flex', gap: 72 }}>
      {['Bass', 'Mid', 'Treble'].map((band, index) => (
        <div key={band} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ height: 160 }}>
            <Slider
              {...args}
              orientation="vertical"
              defaultValue={[4, -2, 6][index]}
              valueLabelFormat={value => `${value > 0 ? '+' : ''}${value} dB`}
              aria-labelledby={`band-${band}`}
            />
          </div>
          <Typography id={`band-${band}`} variant="body2" color="textPrimary">{band}</Typography>
        </div>
      ))}
    </div>
  )
});
