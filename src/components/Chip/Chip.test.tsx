import { render } from '@testing-library/react';
import Chip from './Chip';
import ThemeWrapper from '../../styles/ThemeWrapper';

test('Chip should render', () => {
  const { container } = render(<Chip label="test" />, { wrapper: ThemeWrapper });
  expect(container.firstChild).toMatchSnapshot();
});

test('Chip should use the primary color when the theme does not have its color', () => {
  const { getByRole } = render(<Chip label="test" color="alert" />);
  expect(getByRole('button').style.backgroundColor).toBe('rgb(25, 118, 210)');
});
