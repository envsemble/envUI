# Changelog

## 3.4.0 — 2026-12-22

A minor release: an empty field's placeholder is a clear gray, well below muted text, so an empty field never looks filled in.

### Minor Changes

- An empty field's placeholder is well below muted text, in the new `--env-color-fg-placeholder`, at 2:1 or more on every ground a field sits on, so it no longer reads as a value already typed: TextField, Textarea, Select, DatePicker and Composer take it on their default fill. A ghost or read-only field keeps the muted placeholder, which its fill already sets apart. High contrast keeps placeholders as strong as muted text. A placeholder of your own, as in a rich-text editor, takes `--env-color-fg-placeholder` to match.

## 3.3.0 — 2026-12-14

A minor release: code blocks number their lines and highlight PowerShell, Python, batch and VBScript, and the blue focus frame shows only for keyboard navigation.

### Minor Changes

- CodeBlock and HighlightedCodeBlock take `lineNumbers`, which numbers the lines from 1 in a gutter at their start, as an editor does, for a file shown in full. The numbers are not part of the text: selecting and copying the code gives the source alone. With `wrap`, a wrapped line continues after the gutter. A line ending that closes the source starts no numbered line.
- HighlightedCodeBlock now highlights PowerShell, Python, Windows batch files and VBScript. Name the `language` as `powershell`, `ps1`, `psm1`, `psd1` or `pwsh`; `python` or `py`; `bat`, `batch` or `cmd`; and `vbscript`, `vbs` or `vb`. The highlighter loads with the first block, as before, and its download grows by about 17 kB gzipped.
- The blue focus frame now shows only when people move with the keyboard. A text field, text area, Combobox, Select, DatePicker, TimePicker, Field control, ColorPicker field, Composer or CommandPalette search that is clicked or tapped, or whose list has taken focus, keeps a single neutral edge, the color it takes under the pointer; reached with <kbd>Tab</kbd>, it shows the blue frame as before. An invalid field keeps its red edge. Typing in a field doesn't bring the frame back. Before the page's scripts run, the frame shows on focus as it did.

  A chosen option is quieter than the one under the pointer or the arrow keys: in Combobox and Select lists and in Menu's radio items it shows its check mark and medium text without a fill, and only the highlighted option takes the highlight fill. ColorPicker's button no longer turns blue while its popover is open, and DropZone's dashed edge stays neutral under the pointer.

  `--env-text-field-indicator` now colors the edge only while the field is focused from the keyboard, and the caret; a pressed field takes the pointer's neutral edge.

### Patch Changes

- In a DescriptionList with `controls`, a label beside a text area now sits on its first line, as it does beside a one-line field.

## 3.2.0 — 2026-12-03

A minor release: Switch becomes a rounded rectangle with a wide thumb, in neutral colors, to match buttons and fields.

### Minor Changes

- Switch has a new look that matches the rounded rectangles of buttons and fields: its track is a rounded rectangle as round for its height as a small button, with a square thumb that fills half of it. It is a little lower than before, 36 by 20 px at the compact scale and 40 by 22 px at the comfortable one, and its corners follow the theme's `corners`.

  Its colors are neutral and it has no ring. Off, it is a faint track with a quiet thumb. On, the track turns dark grey under a white thumb in light; in dark the track stays and the thumb lights up. At high contrast a switch keeps its colors, the ring, the thumb in the control color and the primary fill when on; its ring no longer darkens under the pointer.

  The switch takes its colors from new tokens, `--env-color-bg-switch-on`, `--env-color-bg-switch-thumb` and `--env-color-bg-switch-thumb-on` with their hover and pressed grades, and `--env-color-border-switch`. A switch that is on no longer takes `--env-color-bg-primary-emphasis`. An application that sets that token for its brand and wants its switches in the brand color sets `--env-switch-selected` on them, which carries the on-emphasis thumb as before, or sets the tokens: `--env-color-bg-switch-on` with its hover and pressed grades, and `--env-color-bg-switch-thumb-on` for a thumb that reads on that fill in dark. The color properties work as before, and `--env-switch-outline` still draws the track's ring when set.

## 3.1.0 — 2026-11-30

A minor release: Select can show the chosen option's description on its trigger.

### Minor Changes

- Select takes `valueDescription`: the trigger shows the chosen option's `description` too, muted after its label, such as Stable, then Tested releases, and keeps the width of its longest option and description. Off by default. See [Select](https://github.com/envsemble/envUI/blob/main/docs/components/select.md).

## 3.0.1 — 2026-11-21

A patch release with one fix, to CodeBlock.

### Patch Changes

- CodeBlock: code that scrolls sideways now runs to the block's edges instead of being cut off at its padding, so scrolling no longer narrows what shows. At rest the code keeps the same inset, and the focus ring of the scrolling code sits inside the block.

## 3.0.0 — 2026-11-21

envUI 3.0 gives each place one name and leaves the application its own decisions. Components that belong to one kind of product leave the library (AnimatedNumber, CalendarHeatmap, DiffStat, Rating, MarkdownEditor, RichTextEditor and dev mode), content before a label is always `start`, and where a theme preference or a pane's width is kept is the application's call. Halo is new, a breathing halo that points at the one thing to look at next, and NavigationRail's current destination now looks like the drawer's current row. Each breaking change below says what to write instead.

### Major Changes

- AnimatedNumber leaves the library: a number that rolls to its new value is one effect, not a component every app needs.

  Breaking changes:

  - `AnimatedNumber` and `AnimatedNumberProps` are removed, with the parts `env-animated-number`, `env-animated-number-value` and `env-animated-number-previous` and their states `data-direction` (`up` and `down`) and `data-value`: write the number as plain text, such as `Show {total} tasks`. An app that wants it to roll animates it itself, timed by `--env-motion-duration-medium` and `--env-motion-ease-enter`, and only under `prefers-reduced-motion: no-preference`.

- CalendarHeatmap leaves the library: a calendar of daily counts is a code host's contribution grid, the application's to design.

  Breaking changes:

  - `CalendarHeatmap`, `CalendarHeatmapProps`, `CalendarHeatmapDay` and `CalendarHeatmapCell` are removed, with the parts `env-calendar-heatmap`, `env-calendar-heatmap-corner`, `env-calendar-heatmap-day`, `env-calendar-heatmap-grid`, `env-calendar-heatmap-month`, `env-calendar-heatmap-pad`, `env-calendar-heatmap-scroll`, `env-calendar-heatmap-swatch`, `env-calendar-heatmap-tooltip`, `env-calendar-heatmap-tooltip-positioner`, `env-calendar-heatmap-weekday` and `env-calendar-heatmap-legend`, their states `data-date`, `data-day`, `data-level`, `data-closed` and `data-tone` (`primary`, `accent`, `neutral`, `success`, `warning`, `danger` and `done`), and EnvUIProvider's `messages.calendarHeatmap`: an app that shows one builds its own, such as an element with `role="grid"` holding a `role="row"` per weekday, whose days are each a `role="gridcell"` inside a `<Tooltip>`, colored by mixing a tone's text color, such as `var(--env-color-fg-success)`, into `var(--env-color-bg-page)`.

- CommandPalette groups its items only as Select and Combobox do, in `{ label, items }` groups; an item's `group` key is removed.

  Breaking changes:

  - `CommandPaletteItem.group` is removed. Pass the groups in `items` or `suggestedItems`: `items={[{ label: 'Documents', items: documents }]}` in place of `items={documents.map((document) => ({ ...document, group: 'Documents' }))}`. A group with no items shows no heading.
  - `CommandPaletteItem` reserves `items`: an entry with an `items` array is a group.

- Dev mode is removed. The lint rules, the contrast of the tokens and the components' accessibility already hold what its readout checked, and a page's layout is the browser's developer tools' to show.

  Breaking changes:

  - The entry point `@envsemble/envui/dev` is removed, with `installDevMode`, `layout`, `window.envui.layout`, the Alt+Shift+D view and the types `DevModeHandle`, `DevModeOptions`, `LayoutApi`, `LayoutAtResult`, `LayoutOptions`, `LayoutSize`, `LayoutProblem`, `LayoutProblemRule`, `PartsEntry`, `PartsFile` and `SkeletonShiftOptions`: delete the `import('@envsemble/envui/dev')` behind the development check. Lint with [`@envsemble/eslint-plugin-envui` and `@envsemble/stylelint-config-envui`](https://github.com/envsemble/envUI/blob/main/docs/setup.md), and inspect a page's layout in the browser's developer tools.

- DiffStat leaves the library: a change's line counts as one pill is one product's display, and CodeDiff's file header already shows them. `countDiffLines` from `@envsemble/envui/diff` still counts them.

  Breaking changes:

  - `DiffStat` and `DiffStatProps` are removed, with the parts `env-diff-stat`, `env-diff-stat-additions`, `env-diff-stat-deletions` and `env-diff-stat-label` and EnvUIProvider's `messages.diffStat`: write `<Badge>` with `+12` in `var(--env-color-fg-success)`, `−3` in `var(--env-color-fg-danger)` and `<VisuallyHidden>12 added lines and 3 removed lines</VisuallyHidden>`.

- DocumentTabs: a tab carries its item's `value` in `data-value`, the attribute named after that prop, and `onClose`, `onPin` and `onReorder` name what they receive `value` and `values`. See [DocumentTabs](https://github.com/envsemble/envUI/blob/main/docs/components/document-tabs.md).

  Breaking changes:

  - The state `data-tab-id` on `env-document-tabs-tab` is now `data-value`: select a tab with `.env-document-tabs-tab[data-value="…"]`.

- TopBar: its loading bar is the only one envUI renders, so `env-loading-bar` always lies along the top bar's edge and the part that said so goes. See [TopBar](https://github.com/envsemble/envUI/blob/main/docs/components/top-bar.md).

  Breaking changes:

  - The part `env-loading-bar-contained` is removed: select the bar with `.env-loading-bar`, or with `.env-top-bar-loading-bar` for TopBar's.

- MarkdownEditor is removed. An editor's storage format, toolbar, link picking and uploads are the application's decisions, so the editor is the application's own. `@envsemble/envui/markdown` keeps Markdown, which shows what was written in envUI's typography.

  Breaking changes:

  - `MarkdownEditor` is removed from `@envsemble/envui/markdown`, with the types `MarkdownEditorProps`, `MarkdownEditorActions`, `MarkdownEditorMode`, `MarkdownCommand`, `MarkdownLink` and `MarkdownLinkRequest`, the `markdownEditor`, `editor` and `linkDialog` messages, the parts `env-markdown-editor`, `env-markdown-editor-input`, `env-markdown-editor-view`, `env-markdown-editor-views` and `env-markdown-editor-write`, and the editor toolbar's `env-editor-toolbar` and `env-editor-status`. Write Markdown in a [Textarea](https://github.com/envsemble/envUI/blob/main/docs/components/text-field.md), or the application's own editor, and show it with [Markdown](https://github.com/envsemble/envUI/blob/main/docs/components/markdown.md), such as a SegmentedControl that switches between the two.

- MessageList: a reply on its way is a Message with `status="working"`, rendered last, with the list's `aria-busy` set while it streams in. It lines up with the other messages, takes the agent's Avatar in `start`, and a Stop button in its `actions` reaches the keyboard and assistive technology, which the hidden busy row did not. See [Message](https://github.com/envsemble/envUI/blob/main/docs/components/message.md).

  Breaking changes:

  - MessageList's `busy`, `busyAuthor` and `busyLabel` are removed, with the part `env-message-list-busy`: write `aria-busy={replying}` on the MessageList and, last in it, `<Message from="other" author="Agent" status="working" statusLabel="Thinking">{replySoFar}</Message>`.

- Pagination requires `onPageChange`, `pageHref` or both, so a pager that leads nowhere doesn't compile. See [Pagination](https://github.com/envsemble/envUI/blob/main/docs/components/pagination.md).

  Breaking changes:

  - `PaginationProps` is a type instead of an interface, a union of `onPageChange` and `pageHref`. An interface that extends it writes a type alias with an intersection instead.
  - `TreeRowElementProps` is renamed `TreeItemElementProps`, the type of a Tree row's `itemProps`.
  - `NavigationLabels` is removed: NavigationRail and NavigationBar take `visibleLabel={false}` in place of `labels="tooltip"`.

- One leading slot, `start`, holds the content before a label everywhere: Menu's items and submenus, a CommandPalette item, Button, Badge, TextField, a SegmentedControl item, a Tree item, a DocumentTabs tab, Pager.Previous and the rows of Combobox and Select; Button's and Pager.Next's `end` holds everything after their label. An envUI icon in either takes the icon size and other content, such as an Avatar, keeps its own; a menu widens its leading column only when some row's start holds more than an icon. A Combobox option's `start` renders through the row's start slot, at the size it had. See [Menu](https://github.com/envsemble/envUI/blob/main/docs/components/menu.md) and [Button](https://github.com/envsemble/envUI/blob/main/docs/components/button.md).

  Breaking changes:

  - `icon` on `Menu.Item`, `Menu.CheckboxItem`, `Menu.RadioItem` and `Menu.Submenu` is removed: write `start={<IconSettings />}`.
  - A CommandPalette item's `icon` is removed: write `start: <IconSettings />`.
  - Button's and ConfirmButton's `startIcon` is removed, with the part `env-button-start-icon`: write `start={<IconAdd />}`; the content is in `env-button-start`.
  - Badge's `icon` is removed: write `start={<IconCheckCircle />}`, or `start={null}` for a done badge without its check mark. Assistive technology reads `start` unless the content hides itself, as an envUI icon without a label does.
  - The part `env-list-row-icon` of the rows of Select, Combobox and CommandPalette is removed: the content before a row's name is in `env-list-row-start`.
  - TextField's `startIcon` is removed, with the state `data-start-icon` on `env-text-field-control`: write `start={<IconMail />}`; the content is still in `env-text-field-start`, and the state is `data-start`.
  - A SegmentedControl item's `icon` is removed, with the part `env-segmented-control-item-icon`: write `start: <IconViewList />`; the content is in `env-segmented-control-item-start`.
  - A Tree item's `icon` is removed, with the part `env-tree-icon`: write `start: <IconFolder />`; the content is in `env-tree-start`.
  - A DocumentTabs item's `icon` is removed: write `start: <IconDescription />`; the content is in `env-document-tabs-tab-start`.
  - Pager.Previous's and Pager.Next's `icon` is removed: write `start={<IconArrowBack />}` on Pager.Previous and `end={<IconArrowForward />}` on Pager.Next; the content is in `env-pager-link-start` and `env-pager-link-end`. `Pager.LinkProps` no longer has `icon`, `Pager.PreviousProps` adds `start` to it and `Pager.NextProps` `end`.
  - Button's, ConfirmButton's and DialogClose's `endIcon` is removed, with the part `env-button-end-icon`: write `end={<IconChevronRight />}`; the content is in `env-button-end`, which sits at the far end of a full-width button.
  - `start` and `end` size envUI's icons and a Graphic, not a raw `<svg>` or another package's icon component, which `icon`, `startIcon` and `endIcon` wrapped: wrap those in `<Graphic alt="">`.

- DatePicker, TimePicker, MonthPicker and Menubar.Menu name what their `onOpenChange` receives the way every other overlay does: `DatePickerOpenChangeDetails`, `TimePickerOpenChangeDetails` and `MonthPickerOpenChangeDetails`, with their `…OpenChangeReason` types, and `Menubar.OpenChangeDetails`. The details themselves are the same.

  Breaking changes:

  - `PickerOpenChangeDetails` and `PickerOpenChangeReason` are no longer exported: write `DatePickerOpenChangeDetails` and `DatePickerOpenChangeReason`, or the TimePicker or MonthPicker ones.
  - `Menubar.MenuFocusDetails` is renamed: write `Menubar.OpenChangeDetails`.

- Pagination's `formatRange` is renamed `renderRange`, since it returns content, as every function prop that draws a part is named `render<Part>`; a function named `format<Part>` returns text.

  Breaking changes:

  - Pagination's `formatRange` is now `renderRange`, with the same argument and return type: write `renderRange={({ start, end, total }) => …}`.

- Panes leaves where a pane's width is kept to the application: it no longer writes or reads a cookie. Panes takes `width`, `defaultWidth` and `onWidthChange`, so an application keeps the width people choose wherever it likes, such as in a cookie its server reads, in localStorage or in the user's account, and passes it back. See [Panes](https://github.com/envsemble/envUI/blob/main/docs/components/panes.md).

  Breaking changes:

  - Panes.Root's `persist` and `persistedWidth` and the export `readPanesWidth` are removed. Keep the width in the application and pass it back: `<Panes.Root width={width} onWidthChange={(next, { committed }) => { setWidth(next); if (committed) storeWidth(next); }}>` in place of `<Panes.Root persist="inbox" persistedWidth={readPanesWidth(cookieHeader, 'inbox')}>`, where `width` starts from the width the application stored, such as one its server read from its own cookie, and `storeWidth` keeps it there. A double click on the handle still calls `onWidthChange` with `defaultWidth`.

- Radio names its label's parts as Checkbox and Switch do: `env-radio-label` is the label with the description under it, and `env-radio-label-content` the slot inside it. See [Customize](https://github.com/envsemble/envUI/blob/main/docs/customizing.md).

  Breaking changes:

  - `env-radio-label` is now the wrapper of the label and its description, which had no class: a selector that targeted the label's slot as `env-radio-label` targets `env-radio-label-content`.

- Rating leaves the library: a row of review stars is a consumer and shopping pattern, outside the B2B and developer tools envUI is for.

  Breaking changes:

  - `Rating` and `RatingProps` are removed, with the parts `env-rating`, `env-rating-value`, `env-rating-stars`, `env-rating-star` and `env-rating-star-half`, the star's state `data-fill` (`full` and `half`), the token `--env-color-fg-rating-star` and EnvUIProvider's `messages.rating`: an app that shows a score in stars builds it from Row, Text and IconStar, as one image named such as "4.5 out of 5 stars", with its filled stars in IconStar's `tone="warning"` or the app's own color.

- RichTextEditor and RichText are removed, with the entry point `@envsemble/envui/rich-text`. An editor's storage format, schema, mentions and uploads are the application's decisions, so the editor is the application's own, built on the editor library it chooses.

  Breaking changes:

  - `@envsemble/envui/rich-text` is removed, with `RichTextEditor`, `RichText`, `createRichTextExtensions`, the types `RichTextEditorProps`, `RichTextEditorHandle`, `RichTextProps`, `RichTextReference`, `RichTextReferenceSource`, `RichTextRenderOptions`, `RichTextAttachment`, `RichTextCommand`, `RichTextSlashCommand`, `RichTextSuggestionContent` and `RichTextLinkEvent`, the `MarkdownLink` and `MarkdownLinkRequest` types this entry point also exported, and the `richText` messages. The parts go with them: RichText's `env-rich-text`, `env-rich-text-document`, `env-rich-text-reference`, `env-rich-text-suggestions`, `env-rich-text-suggestions-positioner`, `env-rich-text-task`, `env-rich-text-task-check` and `env-rich-text-task-content`, with the states `data-checked` (`true`, `false`) and `data-reference-id`; RichTextEditor's `env-rich-text-editor`, `env-rich-text-editor-content`, `env-rich-text-editor-control` and `env-rich-text-editor-footer`, with the states `data-disabled`, `data-invalid` and `data-readonly`; and the suggestion list's `env-listbox`, `env-listbox-options` and `env-listbox-empty`. Build the editor on Tiptap or another editor library in the application, and drop the Tiptap and `marked` packages if nothing else needs them. Show saved Markdown read-only with [Markdown](https://github.com/envsemble/envUI/blob/main/docs/components/markdown.md), and take plain text on several lines with Textarea.

- TableOfContents leaves the address to the application's router: each entry is an `#id` link through LinkProvider's link component, which now handles the click, so the router, or else the browser, changes the address and decides whether a jump adds a history entry. envUI still scrolls the section into view, focuses it and marks it current. `onNavigate` is called with the section's id and the click before envUI's scroll; call `preventDefault` in it to make the jump yourself. See [TableOfContents](https://github.com/envsemble/envUI/blob/main/docs/components/table-of-contents.md).

  Breaking changes:

  - TableOfContents no longer calls `history.pushState` itself. A click on an entry reaches LinkProvider's link component, as a click on any other envUI link does: a router link that handles `#id` links changes the address its own way, and without one the browser follows the fragment. To keep the address as it is, call `event.preventDefault()` in `onNavigate` and scroll to the section yourself.

- Table.Root's scroll region takes its class through `regionProps`, with its style, ref, data attributes and listeners, so the region has one way to set each. See [Table](https://github.com/envsemble/envUI/blob/main/docs/components/table.md).

  Breaking changes:

  - Table.Root's `regionClassName` is removed: write `regionProps={{ className }}`.

- ThemePreferenceProvider leaves where the theme preference is kept to the application: it takes `preference`, `defaultPreference` and `onPreferenceChange`, so an application keeps the choice in a cookie, so a server-rendered page matches it, or in the user's account, so it follows them across devices. The provider no longer reads or writes localStorage. `@envsemble/envui/theme-storage` keeps it in localStorage for an application that wants that: `useStoredThemePreference` returns the props to spread on the provider and follows a choice made in another tab, and `createStoredThemeBootstrapScript` reads it before the first paint. See [Setup](https://github.com/envsemble/envUI/blob/main/docs/setup.md#theme-preference).

  Breaking changes:

  - ThemePreferenceProvider no longer stores the preference. To keep it in localStorage as before, write `const storedTheme = useStoredThemePreference({ storageKey: 'app-theme' })` and `<ThemePreferenceProvider theme={theme} {...storedTheme}>`, with `useStoredThemePreference` from `@envsemble/envui/theme-storage`; to keep it elsewhere, pass `preference` and `onPreferenceChange`.
  - `ThemeDefinition` and `defineTheme` no longer take `storageKey` and `defaultPreference`. Pass the storage key to `useStoredThemePreference` and `createStoredThemeBootstrapScript` as `{ storageKey }`, and the default as ThemePreferenceProvider's `defaultPreference` prop or the storage options' `defaultPreference`.
  - `createThemeBootstrapScript` no longer reads localStorage: it paints the preference given as `createThemeBootstrapScript(theme, { preference })`, or the system theme. For the stored preference, write `createStoredThemeBootstrapScript(theme, { storageKey })` from `@envsemble/envui/theme-storage` in its place.

- ToastProvider: a notification's actions are one list, `actions`, such as Undo, or Undo and View, in the order given with the main one last, wrapping when they don't fit. See [Toast](https://github.com/envsemble/envUI/blob/main/docs/components/toast.md).

  Breaking changes:

  - A notification's single `action` is removed. Write `actions: [{ label: 'Undo', onClick: undo }]` instead of `action: { label: 'Undo', onClick: undo }`.
  - `ToastAction` is a union instead of an interface: a button with `onClick`, or a link with `href` and an optional `onClick`. An interface that extends it writes a type alias with an intersection instead.

### Minor Changes

- AvatarGroup: a person takes `itemProps`, more props for their avatar, or for its link or button when it is pressable, such as data attributes for tests or a title; its class joins the avatar's, and the avatar's name and role stay. A person takes the same `name`, `src`, `fallback`, `hue`, `badge` and `selected` as Avatar, typed from AvatarProps. See [Avatar](https://github.com/envsemble/envUI/blob/main/docs/components/avatar.md).
- Breadcrumbs: a crumb's `itemProps` sets more props on its link, button or text, such as `target` and `rel` to open it in a new tab, or data attributes for tests; its class joins the crumb's, and the crumb's `aria-current` and name stay its own. See [Breadcrumbs](https://github.com/envsemble/envUI/blob/main/docs/components/breadcrumbs.md).
- Combobox: a group's heading takes content, as Select's does, such as an icon or a count beside the group's name. The type of `ComboboxGroup.label` widens from `string` to `ReactNode`: groups an app passes in keep working, and code that reads a group's label back as a string needs a check that it is one. See [Combobox](https://github.com/envsemble/envUI/blob/main/docs/components/combobox.md).
- DocumentTabs: a tab's `label` takes content, such as a dimmed folder before a name two tabs share, and the tab, its native tooltip, its close button and its context menu are named by its text: the new `textValue`, else the label when it is a string, else the label's rendered text. A tab's new `itemProps` sets more props on its element, such as a className or data attributes for tests; its `onPointerDown`, `onMouseDown` and `onAuxClick` run before the tab's own, and its other handlers after the tab's own. The type of `DocumentTabsItem.label` widens from `string` to `ReactNode`: tabs an app passes in keep working, and code that reads `label` back as a string needs a check that it is one, or `textValue`. See [DocumentTabs](https://github.com/envsemble/envUI/blob/main/docs/components/document-tabs.md).
- DropZone takes `render`, another element to render the zone as, such as the application's own panel or table region, which then takes dropped files and gets the zone's `data-drag-over`; and `target={false}` leaves out the target button, for content with its own Browse button that opens the picker through `inputRef`, while the label and description name the zone as a group. See [DropZone](https://github.com/envsemble/envUI/blob/main/docs/components/drop-zone.md).
- Halo: a new component that draws a soft halo breathing around what it holds, to point at the one control or region to look at next, such as the first step of onboarding or a product tour. The halo stays outside its content, takes no room and is hidden from assistive technology; it holds still with a reduced-motion preference and shows in the system highlight color with forced colors. `tone` is `accent` or `primary`, `--env-halo-indicator` gives it any other color, and `--env-halo-radius` the corners it follows. `render={<div />}` wraps a block, and without children a Halo is the box the application places, such as over a region it measured. See [Halo](https://github.com/envsemble/envUI/blob/main/docs/components/halo.md).
- IconButton takes `render`, as Button does: another element to render the button as, such as a label for a file input shaped like an icon button. Its class, look, state attributes, icon and handlers merge into that element's props, and a disabled one reports aria-disabled and blocks presses. See [Button](https://github.com/envsemble/envUI/blob/main/docs/components/button.md).
- Select, Combobox and CommandPalette: an option takes `itemProps`, more props for its element, such as a title or data attributes for tests, its class beside the option's own; the option's role, id and ARIA attributes stay its own. See [Select](https://github.com/envsemble/envUI/blob/main/docs/components/select.md), [Combobox](https://github.com/envsemble/envUI/blob/main/docs/components/combobox.md) and [CommandPalette](https://github.com/envsemble/envUI/blob/main/docs/components/command-palette.md).
- Markdown: `allowLinkSchemes` lets links take the application's own schemes beside the safe ones, such as `allowLinkSchemes={['vscode']}` for links that open the editor, and keeps the safe-link check for every other link: a `javascript:` link still renders as plain text, and `javascript`, `data` and `vbscript` are refused even when listed. See [Markdown](https://github.com/envsemble/envUI/blob/main/docs/components/markdown.md).
- Meter: `label` is optional, as on Progress, for a bare bar named with `aria-label` or `aria-labelledby`, such as in a table's usage column; without a label or `valueText` the bar has no row above it. See [Meter](https://github.com/envsemble/envUI/blob/main/docs/components/meter.md).
- NavigationRail's current destination now looks like a NavigationDrawer's current row: the whole item, icon and label, takes the selected fill with the drawer's corners, its label turns semibold and its icon stays filled. Before, only a rounded rectangle behind the icon was filled. Hover and press fill the whole item too, the keyboard focus ring goes around it, and the rail has a small inline padding so the items sit inside it. NavigationBar is unchanged.

  `--env-navigation-rail-item-selected` now colors the current item's fill, and `--env-navigation-rail-item-selected-content` its icon and label; `--env-navigation-rail-item-container` colors each item's fill at rest.

- Radio: `labelPlacement="start"` puts the label before the radio, as on Checkbox and Switch, keeping the native label that names and chooses it. See [Radio](https://github.com/envsemble/envUI/blob/main/docs/components/radio.md).
- List: a row's `control` takes any field, such as a Select, a SegmentedControl, a Slider, a TextField, a Combobox, a RadioGroup, a picker or a Calendar, as well as a Switch, a Checkbox or a Radio. A field there with no name of its own is named by the row's `label` and described by its `description`, so a settings row writes its label once: `<List.Item label="Theme" description="Follows the system until set" control={<Select items={themes} />} />`. A field with its own `label`, `aria-label` or `aria-labelledby` keeps it. SegmentedControl's `aria-label` and Slider's `label` are optional for this. See [List](https://github.com/envsemble/envUI/blob/main/docs/components/list.md).

### Patch Changes

- CommandPalette: an item whose label is content and that has no `textValue` takes the label's rendered text as its text, rather than its id.

## 2.1.0 — 2026-11-19

envUI 2.1 lets an app put what it wants where it wants. Labels across the library take any content again, components gain start, end, header and action slots and render functions, rows and items pass an app's own props through, and the lint rules report only real mistakes. Nothing breaks: every 2.0 call compiles and renders as before, and the few item types that widened say what code that reads them back needs.

### Minor Changes

- Accordion: an item takes `end`, content beside its heading and outside its button, such as a Switch, a Badge with a Menu, or a Delete IconButton. `indicator` replaces the plus and minus with the application's own, such as a chevron, or `null` for none, and `indicatorPlacement="end"` moves it after the title; set on Accordion.Root they apply to every item, and an item's own replace them. See [Accordion](https://github.com/envsemble/envUI/blob/main/docs/components/accordion.md).
- Alert: `title` takes any content again, as in 1.x, such as a branch name in Code or a link, and `actionsPlacement="end"` puts the actions at the end of the alert's row, before the dismiss button, as in a one-line banner such as "Sync paused. Resume"; they move below the message where the alert is too narrow for both. See [Alert](https://github.com/envsemble/envUI/blob/main/docs/components/alert.md).
- AvatarButton: `description` takes any content, such as an organization's name with its plan's Badge, and the button passes `hue`, `selected` and `badge` to its avatar, so an account trigger can take an organization's own color or show a presence dot. See [Avatar](https://github.com/envsemble/envUI/blob/main/docs/components/avatar.md).
- Avatar: `fallback` also takes an element, placed on the hue's fill in its deep shade, such as an icon or a Graphic for a bot, an AI agent, a team or a service account. A new `badge` places a small mark at the avatar's bottom end, such as a presence dot, an unread marker or an organization's mark, and moves to the top end while the avatar is selected. See [Avatar](https://github.com/envsemble/envUI/blob/main/docs/components/avatar.md).
- AvatarGroup: each person takes a `hue`, a `badge` such as a presence dot, and a `tooltip` for a pressable avatar, such as the name with a role or an e-mail address. `renderOverflowTooltip` gives the overflow chip's tooltip the application's own content, such as the hidden people with their avatars. Accessible names stay the people's names, and the pile lays out and spreads as before. See [Avatar](https://github.com/envsemble/envUI/blob/main/docs/components/avatar.md).
- Badge: the label takes any content again, as in 1.x, such as a bold value or a RelativeTime in "Expires in 3 days", and still ends with an ellipsis where it is cut short. A new `start` places content before the label, such as an icon, a small Avatar or a color swatch: an envUI icon takes the badge's icon size and other content keeps its own, and assistive technology reads it unless it hides itself, as an unlabelled icon does. A done badge leads with a check mark unless given another `start`, or `null` for none. See [Badge](https://github.com/envsemble/envUI/blob/main/docs/components/badge.md).
- Breadcrumbs: a crumb's `label` takes any content again, as in 1.x, such as an Avatar before a project's name. It names the crumb's link or button, the trail still cuts it short beyond 20 rem, and the tooltip then shows the same content in full. The type widens from `string` to `ReactNode`: labels an app passes in keep working, and code that reads `label` back as a string needs a check that it is one. See [Breadcrumbs](https://github.com/envsemble/envUI/blob/main/docs/components/breadcrumbs.md).
- Button: `start` places content before the label, such as an icon or a small Avatar of the person a button assigns: an envUI icon takes the button's icon size and other content keeps its own, hidden from assistive technology as the label names the button. `render` renders the button as another element, such as a label for a file input or a router's own link in one place: the button's class, look, state attributes, content and handlers merge into its props, and a disabled one reports aria-disabled and blocks presses. See [Button](https://github.com/envsemble/envUI/blob/main/docs/components/button.md).
- Calendar: `isDateUnavailable` makes the days it returns true for unavailable, such as weekends, holidays or booked days, as days outside `min` and `max` are, and `renderDay` gives each day's mark its content in place of the number, such as the number with a dot for a day with events, or a price; each day keeps its role, its name and its keyboard handling. See [DatePicker](https://github.com/envsemble/envUI/blob/main/docs/components/date-picker.md).
- Card: a content card takes `interactive`, and a link or button inside it marked `data-row-target`, such as its title, stretches over the card and takes its click, as in an interactive List row, while every other link, button and field in the card, such as an author's link in the description or a Menu in `headerEnd`, stays clickable above it. A grid of project cards that open on click can keep a title row, a status Badge and an overflow Menu. `headerEnd` puts content at the end of the title row, after the meta, such as an Edit Button or a Menu, as on Dialog and Sheet. `description` is no longer a paragraph, so a list or a row of Badges is valid there; its look is unchanged. See [Card](https://github.com/envsemble/envUI/blob/main/docs/components/card.md).
- Checkbox: `labelPlacement="start"` puts the label before the box, such as an inline Dark mode setting whose label leads, keeping the native label that names and toggles it. See [Checkbox](https://github.com/envsemble/envUI/blob/main/docs/components/checkbox.md).
- CodeBlock and HighlightedCodeBlock: `label` takes any content, such as a file-type icon with a path link, and the code is named by the label as shown. `headerEnd` places content at the end of the heading before the copy button (the part `env-code-block-header-end`), such as Open in editor, Run, or a switch between npm, pnpm and yarn. See [Code](https://github.com/envsemble/envUI/blob/main/docs/components/code.md).
- CodeDiff: `headerEnd` places content at the end of the file header, such as View file, Accept or a status Badge, and `annotations` with `renderAnnotation` attach notes to lines, such as review comments. `layout="split"` sets the two versions side by side at any width, and `headingLevel` sets the level of the failed state's heading for the page's outline. See [Code](https://github.com/envsemble/envUI/blob/main/docs/components/code.md).
- ColorPickerButton: `trigger` opens the picker from the application's own element in place of the swatch button, such as a toolbar's text color button with a bar of the color, given as an element or a function of the color's value; it takes the native props, the opening behavior and, unless it has its own, the name after the label and the color, and `Toolbar.Item` puts it in a toolbar's arrow-key path. It also takes the picker's new `swatchesFirst` and `fields`. See [ColorPicker](https://github.com/envsemble/envUI/blob/main/docs/components/color-picker.md).
- ColorPicker: `fields={false}` leaves out the row of value fields, with its format select, eyedropper and copy button, and `swatchesFirst` shows the swatches above the area, for a compact picker where presets are the usual choice, such as a tag's color. See [ColorPicker](https://github.com/envsemble/envUI/blob/main/docs/components/color-picker.md).
- Combobox: an option takes `end`, content at the end of its row in the list, such as a role Badge or a count, read as part of its name; its label stays the text the field shows once chosen and the default filter matches. See [Combobox](https://github.com/envsemble/envUI/blob/main/docs/components/combobox.md).
- CommandPalette: an item takes `start`, content before its label, such as an icon or a person's Avatar among the results, where an envUI icon takes the icon size and other content keeps its own. `items` and `suggestedItems` take groups, `{ label, items }`, as Select's and Combobox's do, each under a heading that takes content, such as an icon or a count beside the group's name. `searchStart` and `searchEnd` place content in the search row, before the field and after it, such as a scope chip or a mode switch. See [CommandPalette](https://github.com/envsemble/envUI/blob/main/docs/components/command-palette.md).
- Composer: `header` places content inside the composer above the field (the part `env-composer-header`), such as attachment chips, a quoted reply or context pills, and `end` places content in the action row just before the send button, such as a voice button, a model picker or a token count. `sendKey="mod-enter"` makes Ctrl+Enter or ⌘+Enter send and Enter start a new line, for prompts that mostly take several lines; Enter still sends by default. See [Composer](https://github.com/envsemble/envUI/blob/main/docs/components/composer.md).
- ConfirmDialog: `confirmLabel` and `cancelLabel` take content, as a Button does, such as a Kbd of the shortcut beside Delete project. See [ConfirmDialog](https://github.com/envsemble/envUI/blob/main/docs/components/confirm-dialog.md).
- DatePicker: `popupHeader` places content at the top of the popup, above the calendar, such as presets for Tomorrow or Next Monday that set the value, and `popupFooter` content in its footer after Today and before Clear, such as a note of the time zone. It takes Calendar's `isDateUnavailable` and `renderDay` too, and Today is unavailable on a day the application makes unavailable. See [DatePicker](https://github.com/envsemble/envUI/blob/main/docs/components/date-picker.md).
- Dialog: `actionsStart` puts content at the start of the actions' row, such as a destructive Delete, a Learn more link or a Don't show again checkbox; `headerStart` and `headerEnd` put content before the title and at the end of its row, such as a back button or a Menu. `closeButtonPlacement="heading"` moves the built-in close button to the heading, as an IconButton with a cross as on a Sheet, and `closeButton={false}` leaves it out, as on a Sheet, for a dialog that places its own DialogClose. `title` is optional where `aria-label` or `aria-labelledby` names the dialog, such as an image viewer. The new `useDialogPending` hook gives any action component of the application's own the dialog's or sheet's pending state, where the last action isn't a plain Button. See [Dialog](https://github.com/envsemble/envUI/blob/main/docs/components/dialog.md).
- Disclosure: `indicatorPlacement="end"` puts the chevron after the summary's words, as in a Show more link, and `panelLayout="flow"` places the details as given, so they keep their own spacing and flow, such as inline text; the stacked panel stays the default. See [Disclosure](https://github.com/envsemble/envUI/blob/main/docs/components/disclosure.md).
- DocumentTabs: a tab's `end` holds content after its name, such as a dot for unsaved changes or a Badge of errors, left out of the tab's name. A tab whose `closable` is false has no close button and stays open on a middle click, Delete and Backspace, such as a pinned or welcome tab, and its context menu leaves out Close. The new `contextMenu` adds the application's own items, such as Close others or Copy path, after the built-in ones, for the tab people open the menu on or the strip around the tabs. See [DocumentTabs](https://github.com/envsemble/envUI/blob/main/docs/components/document-tabs.md).
- DropZone: `children` places content inside the zone, under its target, such as the chosen files with their previews and Remove buttons, or a Browse button that opens the file picker through `inputRef`. Files dropped on it are taken too, and it can hold controls, since it sits beside the target button rather than inside it. See [DropZone](https://github.com/envsemble/envUI/blob/main/docs/components/drop-zone.md).
- EmptyState: `illustration` shows a decorative drawing or image above the title at its own size, no wider than the region, in place of `icon`, which takes the icon size. See [EmptyState](https://github.com/envsemble/envUI/blob/main/docs/components/empty-state.md).
- Field: `Field.Error` takes `render`, the element or function to render the message as, which was dropped before, and `icon`, another icon before the message or null for none, such as for a compact error beside a control. See [Field](https://github.com/envsemble/envUI/blob/main/docs/components/field.md).
- HoverCard: `underline={false}` leaves a text trigger without the dotted underline, `env-hover-detail`, for text styled its own way, such as @mentions in a feed. See [HoverCard](https://github.com/envsemble/envUI/blob/main/docs/components/hover-card.md).
- Kbd: each of `keys` takes any content, such as an icon for an arrow or Return, and `separator` sets what joins them: a + by default, `null` for none as in ⌘⇧P, or a word for a sequence such as G then I. See [Kbd](https://github.com/envsemble/envUI/blob/main/docs/components/kbd.md).
- List: a titled List.Root takes `headerEnd`, content at the end of the title's line and outside the heading (the part `env-list-header-end`), such as an Add button, a Manage link or a count. In an interactive List.Item, links, buttons and fields in the label, the description or the children, such as an author's link, now stay clickable above the stretched `data-row-target`, as in Table. `handlePlacement="end"` puts a reorderable list's drag handles at the end of each row. See [List](https://github.com/envsemble/envUI/blob/main/docs/components/list.md).
- Markdown: `allowHtml` keeps raw HTML, such as details, sub, sup or an img with a width, for trusted content such as an application's own docs or a README. Only a rehype-raw in `rehypePlugins` renders it, so give a sanitizer such as rehype-sanitize with it; raw HTML is still dropped by default. See [Markdown](https://github.com/envsemble/envUI/blob/main/docs/components/markdown.md).
- Menu: `Menu.Item`, `Menu.CheckboxItem`, `Menu.RadioItem` and `Menu.Submenu` take `start`, content before the label, such as an icon or an Avatar in an account switcher: an envUI icon takes the icon size and other content keeps its own, the menu's leading column widens only when some row's start holds more than an icon, and the labels of every row still line up. The items take the native attributes of their row too, such as `style`, `id`, `ref` and data attributes for a test id or analytics, and `Menu.Item` takes `closeOnClick={false}` to keep the menu open after an action people repeat, such as Zoom in. Typing in an open menu matches each item's label, not the text of its `start` content, and `textValue` gives it the label's text where the label isn't a string. `Menu.Submenu` takes `end`, such as a count beside its chevron, and `triggerProps`, the className, style, ref and attributes of the row that opens it, typed `Menu.TriggerProps`. See [Menu](https://github.com/envsemble/envUI/blob/main/docs/components/menu.md).
- Menubar: `Menubar.Menu` takes `triggerProps`, the className, style, ref and attributes of its trigger button, typed `Menu.TriggerProps` as a `Menu.Submenu`'s are, and its `accessKey` is underlined in a label that holds an icon beside its text or wraps it in an element, such as a span, too. See [Menubar](https://github.com/envsemble/envUI/blob/main/docs/components/menubar.md).
- Message: `author` takes any content again, as in 1.x, such as a link to a profile with a Bot or Owner Badge, and `statusLabel` takes content such as a sentence with a Try again link. A new `start` places content in a column beside the message, such as the author's Avatar or an assistant's mark. `status="working"` shows a reply still being written, with a spinner and Working or its `statusLabel`, such as the step an agent is on, and the reply streamed so far: render it last in a MessageList with `aria-busy`, so the thinking row lines up with the other messages, its avatar in `start` and a Stop button in `actions` that assistive technology reaches. See [Message](https://github.com/envsemble/envUI/blob/main/docs/components/message.md).
- Meter: `layout="inline"` puts the label, the bar and the value on one line, as in a table's usage column or a list row; stacked stays the default. See [Meter](https://github.com/envsemble/envUI/blob/main/docs/components/meter.md).
- MonthPicker: `popupHeader` places content at the top of the popup, above its months, such as presets that set the value, and `popupFooter` content in its footer after This month and before Clear, such as a note of the fiscal year. See [MonthPicker](https://github.com/envsemble/envUI/blob/main/docs/components/month-picker.md).
- NavigationBar: `visibleLabel={false}` shows each destination's label only in a tooltip, as NavigationRail's does, and a destination's new `textValue`, `itemProps`, `disabled` and `count` of true work in the bar and in its More menu. See [NavigationDrawer](https://github.com/envsemble/envUI/blob/main/docs/components/navigation-drawer.md).
- NavigationDrawer: `groupEnd` puts content after a group's heading, outside it, such as an IconButton that adds a project to Projects or a Menu of the group's actions. A destination's new `textValue`, `itemProps`, `disabled` and `count` of true work in the drawer too, and a section's button takes its name from `textValue` where the label is content. See [NavigationDrawer](https://github.com/envsemble/envUI/blob/main/docs/components/navigation-drawer.md).
- NavigationRail: `visibleLabel={false}` makes an icon-only rail, such as a code editor's activity bar: each label shows only in a tooltip on hover and keyboard focus, and still names its destination. A destination's `label` also takes content, such as a name with a small Beta mark, with its text in `textValue`; `itemProps` sets more props on its link or button, such as `target`, `rel` or data attributes; `disabled` dims it and takes it out of reach; and a `count` of true shows a dot with no number, named as Activity, new, from the new `messages.navigation.itemNew`. These destination fields work in NavigationBar and NavigationDrawer too. The type of a destination's `label` widens from `string` to `ReactNode`, and its `count` from `number` to `number | true`: destinations an app passes in keep working, and code that reads `label` back as a string, or `count` as a number, needs a check that it is one. See [NavigationDrawer](https://github.com/envsemble/envUI/blob/main/docs/components/navigation-drawer.md).
- PageHeader renders its `children` under the toolbar, placed as given, such as a progress strip or an inline Alert, and they stick with the header. Before, children type-checked but were dropped. See [Page](https://github.com/envsemble/envUI/blob/main/docs/components/page.md).
- Pager: `Pager.Previous` and `Pager.Next` take `label`, the direction label above the title for that link alone, such as Previous chapter or Back to setup, in place of `messages.pager.previous` or `next`; `null` leaves it out. See [Pager](https://github.com/envsemble/envUI/blob/main/docs/components/pager.md).
- Pagination: `pageHref` gives each page its address, such as `?page=3`, and the previous and next controls are then links through the LinkProvider, which open in a new tab, are crawlable and work before hydration; a control with no page to go to reports aria-disabled and has no destination. `onPageChange` is optional with `pageHref`. See [Pagination](https://github.com/envsemble/envUI/blob/main/docs/components/pagination.md).
- Panes: a pane an application renders alone, such as the list while no item is open, fills the region whichever pane is sized, and the resize handle hides. Before, it kept the sized width or sat in the last column. See [Panes](https://github.com/envsemble/envUI/blob/main/docs/components/panes.md).
- Popover: `trigger` is optional for a popover the application opens with `open`, and `anchor` opens it beside an element, its ref or a virtual element with a getBoundingClientRect, such as a table cell or a range of selected text. See [Popover](https://github.com/envsemble/envUI/blob/main/docs/components/popover.md).
- Progress: `label` is optional, for a bare bar named with `aria-label` or `aria-labelledby`, such as by the file name beside it in a row; without a label or `valueText` the bar has no row above it. See [Progress](https://github.com/envsemble/envUI/blob/main/docs/components/progress.md).
- Radio: `label` is optional. A Radio without one is named and described by the List.Item whose `control` it is, as a Checkbox and a Switch are, so a plan picker's rows can carry a price and a Badge, or by its `aria-label` or `aria-labelledby`, such as a radio in a table's cell; its RadioGroup still gives it the shared name and state. See [Radio](https://github.com/envsemble/envUI/blob/main/docs/components/radio.md).
- RelativeTime: `renderTooltip` gives the tooltip the application's own content from the moment, such as the time with its time zone, in UTC, or "Edited by Alex Morgan at 9:41". See [RelativeTime](https://github.com/envsemble/envUI/blob/main/docs/components/relative-time.md).
- Scaffold takes `aside`, a region at the end edge beside the body, such as an inspector, and `bottomBar`, a bar along the bottom, such as a status bar. Both stay in view while the document scrolls, as the rail and the top bar do: the bottom bar sits above a NavigationBar, and focus scrolls clear of it. Without them the layout is unchanged. See [Scaffold](https://github.com/envsemble/envUI/blob/main/docs/components/scaffold.md).
- SearchField: `endAction` places a control at the field's end after the clear button, such as a Filters IconButton, or a quiet hint such as a shortcut's Kbd, and the query stops short of both. `label` takes any content, as TextField's does. See [TextField](https://github.com/envsemble/envUI/blob/main/docs/components/text-field.md).
- SegmentedControl: an item's `label` takes any content again, as in 1.x, such as a status dot beside the text; a full-width control still cuts it short and its tooltip shows the same content whole. An item takes `end`, content after the label and count such as a Badge, read as part of its name, and `itemProps`, more props for its button, such as a title or data attributes for tests, its class beside the segment's own. With `visibleLabel: false` a segment shows only its `start`, such as an icon, as in a List and Grid view switch: its label still names it and shows in a tooltip on hover and keyboard focus. The type of an item's `label` widens from `string` to `ReactNode`: items an app passes in keep working, and code that reads `label` back as a string needs a check that it is one. See [SegmentedControl](https://github.com/envsemble/envUI/blob/main/docs/components/segmented-control.md).
- Select: an option takes `start` content before its label, such as a status dot, a priority's icon, a flag or an Avatar, which the trigger also shows before the chosen label, and `end` content in the list, such as a count or a Badge. `items` also takes groups, `{ label, items }`, each under a heading that names it for assistive technology. The label stays the text people type ahead on and the trigger shows. The type of `items` widens from `readonly SelectItem[]` to `readonly SelectItem[] | readonly SelectGroup[]`: lists an app passes in keep working, and code that reads `items` back as options needs a check that an entry isn't a group. See [Select](https://github.com/envsemble/envUI/blob/main/docs/components/select.md).
- Sheet: `actionsStart` puts content at the start of the actions' row, such as a Reset button, and `headerStart` and `headerEnd` put content before the title and before the close button, such as a back button, a Menu of more actions or an Open full page button. See [Sheet](https://github.com/envsemble/envUI/blob/main/docs/components/sheet.md).
- Slider: `label` takes any content again, as in 1.x, such as a volume icon beside the text; it still names the slider and ends in an ellipsis where the slider is narrow. `renderValue` shows the value at the slider's end as any content, such as the number with its unit styled apart, while `formatValue`, or the number in the locale, stays what assistive technology announces. The type of `label` widens from `string` to `ReactNode`: code that reads it back as a string needs a check that it is one. See [Slider](https://github.com/envsemble/envUI/blob/main/docs/components/slider.md).
- Switch: `labelPlacement="start"` puts the label before the track, such as an inline Dark mode setting whose label leads, keeping the native label that names and toggles it. See [Switch](https://github.com/envsemble/envUI/blob/main/docs/components/switch.md).
- Table: `Table.Foot` renders a tfoot for totals or a summary row, on the header's shaded band, keeping its roles while rows stack. Table.HeaderCell takes `end`, content beside the sort button and outside it, such as a column menu, a filter IconButton or a select-all Checkbox; the header's name stays its label. Table.Root takes `regionProps` for the scroll region, such as a ref for scrolling to a row, a style with a measured height, data attributes or listeners. See [Table](https://github.com/envsemble/envUI/blob/main/docs/components/table.md).
- TextField and SearchField: `prefix` and `suffix` take any content again, as in 1.x, such as a currency's icon beside its code or a small Avatar before the value, at its own size; the field still cuts them short with an ellipsis, and reads their text after the label. The type widens from `string` to `ReactNode`: code that reads them back as strings needs a check that they are. See [TextField](https://github.com/envsemble/envUI/blob/main/docs/components/text-field.md).
- ThemeMenuRadioGroup takes `children`, Menu.RadioItems valued system, light or dark, in place of its three default choices, such as Light and Dark alone or a choice with a hint beside it, and passes `className` to the group. Its `closeOnClick` applies to the given choices too, unless one sets its own. See [Menu](https://github.com/envsemble/envUI/blob/main/docs/components/menu.md).
- Theme takes `render`, like Box and Text: its boundary can be the element a region needs, such as `render={<section />}` for a landmark or `render={<tbody />}` inside a table, with the boundary's class and attributes merged into it as on Box and Text, its styles, event handlers and refs kept beside the boundary's, instead of an extra div. See [Setup](https://github.com/envsemble/envUI/blob/main/docs/setup.md#theme).
- ThemeToggle takes `icon`, such as one of the application's own, in place of the dark and light mode icons; its name stays Switch to dark theme or Switch to light theme. See [Setup](https://github.com/envsemble/envUI/blob/main/docs/setup.md#theme-preference).
- TimePicker: `popupHeader` places content at the top of the popup, above its list, such as presets that set the value, and `popupFooter` content in its footer after its shortcut to the current time and before Clear, such as a note of the time zone. See [TimePicker](https://github.com/envsemble/envUI/blob/main/docs/components/time-picker.md).
- ToastProvider: a notification's `message` takes content, such as the name of what changed in bold or a link to it, and its native title and announcement take its text: `textValue`, else the message when it is a string, else the message's rendered text. `icon` replaces the tone's icon, such as with an Avatar for a mention, or `null` shows none. An action takes `href`, which makes it a link through the LinkProvider, with an optional `onClick`; an action without `href` needs its `onClick`. The type of a notification's `message` widens from `string` to `ReactNode`, and an action's `onClick` is optional on a link: code that reads `message` back as a string, or calls an action's `onClick`, needs a check that it is one, or that it is there. See [Toast](https://github.com/envsemble/envUI/blob/main/docs/components/toast.md).
- Toolbar: `Toolbar.Item` makes any button-like control one stop of the toolbar's arrow-key path, such as a Button with a visible label, `render={<Button start={<IconShare />}>Share</Button>}`, or a Menu's trigger, `trigger={<Toolbar.Item render={<Button>Paragraph</Button>} />}`. `Toolbar.Input` does the same for a text input, such as a font size. See [Toolbar](https://github.com/envsemble/envUI/blob/main/docs/components/toolbar.md).
- Tooltip: `underline={false}` leaves a text trigger without the dotted underline, `env-hover-detail`, as on a HoverCard. See [Tooltip](https://github.com/envsemble/envUI/blob/main/docs/components/tooltip.md).
- Tree: a row's `label` and `description` take any content again, as in 1.x, such as a name with the letters a search matched in bold, and type-ahead matches the label's rendered text, or `textValue` where that isn't the name. A row's `itemProps` sets its own props on the row element, such as a className or data attribute for its state, or `draggable` and drag handlers for moving files; the tree keeps its role, id, ARIA attributes and title. The tree also takes `onClick`, `onDoubleClick`, `onContextMenu` and `onPointerDown`, which run before its own handling; a click or double click whose default is prevented doesn't open the row. The types of `label` and `description` widen from `string` to `ReactNode`: rows an app passes in keep working, and code that reads `label` or `description` back as a string needs a check that it is one. See [Tree](https://github.com/envsemble/envUI/blob/main/docs/components/tree.md).

### Patch Changes

- AvatarButton and a pressable AvatarGroup avatar: a `badge` given as text, such as online, now follows the name in the button's or link's accessible name, as in Alex Morgan, online, so the name includes the text the button shows. A badge that is an element, such as a presence dot, leaves the name as it was.
- Pager: where the previous and next links don't fit side by side, such as on a phone, they stack as rows of the pager's full width, the previous first, rather than wrap into two centred cards of different widths.
- Toolbar: a separator stays visible on the recessed surface in the light theme, where it had faded to almost the well's own shade since 2.0's deeper well. In light it is now a tint of the text color, so it keeps the same step from any surface a toolbar sits on; dark and high contrast look as before.
- Breadcrumbs and TableOfContents: on a touch screen, a breadcrumb's link has a touch target of 2.75 rem (44 px) around it, and a wrapping trail's lines sit far enough apart for it; each TableOfContents link is 2.75 rem tall. With a mouse both look as before.

## 2.0.0 — 2026-11-19

envUI 2.0 steers by its code and looks quieter. Fewer, better components: Tabs, LineArt and PanelDock are gone, Panes is one part with a resize handle, and EmptyState, ResizeHandle and VisuallyHidden arrive. The light and dark themes keep things apart, and alike: light surfaces sit a step apart around a real recessed well, selection stays apart from hover, and nothing shows in one theme and disappears in the other. Each breaking change below says what to write instead.

### Major Changes

- **envUI 2.0.** This release removes and renames parts of the 1.x API, among them Tabs, LineArt, PanelDock and Panes' supporting pane. Each change in it lists what it breaks under its own "Breaking changes:" line, with what to write instead.

### Minor Changes

- Buttons and fields share one shape, and their default look is quieter:

  - **One corner for every control.** The new token `--env-radius-control` is the corner of every button, in each variant, of every text field, of the triggers of Select, Combobox and the pickers, of a Slider, and of a SegmentedControl's track. It follows the theme's `corners` setting, so `corners="sharp"` squares buttons and fields alike. Buttons are no longer pills, and icon buttons are rounded squares.
  - **Secondary buttons are a quiet fill.** A secondary button, and an IconButton without a variant, takes the translucent neutral fill, `--env-color-bg-neutral-muted`, with no edge, and its hover and pressed grades under the pointer and while pressed; an outline button keeps the thin edge. Its focus ring lies on its edge, as an outline button's does. It still joins a primary button in a ButtonGroup.
  - **A pressed toggle is gray.** Any Button or IconButton with `aria-pressed="true"` takes the selection fill, `--env-color-bg-selected`, which is neutral unless the theme's `selection` is `'accent'`, with `--env-button-selected` and `--env-button-selected-content` as its color properties. Toolbar.Button's toggles take it from Button now.
  - **Fields show their label above the box.** TextField, Textarea, SearchField, Select, Combobox, DatePicker, TimePicker and MonthPicker put their label above the field, as Field does, in the label size and the muted color. The field is a plain box with one edge and the control corners; focus draws the edge in the accent, twice as thick, inward, with no ring around it. A small field keeps the small height while its label shows, and a prefix or suffix always shows.
  - **Primary buttons are solid in dark.** A primary button takes `--env-color-bg-primary-strong` and its hover and pressed tokens, under `--env-color-fg-on-strong`, a white label, in every theme. In light the strong fill is the emphasis fill, so an area that recolors `--env-color-bg-primary-emphasis` recolors its buttons too; in dark it is a saturated blue, and the accent tone takes `--env-color-bg-accent-strong`. The dark emphasis fill, which checked checkboxes, switches that are on, radios, meters and spinners take with dark marks, is a stronger blue than before.
  - Every slot of these components renders through the Slot part, which places what it holds and never styles it: the label and description of a field, a Checkbox, a Switch, a radio and a RadioGroup, a DropZone and a ColorPicker; a field's start icon and end action; an IconButton's icon, a SegmentedControl item's icon and a ColorSwatch's label. Their slot parts are listed among each component's parts.

  Breaking changes:

  - `env-text-field-border`, the notched border of a field, is removed, with its legend: the edge is the field's box, `env-text-field-control`, itself.
  - `data-label-floating`, on the boxes of Select (`env-select-control`) and of the pickers (`env-date-picker-control`), is removed: the label no longer floats.
  - A field's label is no longer inside `env-text-field-control`: it is the field root's first child, above the box. Styles that placed the label in the box, or read it there, read `.env-text-field > label` instead.
  - A field's end action sits in a slot of its own, `env-text-field-end-action`, inside `env-text-field-end`; its start icon is the slot `env-text-field-start`, which no longer takes the accent while the field has focus.
  - TextField's and SearchField's `prefix` and `suffix` take a string, which the field cuts short with an ellipsis, rather than any content.
  - A SegmentedControl item's `label` and a Slider's `label` take a string, which they cut short with an ellipsis, rather than any content.
  - A field's description renders as a `div` rather than a `small`, so it can hold any content.
  - `--env-text-field-indicator` no longer colors the label, which stays in the label color while the field has focus.
  - Primary buttons read `--env-color-bg-primary-strong` and `--env-color-fg-on-strong` rather than `--env-color-bg-primary-emphasis` and `--env-color-fg-on-emphasis`; an area that recolors the primary fill in dark sets `--env-color-bg-primary-strong` and its hover and pressed tokens too. See [Customize](https://github.com/envsemble/envUI/blob/main/docs/customizing.md#recolor-an-area).
  - An IconButton that shows a ColorSwatch alone no longer drops its edge: it looks as every secondary icon button does.
  - Button's `[data-tone='neutral']` and DatePicker's `[data-label-hidden]` leave their components' listed states, as no style of theirs reads them now: a button still writes its tone, and a picker field with its label hidden still carries `data-label-hidden` on its root, as TextField lists it.

- The component pages are cut to reference, examples and a few lines of when to use. Each page in `docs/components/` keeps its frontmatter, with at most three short lines each of `useWhen` and `avoidWhen`, its running examples under their headings, the legends of its anatomy and variants figures, and the generated import, props, part names, color properties and strings; a page whose keys people can't guess keeps a short keyboard table. The rules, the essays on words and variants, the long do and don't galleries, the Compose sections and the changelogs are gone, and with them the examples that only illustrated them. Read what a component does from its props and its examples, in the package's `docs/examples/`.
- The patterns and the migration guide are removed from the docs the package ships and from the website.

  Breaking changes:

  - `docs/patterns/` and `docs/migration.md` are no longer in the package, and `docs/index.md` no longer lists them. Read a component's page, under `docs/components/`, and copy from its examples in `docs/examples/<page>/`; a page's `avoidWhen` names the component to use instead.
  - On the website, the Patterns section and every pattern's page are gone, with the pattern examples. The old addresses of the patterns and of the migration guide open the Docs' home.
  - The setup skill no longer says envUI is private, no longer points at patterns or a migration guide, and its AGENTS.md block no longer asks agents to propose an addition to envUI instead of writing a component of their own.

- DocumentTabs' strip clips tabs that run past its edges and scrolls, with no fade at its ends; the active tab scrolls whole into view. Dragging a tab to reorder it no longer selects it: a tab is chosen by a click or the keyboard, not by pressing it to drag or by dropping it.

  Breaking changes:

  - The strip's `data-fade-left` and `data-fade-right` states are gone, with its mask at the ends: style overflow from the application, such as a shadow on `env-document-tabs-list`, where it wants one.

- **DocumentTabs looks like an editor's tabs.** The tabs sit on a strip a step from the panel's fill, on whatever surface DocumentTabs lies on, 35 px tall, each the size of its icon, label and close button, between 5 and 14 rem; an inactive tab has no box, only its icon and muted label; under the pointer it takes the default text color and a fill halfway from the strip to the active tab's, with its rounded top corners, and a neutral layer while pressed. The active tab takes the panel's fill with rounded top corners and curves into the panel below, with no line between them. DocumentTabs takes `children`, the active document, which it places as given in a panel under the strip, `env-document-tabs-panel`, around the slot `env-document-tabs-panel-content`, controlled and named by the active tab with square corners: the root, the strip and the panel fill their region, and only the active tab rounds. The root marks a first active tab with `data-first-active`, whose start side then has no fillet. The strip itself is the new part `env-document-tabs-strip`, inside the root. The behavior is unchanged.
- EmptyState is a component again, MessageList can follow a conversation, and the content and feedback components place what you give their slots without restyling it.

  - New: `EmptyState`, what a region shows when it has nothing to show: an optional `icon`, a `title`, an optional `description` and optional `actions`. It fills its region and centres in it, and is compact where the region is narrow. CommandPalette's empty state is now an EmptyState, its icon above its title.
  - New: `follow` on MessageList makes the list scroll by itself: it opens at the latest message, keeps it in view while the reader is at the end, and shows a Jump to latest button once they scroll away and more arrives (`jumpToLatestLabel`, or `messages.message.jumpToLatest`). Give it a height, such as the rest of a column above a Composer.
  - Composer's focus is its 1 px edge in the focus color, instead of a doubled accent border.
  - Message's `meta`, `actions` and content, Alert's message and actions, Composer's `start` and `description`, Disclosure's and Accordion's titles, and CommandPalette's footer and hint labels render through a slot that places their content and leaves its text, color and spacing to it. A text action at a message's edge no longer lines its icon up with the message.

  Breaking changes:

  - Message's `author`, MessageList's `busyAuthor` and Alert's `title` take a `string`; put richer content in `meta` or the message.
  - The state attribute `data-text` on `env-message-content` is removed; plain text is in the new part `env-message-text`.
  - The parts `env-command-palette-empty-icon`, `env-command-palette-empty-title` and `env-command-palette-empty-description` are removed; style the EmptyState's parts, `env-empty-state-icon`, `env-empty-state-title` and `env-empty-state-description`, inside `env-command-palette-status`.
  - Content in a message no longer loses the top margin of its first child and the bottom margin of its last; give formatted content its own spacing, as Markdown does.

- What an application had to add on its own is now envUI's:

  - **Focus after navigation.** In a Scaffold, when the page changes, focus moves to the title of the new page's PageHeader: as a level 1 PageHeader mounts after the Scaffold first showed, or as its title changes. People using a screen reader hear the new page, and the next Tab starts from it. The first load leaves focus alone, focus in a field or an open overlay stays where it is, and the title shows no focus ring. `focusOnNavigation={false}` on PageHeader leaves focus to the application.
  - **The body's margin.** In a document whose root envUI themes, as ThemePreferenceProvider and the theme bootstrap script do, envUI's style sheet sets `margin: 0` on `body`, in its lowest layer, so a Scaffold no longer sits inside the browser's 8 px margin and scrolls by 16 px. Any body margin of the application's own still wins, and an application can drop its `body { margin: 0 }`; a host page that only holds envUI elements keeps its own.
  - **VisuallyHidden**: content assistive technology reads and the screen doesn't show, such as words that complete a short label or a heading over a region whose purpose shows. `render` gives its element, a span by default.
  - **Tabular figures on Text**: `tabularNumbers` gives every digit the same width, for a countdown, a code or numbers in a column.
  - **RelativeTime says yesterday and tomorrow.** A moment a day or so away on the previous or the next calendar day reads "yesterday" or "tomorrow", in the locale's words, instead of "1 day ago" or "in 1 day". `formatRelativeTime` does the same.
  - **A code block without the highlighter.** `CodeBlock` and `Code` are in the main entry point, `@envsemble/envui`. CodeBlock shows its source as plain text and loads no highlighter, so a command to copy costs no syntax highlighting and needs no shiki.
  - **Toasts are statuses.** A notice is a status, and a danger notice an alert, inside the notifications region; neither is a dialog with a heading any more, so notices no longer add headings to the page's outline or dialogs to the accessibility tree.
  - The README says envUI is open source under the MIT license.

  Breaking changes:

  - `Code`, `CodeBlock`, `CodeProps` and `CodeBlockProps` move from `@envsemble/envui/code` to `@envsemble/envui`: write `import { Code, CodeBlock } from '@envsemble/envui'`.
  - `CodeBlock` takes no `language`: for highlighted source write `import { HighlightedCodeBlock } from '@envsemble/envui/code'` and `<HighlightedCodeBlock language="tsx">`, which takes CodeBlock's props and `language` (`HighlightedCodeBlockProps`). `@envsemble/envui/code` exports only HighlightedCodeBlock now, and only it needs shiki.

- Layout, navigation and overlays place what applications give them without styling it, close and stack the same way in every presentation, and fit their containers.

  - **TopBar** takes `start`, `title`, `center` and `end` content, each in a part that only places it. `center` is centered in the bar. A `title` given as text is semibold and cut short first; any other content keeps its own look, so a button there keeps its focus ring.
  - **PageHeader**'s `description` is no longer a paragraph, so a status line or any block content is valid there. Text in it still takes the smaller muted text. Its `breadcrumbs`, `start`, `meta`, `actions` and `toolbar` only place what they hold.
  - **NavigationDrawer** is `--env-navigation-drawer-width` wide and never wider than its container, with no fixed minimum, so it also lists a page's sections in a narrow column. A destination's new `end` holds a control of its own at the end of its row, outside its link, such as a delete IconButton; the row's fill reaches under it. Its `badge`, `header` and `footer` only place what they hold, as do NavigationRail's `header` and `footer`.
  - **The app frame keeps its own fill**: TopBar, NavigationDrawer, NavigationRail and NavigationBar take the default surface color, set apart from the page, as before; with `background="page"` they sit on the page's background and a Scaffold parts each from the body with a hairline. They now write `data-background` with either value. The current destination takes the selection tokens, neutral by default.
  - **Modals stack in the order they open.** A Dialog opened from a Sheet, or any modal from another, covers it with a backdrop of its own. Backdrops and modal surfaces share `--env-z-modal`.
  - A Dialog's, a Sheet's and a ConfirmDialog's `description` is no longer a paragraph.
  - DocumentTabs' `end` only places what it holds.

  Breaking changes:

  - TopBar's `actions` is renamed `end`: write `<TopBar end={…} />`. The parts `env-top-bar-actions` is gone; the end is `env-top-bar-end`, and the bar adds `env-top-bar-lead`, `env-top-bar-middle`, `env-top-bar-center` and `env-top-bar-title-text`, with `data-centered` on the bar. An `img` or `svg` in TopBar's or PageHeader's `start` is no longer sized for it: use a Graphic.
  - NavigationDrawer's part `env-navigation-drawer-branch-row` is renamed `env-navigation-drawer-row`, which also holds a destination with an `end`. A drawer is no longer as wide as its longest destination between 15 and 20 rem: it is the drawer width, 17.5 rem, within its container.
  - Breadcrumbs' item `label` is a string.
  - A Dialog's, a Sheet's and a ConfirmDialog's `description` renders a `div` rather than a `p`, so it can hold any content.
  - `--env-z-backdrop` is now only a backdrop in the page; modal backdrops are at `--env-z-modal`.

- The lint packages report only what is always wrong, every rule as an error, and each message says what to write instead and how to import it.

  Breaking changes:

  - ESLint: `envui/no-inline-layout` is removed; delete it from your configuration and from any disable comment.
  - ESLint: `no-html-elements` messages no longer end with "propose an addition to envUI"; Base UI's components (`@base-ui/react`) are never reported, and `--fix` turns a raw `<button>` with a written `type`, a text label and only attributes Button passes on into `Button`, adding its import.
  - ESLint: `no-raw-graphics` passes an `<img>` of the application's own image, a relative or root-relative `src` or an imported image file, such as a brand logo; remote and computed images are still reported.
  - ESLint, new: `envui/no-link-in-clickable-row` reports a raw `<a>`, a `Link` or a `variant="text"` Button inside a `List.Item`, `Table.Row` or `Card` that takes the click itself; move the action into the row's `end` slot as a Button, or into a Menu.
  - ESLint, new: `envui/no-field-in-list-row` reports a field, such as a `Select`, `TextField`, `SegmentedControl`, `Slider` or `RadioGroup`, in a `List.Item`'s `control` or `end`: a list row holds a Switch or Checkbox its label names, and a field goes in a form with its label above it.
  - ESLint, new: `envui/label-vocabulary` reports the label of an action, such as a Button's text or a Menu.Item's `label`, that is a word the writing guide's vocabulary replaces, such as "Log in" (write "Sign in") or "Modify" (write "Edit"); the table qualifies the words that a label may rightly use, such as "Send" and "Next", and those pass.
  - Stylelint: px is reported by `envui/no-px` instead of `unit-disallowed-list`; rename it in your overrides and disable comments. `--fix` writes rem at a 16px root, apart from hairlines of 1px or less.
  - Stylelint, new: `envui/no-off-scale-values` reports a rem or px length in `gap`, `padding`, `margin`, `inset` or a border radius and names the step to write, such as `var(--env-space-2)` for `0.5rem`, or `var(--env-radius-full)` for a pill; other units pass.
  - Stylelint, new: `envui/no-unknown-custom-properties` reports an `--env-*` name envUI doesn't define and names the nearest one; name the application's own properties outside `--env-`, such as `--app-…`.
  - Stylelint, new: `envui/no-contrast-breaking-pairs` reports `color: var(--env-color-fg-on-X)` on a background that isn't an X fill, a text color token as a background, and a fill token as a text color.
  - Stylelint, new: `envui/no-focus-outline-removal` reports `outline: none` or `outline: 0` on `:focus-visible` when nothing in the style sheet draws another ring.

  The way to let code that draws its own controls through, such as a canvas editor or an adapter, is to turn a rule off for those files in the configuration.

- Lists, trees, tables and cards place what their slots hold without styling it.

  - **List rows keep their joined tiles**, with the small gaps and the shared outer corners, and in a muted Surface that holds only lists they take the raised fill. A row's `end` and `control` lie above its `data-row-target`, so a trailing IconButton or Menu in an interactive row takes its own press.
  - **The current List row** takes the selection's fill and medium text, so it stays apart from a hovered row now that the selection is neutral; a Tree's selected row has a medium label for the same reason.
  - **A clickable row or card takes the click and shows hover and press by its fill alone.** A Link or text Button marked `data-row-target` reads in the row's text color, never in the link color, and doesn't underline or take a press fill. An interactive Card no longer shrinks while pressed.
  - **Table is a shell for rows of anything**: the frame, the rows, their states and their layout are the table's, and its cells place what they hold as given. It lies framed on the raised surface with its header on the shaded band and hairlines between the rows. The new `plain` prop on `Table.Root` drops the frame, the surface and the band for a hairline under the header and between the rows. In an `interactive` `Table.Row`, a link or button marked `data-row-target` stretches over the row, so a click anywhere in it follows the link, and the row shows its focus ring; the row's other links, buttons and fields stay clickable above it. A selected row lays the selection over the surface the table lies on. A cell no longer sets a `Text variant="caption"` on one line under the main text or a Link in the text color: mark the row's own link `data-row-target`, and style the cell's content as you need. A table nests in a full-width `Table.Cell colSpan`, such as a row's parts under it: the outer table's styles stop at the nested one, which follows its own props and its own narrow layout, and the rows of several `Table.Body` sections are parted like any rows.
  - **List.Item, Tree, Card, Table and the rows of Select, Combobox, Menu and the command palette render their slots through one Slot part**, which places the content and never clips, cuts short or recolors it: List.Item's `start`, `label`, `children` and `end` (`env-list-item-start`, `env-list-item-label`, `env-list-item-extra`, `env-list-item-end`), Tree's `end` (`env-tree-end`), Card's `actions` (`env-card-actions`, inside `env-card-footer`) and a stacked Table cell's content (`env-table-cell-content`). A List.Item's description is its own part, `env-list-item-description`.
  - **A Tree row keeps its label before its end**: the description gives way first, and an `end`, such as a Badge, that doesn't fit beside the label leaves the row whole instead of squeezing the name. The label ends with an ellipsis only where the row is too narrow for it alone.
  - A Badge on a selected row keeps its own colors: rows no longer lay its tint over another surface.

  Breaking changes:

  - `TreeItem.label` and `TreeItem.description` are `string`: the tree cuts them short itself. `TreeItem.textValue` is gone; type-ahead matches the label.
  - Badge's `children` is a `string`: write ``{`${count} seats`}`` instead of `{count} seats`.
  - The List.Item description is a `div` with the class `env-list-item-description`, no longer a `small` inside `env-list-item-content`; the drag handle, `env-list-item-handle`, is a child of the row, no longer inside `env-list-item-start`. List.Item no longer sizes an `svg` or `img` given straight to `start`: give it an Icon or a Graphic.
  - The rows of popup lists lose the `env-list-row-shortcut` part; keys go in the row's end.

- envUI's foundations, layout, navigation and overlays modules, its shared internals, its entry points and its style sheets ship without comments, apart from the doc comments of the public API and tool directives. What a comment explained is now in the names of constants, functions and private custom properties (`--_…`). Components, props, part classes, color properties and the default look are unchanged; a few prop descriptions in the reference are shorter.
- The ESLint plugin and the Stylelint config ship their code without comments, apart from the JSDoc types their JavaScript is checked with. Their rules, options and messages are unchanged.
- `--env-font-weight-medium` is 500 in both color schemes. Dark mode no longer lowers it to 460, so headings, titles and labels that lead keep the same step above body text as in light mode; on Windows, the lighter weight left them barely heavier than body text.
- Every `--env-*` custom property is now public: a token, a component's color property or a property listed under `properties` in `docs/generated/parts.json`. The layout values applications line up with are tokens, defined at the root of every theme in every scale:

  - `--env-page-gutter`: a Page's gutter, spacing step 4. A Page 37.5 rem or wider in its container keeps step 5, and a Page without a gutter none; inside a Page the token is the gutter it keeps.
  - `--env-page-width-sm`, `--env-page-width-md` and `--env-page-width-lg`: a Page's column widths, 40, 60 and 76 rem.
  - `--env-navigation-rail-width`: a NavigationRail's width, 5 rem.
  - `--env-navigation-drawer-width`: the width a resizable NavigationDrawer starts at, 17.5 rem; on a resizable drawer, the width it has.
  - `--env-panes-size` and `--env-panes-other-min`: the sized pane of Panes, 22.5 rem until people resize it, and the least width of the other pane, 16 rem.
  - `--env-sheet-width-md` and `--env-sheet-width-lg`: a side Sheet's widths, 24 and 44 rem.
  - `--env-dialog-width-md` and `--env-dialog-width-lg`: a Dialog's widths, 28 and 44 rem.

  `--env-avatar-dense` (Avatar) and `--env-spinner-color` (Spinner) are listed as public properties, as their docs already described them.

  Breaking change: the components' private custom properties, such as `--env-card-padding`, `--env-button-height`, `--env-surface-color`, `--env-icon-size` or `--env-popup-fill`, were never public and are gone; the components now use the tokens directly, and what they still keep for themselves takes the private `--_` prefix, which may change in any release. An application that set or read one sets a token instead, such as `--env-space-4`, or a component's color property, such as `--env-card-container`; `npm run lint:css` with `@envsemble/stylelint-config-envui` reports an `--env-*` name envUI doesn't define.

- **ResizeHandle, Panes and Sheet are three separate things.**

  - **ResizeHandle** is a component of its own, for any edge people drag or move with the keys to resize what is beside it, such as a sidebar: a separator with `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and `aria-valuetext`, that the pointer drags and the arrow keys, Page Up, Page Down, Home and End move. It takes `axis`, `value`, `min`, `max`, `onChange`, `unit`, `step`, `largeStep`, `reverse`, `room`, `percentOf`, `valueText`, `disabled` and `label`, and is styled with a class like any element. Its track is invisible, with a grip of three dots at its middle; a 1 px line in `--env-color-border-default` shows along it under the pointer and while it is dragged, a 2 px line in the focus color with keyboard focus, CanvasText under forced colors. `grip={false}` turns the dots off. Sheet's, NavigationDrawer's and Panes' handles are this one.
  - **Panes only splits a region into two panes**: `Panes.Pane`, an optional `Panes.ResizeHandle` and `Panes.Pane`. One pane has a width of its own, the first by default or the last with `sized="end"`, and the other takes the rest. With `stackBelow`, a window class of Panes' own width, the panes stack below it, each half the height, and the handle hides; without it they always sit side by side. Each pane takes `label` and `header`, and Panes keeps `width`, `defaultWidth`, `onWidthChange`, `minWidth`, `maxWidth`, `persist` and `persistedWidth`. The handle sits on the seam with its grip and reaches only into the pane after it.
  - **Sheet** stays the panel that opens over the page; a pane that becomes a sheet in a narrow window is an application's own composition of Panes and Sheet.

  Breaking changes:

  - Panes' `behavior` and `splitAt` are gone, with the types `Behavior` and `SplitAt`: write `sized="end"` for a pane at the end that has the width, as the supporting pane had, and `stackBelow` for stacking in a narrow region. Panes no longer turns a pane into a sheet or shows one pane at a time: compose Panes with a [Sheet](https://github.com/envsemble/envUI/blob/main/docs/components/sheet.md) for that.
  - Panes' `open`, `defaultOpen`, `onOpenChange`, `closeLabel` and `backLabel` are gone, with the types `OpenChangeReason` and `OpenChangeDetails` and the messages `panes.back` and `panes.close`; an application keeps whether a pane shows and renders it or not.
  - `Panes.Main`, `Panes.Supporting`, `Panes.List` and `Panes.Detail` are one part, `Panes.Pane`, with `label` and `header`; Panes.Supporting's `closeButton` and `skeleton` are gone. `Panes.Trigger` is gone. `Panes.Divider` is `Panes.ResizeHandle`, with the same `label`.
  - The parts `env-panes-main`, `env-panes-supporting`, `env-panes-list`, `env-panes-detail`, `env-panes-divider`, `env-panes-back`, `env-panes-close`, `env-panes-backdrop` and `env-panes-trigger` are gone: a pane is `env-panes-pane` and the handle `env-panes-resize-handle`. The states `data-behavior` (`data-behavior='supporting'`, `data-behavior='list-detail'`), `data-split-at` (`data-split-at='medium'`, `data-split-at='expanded'`, `data-split-at='large'`), `data-open`, `data-closed` and `data-sheet-only` are gone; the root takes `data-sized` and `data-stack-below`.
  - The resize handle is invisible but for its grip, with no line at rest, and its grip keeps its color with keyboard focus, where a line in the focus color shows instead of an outline around the handle.
  - The token `--env-z-supporting-pane` is gone with the supporting pane's sheet: a layer of the application's own over the page takes `--env-z-sticky` plus one, or `--env-z-modal` for a modal one.

- Pagination and Pager are quiet neutral controls. Pagination's previous and next buttons are ghost icon buttons by default, with no fill until hovered; `variant` still takes another. A Pager link has no box or edge and a muted arrow, and takes the neutral hover and pressed fill of a quiet button with the control corners.

  Breaking changes:

  - Pagination's `variant` defaults to `ghost` rather than `secondary`: write `variant="secondary"` for the filled buttons.
  - A Pager link (`env-pager-link`) no longer draws a border on the raised surface or the primary color on its arrow; give its class a border and background for the earlier look.

- Components that fill a region of the screen fill it edge to edge with square corners by default, and an application still rounds or spaces one with its own class, as any element: `.inbox { border-radius: var(--env-radius-lg); }` rounds Panes, and the panes inside follow its corners, since the root clips them. DocumentTabs' root clips to the radius it is given in the same way.

  Breaking changes:

  - **Panes sit side by side with no gap**: the panes touch, rather than 1 rem of the page apart; an application that wants them apart sets a margin or a gap on them.

- LineArt is gone: envUI no longer ships decorative drawings or their motion.

  Breaking changes:

  - `LineArt`, `lineArtDrawings` and the types `LineArtProps`, `LineArtDrawing` and `LineArtMotion` are removed, with the part `env-line-art`, its property `--env-line-art-duration` and its states `data-align` (`data-align='center'`, `data-align='end'`, `data-align='start'`); `data-drawing` (`data-drawing='ford-circles'`, `data-drawing='golden-section'`, `data-drawing='gothic-tracery'`, `data-drawing='graded-quadtree'`, `data-drawing='harmonic-division'`, `data-drawing='logarithmic-grid'`, `data-drawing='monochord'`, `data-drawing='pappus-chain'`, `data-drawing='pointed-arcade'`, `data-drawing='quartered-square'`, `data-drawing='root-rectangles'`, `data-drawing='root-two-halving'`, `data-drawing='sacred-cut'`, `data-drawing='square-circle-triangle'`, `data-drawing='triangle-and-circles'`, `data-drawing='whirling-squares'`); `data-motion` (`data-motion='appear'`, `data-motion='disappear'`, `data-motion='loop'`, `data-motion='play'`); `data-turn` (`data-turn='in'`, `data-turn='out'`). Draw an illustration of the application's own as an SVG in a Graphic instead.

- PanelDock is gone: docking, minimizing and maximizing panels is an application's own logic. A panel people keep open beside the page is a Sheet, or a pane of Panes.

  Breaking changes:

  - **PanelDock is removed**: `PanelDock.Root`, `PanelDock.Header` and their props, the types `PanelDockMode` and `PanelDockPanel`, the messages `panelDock` (`minimize`, `maximize`, `restore`, `closeWindow`, `minimized`, `open`, `close` and `resize`), its parts `env-panel-dock`, `env-panel-dock-row`, `env-panel-dock-panel`, `env-panel-dock-header`, `env-panel-dock-heading`, `env-panel-dock-title`, `env-panel-dock-meta`, `env-panel-dock-header-content`, `env-panel-dock-actions`, `env-panel-dock-controls`, `env-panel-dock-content`, `env-panel-dock-resize-handle`, `env-panel-dock-strip`, `env-panel-dock-tab`, `env-panel-dock-tab-label`, `env-panel-dock-tab-attention`, `env-panel-dock-tab-restore`, `env-panel-dock-tab-close` and `env-panel-dock-probe`, and its states `data-active` (`data-active=''`), `data-mode` (`data-mode='open'`, `data-mode='minimized'`, `data-mode='maximized'`), `data-placement` (`data-placement='row'`, `data-placement='fill'`, `data-placement='hidden'`), `data-panel-id`, `data-entering`, `data-attention` (`data-attention=''`), `data-filled` (`data-filled=''`), `data-overflowing` (`data-overflowing=''`), `data-resizing` (`data-resizing=''`), `data-scrolled` (`data-scrolled=''`), `data-stacked` (`data-stacked=''`) and `data-tabs` (`data-tabs=''`). Write the panels as the application's own, with a [Sheet](https://github.com/envsemble/envUI/blob/main/docs/components/sheet.md) for one beside the page or [Panes](https://github.com/envsemble/envUI/blob/main/docs/components/panes.md) for one in the layout.
  - A Scaffold's body no longer places a PanelDock across its scrollport.

- Tabs is gone: views of the same content switch with a [SegmentedControl](https://github.com/envsemble/envUI/blob/main/docs/components/segmented-control.md), and places to go are a NavigationDrawer or a NavigationRail. MarkdownEditor's Write and Preview are a small SegmentedControl above the source, in the new parts `env-markdown-editor-views` and `env-markdown-editor-view`. ESLint's `envui/no-html-elements` suggests SegmentedControl for an element with the role `tablist`, or DocumentTabs for documents people open and close.

  Breaking changes:

  - **Tabs is removed**, with `TabsProps` and `TabsItem`, its parts `env-tabs`, `env-tabs-list`, `env-tabs-tab`, `env-tabs-indicator`, `env-tabs-panels` and `env-tabs-panel`, its states `data-orientation` (`data-orientation='vertical'`), `data-active`, `data-placed`, `data-starting-style` and `data-ending-style`, `data-variant` (`data-variant='text'`), `data-size` (`data-size='sm'`, `data-size='md'`, `data-size='lg'`) and `data-fill` (`data-fill=''`, with `data-placed=''`), and its color properties `--env-tabs-container`, `--env-tabs-content`, `--env-tabs-selected-content` and `--env-tabs-indicator`. Write a SegmentedControl for the views and show the chosen one's content under it: `<SegmentedControl aria-label="Project views" value={view} onValueChange={setView} items={[{ value: 'summary', label: 'Summary' }, { value: 'activity', label: 'Activity' }]} />`, then `{view === 'summary' ? <Summary /> : <Activity />}`. A side list of sections is a NavigationDrawer.
  - MarkdownEditor's Write and Preview are radios in a SegmentedControl rather than tabs, so a test that finds them by the role `tab` finds them by `radio`, and the source and the preview are no longer `tabpanel`s.

- Rows of switches and checks name their control, and the rows around them look alike:

  - **A row names its control.** `List.Item` takes `control`: the row's Switch or Checkbox, at its end. Given no label of its own, the control takes its accessible name from the row's `label` and its description from the row's `description`, so a row needs no hand-wired ids and isn't read twice. A control with its own label keeps it. A field, such as a Select, a TextField or a RadioGroup, belongs in a form with its label above it; the new ESLint rule `envui/no-field-in-list-row` reports one in a List.Item's `control` or `end`.
  - **A titled group of rows.** `List.Root` takes `title`, a heading above the rows that names the list, `headingLevel` (2 by default) and `description`, a muted sentence under the title that describes it. New parts: `env-list-section`, `env-list-header`, `env-list-title`, `env-list-description` and the slot `env-list-item-control`.
  - **envUI's icons read `--env-icon-size`.** Every symbol icon is `--env-icon-size` square (the new part `env-icon-symbol`), so an icon in a `List.Item`'s `start` is the large icon size and centred on the row again, an icon in TopBar's and PageHeader's `start` the picture size, and elsewhere the control icon size rather than 1 em.
  - **Fields that apply at once commit.** TextField and SearchField take `onValueCommitted`, called with the value on Enter and when the field loses focus with a value that changed; with it, Esc puts back the value last committed. Return `false` from it to reject the value, such as a port out of range: the value stays in the field to correct, and Esc still puts back the last value accepted.
  - **Secondary and outline are told apart.** A secondary button is a quiet neutral fill, `--env-color-bg-neutral-muted`, with the control corners and no edge; an outline button keeps the thin edge.
  - **A white page in light.** `--env-color-bg-page` is white in the light theme rather than a mid gray, so the frame and the content on it read crisp, with a hairline between them. The surfaces on it are tinted a step deeper: `--env-color-bg-default` (panes, sheets, Surface) gray 2, `--env-color-bg-muted` (cards and filled rows) gray 4, `--env-color-bg-recessed` gray 6, and `--env-color-bg-field` the recessed gray 6, each with its hover and pressed grades a step deeper; `--env-color-bg-raised` and `--env-color-bg-popup` stay white and part from the page by their edge. Dark and high contrast are unchanged. An application that set `--env-color-bg-page` to white or a light gray can drop that.
  - **A lighter neutral selection.** `--env-color-bg-selected` and its hover and pressed grades are a step lighter in light (gray 11, 8 and 7) and in dark (gray 75, 80 and 84); a selected item keeps its second cue, its weight, bar or check.
  - The guidance of Select, RadioGroup, SegmentedControl and NavigationDrawer no longer sends a setting in circles: a setting with a few options is a Select in a form, RadioGroup is for options that need a sentence or must all stay in view, and SegmentedControl for views and filters.

  Breaking changes:

  - **RadioGroup lists its options one under the other by default**: `orientation` defaults to `vertical`, which no longer draws selectable rows; write `orientation="horizontal"` for options side by side. Each option is a radio before its label, with its description under the label: a 1.25 rem ring of `--env-color-border-default`, the primary color with a dot when chosen, in a 2.5 rem circle, the new part `env-radio-control`, that shows hover, focus and press as a state layer; the label keeps the text color and pressing it chooses the option. The rows' fill, tiles and corners are gone, with the color property `--env-radio-container`, and RadioGroup and Radio no longer take the `env-connected-rows` and `env-connected-row` classes, so those parts no longer have `data-orientation` (`data-orientation='horizontal'`, `data-orientation='vertical'`). `--env-radio-content` colors the label, and `--env-radio-selected` the chosen ring, dot and state layer. Radios don't go in list rows: for rows people switch on and off, put a Switch or Checkbox in each List.Item's `control`.
  - An envUI icon placed on its own is sized by `--env-icon-size` rather than 1 em of the text around it. To size one icon, set `--env-icon-size` on it or on its container.

- The guides are short, and the customizing and foundations pages are generated:

  - **Customize** (`docs/customizing.md`) is the styling contract of every component, generated from `docs/generated/parts.json`: its part classes, with the slots marked, its state attributes, its color properties and its public properties, beside the theme settings (`surface`, `selection`, `corners` in `defineTheme`), recoloring an area through the tokens, and the tokens layouts line up with.
  - **The foundations** (`docs/foundations/`) are their figures and a few sentences, with every token in a generated table: colors by role in light and dark, spacing, corners, controls and rows, type, icon sizes, window classes, layout widths, the stacking order and motion, each with its value in both scales and what it is for.
  - **Setup, Writing and Dev mode** keep what installs and runs with a few sentences around it. Writing keeps its vocabulary table, which `envui/label-vocabulary` reads, and a few lines on sentence case and the ellipsis on an action that asks for more.

- Themes take two settings for their look besides color and scale, on `Theme`, in the theme `ThemePreferenceProvider` takes, and from `useTheme()`. Each boundary writes them as `data-env-selection` and `data-env-corners`, nested Themes and popups keep them, and they work through the tokens, so every component follows:

  - `selection`: `'neutral'`, the default, or `'accent'`. **The selection is neutral by default now**: `--env-color-bg-selected`, `-hover` and `-pressed` are a gray deeper than the surfaces in every theme and contrast, and `--env-color-fg-on-selected` is the default text color. The blue selection is `selection="accent"`, and its values are the new tokens `--env-color-bg-selected-accent`, `-accent-hover`, `-accent-pressed` and `--env-color-fg-on-selected-accent`. An application that overrode the four selection tokens to make them neutral can drop that.
  - `corners`: `'sharp'`, `'rounded'`, the default, or `'round'`. Sharp corners are near square, `--env-radius-full` included; round ones are larger. Parts that are always circles stay circles.

  `--env-icon-size` is a public token again, the size of the icons in a place: 1 rem at the root, and a component that sizes its icons, such as a button or a navigation item, sets it on its own element, so content can line up with it.

  A Badge, a count or a DiffStat inside a Button keeps its own colors: the button no longer recolors its content.

  Breaking changes:

  - **One theme definition.** `defineTheme({ storageKey, defaultPreference, contrast, scale, selection, corners })` defines an application's theme once, and both `<ThemePreferenceProvider theme={theme}>` and `createThemeBootstrapScript(theme)` take it, so the first paint and the application can't drift apart. ThemePreferenceProvider's `storageKey`, `defaultPreference`, `contrast` and `scale` props are gone: write `<ThemePreferenceProvider theme={defineTheme({ storageKey: 'app-theme', scale: 'compact' })}>` instead of `<ThemePreferenceProvider storageKey="app-theme" scale="compact">`. The bootstrap script now also writes the selection and corners to the root before the first paint.
  - `ThemeBootstrapOptions` is renamed `ThemeDefinition`.
  - The selection tokens are neutral by default, as above; write `selection: 'accent'` for the blue selection.
  - The button's label, icons and end are each wrapped in a part of their own, `env-button-label`, `env-button-start-icon`, `env-button-end-icon` and `env-button-end`, which only place what they hold. A label is one line of text in its own part, so a badge in it sits in the line, a word space after the text, rather than the button's gap away.

  See [Setup](https://github.com/envsemble/envUI/blob/main/docs/setup.md#theme-preference).

### Patch Changes

- SegmentedControl's thumb travels only to a newly chosen segment: as the control resizes, such as a full-width control in a container that narrows, it stays over the chosen segment instead of easing after it, and the thumb marks a move with `data-traveling`.
- Slider's ticks keep one color while dragging: the fill leaves a gap under each tick while they show, so a tick over the fill looks as it does over the track, rather than lighter where the fill reaches it. The ticks are drawn from the track's start edge, in both directions.
- **The light and dark themes keep things apart, and alike.** Colors take other grades of the same roles, so apps that use the tokens follow without changes.

  - Light surfaces sit a step apart: the default and muted surfaces are a grade or two deeper, fields a grade deeper, and the recessed surface four grades deeper (`#dadadc`), a well that cards and list rows stand out in as they do in dark's. `Surface background="raised"` takes the default surface's tint in light, so a raised panel reads as its own background on the white page, as it does in dark.
  - The dark page is a grade darker, with the recessed surface and fields below it, and the muted surface a grade lighter, so panes, cards and navigation stand off the page.
  - Raised and recessed Surfaces take a faint 1 px frosted edge in both themes, which makes one sized by its content 2 px larger; in light, popups, dialogs, the command palette, rich text suggestions and tooltips take the same edge that dark popups had.
  - Selection stays apart from hover, press and the list cursor: light selection is two grades deeper, and a selected item under the pointer or pressed a grade deeper still, so it never lands on a surface's gray; popup rows give the cursor a quieter fill than the selection; light navigation hover and press are translucent layers; dark table rows hover below a full-strength selection.
  - The light primary color is two grades deeper at rest, hover and press, the light focus ring a grade deeper, and light primary, danger, success, accent and done text, the default border and the popup and dialog edges a grade deeper, so they keep their contrast on the deeper recessed surface; dark primary and danger fills press two grades from rest.
  - State steps show in both themes: field hover borders, ghost fields from read-only to hover, segments, menubar triggers, toolbar toggles, cards, radios, drop zones, tree rows, sortable table headers, resize grips and the color picker button.
  - Disabled states stay readable: checkbox and radio labels take the disabled text color (GrayText under forced colors), a disabled chosen radio its gray, a disabled pressed toggle a faded fill, a disabled chosen segment its fill with the label in the disabled text color, and a disabled card's description a little more contrast. An invalid Slider takes the danger edge invalid fields have.
  - Tracks, slider fills and ticks, the AvatarGroup overflow chip, soft neutral and done badges, the contents wave, dark tooltips, dark alerts, the heatmap's lowest levels and a failed message's edge are firmer, and soft badges in a selected table row keep the table's ground; out-of-range calendar dates are dimmed once instead of twice; a field's prefix and suffix take the full muted text color.
  - A solid count badge takes its tone's text color, so a dark danger count is white like the danger badge.

## 1.0.2 — 2026-11-13

envUI's page on npm describes it as it is, and releases now publish through npm's trusted publishing.

### Patch Changes

- The package's description on npm says what envUI is, in place of the one from when it was internal.

## 1.0.1 — 2026-11-13

A fix for phones: a tapped control no longer shows the browser's square tap highlight.

### Patch Changes

- A tapped control on a phone no longer shows the browser's rectangular tap highlight over it; the control's own press feedback shows instead.

## 1.0.0 — 2026-11-12

The first stable release of envUI: a React design system of components, patterns and foundations for B2B SaaS products and AI developer tools, with its documentation in the package for people and coding agents. It is free and open source under the MIT license. From here, a breaking change waits for a major version. To start, read [Install and set up](https://envui.envsemble.com/docs/setup).
