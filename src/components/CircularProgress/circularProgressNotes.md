#### CircularProgress

---

This is a wrapper component for Material CircularProgress, mostly to apply custom styling and to show the value in the middle of the circle

#### Notes

---

Give it a `value` to show how far something has got, such as an upload. Without one, it keeps turning, for when you can't tell how long something will take. You don't have to set the `variant` for that. For people who have asked their system for less motion, it only turns, and its arc no longer grows and shrinks.

`value` goes from 0 to 100, unless you change that with `min` and `max`. `showValue` writes it in the middle of the circle as a percentage of that range.

On top of Material UI's own colors, you can use the ones slick-ui adds to the theme, such as `alert`, `urgent` or `darkGreen`. The track behind the arc is a lighter shade of the same color. Turn it off with `enableTrackSlot={false}`. Use `color="inherit"` to take the color of the text around it, for example on a dark background.

Only `primary`, `info` and `darkGrey` have the 3:1 contrast against their track that WCAG asks for. With any other color, use `showValue` or write the progress out, so that everyone can read it. A circle that keeps turning has no value to show, so say what is loading in text next to it, as in the stories.

It is 40px wide, as in Material UI, with a slightly thicker arc that has rounded ends. Use `size` for a 24px `small` one, which fits on a line of text, or a 56px `large` one. The percentage in a `small` one is only 8px, so write the progress out next to it instead, or use a bigger one. They all grow with the font size of the page. For any other size, set `width` and `height` in `style`, because `sx` can't override Material UI's.

Screen readers need a name for it. Point `aria-labelledby` at the text that says what is loading, as in the stories, or give it an `aria-label`. If it stands for a part of the page that is loading, give it an `id`, point that part's `aria-describedby` at it, and set `aria-busy` on that part until it is done.

Every other prop, such as `className`, `sx` or `ref`, goes to the Material CircularProgress, and not to the percentage in its middle. So to give it a margin or a position, or to put it inside something that needs its ref, such as a Tooltip, wrap it in an element of your own.

#### Sources

---

- https://mui.com/components/progress/
