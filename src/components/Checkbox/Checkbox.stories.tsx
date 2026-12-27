import { useArgs } from 'storybook/preview-api';
import { fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import Checkbox from './Checkbox';
import checkboxNotes from './checkboxNotes.md';

const COLORS = ['primary', 'secondary', 'success', 'warning', 'alert', 'urgent', 'mediumGrey', 'darkGrey', 'darkGreen', 'darkOrange'] as const;
const SIZES = ['small', 'medium', 'large'] as const;

const meta = preview.meta({
  title: 'Inputs / Checkbox',
  component: Checkbox,
  parameters: {
    docs: { description: { component: checkboxNotes } }
  },
  argTypes: {
    color: { control: 'select', options: COLORS },
    size: { control: 'select', options: SIZES },
    labelPlacement: { control: 'select', options: ['end', 'start', 'top', 'bottom'] },
    label: { control: 'text' },
    checkedIcon: { control: false },
    icon: { control: false },
    indeterminateIcon: { control: false }
  },
  args: {
    label: 'Email me when there is a new release',
    labelPlacement: 'end',
    color: 'primary',
    size: 'medium',
    checked: true,
    indeterminate: false,
    disabled: false,
    required: false,
    onChange: fn()
  }
});

export const checkbox = meta.story({
  render: function CheckboxStory({ onChange, ...args }) {
    const [, updateArgs] = useArgs();

    return (
      <Checkbox
        {...args}
        onChange={(event, checked) => {
          updateArgs({ checked });
          onChange?.(event, checked);
        }}
      />
    );
  }
});

export const colors = meta.story({
  render: args => (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {COLORS.map(color => (
        <Checkbox key={color} {...args} color={color} label={color} />
      ))}
    </div>
  )
});

export const sizes = meta.story({
  render: args => (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {SIZES.map(size => (
        <Checkbox key={size} {...args} size={size} label={size} />
      ))}
    </div>
  )
});

export const states = meta.story({
  render: args => (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <Checkbox {...args} checked={false} label="Unchecked" />
      <Checkbox {...args} checked label="Checked" />
      <Checkbox {...args} checked={false} indeterminate label="Indeterminate" />
      <Checkbox {...args} checked={false} disabled label="Disabled" />
      <Checkbox {...args} checked disabled label="Disabled and checked" />
      <Checkbox {...args} checked={false} required label="I accept the terms" />
    </div>
  )
});
