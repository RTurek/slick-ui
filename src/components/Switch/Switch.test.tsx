import { render } from '@testing-library/react';
import Switch from './Switch';
import ThemeWrapper from '../../styles/ThemeWrapper';

test('Switch should render', () => {
  const { container } = render(
    <Switch id="test" data-test-id="jest-test-switch-1" onChange={() => {}} checked />,
    { wrapper: ThemeWrapper }
  );
  expect(container.firstChild).toMatchSnapshot();
});
