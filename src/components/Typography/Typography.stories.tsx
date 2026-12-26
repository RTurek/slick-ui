import preview from '../../../.storybook/preview';
import Typography from './Typography';
import typographyNotes from './typographyNotes.md';

const VARIANTS = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'subtitle1',
  'subtitle2',
  'body1',
  'body2',
  'caption',
  'button',
  'overline',
  'inherit'
] as const;

const meta = preview.meta({
  title: 'Core / Typography',
  component: Typography,
  parameters: {
    docs: { description: { component: typographyNotes } }
  },
  argTypes: {
    align: { control: 'select', options: ['inherit', 'left', 'center', 'right', 'justify'] },
    color: { control: 'select', options: ['inherit', 'primary', 'secondary', 'textPrimary', 'textSecondary', 'error', 'warning', 'success'] },
    children: { control: 'text' }
  },
  args: {
    align: 'left',
    color: 'textPrimary',
    gutterBottom: false,
    noWrap: false,
    style: { display: 'inherit' },
    children: 'Slick-UI'
  }
});

export const typographyList = meta.story({
  render: ({ children, ...args }) => (
    <div style={{ backgroundColor: '#fff' }}>
      {VARIANTS.map(variant => (
        <div style={{ margin: '10px' }} key={variant}>
          <Typography {...args} variant={variant}>
            {variant} {children}
          </Typography>
        </div>
      ))}
    </div>
  )
});
