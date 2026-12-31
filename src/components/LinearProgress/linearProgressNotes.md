#### LinearProgress

---

This is a wrapper component for Material LinearProgress, mostly to apply custom styling and to show the value next to the bar

#### Notes

---

Give it a `value` to show how far something has got, such as an upload. Without one, it keeps moving, for when you can't tell how long something will take. You don't have to set the `variant` for that. Set it to `buffer` to also show how far ahead something has loaded, with `valueBuffer`.

`value` goes from 0 to 100, unless you change that with `min` and `max`. `showValue` writes it next to the bar as a percentage of that range.

On top of Material UI's own colors, you can use the ones slick-ui adds to the theme, such as `alert`, `urgent` or `darkGreen`. The track behind the bar is a lighter shade of the same color.

Only `primary` and `darkGrey` have the 3:1 contrast against their track that WCAG asks for. With any other color, use `showValue` or write the progress out, so that everyone can read it.

It is 6px high with rounded ends. Use `size` for a 4px `small` one, which is as high as Material UI's, or a 10px `large` one.

Screen readers need a name for it. Point `aria-labelledby` at the text that says what is loading, as in the stories, or give it an `aria-label`. Every other prop, such as `min`, `max`, `className` or `sx`, goes to the Material LinearProgress.

#### Sources

---

- https://mui.com/components/progress/
