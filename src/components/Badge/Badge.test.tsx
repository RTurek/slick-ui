import { render } from '@testing-library/react';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Badge from './Badge';
import ThemeWrapper from '../../styles/ThemeWrapper';

test('Badge should render', () => {
  const { container } = render(
    <Badge invisible={false} badgeContent={1} customBadgeVariant="alert-right">
      <AccountCircle fontSize="large" />
    </Badge>,
    { wrapper: ThemeWrapper }
  );
  expect(container.firstChild).toMatchSnapshot();
});
