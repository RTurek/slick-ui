import { render } from '@testing-library/react';
import Button from './Button';
import ThemeWrapper from '../../styles/ThemeWrapper';

test('Button should render', () => {
  const component = (
    <ThemeWrapper>
      <Button
        color="primary"
      >
        This Is A Test
      </Button>
    </ThemeWrapper>
  );
  const { container } = render(component);
  expect(container.firstChild).toMatchSnapshot();
});
