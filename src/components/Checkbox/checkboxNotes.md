#### Checkbox

---

This is a wrapper component for Material Checkbox and FormControlLabel, so that a checkbox and its label come as one component

#### Notes

---

On top of Material UI's own colors, you can use the ones slick-ui adds to the theme, such as `alert`, `urgent` or `darkGreen`. They are used when it is checked or indeterminate, and are greyed out when it is disabled, just like Material UI's own colors.

On a white background, `secondary`, `success`, `warning`, `urgent` and `darkGreen` have less than the 3:1 contrast that WCAG asks for. Use one of the others when the box has to be easy to see for everyone.

Clicking the label toggles the box. Without a `label`, give it a name with `slotProps={{ input: { 'aria-label': '...' } }}`, for example in a table row.

`disabled` and `required` also change the label. Inside a `FormControl`, the checkbox takes `disabled` from it. Every other prop, such as `name`, `value`, `slotProps` or `sx`, goes to the Material Checkbox.

#### Sources

---

- https://mui.com/components/checkboxes/
