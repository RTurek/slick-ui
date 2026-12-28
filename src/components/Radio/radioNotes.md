#### Radio

---

This is a wrapper component for Material Radio and FormControlLabel, so that a radio button and its label come as one component

#### Notes

---

Put the buttons of one choice in a Material `RadioGroup`, and give each one a `value`. The group then checks the one whose `value` matches its own, gives them all its `name`, and calls its `onChange` with the picked value. Name the group with a `FormLabel` and `aria-labelledby`, as in the Group story.

On top of Material UI's own colors, you can use the ones slick-ui adds to the theme, such as `alert`, `urgent` or `darkGreen`. They are used when it is checked, and are greyed out when it is disabled, just like Material UI's own colors.

On a white background, `secondary`, `success`, `warning`, `urgent` and `darkGreen` have less than the 3:1 contrast that WCAG asks for. Use one of the others when the button has to be easy to see for everyone.

Besides Material UI's `small` and `medium`, it also comes in `large`, the same sizes as the Checkbox.

Clicking the label picks the button. Without a `label`, give it a name with `slotProps={{ input: { 'aria-label': '...' } }}`, for example in a table row.

`disabled` and `required` also change the label: `disabled` greys it out and `required` adds an asterisk. Inside a `FormControl`, the button takes `disabled` from it. Every other prop, such as `name`, `slotProps` or `sx`, goes to the Material Radio.

#### Sources

---

- https://mui.com/components/radio-buttons/
