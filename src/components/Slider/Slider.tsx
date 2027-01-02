import type { ReactElement } from 'react';
import { useTheme } from '@mui/material/styles';
import MaterialSlider, { type SliderProps as MaterialSliderProps } from '@mui/material/Slider';

// https://mui.com/components/slider/

declare module '@mui/material/Slider' {
  interface SliderPropsColorOverrides {
    alert: true;
    urgent: true;
    mediumGrey: true;
    darkGrey: true;
    darkGreen: true;
    darkOrange: true;
  }
}

interface SliderProps<Value extends number | readonly number[] = number | number[]> extends MaterialSliderProps<'span', unknown, Value> {
  /** Color from the theme, used for the thumb and the track */
  color?: MaterialSliderProps['color'];
  /** Size of the track and the thumb */
  size?: MaterialSliderProps['size'];
  /** Value, when you control it. Two numbers make a range with two thumbs */
  value?: MaterialSliderProps<'span', unknown, Value>['value'];
  /** Value to start with, when you don't control it. Two numbers make a range with two thumbs */
  defaultValue?: MaterialSliderProps<'span', unknown, Value>['defaultValue'];
  /** Fires with the event, the new value and the index of the thumb that moved, while it moves */
  onChange?: MaterialSliderProps<'span', unknown, Value>['onChange'];
  /** Fires with the event and the new value when the thumb is let go, and on every press of a key that moves it, such as an arrow key */
  onChangeCommitted?: MaterialSliderProps<'span', unknown, Value>['onChangeCommitted'];
  /** Lowest value */
  min?: MaterialSliderProps['min'];
  /** Highest value */
  max?: MaterialSliderProps['max'];
  /** Distance between the values it can take, starting from min. With null, it can only take the values of the marks */
  step?: MaterialSliderProps['step'];
  /** Dots on the track: true puts one on every step, or pass a list of values with optional labels */
  marks?: MaterialSliderProps['marks'];
  /** When the value shows above the thumb: auto shows it on hover, focus and drag, on always, off never */
  valueLabelDisplay?: MaterialSliderProps['valueLabelDisplay'];
  /** Text shown above the thumb, or a function that turns the value into it. A function that returns text is also read out to screen readers */
  valueLabelFormat?: MaterialSliderProps['valueLabelFormat'];
  /** Text read out to screen readers for a value. Defaults to valueLabelFormat, when that is a function that returns text */
  getAriaValueText?: MaterialSliderProps['getAriaValueText'];
  /** Direction of the track. A vertical slider takes the height of its parent */
  orientation?: MaterialSliderProps['orientation'];
  /** Part of the track that is filled in: normal up to the value, inverted after it, or false for none */
  track?: MaterialSliderProps['track'];
  /** Renders a greyed out slider that can't be moved */
  disabled?: MaterialSliderProps['disabled'];
}

/** Reads out the text that valueLabelFormat shows, so that a screen reader hears "20°C" instead of "20" */
function formattedValueText(valueLabelFormat: MaterialSliderProps['valueLabelFormat']) {
  if (typeof valueLabelFormat !== 'function') {
    return undefined;
  }
  return (value: number, index: number) => {
    const label = valueLabelFormat(value, index);
    return typeof label === 'string' || typeof label === 'number' ? String(label) : String(value);
  };
}

function Slider({
  color = 'primary',
  size = 'medium',
  valueLabelDisplay = 'auto',
  valueLabelFormat,
  'aria-valuetext': ariaValueText,
  // Material UI uses getAriaValueText over aria-valuetext, so it must not replace one that is given
  getAriaValueText = ariaValueText === undefined ? formattedValueText(valueLabelFormat) : undefined,
  sx,
  ...otherProps
}: SliderProps) {
  const theme = useTheme();
  // The extra colors only exist inside of ThemeWrapper
  const themeColor = color in theme.palette ? color : 'primary';

  return (
    <MaterialSlider
      {...otherProps}
      color={themeColor}
      size={size}
      valueLabelDisplay={valueLabelDisplay}
      valueLabelFormat={valueLabelFormat}
      aria-valuetext={ariaValueText}
      getAriaValueText={getAriaValueText}
      sx={[
        {
          // Forced colors take away the shadow that shows the focus, the grey of a disabled slider and the marks
          '@media (forced-colors: active)': {
            '& .MuiSlider-thumb.Mui-focusVisible': { outline: '2px solid Highlight', outlineOffset: 2 },
            '&.Mui-disabled .MuiSlider-thumb, &.Mui-disabled .MuiSlider-track': { borderColor: 'GrayText' },
            '& .MuiSlider-mark': { backgroundColor: 'CanvasText' }
          }
        },
        ...(Array.isArray(sx) ? sx : [sx])
      ]}
    />
  );
}

// Like Material UI's own type, so that onChange gets a number for a number and an array for an array
export default Slider as {
  (props: SliderProps<number>): ReactElement;
  (props: SliderProps<number[]>): ReactElement;
  (props: SliderProps<readonly number[]>): ReactElement;
  (props: SliderProps): ReactElement;
};
