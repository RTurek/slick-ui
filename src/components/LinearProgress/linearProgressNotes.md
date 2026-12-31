#### LinearProgress

---

This is a wrapper component for Material LinearProgress, mostly to apply custom styling and to show the value next to the bar

#### Notes

---

Give it a `value` to show how far something has got, such as an upload. Without one, it keeps moving, for when you can't tell how long something will take. You don't have to set the `variant` for that. It stands still for people who have asked their system for less motion. Set it to `buffer` to also show how far ahead something has loaded, with `valueBuffer`.

`value` goes from 0 to 100, unless you change that with `min` and `max`. `showValue` writes it next to the bar as a percentage of that range.

On top of Material UI's own colors, you can use the ones slick-ui adds to the theme, such as `alert`, `urgent` or `darkGreen`. The track behind the bar is a lighter shade of the same color.

Only `primary` and `darkGrey` have the 3:1 contrast against their track that WCAG asks for. With any other color, use `showValue` or write the progress out, so that everyone can read it. A bar that keeps moving has no value to show, so say what is loading in text next to it, as in the stories.

It is 6px high with rounded ends. Use `size` for a 4px `small` one, which is as high as Material UI's, or a 10px `large` one.

Screen readers need a name for it. Point `aria-labelledby` at the text that says what is loading, as in the stories, or give it an `aria-label`. If it stands for a part of the page that is loading, give it an `id`, point that part's `aria-describedby` at it, and set `aria-busy` on that part until it is done.

It fills the width of its parent. Every other prop, such as `className`, `sx` or `ref`, goes to the Material LinearProgress, and not to the percentage next to it. So in a flex row, or inside something that needs its ref, such as a Tooltip, wrap it in an element of your own.

#### Sources

---

- https://mui.com/components/progress/
