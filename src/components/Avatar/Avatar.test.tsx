import { fireEvent, render } from '@testing-library/react';
import Avatar from './Avatar';
import ThemeWrapper from '../../styles/ThemeWrapper';

const fullProps = {
  imageUrl: 'http://i.pravatar.cc/300',
  firstName: 'John',
  lastName: 'Max'
};
const hasInitialsProps = {
  firstName: 'John',
  lastName: 'Max'
};
const anonProps = {};

test('Avatar should render', () => {
  const component = (
    <ThemeWrapper>
      <Avatar {...fullProps} />
    </ThemeWrapper>
  );
  const { container } = render(component);
  expect(container.firstChild).toMatchSnapshot();
});

test('Avatar should render Initials when there is no image', () => {
  const component = (
    <Avatar {...hasInitialsProps} />
  );
  const { container } = render(component);
  expect(container.firstChild).toMatchSnapshot();
});

test('Avatar should render Anonymous when there is no image or full name', () => {
  const component = (
    <Avatar {...anonProps} />
  );
  const { container } = render(component);
  expect(container.firstChild).toMatchSnapshot();
});

test('Avatar should render Initials when the image fails to load', () => {
  const onError = jest.fn();
  const component = (
    <Avatar {...fullProps} onError={onError} />
  );
  const { container, getByAltText } = render(component);
  fireEvent.error(getByAltText('-'));
  expect(onError).toHaveBeenCalledTimes(1);
  expect(container.textContent).toBe('JM');
});
