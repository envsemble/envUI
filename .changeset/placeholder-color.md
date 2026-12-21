---
'@envsemble/envui': minor
'@envsemble/eslint-plugin-envui': minor
'@envsemble/stylelint-config-envui': minor
---

An empty field's placeholder is a step quieter than muted text, in the new `--env-color-fg-placeholder`, so it no longer reads as a value already typed: TextField, Textarea, Select, DatePicker and Composer take it on their default fill. A ghost or read-only field keeps the muted placeholder, which its fill already sets apart. High contrast keeps placeholders as strong as muted text. A placeholder of your own, as in a rich-text editor, takes `--env-color-fg-placeholder` to match.
