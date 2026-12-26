import type { ReactNode } from 'react';
import styled from 'styled-components';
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

const StoryWrapper = (props: StoryWrapperProps) => (
  <ThemeWrapper>
    <StyledStoryWrapper>
      {props.children}
    </StyledStoryWrapper>
  </ThemeWrapper>
);

export default StoryWrapper;
