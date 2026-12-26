import { render } from '@testing-library/react';
import Switch from './Switch';
import ThemeWrapper from '../../styles/ThemeWrapper';

test('Switch should render', () => {
  const component = (
    <ThemeWrapper>
      <Switch
        id="test"
        data-test-id="jest-test-switch-1"
        onChange={() => {}}
        checked
      />
    </ThemeWrapper>
  );
  const { container } = render(component);
  expect(container.firstChild).toMatchSnapshot();
});
