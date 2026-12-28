import { useState } from 'react';
import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import RadioGroup from '@mui/material/RadioGroup';
import preview from '../../../.storybook/preview';
import Radio from './Radio';
import radioNotes from './radioNotes.md';

const COLORS = ['primary', 'secondary', 'success', 'warning', 'alert', 'urgent', 'mediumGrey', 'darkGrey', 'darkGreen', 'darkOrange'] as const;
const SIZES = ['small', 'medium', 'large'] as const;

const meta = preview.meta({
  title: 'Inputs / Radio',
  component: Radio,
  parameters: {
    docs: { description: { component: radioNotes } }
  },
  argTypes: {
    color: { control: 'select', options: COLORS },
    size: { control: 'select', options: SIZES },
    labelPlacement: { control: 'select', options: ['end', 'start', 'top', 'bottom'] },
    label: { control: 'text' },
    value: { control: false },
    checkedIcon: { control: false },
    icon: { control: false }
  },
  args: {
    label: 'Standard shipping',
    labelPlacement: 'end',
    color: 'primary',
    size: 'medium',
    checked: false,
    disabled: false,
    required: false,
    onChange: fn()
  }
});

export const radio = meta.story({
  render: function RadioStory({ onChange, ...args }) {
    const [, updateArgs] = useArgs();

    return (
      <Radio
        {...args}
        onChange={(event, checked) => {
          updateArgs({ checked });
          onChange?.(event, checked);
        }}
      />
    );
  }
});

export const group = meta.story({
  argTypes: {
    label: { control: false },
    checked: { control: false }
  },
  render: function GroupStory({ label, checked, ...args }) {
    const [shipping, setShipping] = useState('standard');

    return (
      <FormControl>
        <FormLabel id="shipping-label">Shipping</FormLabel>
        <RadioGroup
          aria-labelledby="shipping-label"
          name="shipping"
          value={shipping}
          onChange={(event, value) => setShipping(value)}
        >
          <Radio {...args} value="standard" label="Standard, 3 to 5 days" />
          <Radio {...args} value="express" label="Express, 1 to 2 days" />
          <Radio {...args} value="pickup" label="Pick up in store" />
        </RadioGroup>
      </FormControl>
    );
  }
});

export const colors = meta.story({
  argTypes: {
    checked: { control: false }
  },
  render: args => (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {COLORS.map(color => (
        <Radio key={color} {...args} checked color={color} label={color} />
      ))}
    </div>
  )
});

export const sizes = meta.story({
  argTypes: {
    checked: { control: false }
  },
  render: args => (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {SIZES.map(size => (
        <Radio key={size} {...args} checked size={size} label={size} />
      ))}
    </div>
  )
});

export const states = meta.story({
  render: args => (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <Radio {...args} checked={false} label="Unchecked" />
      <Radio {...args} checked label="Checked" />
      <Radio {...args} checked={false} disabled label="Disabled" />
      <Radio {...args} checked disabled label="Disabled and checked" />
      <Radio {...args} checked={false} required label="Required" />
    </div>
  )
});
