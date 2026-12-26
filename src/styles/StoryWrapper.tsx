import type { ReactNode } from 'react';
import { styled } from 'styled-components';
import ThemeWrapper from './ThemeWrapper';

const StyledStoryWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  margin: 32px;
`;

interface StoryWrapperProps {
  children: ReactNode;
}

function StoryWrapper({ children }: StoryWrapperProps) {
  return (
    <ThemeWrapper>
      <StyledStoryWrapper>{children}</StyledStoryWrapper>
    </ThemeWrapper>
  );
}

export default StoryWrapper;
