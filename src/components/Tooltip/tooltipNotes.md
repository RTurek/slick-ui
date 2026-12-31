#### Tooltip

---

This is a wrapper component for Material Tooltip, mostly to apply custom styling and to give it the colors of the theme

#### Notes

---

It shows its `title` when the element inside it is hovered, focused or touched for a while. Put a short label or hint in it, never something people need to do their task, because keyboard users can't reach anything in it and on a touch screen it only shows after a long touch.

On top of the theme's `primary` and `secondary`, you can use the colors that slick-ui adds to it, such as `alert`, `urgent` or `darkGreen`. The text is white or dark, whichever has the most contrast with the color, so every color can be read.

It has an arrow and sits above the element, and it flips to the other side when there is no room. Besides Material UI's own `small` text, it also comes in `medium` and `large`. After a long touch, Material UI shows it in its own touch size instead, 14px text with more padding, whatever the `size`.

The element inside it has to be able to hold a ref, as Material UI's buttons and plain HTML elements can. With a text `title`, the tooltip names the element, which suits an icon button. A `title` that isn't text only names the element while the tooltip is open, so give the element its own `aria-label` as well. When the element already has a name, such as a button with text, add `describeChild` so that the title describes it instead.

A disabled button gets no mouse events, so wrap it in a `span` and add `describeChild` to show a tooltip on it, as in the On Disabled Button story. The tooltip is then on the `span`: keyboard users can't reach it and screen readers don't read it with the button, so tell them why it is disabled somewhere else too.

Every other prop, such as `leaveDelay`, `enterTouchDelay` or `slotProps`, goes to the Material Tooltip. `className` goes to the element inside it, like in Material UI.

#### Sources

---

- https://mui.com/components/tooltips/
