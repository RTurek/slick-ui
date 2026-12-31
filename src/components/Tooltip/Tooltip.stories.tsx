import { fn } from 'storybook/test';
import DeleteOutlined from '@mui/icons-material/DeleteOutlined';
import IconButton from '@mui/material/IconButton';
import MaterialButton from '@mui/material/Button';
import preview from '../../../.storybook/preview';
import Tooltip from './Tooltip';
import tooltipNotes from './tooltipNotes.md';

const COLORS = ['primary', 'secondary', 'success', 'warning', 'alert', 'urgent', 'mediumGrey', 'darkGrey', 'darkGreen', 'darkOrange'] as const;
const SIZES = ['small', 'medium', 'large'] as const;
const PLACEMENTS = ['top', 'right', 'bottom', 'left'] as const;
// Puts each button on the side of the grid that its tooltip points to, so that they have room
const PLACEMENT_CELLS = {
  top: { gridColumn: 2, gridRow: 1 },
  right: { gridColumn: 3, gridRow: 2, justifySelf: 'start' },
  bottom: { gridColumn: 2, gridRow: 3 },
  left: { gridColumn: 1, gridRow: 2, justifySelf: 'end' }
} as const;

// A frame of its own on the docs page, so that scrolling the page doesn't flip the tooltips that are open
function ownFrame(height: string) {
  return { docs: { story: { inline: false, height } } };
}

const meta = preview.meta({
  title: 'Core / Tooltip',
  component: Tooltip,
  parameters: {
    docs: { description: { component: tooltipNotes } }
  },
  argTypes: {
    color: { control: 'select', options: COLORS },
    size: { control: 'select', options: SIZES },
    placement: { control: 'select', options: PLACEMENTS },
    title: { control: 'text' },
    children: { control: false },
    // Material UI decides on the first render whether open is controlled, so a control can't switch it
    open: { control: false }
  },
  args: {
    title: 'Delete',
    color: 'primary',
    size: 'medium',
    placement: 'top',
    arrow: true,
    describeChild: false,
    onOpen: fn(),
    onClose: fn(),
    children: (
      <IconButton>
        <DeleteOutlined />
      </IconButton>
    )
  }
});

export const tooltip = meta.story({
  // In the middle of the canvas, so that there is room for the tooltip on every side
  parameters: { layout: 'centered' }
});

export const colors = meta.story({
  args: { title: 'Saved as a draft', describeChild: true },
  argTypes: {
    color: { control: false }
  },
  parameters: ownFrame('400px'),
  render: args => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, 150px)', justifyContent: 'center', width: '100%', maxWidth: '750px', rowGap: '80px', paddingTop: '48px' }}>
      {COLORS.map(color => (
        <Tooltip key={color} {...args} open color={color}>
          <MaterialButton>{color}</MaterialButton>
        </Tooltip>
      ))}
    </div>
  )
});

export const sizes = meta.story({
  args: { title: 'Saved as a draft', describeChild: true },
  argTypes: {
    size: { control: false }
  },
  parameters: ownFrame('200px'),
  render: args => (
    <div style={{ display: 'flex', gap: '64px', paddingTop: '56px' }}>
      {SIZES.map(size => (
        <Tooltip key={size} {...args} open size={size}>
          <MaterialButton>{size}</MaterialButton>
        </Tooltip>
      ))}
    </div>
  )
});

export const placements = meta.story({
  args: { title: 'Share this page', describeChild: true },
  argTypes: {
    placement: { control: false }
  },
  parameters: ownFrame('340px'),
  render: args => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 200px)', gridTemplateRows: 'repeat(3, 72px)', placeItems: 'center' }}>
      {PLACEMENTS.map(placement => (
        <Tooltip key={placement} {...args} open placement={placement}>
          <MaterialButton variant="outlined" style={PLACEMENT_CELLS[placement]}>
            {placement}
          </MaterialButton>
        </Tooltip>
      ))}
    </div>
  )
});

export const onDisabledButton = meta.story({
  args: { title: 'You need edit access to publish', describeChild: true },
  render: args => (
    <Tooltip {...args}>
      {/* A disabled button gets no mouse events, so the span listens for them */}
      <span>
        <MaterialButton variant="contained" disabled>Publish</MaterialButton>
      </span>
    </Tooltip>
  )
});
