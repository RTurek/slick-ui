import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { definePreview } from '@storybook/react-webpack5';
import StoryWrapper from '../src/styles/StoryWrapper';
import { globalStyle } from './storybookTheming';

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  decorators: [
    // Global Wrapper for theme and global styles
    Story => (
      <div style={globalStyle}>
        <StoryWrapper>
          <Story />
        </StoryWrapper>
      </div>
    )
  ],
  tags: ['autodocs']
});
