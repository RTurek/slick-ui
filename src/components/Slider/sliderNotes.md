#### Slider

---

This is a wrapper component for Material Slider, mostly to add the theme's colors and to show the value above the thumb by default

#### Notes

---

Use it to pick a number, or a range of two numbers, from a scale where the exact value matters less than where it sits, such as a volume or a price range. For an exact number, use a text field instead.

On top of Material UI's own colors, you can use the ones slick-ui adds to the theme, such as `alert`, `urgent` or `darkGreen`. They color the thumb and the track, and are greyed out when it is disabled, just like Material UI's own colors.

On a white background, `secondary`, `success`, `warning`, `urgent` and `darkGreen` have less than the 3:1 contrast that WCAG asks for. Use one of the others when the thumb has to be easy to see for everyone.

The value shows above the thumb when it is hovered, focused or dragged. Set `valueLabelDisplay` to `on` to always show it, or to `off` to never show it. It needs about 32px of room above the slider, or it covers what is there, such as the slider's own label. A vertical slider shows it to the left of the thumb instead. `valueLabelFormat` turns the value into the text it shows, such as `` value => `${value}°C` ``, and screen readers read out that text as well, unless you give it an `aria-valuetext` or `getAriaValueText` of your own.

Give it a name that screen readers read out: `aria-labelledby` with the `id` of a visible label, as in the stories, or `aria-label`. A range has two thumbs, so name each of them with `getAriaLabel`, without `aria-labelledby`, which would give both the same name. Put a visible label on a `role="group"` around the slider instead, as in the Range story.

Page Up, Page Down and Shift with an arrow key move it by `shiftStep`, which is 10 whatever the `step` is. Make it a multiple of `step`, or those keys land between the steps.

It takes the full width of its parent, so put it in an element with the width you want. A vertical slider takes the height of its parent, which needs one. Labelled `marks` add 20px below it, or 44px to the right of a vertical one, and the labels of the first and last mark stick out at the ends by half their width.

Every other prop, such as `name`, `scale`, `shiftStep` or `sx`, goes to the Material Slider.

#### Sources

---

- https://mui.com/components/slider/
