import { render } from '@testing-library/react';
import Chip from './Chip';
import ThemeWrapper from '../../styles/ThemeWrapper';

test('Chip should render', () => {
  const component = (
    <ThemeWrapper>
      <Chip label="test" />
    </ThemeWrapper>
  );
  const { container } = render(component);
  expect(container.firstChild).toMatchSnapshot();
});
