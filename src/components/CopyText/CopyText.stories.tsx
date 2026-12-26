import { styled } from 'styled-components';
import preview from '../../../.storybook/preview';
import CopyText from './CopyText';
import copyTextNotes from './copyTextNotes.md';

const CopyTextStoryWrapper = styled.div`
  justify-content: center;
  align-items: center;
  max-width: 400px;
  min-width: 330px;
  margin: auto;
`;

const meta = preview.meta({
  title: 'Novel Features / CopyText',
  component: CopyText,
  parameters: {
    docs: { description: { component: copyTextNotes } }
  },
  args: {
    textToCopy: '123TEST'
  },
  render: args => (
    <CopyTextStoryWrapper>
      <CopyText {...args} />
    </CopyTextStoryWrapper>
  )
});

export const copyText = meta.story({
  name: 'CopyText'
});
