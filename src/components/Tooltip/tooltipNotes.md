#### Tooltip

---

This is a wrapper component for Material Tooltip, mostly to apply custom styling and to give it the colors of the theme

#### Notes

---

It shows its `title` when the element inside it is hovered, focused or touched for a while. Put a short label or hint in it, never something people need to do their task, because they can't click anything in it and it isn't there on every device.

On top of the theme's `primary` and `secondary`, you can use the colors that slick-ui adds to it, such as `alert`, `urgent` or `darkGreen`. The text is white or dark, whichever has the most contrast with the color, so every color can be read.

It comes with an arrow and above the element, and it flips to the other side when there is no room. Besides Material UI's own `small` text, it also comes in `medium` and `large`. On a touch screen, Material UI makes the text bigger, whatever the size.

The element inside it has to be able to hold a ref, as Material UI's buttons and plain HTML elements can. With a text `title`, the tooltip names the element, which suits an icon button. When the element already has a name, such as a button with text, add `describeChild` so that the title describes it instead.

A disabled button gets no mouse events, so wrap it in a `span` to show a tooltip on it, as in the On Disabled Button story. Keyboard users can't reach a disabled button, so tell them why it is disabled somewhere else too.

Every other prop, such as `enterDelay`, `followCursor` or `slotProps`, goes to the Material Tooltip. `className` goes to the element inside it, like in Material UI.

#### Sources

---

- https://mui.com/components/tooltips/
