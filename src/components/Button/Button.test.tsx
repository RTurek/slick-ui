import { render } from '@testing-library/react';
import Button from './Button';
import ThemeWrapper from '../../styles/ThemeWrapper';

test('Button should render', () => {
  const { container } = render(<Button color="primary">This Is A Test</Button>, { wrapper: ThemeWrapper });
  expect(container.firstChild).toMatchSnapshot();
});
