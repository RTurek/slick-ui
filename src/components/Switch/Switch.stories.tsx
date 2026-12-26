import { useArgs } from 'storybook/preview-api';
import preview from '../../../.storybook/preview';
import Switch from './Switch';
import switchNotes from './switchNotes.md';

// https://material-ui.com/components/switches

const meta = preview.meta({
  title: 'Inputs / Switch',
  component: Switch,
  parameters: {
    docs: { description: { component: switchNotes } }
  },
  args: {
    disabled: false,
    onChange: () => {}
  },
  render: function SwitchStory(args) {
    const [{ checked }, updateArgs] = useArgs();

    const handleChange = () => {
      updateArgs({ checked: !checked });
    };

    return (
      <>
        <label htmlFor={args.id} style={{ alignSelf: 'center' }}>Switch Input Label:</label>
        <Switch {...args} onChange={handleChange} />
      </>
    );
  }
});

export const enabledAndCheckedSwitch = meta.story({
  name: 'Enabled And Checked',
  args: { id: 'enabled-and-checked', checked: true }
});

export const enabledAndUncheckedSwitch = meta.story({
  name: 'Enabled And Unchecked',
  args: { id: 'enabled-and-unchecked', checked: false }
});

export const disabledAndCheckedSwitch = meta.story({
  name: 'Disabled And Checked',
  args: { id: 'disabled-and-checked', checked: true, disabled: true }
});

export const disabledAndUncheckedSwitch = meta.story({
  name: 'Disabled And Unchecked',
  args: { id: 'disabled-and-unchecked', checked: false, disabled: true }
});
