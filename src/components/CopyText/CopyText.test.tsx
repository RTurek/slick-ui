import { fireEvent, render } from '@testing-library/react';
import CopyText from './CopyText';
import ThemeWrapper from '../../styles/ThemeWrapper';

afterEach(() => {
  Reflect.deleteProperty(navigator, 'clipboard');
});

test('CopyText should copy its text to the clipboard', async () => {
  const writeText = jest.fn();
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
  const { findByText, getByText } = render(<CopyText textToCopy="123TEST" />, { wrapper: ThemeWrapper });

  fireEvent.click(getByText('Copy Text'));

  expect(await findByText('Copied!')).toBeTruthy();
  expect(writeText).toHaveBeenCalledWith('123TEST');
});

test('CopyText should hide the button when there is no clipboard', () => {
  const { queryByText } = render(<CopyText textToCopy="123TEST" />, { wrapper: ThemeWrapper });
  expect(queryByText('Copy Text')).toBeNull();
});
