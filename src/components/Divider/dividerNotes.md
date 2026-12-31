#### Divider

---

This is a wrapper component for Material Divider, so that the line can take a color from the theme and a thickness

#### Notes

---

The line is `lightGrey` unless you give it another `color`. Besides Material UI's `primary`, `secondary`, `success` and `warning`, you can use the colors slick-ui adds to the theme, such as `alert`, `mediumGrey` or `darkOrange`. Outside of `ThemeWrapper`, where most of them do not exist, it falls back to Material UI's own divider color.

On a white background, `lightGrey`, `secondary`, `success`, `warning`, `urgent` and `darkGreen` have less than 3:1 contrast. That is fine for a line that only decorates. Use one of the others when the line has to be easy to see for everyone.

`thickness` sets the width of the line in pixels, and is 1 by default.

Put text or a Chip inside it to show it in the middle of the line, as in the With Text story, and use `textAlign` to move it to the left or right. Text gets the theme's `body2` typography and stays on one line, so keep it short. With children, the divider gets `role="presentation"`, because a separator can hide what is inside it from screen readers. Without children, it is a `separator`.

A vertical divider between items in a flex row needs `flexItem`, or it has no height. Use `variant="inset"` or `variant="middle"` to indent the line, for example between the rows of a list.

Between the rows of a `List`, use `<Divider component="li" aria-hidden="true" />`, because a `ul` can only contain list items, and a separator is not one. `aria-hidden="true"` also suits any other line that is only decoration, so that screen readers skip it.

It renders a `div` unless you give it another `component`, while Material UI switches between an `hr` and a `div`. Every other prop, such as `absolute` or `sx`, goes to the Material Divider.

#### Sources

---

- https://mui.com/components/dividers/
