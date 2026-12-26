import { fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import Chip from './Chip';
import chipNotes from './chipNotes.md';

const meta = preview.type<{ args: { hasDelete: boolean } }>().meta({
  title: 'Inputs / Chip',
  component: Chip,
  parameters: {
    docs: { description: { component: chipNotes } }
  },
  argTypes: {
    color: { control: 'select', options: ['primary', 'secondary', 'warning', 'success'] },
    label: { control: 'text' }
  },
  args: {
    color: 'primary',
    label: 'test@turekworks.com',
    hasDelete: true,
    clickable: true,
    onDelete: fn()
  },
  render: ({ hasDelete, onDelete, ...args }) => (
    <Chip {...args} onDelete={hasDelete ? onDelete : undefined} />
  )
});

export const containedDefault = meta.story({
  name: 'Contained/Default'
});

export const outlined = meta.story({
  args: { variant: 'outlined' }
});
