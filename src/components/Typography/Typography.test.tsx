import { render } from '@testing-library/react';
import Typography from './Typography';
import ThemeWrapper from '../../styles/ThemeWrapper';

test('Typography should render', () => {
  const { container } = render(
    <Typography variant="body1" color="primary">This Is A Test</Typography>,
    { wrapper: ThemeWrapper }
  );
  expect(container.firstChild).toMatchSnapshot();
});
