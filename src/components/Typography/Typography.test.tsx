import { render } from '@testing-library/react';
import Typography from './Typography';
import ThemeWrapper from '../../styles/ThemeWrapper';

test('Typography should render', () => {
  const component = (
    <ThemeWrapper>
      <Typography
        variant="body1"
        color="primary"
      >
        This Is A Test
      </Typography>
    </ThemeWrapper>
  );
  const { container } = render(component);
  expect(container.firstChild).toMatchSnapshot();
});
