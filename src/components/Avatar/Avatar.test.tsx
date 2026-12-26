import { fireEvent, render } from '@testing-library/react';
import Avatar from './Avatar';
import ThemeWrapper from '../../styles/ThemeWrapper';

const hasInitialsProps = {
  firstName: 'John',
  lastName: 'Max'
};
const fullProps = {
  ...hasInitialsProps,
  imageUrl: 'http://i.pravatar.cc/300'
};

test('Avatar should render', () => {
  const { container } = render(<Avatar {...fullProps} />, { wrapper: ThemeWrapper });
  expect(container.firstChild).toMatchSnapshot();
});

test('Avatar should render Initials when there is no image', () => {
  const { container } = render(<Avatar {...hasInitialsProps} />);
  expect(container.firstChild).toMatchSnapshot();
});

test('Avatar should render Anonymous when there is no image or full name', () => {
  const { container } = render(<Avatar />);
  expect(container.firstChild).toMatchSnapshot();
});

test('Avatar should render Initials when the image fails to load', () => {
  const onError = jest.fn();
  const { container, getByAltText } = render(<Avatar {...fullProps} onError={onError} />);
  fireEvent.error(getByAltText('-'));
  expect(onError).toHaveBeenCalledTimes(1);
  expect(container.textContent).toBe('JM');
});
