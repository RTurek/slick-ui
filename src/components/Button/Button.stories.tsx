import StarIcon from '@mui/icons-material/Star';
import { fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { BUTTON_COLORS, BUTTON_TEXT_COLORS } from '../../styles/colors';
import { BUTTON_SIZES } from '../../styles/sizes';
import Button from './Button';
import buttonNotes from './buttonNotes.md';

const VARIANTS = ['contained', 'outlined', 'light', 'text'] as const;

const iconArgType = {
  control: 'boolean',
  mapping: { true: <StarIcon />, false: null }
} as const;

const meta = preview.meta({
  title: 'Core / Button',
  component: Button,
  parameters: {
    docs: { description: { component: buttonNotes } }
  },
  argTypes: {
    color: { control: 'select', options: BUTTON_COLORS },
    textColor: { control: 'select', options: BUTTON_TEXT_COLORS },
    size: { control: 'select', options: Object.values(BUTTON_SIZES) },
    startIcon: iconArgType,
    endIcon: iconArgType
  },
  args: {
    color: 'primary',
    textColor: 'white',
    disabled: false,
    fullWidth: true,
    square: true,
    makeItPop: true,
    size: 'medium',
    startIcon: true,
    endIcon: false,
    onClick: fn(),
    onMouseOver: fn()
  }
});

export const button = meta.story({
  render: ({ startIcon, endIcon, ...args }) => (
    <div style={{ backgroundColor: 'white', padding: '50px', display: 'grid', gridTemplateRows: '1fr', gridRowGap: '20px', justifyItems: 'center' }}>
      {VARIANTS.map(variant => (
        <Button key={variant} {...args} variant={variant} startIcon={startIcon} endIcon={endIcon}>
          {variant}
        </Button>
      ))}
      {VARIANTS.map(variant => (
        <Button key={variant} {...args} variant={variant} iconPadding>
          <StarIcon />
        </Button>
      ))}
    </div>
  )
});
