import { addons } from 'storybook/manager-api';
import storybookTheming from './storybookTheming';

addons.setConfig({
  theme: storybookTheming,
  layout: {
    panelPosition: 'right'
  }
});
