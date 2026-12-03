---
'@envsemble/envui': minor
---

Switch has a new look that matches the rounded rectangles of buttons and fields: its track is a rounded rectangle as round for its height as a small button, with a square thumb that fills half of it. It is a little lower than before, 36 by 20 px at the compact scale and 40 by 22 px at the comfortable one, and its corners follow the theme's `corners`.

Its colors are neutral and it has no ring. Off, it is a faint track with a quiet thumb. On, the track turns dark grey under a white thumb in light; in dark the track stays and the thumb lights up. At high contrast a switch keeps its colors, the ring, the thumb in the control color and the primary fill when on; its ring no longer darkens under the pointer.

The switch takes its colors from new tokens, `--env-color-bg-switch-on`, `--env-color-bg-switch-thumb` and `--env-color-bg-switch-thumb-on` with their hover and pressed grades, and `--env-color-border-switch`. A switch that is on no longer takes `--env-color-bg-primary-emphasis`. An application that sets that token for its brand and wants its switches in the brand color sets `--env-switch-selected` on them, which carries the on-emphasis thumb as before, or sets the tokens: `--env-color-bg-switch-on` with its hover and pressed grades, and `--env-color-bg-switch-thumb-on` for a thumb that reads on that fill in dark. The color properties work as before, and `--env-switch-outline` still draws the track's ring when set.
