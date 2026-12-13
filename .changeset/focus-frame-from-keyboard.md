---
'@envsemble/envui': minor
---

The blue focus frame now shows only when people move with the keyboard. A text field, text area, Combobox, Select, DatePicker, TimePicker, Field control, ColorPicker field, Composer or CommandPalette search that is clicked or tapped, or whose list has taken focus, keeps a single neutral edge, the color it takes under the pointer; reached with <kbd>Tab</kbd>, it shows the blue frame as before. An invalid field keeps its red edge. Typing in a field doesn't bring the frame back. Before the page's scripts run, the frame shows on focus as it did.

A chosen option is quieter than the one under the pointer or the arrow keys: in Combobox and Select lists and in Menu's radio items it shows its check mark and medium text without a fill, and only the highlighted option takes the highlight fill. ColorPicker's button no longer turns blue while its popover is open, and DropZone's dashed edge stays neutral under the pointer.

`--env-text-field-indicator` now colors the edge only while the field is focused from the keyboard, and the caret; a pressed field takes the pointer's neutral edge.
