#### Divider

---

This is a wrapper component for Material Divider, so that the line can take a color from the theme and a thickness

#### Notes

---

The line is `lightGrey` unless you give it another `color`. Besides Material UI's `primary`, `secondary`, `success` and `warning`, you can use the colors slick-ui adds to the theme, such as `alert`, `mediumGrey` or `darkOrange`. Outside of `ThemeWrapper`, where most of them do not exist, it falls back to Material UI's own divider color.

`thickness` sets the width of the line in pixels, and is 1 by default.

Put text or a Chip inside it to show it in the middle of the line, as in the With Text story, and use `textAlign` to move it to the left or right. The divider then gets `role="presentation"`, because a separator hides what is inside it from screen readers. Without children, it is a `separator`.

A vertical divider between items in a flex row needs `flexItem`, or it has no height. Use `variant="inset"` or `variant="middle"` to indent the line, for example between the rows of a list.

It always renders a `div`, while Material UI switches between an `hr` and a `div`. Every other prop, such as `absolute`, `component` or `sx`, goes to the Material Divider.

#### Sources

---

- https://mui.com/components/dividers/
