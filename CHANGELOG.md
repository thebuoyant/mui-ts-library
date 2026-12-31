# Changelog

> [Deutsche Version →](CHANGELOG.de.md)

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

---

## [3.38.0] — 2026-12-31

### Added

- **KanbanBoard — custom card content (`renderCardContent`)**: New prop that replaces the content of every card. Frame, drag & drop and click stay.
- **KanbanBoard — moving can be turned off (`enableDragAndDrop`)**: With `false`, cards cannot be moved by pointer or keyboard. Click and `Enter` still open them. Default `true`.
- **KanbanBoard — hide column headers (`showColumnHeaders`)**: For several boards that share one header row. Default `true`.
- **KanbanBoard — column width (`columnMinWidth`, `columnMaxWidth`)**: Default `240` and `320`, as before.
- **KanbanBoard — fixed order (`enableReordering`)**: With `false`, cards move between columns only and keep the order of `tasks`. Default `true`.
- **KanbanBoard — controls on a card (`renderCardActions`)**: Your own buttons in the top right corner, e.g. a menu. They neither open nor drag the card.
- **KanbanBoard — your own data (`KanbanTask.data`)**: The board hands it back in every callback.
- **KanbanBoard — CSS classes**: `MuiTsKanbanBoard-columnDropTarget` marks the column a card would be dropped into, `MuiTsKanbanBoard-cardActions` wraps your own buttons.
- **KanbanBoard — screen reader texts**: Instructions and messages while dragging can be translated: `dragInstructions`, `dragPickedUp`, `dragMovedOver`, `dragDropped`, `dragCancelled`, `cardRoleDescription`, `columnCountLabel`.

### Changed

- **KanbanBoard**: `Enter` on a focused card now opens it. Before, it started a drag, just like `Space`, so cards could not be opened by keyboard. `Space` still picks a card up, `Enter` still drops it.

### Fixed

- **KanbanBoard**: New `tasks` that arrive while a card is being dragged are shown after it is dropped. Before, the card jumped back under the pointer. `onTaskMoved` hands over the card as it was when it was picked up.
- **KanbanBoard**: The text of an empty column is muted again. MUI v9 ignored the old `color` prop.
- **KanbanBoard**: A card is one stop for the `Tab` key. Before, there were two.
- **KanbanBoard**: `Space` on a button inside a card no longer picks the card up.
- **KanbanBoard**: Cards can be dragged into a column that was just added via the built-in UI.
- **KanbanBoard**: Cancelling a drag with `Escape` puts the card back into its column. Before, it stayed in the column it was hovering over.

---

## [3.37.0] — 2026-07-22

### Added

- **GanttChart — working days & public holidays (`workdays`, `holidays`)**: New props `workdays?: number[]` (default `[1,2,3,4,5]` = Mon–Fri) and `holidays?: Date[]` (default `[]`) make the chart working-day-aware. When set: drag-move snaps `startDate` forward to the next working day (preserving duration); drag-resize snaps `endDate` backward to the previous working day; cascade advance (`cascadeDependencies`) snaps successor `startDate` values forward. In the day scale, weekend columns remain grey (`weekendColor`) while holiday columns render in a distinct warm amber (`holidayColor`, default `rgba(255,152,0,0.18)`) with an orange underline bar in the header. New `GanttTheme` field `holidayColor?: string` to customize the holiday strip color. Fully backwards-compatible — omitting both props keeps existing behavior unchanged.

---

## [3.36.0] — 2026-07-21

### Added

- **KanbanBoard — column management UI (`enableColumnManagement`)**: New opt-in prop (default `false`). When enabled, column headers get inline Rename (✏️) and Delete (🗑️) icon buttons on hover, and an "Add column" ghost button appears at the right end of the board. Rename happens inline in the header (Enter/Blur to save, Escape to cancel). Delete shows a confirmation dialog with a card-count warning. Deleting a column also removes all its cards and fires `onTasksChange`. New callbacks: `onColumnsChange`, `onColumnAdd`, `onColumnUpdate`, `onColumnDelete`. Six new translation keys: `columnAddLabel`, `columnAddPlaceholder`, `columnDeleteConfirm`, `columnDeleteCardsWarning`, `columnRenameTooltip`, `columnDeleteTooltip`. Two new CSS classes: `MuiTsKanbanBoard-columnActions`, `MuiTsKanbanBoard-columnAddButton`.

---

## [3.35.0] — 2026-07-20

### Added

- **KanbanBoard — `subtasks` on `KanbanTask`**: New optional `subtasks?: KanbanSubtask[]` field. A progress bar (`{done} / {total} ✓`) is shown at the bottom of the card, and a checklist appears in the Add/Edit dialog — users can check/uncheck items, add new ones (Enter or `+` button), and remove them.
- **KanbanBoard — `showSubtasks` prop**: Controls whether the progress bar and checklist are shown (default `true`). Set to `false` to fully disable the subtask feature.
- **KanbanBoard — `translation.dialogFieldSubtasks` / `translation.dialogSubtaskAdd` / `translation.cardSubtaskAdd`**: New translation keys for the subtask checklist section label, the "Add subtask" input placeholder, and the tooltip on the card's `+` hover button.
- **KanbanBoard — CSS classes**: `MuiTsKanbanBoard-cardSubtasks` and `MuiTsKanbanBoard-cardSubtasksBar` added to the CSS classes API.
- **`KanbanSubtask` type**: New exported type `{ id: string; title: string; done: boolean }`.

---

## [3.34.0] — 2026-07-18

### Added

- **KanbanBoard — `showSearchField`**: New boolean prop (default `false`) that renders a `size="small"` search field with a magnifier icon above the board. The board manages the search state internally — no extra wiring needed. The placeholder text is customizable via `translation.searchFieldPlaceholder`.
- **KanbanBoard — `translation.searchFieldPlaceholder`**: New translation key (default `"Search by title or assignee…"`) for the built-in search field placeholder.
- **KanbanBoard — CSS classes**: `MuiTsKanbanBoard-searchFieldWrapper` and `MuiTsKanbanBoard-searchField` added to the CSS classes API for styling the built-in search field area.

---

## [3.33.1] — 2026-07-18

### Changed

- **KanbanBoard — docs**: Updated overview ("What does this component do?") in the user manual and the README description to list priority dots, overdue warning, and `filterText` — all features were shipped in v3.31–v3.33 but missing from the intro sections.

---

## [3.33.0] — 2026-07-18

### Added

- **KanbanBoard — `filterText` prop**: `filterText?: string` filters visible cards by title and assignee (case-insensitive substring match). The consumer renders the search input and passes the string — the board is a pure controlled consumer. Column counters reflect the filtered count; WIP-limit checks always use the unfiltered total so the over-limit warning is never hidden by a filter.

---

## [3.32.0] — 2026-07-18

### Added

- **KanbanBoard — `priority` field on `KanbanTask`**: `priority?: "low" | "medium" | "high" | "critical"` — shown as a small colored dot to the left of the card title. Colors: low=green (`#4caf50`), medium=orange (`#ff9800`), high=red (`#f44336`), critical=purple (`#9c27b0`). New type export: `KanbanTaskPriority`.
- **KanbanBoard — `showPriority` prop**: `showPriority?: boolean` (default `true`) — set to `false` to hide all priority dots without modifying task data. Has no visual effect on cards with no `priority` field. New Storybook story: "Priority indicators". New CSS class: `MuiTsKanbanBoard-cardPriorityDot`.

---

## [3.31.0] — 2026-07-18

### Added

- **KanbanBoard — `showDueDateWarning` prop**: When `true` (default), cards whose `dueDate` is in the past automatically highlight: the due-date chip turns red (`color="error"`) and the card receives a subtle red background tint plus a 4 px red left-border accent. Set to `false` to opt out. Has no effect when `showDueDate` is `false` or the card has no `dueDate`. New Storybook story: "Overdue due-date warning".
- **KanbanBoard — `width` prop**: `width?: number | string` (default `"100%"`) — mirrors the existing `height` prop for full layout control.

### Fixed

- **KanbanBoard — column scroll broken**: Cards in a tall column were silently clipped instead of scrolling. Root cause: `alignItems: "flex-start"` on the column container let columns grow unbounded in height, so the inner `overflowY: "auto"` body had no constrained height to scroll against. Fixed by switching to `alignItems: "stretch"` so columns fill the board height and each column body scrolls independently.

### Changed

- **KanbanBoard — card visual polish**: Cards now use `elevation={0}` with an explicit `1px solid divider` border on all sides (4 px accent on the left when `task.color` or overdue is active). A controlled `box-shadow` replaces the MUI default elevation shadow: subtle at rest, lifted on hover (`0 4px 14px rgba(0,0,0,0.12)`) with a `translateY(-1px)` animation. Hover effect is suppressed during drag. Column body scrollbar hidden via `scrollbar-width: none` / `::-webkit-scrollbar { display: none }` — mouse-wheel and trackpad scrolling still works. Card title weight increased to `fontWeight: 700`.

---

## [3.30.0] — 2026-07-17

### Added

- **KanbanBoard** — new drag-and-drop Kanban board component built on `@dnd-kit`.
  - Columns with configurable accent colors and optional WIP limits (count chip turns red when exceeded).
  - Cards with title, optional assignee chip, optional due-date chip, optional colored left border, and `color` prop for individual card accent.
  - Drag cards between columns and reorder within a column; pointer sensor (8 px activation distance) + keyboard sensor.
  - Built-in Add / Edit / Delete dialogs (`enableBuiltinDialogs`, default `true`); set to `false` to handle clicks yourself via `onCardClick`.
  - `chipVariant` prop (`"outlined"` | `"filled"`, default `"outlined"`) controls MUI Chip variant for meta chips on cards.
  - Full i18n via `translation` prop (`Partial<KanbanBoardTranslation>`); falls back to English defaults.
  - CSS classes API: `kanbanBoardClasses` (all `MuiTsKanbanBoard-*` slots); dragged card receives shared state class `MuiTs-selected`.
  - Callbacks: `onTasksChange`, `onTaskCreated`, `onTaskUpdated`, `onTaskDeleted`, `onCardClick`.
  - Props: `showAssignee`, `showDueDate`, `chipVariant`, `height`.
  - New exports: `KanbanBoard`, `kanbanBoardClasses`, `KanbanTask`, `KanbanColumn`, `KanbanBoardProps`, `KanbanBoardTranslation`.
  - `onTaskMoved(task, fromColumnId, toColumnId)`: fires exclusively when a card crosses a column boundary via DnD — not for in-column reordering or dialog-based status changes. Enables targeted backend calls (e.g. `PATCH /tasks/:id { status }`) and undo stacks without diffing the full list.
  - User manuals: [EN](user-manuals/KanbanBoard.md) · [DE](user-manuals/KanbanBoard.de.md) — including GanttChart adapter section ("same data, two views" pattern).
  - 8 Storybook stories, 26 unit tests.

---

## [3.29.2] — 2026-07-16

### Fixed

- `README.md` / `README.de.md`: added missing `DateRangePicker` types (`DateRange`, `DateRangeEntry`, `DateRangeInput`, `DateRangePickerProps`, `DateRangePickerTranslation`) to the TypeScript import block in the documentation.

---

## [3.29.1] — 2026-07-16

### Fixed

- `release.sh`: Python script now replaces `[Unreleased]` in README files directly with the version number — no empty placeholder section is preserved on npm.
- `README.md` / `README.de.md`: Removed the empty `[Unreleased]` section that was incorrectly showing above `[3.29.0]` on npm; added the missing DateRangePicker entry to the `[3.29.0]` section.

---

## [3.29.0] — 2026-07-16

### Added

- **DateRangePicker** — new component filling the MUI X Pro gap: start + end date in a single inline picker. Supports controlled and uncontrolled mode, `minDate`/`maxDate` clamping, `required`, external `error`/`helperText`, full i18n via `translation` prop, and a complete CSS class API (`MuiTsDateRangePicker-root/inputs/startInput/separator/endInput/helperText`). `onChange` returns both `Date` object and ISO string (`YYYY-MM-DD`) per date via `DateRangeEntry`. Validation: end-before-start error shown immediately; required-field errors shown only after the user has interacted with the respective field. Props: `inputSize` (`"small"` | `"medium"`, default `"small"`) for MUI TextField density; `inputMinWidth` (default `170`) fixes each field's width so layout never shifts when a validation message appears. Root element receives `MuiTs-disabled` and `MuiTs-error` state classes for CSS targeting.

---

## [3.28.1] — 2026-07-15

### Fixed

- **Release script:** `[Unreleased]` sections in `CHANGELOG.md`, `CHANGELOG.de.md`, `README.md`, and `README.de.md` are now automatically renamed to the new version number before committing — so npm always shows the correct changelog heading.

---

## [3.28.0] — 2026-07-15

### Added

- **SqlEditor — `Shift+Alt+F` keyboard shortcut for SQL Formatter:** The Format button (which already existed in the toolbar) can now also be triggered via `Shift+Alt+F` directly in the editor — consistent with the `Cmd/Ctrl+Enter` shortcut for Execute. The shortcut respects `readonly` mode and the `toolbarConfig.showFormat` flag. No API change.

---

## [3.27.1] — 2026-07-14

### Fixed

- **GanttChart — Panel overflow when divider is dragged narrow:** The left task panel could be dragged so narrow that column headers overlapped, status chips were truncated, and the name column disappeared. The divider now enforces a column-aware minimum width (`STATUS_COL_WIDTH + ACTIONS_COL_WIDTH + [ASSIGNEE_COL_WIDTH] + 80 px` for the name), and row/header containers clip content cleanly with `overflow: hidden`. No API change.

---

## [3.27.0] — 2026-07-14

### Added

- **Hover callbacks for all 6 D3 charts** — each chart now supports a hover callback that fires on `mouseenter` (with a typed info object) and `mouseLeave` (with `null`), enabling linked-view patterns where hovering in one chart highlights the corresponding entry in another:
  - `SunburstChart`: `onSegmentHover?(info: SunburstSegmentInfo | null, event) => void`
  - `ChordChart`: `onGroupHover?(info: ChordGroupInfo | null, event) => void` + `onChordHover?(info: ChordInfo | null, event) => void`
  - `RadialTreeChart`: `onNodeHover?(info: RadialTreeNodeInfo | null, event) => void`
  - `CirclePackingChart`: `onCircleHover?(info: CirclePackingNodeInfo | null, event) => void`
  - `HorizontalTreeChart`: `onNodeHover?(info: HorizontalTreeNodeInfo | null, event) => void`
  - `RadialStackedBarChart`: `onBarHover?(info: RadialStackedBarBarInfo | null, event) => void`

### Fixed

- **GanttChart — Assignee column panel width:** When `showAssigneeColumn={true}` was set, the task name column shrank to ~24 px (Assignee 110 + Actions 96 + Status 90 = 296 of the default 320 px), causing the status dot to visually overlap the first character of task names. The initial panel width now automatically adds `ASSIGNEE_COL_WIDTH` (110 px) when the column is enabled. No API change.

---

## [3.26.1] — 2026-07-13

### Fixed

- **README changelog sections (EN + DE):** The embedded changelog in `README.md` and `README.de.md` (what npmjs.com displays) was missing the `[3.25.0]` and `[3.26.0]` entries — they were added after the publish. No code changes.

---

## [3.26.0] — 2026-07-13

### Added

- **`PopoverColorPicker` — convenience Popover wrapper:** New component that combines a colored swatch trigger button with a MUI Popover containing the full `ColorPicker`. Eliminates the ~15 lines of `Popover`, `anchorEl`, and open/close state boilerplate that every consumer previously had to write manually. All `ColorPicker` props pass through directly. Two additional props control the trigger: `swatchSize` (default `28` px) and `swatchShape` (`"square"` (default) or `"circle"`). The swatch renders a checkered background pattern so transparent/semi-transparent colors are visible at a glance. The button is fully accessible — `aria-expanded`, `aria-haspopup="dialog"`, keyboard-operable, focus ring, and a translatable `openLabel` aria-label (default: `"Open color picker"`). Two new exports: `PopoverColorPicker` component and `popoverColorPickerClasses` constants object (`root`, `swatch`). Fully backwards-compatible — `ColorPicker` is unchanged; `PopoverColorPicker` is a purely additive new export.

---

## [3.25.0] — 2026-07-12

### Added

- **`JsonEditor` — Download button:** New toolbar button that exports the current editor content as a `.json` file via `<a download>`. Shown by default (`showDownload: true` in `JsonEditorToolbarConfig`). Set `downloadFilename` on `JsonEditorProps` to control the exported filename (default `"file.json"`). Two new translation keys with defaults: `download: "Download"` / `downloadSuccess: "Downloaded!"`. The button shows a brief success checkmark (same timed-flag pattern as Copy). Fully backwards-compatible — `showDownload` defaults to `true`, so existing consumers will see the new button without any code change; add `toolbarConfig={{ showDownload: false }}` to opt out.
- **`GanttChart` — Keyboard Navigation:** The task panel is now keyboard-accessible. `Tab` to focus the panel, then `↑`/`↓` to move row selection, `Enter` to open the edit dialog for the selected row (works with both `enableBuiltinDialogs` and the `onEditTask` callback), `Escape` to deselect. Clicking a row also sets it as the selection anchor so keyboard navigation can continue from there. The selected row is highlighted with `action.selected` background and a primary-color left border (3 px inset box-shadow). The panel auto-scrolls to keep the selected row visible. `aria-selected` is set on each row. No new props required — the feature is always on.

---

## [3.24.1] — 2026-07-10

### Fixed

- **`RichTextEditor` toolbar:** `H1`/`H2`/`H3` and `MD` buttons are now rendered as `<svg><text>` instead of an HTML `<span>`. This makes them visually consistent with the surrounding Material SVG icons — same rendering engine, same `fill="currentColor"` color behaviour, and `fontWeight="500"` matching the stroke weight of outlined icons. Previously the bold HTML text looked heavier and slightly misaligned compared to the SVG icons.
- **`RadialStackedBarChart` stories:** removed unused `_key` parameter from the `valueFormatter` story example that caused an ESLint `no-unused-vars` error.

---

## [3.24.0] — 2026-07-10

### Added

#### CSS Classes API (Slot Classes) — `TagSelection`, `PasswordStrengthMeter`, `ColorPicker`

Every significant DOM node in all three components now carries a stable, documented CSS class name. Consumers can style individual slots via plain CSS, CSS Modules, Tailwind, or any other CSS approach without relying on MUI's internal class names.

**Convention**
- Slot classes: `.MuiTs<Component>-<slot>` (e.g. `.MuiTsTagSelection-chip`)
- Shared state classes: `.MuiTs-disabled`, `.MuiTs-selected`, `.MuiTs-focused`, `.MuiTs-error`
- Strength-state classes (PasswordStrengthMeter): `.MuiTsPasswordStrengthMeter-strengthBarWeak/Ok/Good/VeryGood`

**New exports**

Three typed constants objects are now exported from the library — import them to reference class names safely without magic strings:

```ts
import { tagSelectionClasses, passwordStrengthMeterClasses, colorPickerClasses, muiTsStateClasses } from '@thebuoyant-tsdev/mui-ts-library';
```

- **`tagSelectionClasses`** — `root`, `selectedTags`, `selectedTagsLabel`, `chipsStack`, `chip`, `overflowChip`, `overflowPopover`, `autocomplete`, `option`, `createPanel`
- **`passwordStrengthMeterClasses`** — `root`, `input`, `generatorButton`, `confirmInput`, `strengthBar`, `strengthBarWeak`, `strengthBarOk`, `strengthBarGood`, `strengthBarVeryGood`, `summary`, `requirementItem`
- **`colorPickerClasses`** — `root`, `gradientArea`, `gradientThumb`, `sliderSection`, `hueSlider`, `alphaSlider`, `inputSection`, `savedColors`, `swatchList`, `swatch`
- **`muiTsStateClasses`** — `disabled`, `selected`, `focused`, `error`

**Fully backwards-compatible** — no existing props or behaviour changed. All classes are purely additive.

---

## [3.23.0] — 2026-07-10

### Added

#### `ColorPicker` — controlled `format` prop

- New prop **`format?: ColorPickerFormat`** (`'hex' | 'rgb' | 'hsl'`) makes the active display format fully controlled from the outside — analogous to MUI's own `value` pattern.
- When `format` is set, the parent owns the active format. Clicking the format dropdown fires `onFormatChange` (already available) but the picker stays on the format the parent dictates — the parent updates `format` in response.
- When `format` is omitted, behaviour is unchanged: `defaultFormat` initialises the internal state on mount and the user can switch freely (fully uncontrolled, as before).
- **Use case:** programmatic format reset in forms — e.g. a "Reset" button can set `format="hex"` alongside resetting the color `value`, snapping both fields back to a known state.
- Fully backwards-compatible: `format` is optional and defaults to the existing uncontrolled behaviour.

---

## [3.22.0] — 2026-07-09

### Added

#### D3 Charts — `valueFormatter` prop (4 charts)

New prop `valueFormatter` for all D3 charts that display numeric values in tooltips. Overrides the existing `valueDecimalCount` / `valueDecimalSeparator` / `valueThousandsSeparator` props when provided. All four changes are purely additive — no existing behavior changes.

- **`RadialStackedBarChart`**: `valueFormatter?: (value: number, seriesKey: string) => string` — use `seriesKey` to apply different units per series (e.g. `€` for revenue, `kg` for weight).
- **`ChordChart`**: `valueFormatter?: (value: number) => string` — formats all numeric values in group and chord tooltips.
- **`SunburstChart`**: `valueFormatter?: (value: number) => string` — formats the aggregate value shown in segment tooltips.
- **`CirclePackingChart`**: `valueFormatter?: (value: number) => string` — formats node values in tooltips (previously always `toLocaleString()`).

---

## [3.21.0] — 2026-07-09

### Added

#### `TagSelection` — `chipVariant` prop

- New prop `chipVariant?: 'filled' | 'outlined'` (default: `'filled'`) controls the MUI Chip variant for all tag chips — both in the selected-tags area and in the autocomplete dropdown options.
- Consumers using a design system that prefers `outlined` chips can now set `chipVariant="outlined"` instead of overriding styles manually.

---

## [3.20.0] — 2026-07-09

### Added

#### `RichTextEditor` — `onMentionInserted` callback

New prop `onMentionInserted?: (item: MentionItem) => void` — fires immediately after the user selects an item from the `@` mention dropdown. The callback receives the full `MentionItem` (`{ id, label }`), so the consumer knows exactly who was mentioned without parsing the HTML output.

```tsx
<RichTextEditor
  mentionItems={users}
  onMentionInserted={(item) => {
    console.log(`${item.label} (${item.id}) was mentioned`);
    notifyUser(item.id);
  }}
/>
```

Only active when `mentionItems` or `onMentionSearch` is provided (i.e. when the Mention extension is enabled). Purely additive — no existing behaviour changes.

---

## [3.19.0] — 2026-07-08

### Added

#### `RichTextEditor` — `defaultValue` prop (uncontrolled mode)

New prop `defaultValue?: string` — sets the initial HTML content once on mount, analogous to MUI TextField's `defaultValue`. No external state required: the editor manages its own content after initialisation.

```tsx
// Uncontrolled — no useState needed
<RichTextEditor
  defaultValue="<p>Initial content</p>"
  onChange={(html) => console.log(html)}  // optional: read on change
/>

// Controlled (existing behaviour, unchanged)
<RichTextEditor
  value={html}
  onChange={setHtml}
/>
```

When both `value` and `defaultValue` are provided, `value` takes precedence.

---

## [3.18.0] — 2026-07-08

### Added

#### `RichTextEditor` — `onSave` callback (Ctrl+S / Cmd+S)

New prop `onSave?: () => void` — fires when the user presses **Ctrl+S** (Windows/Linux) or **Cmd+S** (macOS) inside the editor. The browser's native "Save Page" dialog is always suppressed within the editor, regardless of whether `onSave` is provided.

The component has no save layer of its own — the consumer decides what happens (API call, local storage, status indicator, etc.):

```tsx
<RichTextEditor
  value={html}
  onChange={setHtml}
  onSave={() => saveToServer(html)}
/>
```

This matches the keyboard shortcut convention of every major web-based editor (Notion, Google Docs, Confluence).

---

## [3.17.1] — 2026-07-05

### Fixed

#### `GanttChart` — Reset View button stays disabled when assignee filter is active

The **Reset View** button (`showResetView`) was not activated when an assignee filter was set via `toolbarConfig={{ showAssigneeFilter: true }}`. The internal `isViewChanged` flag did not include the assignee filter state, so the button remained disabled even though clicking it would correctly clear the filter.

**Impact:** When an assignee filter was the only active view change, users had no way to clear it via the toolbar Reset View button. The workaround was to manually select "Alle" (All) in the filter dropdown.

**Fix:** `isViewChanged` now includes `assigneeFilter !== ""`. The Reset View button activates as soon as any view state diverges from the default — including the assignee filter.

**Documented:** `showResetView` and `onExportCSV` descriptions in `GanttToolbarConfig` and the callbacks table were updated to clarify:
- Reset View resets **all** view state: scale, date range, expand/collapse, and the assignee filter.
- CSV export always exports **all** tasks regardless of any active assignee filter.

---

## [3.17.0] — 2026-07-05

### Added

#### `GanttChart` — Assignee filter in the toolbar

A new **assignee filter dropdown** in the toolbar lets users narrow the chart view to tasks assigned to a specific person or team — without touching the data.

**How to enable:**

```tsx
<GanttChart
  tasks={tasks}
  showAssigneeColumn={true}            // optional — makes assignees visible in the panel
  toolbarConfig={{ showAssigneeFilter: true }}
/>
```

**Behavior:**

- Disabled by default (`showAssigneeFilter: false`) — fully backwards-compatible.
- The dropdown is populated automatically from the unique, non-empty `GanttTask.assignee` values in the current task list — sorted alphabetically. Hidden when no tasks have an assignee.
- **Ancestor-inclusive filter**: selecting an assignee also reveals parent tasks whose descendants match — the tree hierarchy stays readable.
- Selecting "Alle" (or the translated equivalent) resets the filter and shows all tasks.
- The "Reset view" button also clears the assignee filter.

**New optional translation keys:**

| Key | Default | Description |
|---|---|---|
| `filterAssigneeAll` | `"Alle"` | "All" option label in the dropdown |
| `filterAssigneeLabel` | `"Assignee"` | Select label shown above the dropdown |

Both keys are declared as `optional` (`?`) in `GanttTranslations` — all existing full translation literals continue to compile without changes.

**Tests:** 4 new tests added (render, default hidden, ancestor-inclusive filter, reset to all) — **700 tests total**, all passing.

**New Storybook story:** `WithAssigneeFilter` — demonstrates the dropdown with a multi-assignee project and the ancestor-inclusive filter behavior.

---

### Added — `onDragStart` callback

```tsx
onDragStart?: (task: GanttTask, type: "move" | "resize") => void
```

A new callback that fires **once** on mousedown — immediately when the user presses the mouse button on a draggable or resizable bar, before any movement threshold is reached.

- `type: "move"` — fired from a bar move gesture (`draggable={true}`)
- `type: "resize"` — fired from a resize gesture (`resizable={true}`)
- Does NOT fire for progress-drag (`progressDraggable={true}`)
- Fully backwards-compatible — new optional prop, no behavior change when omitted

**Use cases:**

- **Optimistic UI**: start updating your backend state before the drag ends, so the write is nearly instant on mouseup
- **Analytics**: log which task was grabbed and how
- **Shadow element**: render a ghost row/indicator while the user is dragging

**Relationship to other drag callbacks:**

| Callback | Fires at | Notes |
|---|---|---|
| `onDragStart` | mousedown — gesture begins (before ≥ 5 px threshold) | New in v3.17.0 |
| `onTaskMoved` | mouseup — gesture ends, only if moved ≥ 5 px | Existing |
| `onTaskResized` | mouseup — gesture ends, only if moved ≥ 5 px | Existing |

No debouncing is needed for any of these — each fires at most once per gesture. See [GanttChart user manual — Backend integration](user-manuals/GanttChart.md) for a full explanation.

**Tests:** 2 new tests added (onDragStart for move, onDragStart for resize).

---

## [3.16.0] — 2026-07-03

### Added

#### `GanttChart` — Progress field in the built-in task dialog

`GanttTask.progress` (0–100 %) was previously only settable via the `progressDraggable` drag handle — requiring a pointing device and excluding keyboard users and assistive technology.

The built-in **Add / Edit task dialog** now contains a **MUI Slider** for progress:

- **Add dialog** — slider initializes at `0 %`
- **Edit dialog** — slider pre-fills from `initialTask.progress` (falls back to `0`)
- **Milestone toggle** — automatically resets progress to `0` (milestones have no progress bar)
- **Save payload** — `progress` is omitted when `0`, consistent with the existing `undefined` behavior

**New optional translation key:**

| Key | Default | Description |
|---|---|---|
| `dialogFieldProgress` | `"Fortschritt (%)"` | Slider label in the Add/Edit dialog |

`dialogFieldProgress` is declared as `optional` (`?`) in `GanttTranslations` — all existing full translation literals continue to compile without changes.

**Tests:** 4 new tests added (render, pre-fill, milestone reset, save payload) — **122 tests total**, all passing.

**New Storybook story:** `WithProgressDialogField` — demonstrates the pre-filled slider with existing progress tasks and the milestone-disables-slider behavior.

---

## [3.15.0] — 2026-07-03

### Added

#### New component: `RadialStackedBarChart`

A new D3 chart — the 6th in the library's D3 family — for visualizing multi-series data in a radial stacked bar layout. Bars radiate outward from a center hole and are subdivided into stacked color-coded segments.

**Props and capabilities:**

- **`data: RadialStackedBarData[]`** — one item per bar (id, label, values map). Missing series keys are treated as 0 — no need to fill every slot.
- **`keys: RadialStackedBarSeries[] | string[]`** — series definitions in stack order (innermost segment first). Pass `string[]` for quick setup; use `RadialStackedBarSeries[]` to set legend labels independently from the data key names.
- **`size?: number`** (default `500`) — SVG width and height in pixels (always square).
- **`innerRadius?: number`** (default `size × 0.18`) — radius of the center hole; increase for a wider legend area.
- **`barPadding?: number`** (default `0.12`) — fractional angular gap between bars (0 = no gap, 1 = all gap).
- **`showGridLines?: boolean`** (default `true`), **`gridLineCount?: number`** (default `3`), **`showGridValues?: boolean`** (default `true`) — concentric dashed grid rings with value labels at the top.
- **`gridValueFormatter?: (v: number) => string`** — custom label formatter for grid ring values (default: compact notation, e.g. `30000 → "30k"`, `3000000 → "3M"`).
- **`showLabels?: boolean`** (default `true`) — outer-edge bar labels, auto-rotated for readability regardless of angular position.
- **`showLegend?: boolean`** (default `true`) — center hole legend mapping series colors to names. Automatically centered and truncated to never overflow into chart segments.
- **`sortBy?: 'value' | 'label' | 'none'`** (default `'none'`) — sort bars by total descending, label ascending, or keep original array order.
- **`chartColors?: string[]`** — custom color palette; falls back to MUI theme tokens when omitted. Dark mode supported automatically.
- **`colorConfig?: RadialStackedBarColorConfigs`** — per-series `fill` overrides keyed by series key; takes priority over `chartColors`.
- **`valueDecimalCount?`** / **`valueDecimalSeparator?`** / **`valueThousandsSeparator?`** — tooltip number formatting, consistent with all other D3 charts.
- **`onBarClick?: (info: RadialStackedBarBarInfo, event) => void`** — click callback with full context: `id`, `label`, `seriesKey`, `value` (segment), `total` (bar), `values` (all series for this bar).
- **`zoomable?: boolean`** (default `false`) — `Ctrl / Cmd ⌘ + Scroll` visual zoom; `Escape` resets.
- **`disabled?: boolean`** (default `false`) — mutes all interactions and reduces opacity to `0.5`.
- **`translation?: Partial<RadialStackedBarChartTranslation>`** — override `noData` (default `'No data'`).

**New exports:** `RadialStackedBarChart`, `RadialStackedBarData`, `RadialStackedBarSeries`, `RadialStackedBarBarInfo`, `RadialStackedBarColorConfigs`, `RadialStackedBarChartTranslation`, `DEFAULT_RADIAL_STACKED_BAR_CHART_TRANSLATION`.

**Tests:** 20 tests covering smoke rendering, empty state, string-key shorthand, path count, size prop, disabled opacity, `onBarClick` payload, click guard when disabled, outer labels, legend, `colorConfig`, `sortBy` variants, grid circles, and `gridValueFormatter`.

**Stories:** 12 Storybook stories — Default (US states population, 20 bars × 7 age groups), SortedByValue, SalesQuarterly, CustomColors, NoLabels, NoLegend, NoGridLines, LargeInnerRadius, StringKeys, Disabled, ZoomableWithCtrlScroll, CustomGridValueFormatter, LegendOverflowProtection (stress-test story showing truncation with very long labels).

**Documentation:** [`user-manuals/RadialStackedBarChart.md`](user-manuals/RadialStackedBarChart.md) and [`user-manuals/RadialStackedBarChart.de.md`](user-manuals/RadialStackedBarChart.de.md).

---

## [3.14.0] — 2026-07-02

### Added

#### RichTextEditor — Mention (@) autocomplete

`@`-triggered autocomplete list for people/entity mentions, following the Tiptap Mention Extension pattern — the library delivers the full UI, the consumer supplies the data.

- **`mentionItems?: MentionItem[]`** — static list for client-side filtering (case-insensitive substring match as the user types). The Mention extension is only activated when this prop or `onMentionSearch` is set.
- **`onMentionSearch?: (query: string) => MentionItem[] | Promise<MentionItem[]>`** — replaces the built-in filter when provided (async-compatible for server-side search). Items update go through a ref — the extension is not recreated on each items change.
- **`mentionTriggerChar?: string`** (default `"@"`) — custom trigger character.
- **`translation.mentionNoResults?: string`** (default `"No results"`) — label shown when the dropdown has no matches.
- Dropdown UI: MUI `Popper` + `Paper` + `MenuList` anchored to the cursor position. No additional CSS dependency, no Tippy.js.
- Keyboard navigation: `↑`/`↓` to move through items, `Enter` to insert, `Escape` to dismiss.
- HTML output: each mention is serialised as `<span class="rte-mention" data-type="mention" data-id="…" data-label="…">@Name</span>` — parse `data-id` on the backend to resolve the referenced entity.
- New peer dependency: `@tiptap/extension-mention@^3.23.6` (matches the existing Tiptap version pinned in this library).
- 13 new tests: 4 integration tests on `RichTextEditor` (smoke tests confirming the editor mounts without errors with/without mention props and with custom config), plus 9 unit tests on `RichTextEditorMentionList` covering empty state, item rendering, click selection, Popper open/closed, keyboard navigation (ArrowUp/Down, Enter), key-handling return values, and index reset on items change.

New `MentionItem` type exported from the library root.

---

## [3.13.0] — 2026-06-29

### Added

#### New component: `ColorPicker`

A new, 12th component — a self-contained saturation/hue/alpha color picker panel, filling a real gap since MUI ships no color picker at all (extracted and generalized from the ad-hoc custom-color picker already used inside `TagSelection`'s tag-creation flow).

- 2D saturation/brightness gradient area, hue slider, and an optional alpha slider — all pointer-draggable, live-updating on every move frame, not just on release. Thumbs are inset by half their own size so they stay fully inside the track at both 0% and 100%, instead of overflowing the edge.
- Eyedropper tool via the native [EyeDropper API](https://developer.mozilla.org/en-US/docs/Web/API/EyeDropper), auto-hidden when the browser doesn't support it (Chromium-only as of writing).
- Format-switchable value field: `HEX`/`RGB`/`HSL`, each independently editable; `onChange` always reports a clean `{ hex, rgb, hsl }` breakdown regardless of which format is currently displayed.
- `onChangeCommitted` — fires once per "gesture" (drag release, field blur, or immediately for atomic swatch/eyedropper picks) instead of continuously, the same dual-callback pattern as MUI's own `Slider`. Use it instead of debouncing `onChange` yourself for expensive side effects.
- `colorGradientSize?: 'small' | 'medium'` (renamed from the initial `size`) and `inputSize?: 'small' | 'medium'` — sized independently: `colorGradientSize` scales the gradient area, sliders, and swatches, `inputSize` sizes the format dropdown and value/alpha fields, matching the `inputSize` convention already used by `TagSelection`/`PasswordStrengthMeter`. The format select, hex field, and numeric fields now consistently share one size instead of mismatched heights, and the alpha/RGB/HSL fields are wide enough that 3-digit values (`100`, `255`, `360`) no longer clip — the RGB/HSL fields now get their own full-width row below the format selector instead of squeezing into one line.
- `showSliderSection?: boolean` / `showInputSection?: boolean` — independently toggle the eyedropper+slider row and the format+value-fields row, for compact layouts. The gradient area itself is always shown.
- `savedColors?: string[]` swatch grid — display/select only, the caller owns persistence.
- `name` prop renders a hidden input for native/React Hook Form/Formik form integration, consistent with `JsonEditor`/`SqlEditor`/`PasswordStrengthMeter`.
- Fully controlled (`value`/`onChange`), themeable via MUI's `useTheme()` (border/radius tokens), `size`/`width`/`disabled` props, and full `translation` support for every accessible label.
- Renders the picker panel only — no built-in trigger button or popover, by design (wrap it in MUI's own `Popover`/`Menu` for a "swatch + dropdown" UI, the same separation MUI's own date pickers use between field and calendar).

New `colorConversion.util.ts` with HSV/RGB/HEX/HSL conversion functions, covered by 34 unit tests, plus 30 component-level tests covering drag interactions, format switching, the eyedropper (including its cancel path), saved colors, disabled state, controlled value re-sync, form integration, thumb-positioning bounds, `inputSize` consistency, section visibility toggles, and `onChangeCommitted` timing.

---

## [3.12.0] — 2026-06-29

### Added

#### TagSelection — `searchDebounceMs` and `serverSideFilter`

Two new props for server-side tag search, the most-requested gap in the existing `onSearchChange`-based pattern:

- **`searchDebounceMs?: number`** — delays the `onSearchChange` call by this many ms after the last keystroke. The input field itself stays immediately responsive; only the callback to your code is debounced, so you don't fire a network request per keystroke.
- **`serverSideFilter?: boolean`** (default `false`) — when `true`, `tags` is trusted as already correctly filtered. Without it, the component (and MUI's own internal `Autocomplete` filtering) re-filters `tags` by substring match against the typed text — which silently hides correct results from a server that does fuzzy matching, typo tolerance, or ranking, since those results don't necessarily contain the typed text verbatim.

### Fixed

#### TagSelection — spurious empty `onSearchChange` call after every keystroke

Found while implementing the above: MUI's `Autocomplete` fires `onInputChange` a second time with `reason="reset"` and an empty value immediately after every genuine `reason="input"` change (a side effect of this component never tracking a controlled `value` — selection is handled via a separate `onChange`/`onTagSelect`, not the Autocomplete's own value). This second call was being forwarded to `onSearchChange` unfiltered, meaning every documented "server-side filtering" integration was firing two calls per keystroke — a real one with the typed text, immediately followed by one with `""`. Now only `reason === "input"` is forwarded.

(This was masked in manual testing and in tests written with `@testing-library/user-event`, since simulating real keystrokes doesn't trigger MUI's internal reset path the way directly dispatching a change event does — only surfaced once `searchDebounceMs` made the two-calls-per-keystroke pattern actually observable.)

Covered by 5 new tests (immediate vs. debounced `onSearchChange` timing, cleanup on unmount mid-debounce, default vs. `serverSideFilter` substring filtering), each empirically verified against the pre-fix code.

---

## [3.11.3] — 2026-06-29

### Fixed

#### GanttChart — dependency cycle guard in the built-in task dialog

The last deferred item from the v3.11.2 bug audit: editing a task's dependencies via the built-in dialog had no guard against creating a dependency cycle (two tasks transitively depending on each other — a scheduling deadlock). The dialog already excluded a task and its tree-descendants from the *parent* dropdown to prevent circular hierarchy; the *dependencies* dropdown reused that same exclusion set, which has nothing to do with the separate dependency graph.

Added `getDependencyCycleCandidates()` (`gantt-chart.util.ts`): given the task being edited, returns every task that already (directly or transitively) depends on it — i.e. every task that would close a cycle if selected as a new dependency. The dependencies dropdown now excludes these candidates, so the built-in dialog cannot create a cycle in the first place. Factored the existing successor-map builder (previously inlined in `cascadeDateUpdate`) into a shared helper used by both functions.

Covered by 6 new unit tests for the cycle-detection logic itself, plus 2 dialog-level regression tests confirming the conflicting task is excluded from the dropdown while unrelated tasks remain selectable.

---

## [3.11.2] — 2026-06-28

### Fixed

A deep, deliberate bug audit across all 11 components, prompted by the TagSelection issue in 3.11.1 — every finding below is backed by a regression test, each empirically verified to fail against the pre-fix code and pass against the fix.

#### PasswordStrengthMeter

- `generateSecurePassword` silently produced a password longer (or, for `length: 0`, non-empty) than the requested `generatorOptions.length` whenever the requested length was smaller than the number of active character classes — the guaranteed-one-of-each-class characters were never trimmed down to fit.
- The "Copied!" feedback timeout was never cleared on unmount or on rapid re-copy (stacked instead of restarted). Extracted into a shared `useTimedFlag` hook, reused by JsonEditor's and RichTextEditor's identical copy-feedback pattern.

#### TagSelection

- `maxTags` could be bypassed by opening the custom-color create-mode, then having `tags` reach the limit from outside (e.g. another tab/component) before confirming — the confirm checkmark and Enter key now respect `maxTags` even while create-mode is already open.

#### GanttChart

- The document-level `mousemove`/`mouseup` listeners registered on drag-start were only removed by the matching `mouseup` handler — unmounting (or collapsing the row) mid-drag leaked them. Now also cleaned up on unmount.

#### RichTextEditor

- Pasting non-text clipboard content (e.g. an image) while "paste as plain text" was active deleted the current selection — `DataTransfer.getData("text/plain")` returns `""`, not `null`, for non-text payloads, and the code only guarded against `null`.

#### SqlEditor

- Changing `queryHistoryKey` on a live instance kept showing the previous key's history (the `useState` initializer only runs once on mount).
- History entries were keyed by `timestamp` for React's `key` prop — two entries added within the same millisecond collided. Entries now carry a `crypto.randomUUID()`-based `id` (with a counter fallback), migrated transparently for entries persisted before this change.

#### JsonEditor

- `showFolding`, `showLineNumbers`, and `placeholder` were baked into the CodeMirror extensions array at editor-creation time only — toggling them after mount silently did nothing, unlike `disabled`/`readonly`, which already used CodeMirror `Compartment`s to stay reactive. All three now use the same compartment pattern.

#### SunburstChart, ChordChart, RadialTreeChart, CirclePackingChart, HorizontalTreeChart

- `translation.noData` was documented ("shown when data is empty") on all five D3 chart components but never rendered anywhere — the empty-data message was dead code across the board. All five now render it (and accept `translation` at all, where it wasn't even destructured yet).

#### ChordChart

- A group's `valueIn`/`valueOut` only counted one side of each d3 Chord object. `d3.chord()` (undirected mode) merges both directions of a pair into a single Chord, so a group's contribution as the *other* side of an asymmetric, bidirectional pair was silently dropped. `d3.chordDirected()` (the default) already emits one Chord per direction and was unaffected — the fix is conditional on the `directed` prop.

#### RadialTreeChart

- `autoFit={false}` was accepted as a prop and listed as an effect dependency, but never actually consulted — toggling it had no effect on the rendered viewBox.
- `Escape` reset focus/zoom but never cancelled a drill still inside its 250ms Ctrl+Click disambiguation window — the stale timer fired afterwards and silently re-drilled in, contradicting the reset and firing a second, contradictory `onFocusChange`. The same pending timer was also never cleared on unmount.

#### CirclePackingChart

- The focus-reset guard only checked whether the `data` prop reference changed, but the underlying node tree (`root`) is also recomputed when `size`/`padding`/`sortBy` change — leaving `focus` pointing at orphaned nodes from the old layout whenever one of those other props changed while zoomed in.
- The `Escape` listener deliberately excludes `performZoom` from its effect dependencies (to avoid re-registering on every focus change), so it closed over a stale `performZoom` — reporting the wrong `previousName` once the user had zoomed deeper without `disabled`/`root`/`duration` changing in between. Now reads the latest `performZoom` via a ref.

#### HorizontalTreeChart

- The `RL`/`BT` orientation mirror transform pivoted around a hardcoded `layoutH * 0.85` cap, but the tree layout's actual depth-axis extent is `min(maxDepth * levelSpacing, layoutH * 0.85)` — for shallower trees these values diverge, rendering the mirrored tree off-center.
- The same Escape-doesn't-cancel-a-pending-drill and timer-leak-on-unmount issues as RadialTreeChart, fixed the same way.

### Documentation

- Fixed two prop-doc/code default mismatches found during the audit: `ChordChart.labelOffset` (documented 6, actual 8), `HorizontalTreeChart.linkStrokeOpacity` (documented 0.4, actual and test-locked 1).

### Known, deliberately deferred

Two lower-confidence/lower-impact findings from the audit were flagged but not fixed in this pass:

- **HorizontalTreeChart** — the fading "ghost" layer of the previous tree (shown during a drill transition) re-applies the *current* orientation's coordinate transform if `orientation` changes mid-transition, instead of staying frozen in its original orientation. Cosmetic only — no crash, no incorrect data.
- **GanttChart** — editing a task's dates/dependencies via the task dialog can create a dependency cycle without a guard rail. Flagged for a future pass; not a regression introduced by this audit.

---

## [3.11.1] — 2026-06-27

### Fixed

#### TagSelection — duplicate tag in the `WithCustomColorCreation` Storybook story

Reported by a real visitor on the live Storybook deployment: creating a tag with a custom color made it appear twice. The bug was in the story, not the component — `TagSelection` correctly fires both `onTagCreate` (the new tag alone) and `onTagsChange` (the full next list, already including the new tag) for a single creation event; the story's `onTagCreate` handler additionally appended the tag to its local state, double-adding it. Fixed by letting `onTagsChange` be the single source of truth for the story's local tag list.

Added a regression test locking in the "both callbacks fire, with consistent data, for one creation" contract, since this is the exact shape that caused the bug and could recur in a future story or consumer integration.

Audited all other components for the same dual-callback pattern (a story subscribing to two callbacks that co-fire for one action, each independently mutating the same state) — no other live instance found.

---

## [3.11.0] — 2026-06-25

### Added

#### RadialTreeChart & HorizontalTreeChart — Drill Transition Crossfade

- `duration?: number` prop (default `750`, set to `0` to disable) on both components: drilling in (`Ctrl+Click`), drilling out (`Ctrl+DblClick`/center, `Escape`), and root resets now crossfade the previous layout out on top of the new one instead of jump-cutting.
- Unlike `SunburstChart` (which reuses one hierarchy and only animates the angle/radius view window), drilling here re-roots the D3 hierarchy entirely — a different node set per focus level — so there's no shared coordinate space to tween node-by-node without enter/update/exit matching by ID. A crossfade (old layout fades out via `requestAnimationFrame` + `d3.easeCubic`, rendered as a static, non-interactive ghost layer) removes the hard cut with substantially less complexity and regression risk than full position-tweening.
- `onFocusChange`/`onNodeClick` still fire immediately on interaction — only the visual transition is animated. Data prop changes reset instantly without crossfading.

---

## [3.10.0] — 2026-06-25

### Added

#### SunburstChart — Animated Drill-Down Transitions

- `duration?: number` prop (default `750`, set to `0` to disable): drill-in (`Ctrl+Click`) and drill-out (center click, `Escape`) now animate smoothly between focus levels instead of jump-cutting, using `requestAnimationFrame` + `d3.interpolateNumber`/`d3.easeCubic` to tween the angle window and radial offset that drive every segment's arc. `onZoomChange` still fires immediately on interaction — only the visual transition is animated, not the callback timing. Data prop changes reset instantly without animating.
- Implemented as a React-state + `requestAnimationFrame` tween rather than a `d3 selection.transition()` chain, since the component renders segments declaratively via JSX rather than imperative DOM selections (unlike `CirclePackingChart`, which already had `.transition()`-based zoom). Same visual result, no architecture change.

---

## [3.9.1] — 2026-06-25

### Fixed

#### GanttChart — TypeScript backward-compatibility gap in `GanttTranslations`

`todayLabel` (added in `v2.0.0`) and `columnAssignee`/`exportCsvTooltip` (added in `v2.7.0`) were required fields on `GanttTranslations` — unlike every other translation type in this library, which marks new keys optional precisely to avoid this. A consumer who declared a full `GanttTranslations` literal (instead of passing a partial object to the `translations` prop) before `v2.0.0` would have failed to compile against `v2.0.0`–`v3.9.0`. Found via an audit of all translation types, not a user report.

All three keys are now optional with `@since` tags; `DEFAULT_GANTT_TRANSLATIONS` is now typed `Required<GanttTranslations>`. Verified empirically with a pre-`v2.0.0`-style literal. No runtime change — the component already resolved missing keys against the defaults.

---

## [3.9.0] — 2026-06-24

### Added

#### PasswordStrengthMeter — Copy to Clipboard

- `showCopyButton` (default `false`): adds a copy-to-clipboard icon next to the password field, visible once a password is present. Pairs naturally with `showPasswordGenerator` — without it, getting a generated password out of the field on mobile means manually selecting text, which is fiddly. Shows a brief checkmark confirmation after copying.

---

## [3.8.0] — 2026-06-23

### Added

#### RichTextEditor — Paste as Plain Text

- `showPasteAsPlainTextButton` (default `false`): adds a toolbar toggle. When active, all pasted content — rich HTML from a website, a Word document, another editor — is stripped of formatting and inserted as plain text. Overrides the existing Markdown-paste auto-conversion while active.

#### RichTextEditor — Markdown Import/Export

- `showMarkdownButton` (default `false`): adds a toolbar button that opens a dialog pre-filled with the current content converted to Markdown. Copy it out to export, or edit it and click Apply to replace the editor content.
- `onMarkdownChange?: (markdown: string) => void`: new callback, fired alongside `onChange` on every content change, with the content as Markdown — independent of the dialog.

---

## [3.7.1] — 2026-06-23

### Fixed

#### Republish — missing README on npm

`v3.7.0` published successfully, but the registry's `readme` metadata field came through empty — the npmjs.com package page showed no README at all, even though the tarball itself contained `README.md`/`README.de.md` correctly (verified via `npm publish --dry-run`). This appears to have been caused by retrying `npm publish` after an OTP (2FA) failure, which can desync the registry's separate readme-metadata write from the tarball upload.

**No code or content changed** — this is a republish to populate the registry metadata correctly. If you're on `3.7.0`, upgrading to `3.7.1` is a no-op functionally; do it only to see the README on npm.

---

## [3.7.0] — 2026-06-23

### Added

#### JsonEditor — Folding, Path Finder, and Schema Validation

- **Folding** — `showFolding` (default `true`) adds a fold gutter; click the ▾/▸ arrows next to any `{` or `[` to collapse that object or array inline. `@codemirror/lang-json` already marks objects/arrays as foldable — this just wires up the gutter and keymap.
- **JSON Path Finder** — `enablePathFinder` (default `true`) lets you `Ctrl+Click` / `Cmd ⌘+Click` any value or property key to copy its full JSON path (e.g. `$.items[0].id`) to the clipboard, with a brief "Copied: …" confirmation bubble. Fires `onPathCopy(path)`.
- **Schema Validation** — new `schema` prop structurally validates the document against a focused JSON Schema subset (`type`, `required`, `enum`, nested `properties`/`items`). Violations are shown as inline error diagnostics, exactly like syntax errors. Skipped while the document doesn't parse as valid JSON.

---

## [3.6.1] — 2026-06-22

### Fixed

#### ⚠️ TypeScript Compatibility

`v3.4.0` and `v3.5.0` added new fields (`confirmCreateLabel`/`cancelCreateLabel` to `TagSelectionTranslation`, `history`/`historyEmpty`/`clearHistory` to `SqlEditorTranslation`) as **required** properties on those exported types. This only broke TypeScript builds for the narrow case of declaring a standalone variable typed against the full named type instead of passing a partial object directly to the `translation` prop (the documented, recommended pattern) — but it was a real, undocumented breaking change for that pattern, shipped without a major version bump.

**Fix:** the new fields are now optional (`confirmCreateLabel?: string`, `history?: string`, etc.) on `TagSelectionTranslation` and `SqlEditorTranslation`. If you were affected, no code change is needed — your existing object literals (with or without the newer keys) compile again.

```tsx
// This now compiles again, exactly as it did before v3.4.0 / v3.5.0:
const de: TagSelectionTranslation = {
  selectedTagsLabel: 'Ausgewählte Tags',
  // ...other keys, without confirmCreateLabel/cancelCreateLabel
};
```

---

## [3.6.0] — 2026-06-22

### Added

#### Storybook — Real-World Use-Case Stories

Every component's Storybook stories previously revolved around a single generic dataset with prop-toggle variations. Added 17 new stories across all 11 components, each using a genuinely different, realistic dataset:

- **SunburstChart** — `DiskUsageBreakdown` (disk-usage analyzer)
- **ChordChart** — `TradeRelationships` (bilateral trade flows between economies)
- **RadialTreeChart** — `ProductCatalog` (e-commerce category tree)
- **CirclePackingChart** — `DiskUsageBreakdown` (storage breakdown)
- **HorizontalTreeChart** — `DecisionTree` (support-ticket routing logic)
- **GanttChart** — `ConstructionProject`, `MarketingCampaignLaunch`
- **RichTextEditor** — `BlogPostEditor`, `SupportTicketReply`
- **JsonEditor** — `ApiResponseViewer`, `WebhookPayloadInspector`
- **TagSelection** — `SkillSelector`, `EmailRecipients`
- **PasswordStrengthMeter** — `SignupForm`, `AdminPasswordReset`
- **SqlEditor** — `AnalyticsDashboardQuery`

#### StackBlitz Demo

- Every component card now shows a use-case category chip (e.g. "Database & Analytics Tooling", "Project & Resource Planning") for quick orientation.
- Sharpened hero copy to lead with concrete value propositions instead of a generic tech-stack list.

---

## [3.5.0] — 2026-06-22

### Added

#### SqlEditor — Query History

- New `toolbarConfig.showHistory` option — adds a "Query history" toolbar button (requires `onExecute`). Every executed query is saved to `localStorage` (newest first, exact duplicates moved to the front instead of repeated) and can be reloaded into the editor with one click.
- New props: `queryHistoryKey` (default `"sql-editor-query-history"` — set a unique value if multiple `SqlEditor`s run on the same page) and `queryHistoryMaxEntries` (default `20`).
- New translation keys: `history`, `historyEmpty`, `clearHistory`.

#### Storybook — Interactive Chart Demos

- `SunburstChart`, `RadialTreeChart`, and `HorizontalTreeChart` stories now auto-run a `Ctrl+Click` drill-down on load.
- `CirclePackingChart` story auto-runs a `Ctrl+Click` zoom-in.
- `ChordChart` story auto-hovers the first group to show the ribbon-highlight effect.
- `SqlEditor` gained a `WithQueryHistory` story demonstrating the new feature end-to-end.

---

## [3.4.0] — 2026-06-21

### Added

- **TagSelection** — two new translation keys, `confirmCreateLabel` and `cancelCreateLabel`, used as `aria-label` on the confirm/cancel icon buttons shown while creating a new tag.

### Fixed

#### Accessibility

- Added missing `aria-label` to 13 icon-only buttons across `GanttTaskPanel`, `GanttToolbar`, `TagSelectionAutocomplete`, `RichTextEditorColorPicker` (color swatches + custom-color trigger), and `RichTextEditorEmojiPicker`. These previously relied on `Tooltip` alone, which provides a description (`aria-describedby`) but not an accessible name.

#### Test Coverage

- `SqlEditor` had zero test coverage — added 21 tests covering toolbar interactions (Format, Copy, Clear, Undo, Redo, Execute), all 5 SQL dialects, schema prop, and disabled state. Coverage: 0% → 82% lines.
- `RichTextEditorImageDialog` (17% → 94%) and `RichTextEditorTableMenu` (20% → 96%) — added dedicated test files.
- `gantt-chart.util.ts` — added tests for `cascadeDateUpdate` and `computeCriticalPath`, the two functions with no prior coverage. 99% lines.
- Overall library coverage: 68% → 74% lines, 65% → 70% branches.

---

## [3.3.0] — 2026-06-21

### Added

#### Tree-Shaking — Per-Component Build Output

- The ESM build now preserves module boundaries instead of bundling all components into one `dist/index.js` file. Each component is emitted as its own file, mirroring the `src/` structure.
- **Importing one component no longer pulls in the dependencies of unrelated components.** E.g. `import { TagSelection } from '@thebuoyant-tsdev/mui-ts-library'` no longer drags D3, TipTap, or CodeMirror into your bundle — measured drop from 1.1 MB to 22 KB in a minimal esbuild test bundle.
- No API changes — existing imports work exactly as before. The CJS build (`require()`) remains a single bundled file, since CommonJS consumers don't tree-shake regardless.

---

## [3.2.1] — 2026-06-17

### Fixed

- **ChordChart** — `ribbonBlendMode` is now theme-aware: defaults to `"normal"` in dark mode and `"multiply"` in light mode. Previously `"multiply"` made ribbons nearly invisible on dark backgrounds.
- **HorizontalTreeChart** — `linkStrokeOpacity` default changed from `0.4` to `1.0`, consistent with `RadialTreeChart`.

---

## [3.2.0] — 2026-06-16

### Added

#### StackBlitz Live Demo

- New `stackblitz-demo/` directory in the repository — open the entire project live in the browser via [StackBlitz](https://stackblitz.com/github/thebuoyant/mui-ts-library/tree/main/stackblitz-demo?startScript=dev) with no local setup required.
- Showcases `TagSelection` (search highlighting, creatable), `PasswordStrengthMeter` (generator + confirm field), and `GanttChart` (draggable, resizable, progress tracking).
- README.md (EN+DE): prominent "Try it on StackBlitz" link added below the Storybook link.

---

## [3.1.1] — 2026-06-16

### Changed

- README.md (EN+DE): last two versions' changelog entries embedded directly — visible on npm without clicking a separate link.

---

## [3.1.0] — 2026-06-16

### Added

#### TagSelection — Search Result Highlighting

- Matching portions of tag labels in the dropdown are now rendered in **bold** while the user types a search term (e.g. typing `"Reac"` shows **Reac**t in the option chip).
- Highlighting is case-insensitive and applies only to the first matching segment per label.
- No API changes — purely visual enhancement, fully backwards-compatible.

---

## [3.0.0] — 2026-06-15

### Removed

#### ConfirmDialog — Component Removed (MTL-25)

- **Breaking:** `ConfirmDialog`, `ConfirmDialogProvider`, `useConfirm`, and the types `ConfirmDialogOptions`/`ConfirmDialogSeverity` have been removed from the package entirely, along with the corresponding user manual.
- Migration: implement confirmation dialogs with MUI's `Dialog` directly, or stay on a `2.x` release if you depend on this component.

### Changed

#### TagSelection — `onTagCreate` Signature (Breaking) (MTL-25)

- **Breaking:** `onTagCreate` now receives the fully-constructed `TagSelectionItem` (already including `selected: true` and the chosen `color` or `backgroundColor`/`foregroundColor`) instead of the old `(label: string, color: TagColor)`.
- Migration: replace `onTagCreate={(label, color) => { ... }}` with `onTagCreate={(tag) => setTags((prev) => [...prev, tag])}`.

### Added

#### TagSelection — Custom Color Picker on Tag Creation (MTL-25)

- The "rainbow chip" in creatable mode (`allowCreate={true}`) now opens a custom color picker panel with background-color and text-color swatches, hex inputs, and an "Auto" WCAG-contrast toggle for the text color.
- New translation keys: `backgroundColorLabel`, `textColorLabel`, `autoTextColorLabel`.

### Fixed

#### Chart and Gantt color overrides — empty-string fallback (MTL-25)

- `RadialTreeChart`, `HorizontalTreeChart`, `CirclePackingChart`, and `GanttChart` color override props (e.g. `linkColor`, `labelColor`, `todayColor`, `todayLineColor`, `weekendColor`, `milestoneColor`, `criticalPathColor`) now fall back to their theme defaults when set to an empty string `""`, not just `undefined`/`null`.
- Previously, an empty string (e.g. the default value of a Storybook color-picker control) was passed straight through to `stroke`/`fill`/`bgcolor`, causing the browser to silently fall back to the SVG initial value — most visibly, `stroke=""` resolves to `stroke: none`, making chart links invisible by default.

---

## [2.7.0] — 2026-05-31

### Added

#### PasswordStrengthMeter — Password Generator (MTL-25)

- **`showPasswordGenerator?: boolean`** (default `false`) — shows a "Generate secure password" button below the input; uses `window.crypto.getRandomValues` for cryptographic security
- **`generatorOptions?: PasswordGeneratorOptions`** — customize `length` (default: `max(16, passwordMinLength)`), `upper`, `lower`, `numbers`, `symbols` (all `true` by default); guarantees at least one character from each active class
- **`onPasswordGenerated?: (password: string) => void`** — callback fires with the generated password
- On generation: fills the input, reveals the password (shows plain text), fires `onPasswordChange`
- **`showConfirmField?: boolean`** (default `false`) — adds a second "Confirm password" input with match validation; shows green ✓ / red ✗ icon and helper text; works in controlled (`confirmValue`) and uncontrolled mode
- **`confirmValue?: string`** — controlled value for the confirm field
- **`onConfirmChange?: (confirmValue: string, matches: boolean) => void`** — fires on every keystroke with the confirm value and whether it matches the main password
- New translation keys: `confirmLabel`, `confirmMatchLabel`, `confirmMismatchLabel`

#### GanttChart — Assignee Column + CSV Export (MTL-25)

- **`task.assignee?: string`** — new optional field on `GanttTask`; shown in the panel column and in the Add/Edit dialog
- **`showAssigneeColumn?: boolean`** (default `false`) — displays an "Assignee" column in the task panel between the task name and the actions column
- **`toolbarConfig.showExportCSV?: boolean`** (default `false`) — adds a Download button to the toolbar; generates a CSV with all task fields (id, name, status, startDate, endDate, progress, assignee, parentId, isMilestone, dependencies, color) and triggers a browser download
- **`onExportCSV?: (csv: string, tasks: GanttTask[]) => void`** — optional callback to handle the CSV string yourself instead of triggering the automatic download
- New translation keys: `columnAssignee` (default `"Assignee"`), `exportCsvTooltip` (default `"Als CSV exportieren"`)
- 2 new Storybook stories: `WithAssigneeColumn`, `WithCSVExport`

---

## [2.6.0] — 2026-05-31

### Added

#### HorizontalTreeChart — New Component (MTL-24) · D3 Charts family #5

- **4 orientations** via `orientation?: 'LR' | 'RL' | 'TB' | 'BT'` — left→right (default), right→left, top→bottom, bottom→top
- **Curved Bézier links** — `d3.linkHorizontal()` / vertical variant depending on orientation
- **`data: HorizontalTreeData`** — same rich data model as RadialTreeChart: `id`, `name`, `subname`, `value`, `specialValueA`, `specialValueB`, `colorConfig`, `children`
- **`colorConfig`** per node — consistent with all other D3 charts
- **`drillable`** — `Ctrl / Cmd ⌘+Click` drill-down, `Ctrl / Cmd ⌘+DblClick` zoom out, breadcrumb bar
- **`zoomable`** — `Ctrl / Cmd ⌘+Scroll` visual zoom with overflow clipping
- **`showNodePopover`** — MUI Popover with Avatar, name, subname, specialValues
- **`onNodeClick`** — `HorizontalTreeNodeInfo`: `id`, `name`, `subname`, `value`, `depth`, `path`, `childrenCount`, `data`
- **`onFocusChange`** — fires when drill-down focus changes
- **`levelSpacing`** — distance between depth levels in px (default: 200)
- Bold labels for branch nodes, normal for leaves
- MUI icons inside colored circles (FolderOutlined / PersonOutlined)
- MUI `<Tooltip followCursor>` on every node — name, subname, data values, reports count
- New exported types: `HorizontalTreeData`, `HorizontalTreeNodeInfo`, `HorizontalTreeZoomInfo`, `HorizontalTreeOrientation`

---

## [2.5.0] — 2026-05-30

### Added

#### CirclePackingChart — New Component (MTL-22) · D3 Charts family #4

- **Hierarchical data as nested circles** — sizes proportional to values; ideal for budget breakdowns, portfolio analysis, and any dataset where proportional nesting matters
- **Animated D3 zoom** — `double-click` any circle → smooth `d3.interpolateZoom` transition into that circle; `double-click` background → animate back out; labels fade in/out during transition
- **Alt+Double-click** → slow-motion zoom (10× duration) for demos and presentations
- **`data: CirclePackingData`** — recursive `{ name, value?, children? }` structure
- **Depth-based coloring** — two modes:
  - `chartColors?: string[]` — fixed per-depth palette (cycles automatically)
  - HCL gradient (`depthColorStart` / `depthColorEnd`) — perceptually uniform, defaults to MUI theme palette
- **`showLabels?: boolean`** — centered labels that fade in/out with zoom focus
- **`size?: number`** (default: `600`) — single prop for square SVG; replaces separate `width`/`height`
- **`padding?: number`** (default: `3`) — spacing between nested circles
- **`duration?: number`** (default: `750`) — animation duration in ms
- **`onCircleClick?: (info: CirclePackingNodeInfo, event) => void`** — clean callback; `CirclePackingNodeInfo`: `{ name, value, depth, path, childrenCount, data }`
- **`onZoomChange?: (zoom: CirclePackingZoomInfo) => void`** — fires on every zoom; `CirclePackingZoomInfo`: `{ previousName, currentName, currentDepth, isRoot }`
- **`disabled?: boolean`** — mutes all interactions
- MUI `<Tooltip followCursor>` on every circle — instant, no browser delay
- MUI theme integration: background, label color, font family, gradient from theme palette
- New exported types: `CirclePackingData`, `CirclePackingNodeInfo`, `CirclePackingZoomInfo`, `CirclePackingSortBy`

---

## [2.4.0] — 2026-05-29

### Added

#### RadialTreeChart — New Component (MTL-21) · D3 Charts family #3

- **Hierarchical data as a radial tree** — nodes placed on concentric rings connected by curved Bézier links; ideal for org charts, taxonomies, dependency trees, and knowledge graphs
- **`data: RadialTreeChartData`** — recursive tree with optional `subname`, `value`, `specialValueA`, `specialValueB` fields
- **Icons on nodes** (`showIcons`, default `true`) — default: `FolderOutlined` for branch nodes, `PersonOutlined` for leaves; override per depth via `nodeIconsByDepth` or fully custom via `renderNodeIcon`
- **MUI Tooltip** (`followCursor`) on every node — shows name, subname, and breadcrumb path on hover
- **Built-in MUI Popover** (`showNodePopover`, default `false`) — click a node to open a styled card with Avatar, name, subname, and labeled special values; fully replaceable via `renderNodePopoverContent`
- **`onNodeClick?: (info: RadialTreeNodeInfo, event) => void`** — clean callback without D3 or Fluent UI types; `RadialTreeNodeInfo`: `{ id, name, subname, value, specialValueA, specialValueB, depth, path, childrenCount, data }`
- **`chartColors?: string[]`** — per-depth colors; falls back to MUI theme palette
- **`autoFit?: boolean`** (default `true`) — auto-fits the viewBox to the rendered content
- **`sortBy?: 'name' | 'value'`** (default `'name'`)
- **`disabled?: boolean`** — mutes all interactions, reduces opacity
- Migrated from Fluent UI (`@fluentui/react-components`, `@fluentui/react-icons`) to MUI: icons, Avatar, Popover — zero Fluent UI dependencies
- **`zoomable?: boolean`** — `Ctrl / Cmd ⌘ + Scroll` visual zoom; clips content at `size` boundary when zoomed in
- **`drillable?: boolean`** — `Ctrl / Cmd ⌘ + Click` drill-down into subtrees; `Ctrl / Cmd ⌘ + DblClick` zooms out; `Escape` resets; breadcrumb shown when drilled in
- **`onFocusChange?: (info: RadialTreeNodeInfo | null) => void`** — fires when drill-down focus changes
- **`rootNodeRadius` / `branchNodeRadius` / `leafNodeRadius`** — configurable circle sizes per role
- **`linkColor` / `labelFontSize` / `labelColor`** — fully configurable visual properties
- New exported types: `RadialTreeChartData`, `RadialTreeNodeInfo`, `RadialTreeNodeIconSpec`, `RadialTreeSortBy`, `RadialTreeChartTranslation`
- `SunburstChart`: added `zoomable` prop — same `Ctrl / Cmd ⌘ + Scroll` zoom behavior

> **Platform note:** All `Ctrl+...` shortcuts also work with `Cmd ⌘` on macOS. The code checks `ctrlKey || metaKey` for all modifier-based interactions.

---

## [2.3.0] — 2026-05-29

### Added

#### ChordChart — New Component (MTL-20) · D3 Charts family #2

- **Flow visualization** as concentric arc groups connected by ribbons — ideal for dependency maps, migrations, trade flows, or any source→target relationship data
- **`data: ChordChartData[]`** — flat array of `{ source: string, target: string, value: number }` links; groups are auto-derived from unique names
- **Hover highlight** — hovering any arc group dims unrelated ribbons (opacity 0.12), focusing attention on the hovered group's flows
- **`directed?: boolean`** (default: `true`) — `true` = arrow ribbons (directional flows); `false` = symmetric ribbons
- **`chartColors?: string[]`** — custom palette; falls back to MUI theme palette (`primary`, `secondary`, `error`, `warning`, `success`, `info`)
- **`showGroupLabels?: boolean`** (default: `true`) — group name labels outside the arc ring
- **`ringThickness?: number`** (default: `20`) — thickness of the arc ring in px
- **`ribbonOpacity?: number`** (default: `0.75`) — opacity of all ribbons
- **`ribbonBlendMode?`** (default: `'multiply'`) — CSS mix-blend-mode for ribbons
- **`sortSubgroups?` / `sortChords?`** — `'ascending' | 'descending' | 'none'` (default: `'descending'`)
- **`onGroupClick?: (info: ChordGroupInfo, event) => void`** — `ChordGroupInfo`: `{ name, index, valueOut, valueIn }`
- **`onChordClick?: (info: ChordInfo, event) => void`** — `ChordInfo`: `{ source: { name, index, value }, target: { name, index, value } }`
- **`disabled?: boolean`** — mutes all interactions, reduces opacity
- MUI `<Tooltip followCursor>` on every group arc and ribbon — instant appear, no browser delay
- MUI theme integration: colors, font family, text color, dark mode
- New exported types: `ChordChartData`, `ChordGroupInfo`, `ChordInfo`, `ChordChartTranslation`, `ChordSortBy`

---

## [2.2.0] — 2026-05-28

### Added

#### SunburstChart — New Component (MTL-19) · First of the D3 Charts family

The `SunburstChart` is the first component in the new **D3 Charts** family. More charts (Treemap, ZoomableCirclePacking, Chord, RadialTree) will follow in subsequent releases.

- **Hierarchical data visualization** as concentric rings — root at the center, each depth level forms a ring
- **`data: SunburstChartData`** — recursive tree structure: `{ id, name, value?, children? }`
- **Zoom interactions:**
  - `Ctrl+Click` on a segment with children → zoom in (drill down)
  - `Ctrl+Double-click` → zoom out one level
  - `Ctrl+Click` on the center label → zoom out one level
  - `Escape` → reset zoom to root
  - Regular `Click` → fires `onSegmentClick` callback immediately (no delay)
- **`innerRadius?: number`** — `0` = solid sunburst (default); `> 0` = donut style
- **`sortBy?: 'value' | 'name'`** — sort segments by value (largest first) or alphabetically
- **`chartColors?: string[]`** — custom color palette; falls back to MUI theme palette (`primary`, `secondary`, `error`, `warning`, `success`, `info`)
- **`showSegmentLabels?: boolean`** — arc-aligned text labels (default: `true`)
- **`showRootLabel?: boolean`** — center label showing current focus node name (default: `true`)
- **`onSegmentClick?: (info: SunburstSegmentInfo, event) => void`** — clean callback with `name`, `value`, `depth`, `path[]`, `childrenCount`, `data`
- **`disabled?: boolean`** — mutes all interactions, reduces opacity
- **`translation?: Partial<SunburstChartTranslation>`** — i18n for tooltip hints
- MUI theme integration: colors, font family, text color, dark mode out of the box
- New exported types: `SunburstChartData`, `SunburstSegmentInfo`, `SunburstChartTranslation`
- New dependency: `d3@^7.9.0`

---

## [2.1.0] — 2026-05-28

### Added

#### RichTextEditor — Phase 2: Content Enrichment (MTL-18)

- **`showTableButton?: boolean`** (default `false`) — table toolbar button; opens a dropdown menu to insert a 3×3 table with header row; when cursor is inside a table the menu also offers: Add Row Before/After, Delete Row, Add Column Before/After, Delete Column, Delete Table; powered by `@tiptap/extension-table` (TableKit)
- **`showImageButton?: boolean`** (default `false`) — image toolbar button; opens a dialog with Image URL and optional Alt text fields; images are displayed inline with `max-width: 100%`; supports Base64 URLs; powered by `@tiptap/extension-image`
- **`showEmojiButton?: boolean`** (default `false`) — emoji picker toolbar button; opens a MUI Popover with ~200 curated emojis across 6 categories (Smileys, Gestures, Hearts & Symbols, Nature, Food, Objects & Travel); live search by emoji name; no external dependency
- New translation keys: `table`, `insertTable`, `addRowBefore`, `addRowAfter`, `deleteRow`, `addColumnBefore`, `addColumnAfter`, `deleteColumn`, `deleteTable`, `image`, `imageDialogTitle`, `imageDialogUrlLabel`, `imageDialogAltLabel`, `imageDialogSave`, `imageDialogCancel`, `emoji`, `emojiSearchPlaceholder`
- New dependencies: `@tiptap/extension-table@^3.23.6`, `@tiptap/extension-image@^3.23.6`; all other `@tiptap/*` packages updated to `^3.23.6` for consistency

---

## [2.0.1] — 2026-05-27

### Changed

- Removed GitHub Pages Storybook deployment workflow (infrastructure too fragile for public repos without Enterprise plan)
- Removed `preview-storybook` npm script and `http-server` devDependency
- Updated `README.md` — removed dead Live Storybook link
- Storybook remains available locally via `npm run storybook` and as Docker distribution via `npm run build-storybook-docker`

---

## [2.0.0] — 2026-05-27

### Added

#### SqlEditor — Quick Wins (MTL-17)

- **`Cmd+Enter` / `Ctrl+Enter` keyboard shortcut** — triggers `onExecute` directly from the editor without clicking the Execute toolbar button; implemented via CodeMirror `keymap.of([{ key: "Mod-Enter" }])`; works regardless of toolbar visibility
- **Auto-sizing line-number gutter** — gutter width now adjusts automatically to the number of digits; previously had a hardcoded `minWidth: 36px` that caused unnecessary padding on short files

#### ConfirmDialog — Quick Wins (MTL-17)

- **`countdown?: number` prop** — auto-confirms the dialog after n seconds; the confirm button label shows a live countdown (`"Delete (5)"`, `"Delete (4)"`, …) and fires `onConfirm` when it reaches 0; countdown resets whenever the dialog closes
- **`Enter` keyboard shortcut** — pressing Enter in an open dialog triggers Confirm; implemented via `onKeyDown` on the Dialog element; Escape still cancels as before

#### PasswordStrengthMeter — Quick Wins (MTL-17)

- **`showSegmentedBar?: boolean` prop** (default: `false`) — replaces the single animated strength bar with 4 individually animated segments; filled segment count maps directly to strength score (0–4)
- **`customRequirements?: CustomRequirement[]` prop** — additional password requirements beyond the built-in 5; each entry has a `label: string` and `fulfilled: boolean | ((password: string) => boolean)`; the function form is evaluated live on every keystroke
- New exported type: `CustomRequirement`

#### JsonEditor — Quick Wins (MTL-17)

- **`showMinimap?: boolean` prop** (default: `false`) — adds an 80 px wide minimap panel on the right side of the editor for fast navigation in large documents; powered by `@replit/codemirror-minimap` (MIT, 1 transitive dependency)
- New dependency: `@replit/codemirror-minimap`

#### GanttChart — Quick Wins (MTL-17)

- **Today chip** — a small labeled chip floats at the very top of the dashed today line, straddling the timeline header and the task rows; the chip color matches `ganttTheme.todayLineColor` (fallback: MUI `primary.main`), text contrast is computed automatically via `theme.palette.getContrastText`; hovering shows a Tooltip with the current date as a localized long-form string (e.g. "Wednesday, 27 May 2026") using `translations.dateLocale`
- New translation key **`todayLabel`** in `GanttTranslations` — default `"Heute"`, English: `"Today"`, set to `""` to hide the chip entirely

---

## [1.4.0] — 2026-05-26

### Added

#### RichTextEditor — Phase 1: Quick Wins (MTL-16)

- **`showWordCount` prop** — displays a word counter in the footer alongside the existing character counter; fully independent (can be used with or without `showCharacterCount` or `maxCharacters`); the `CharacterCount` TipTap extension is loaded automatically when enabled
- **`showToolbar` prop** (default: `true`) — hides the toolbar while keeping the editor fully editable; unlike `readonly`, the editor remains interactive (useful for minimal editors or custom toolbar implementations)
- **`showFullscreenButton` in `toolbarConfig`** (default: `false`, opt-in) — adds a fullscreen toggle button at the right end of the toolbar; clicking expands the editor to cover the full viewport (`100vw × 100vh`) with a CSS `position: fixed` overlay; no new dependencies
- **3 new translation keys** in `RichTextEditorTranslation`: `wordCount` (default: `"{count} words"`), `fullscreen` (default: `"Full screen"`), `exitFullscreen` (default: `"Exit full screen"`)
- All props now documented and ordered alphabetically (A–Z) in stories and user manual
- 2 new Storybook stories: `WithWordCount`, `WithFullscreen`
- 9 new Vitest tests (4 for Word Count, 5 for Fullscreen)

---

## [1.3.2] — 2026-05-25

### Internal — MTL-15: Code Quality & Refactoring

- Extract `useGanttDrag` hook from `GanttTimeline` — all drag, resize, and progress-drag logic lives in `hooks/useGanttDrag.ts`; documents 4 patterns for complex interaction hooks (stable callback refs, two-level state, document-level listeners, suppress-click)
- Extract `GanttBarRow` component from `GanttTimeline` — bar rendering with sub-components `GanttMilestoneBar`, `GanttTaskBar`, `DragTooltip`; reads theme internally via `useGanttTheme()`
- Extract `GanttWeekendStrips` component — weekend background strips, reads `weekendColor` from `useGanttTheme()`
- Extract `GanttStatusContextMenu` component — right-click status menu, purely presentational; business logic stays in GanttTimeline via `onSelect` callback
- Extract `GanttDependencyArrows` component — SVG layer for dependency arrows and today-line, reads theme internally
- `GanttTimeline.tsx` reduced from 811 to ~300 lines
- Shared `ToolbarButton` component in `src/components/shared/` — replaces three identical local implementations in SqlEditorToolbar, JsonEditorToolbar, RichTextEditorToolbar
- Shared `normalizeSize` utility in `src/components/shared/` — replaces three identical local functions
- Unified Gantt status color maps (`STATUS_BAR_COLOR`, `STATUS_CHIP_COLOR`) in `GanttChart.constants.ts`
- Extract `PasswordStrengthBar` component from `PasswordStrengthMeter` — props: `percent`, `color`, `ariaLabel`; better testability and reusability
- Replace three identical `H1Icon`/`H2Icon`/`H3Icon` components with single `HeadingIcon({ level: 1 | 2 | 3 })` in `RichTextEditorToolbar`

---

## [1.3.1] — 2026-05-25

### Fixed

- Externalize all `dependencies` in the Vite build (TipTap, CodeMirror, sql-formatter, zustand, @tanstack/react-virtual) — they are no longer bundled into the dist files
- `dist/index.js` reduced from 1.7 MB to 124 KB, `dist/index.cjs` from 1.4 MB to 91 KB
- Package size reduced from 922 kB to 69 kB (packed)
- Fix publint warning: split `exports` types for ESM (`index.d.ts`) and CJS (`index.d.cts`)
- Fix `repository.url` — added `git+` prefix per npm convention

---

## [1.3.0] — 2026-05-23

### Added

#### JsonEditor

- JSON code editor based on CodeMirror 6 with the same MUI Paper layout as `SqlEditor`
- Real-time JSON validation via built-in `jsonParseLinter` — inline error markers and wavy underlines
- **Format** button — pretty-prints JSON with configurable indentation (`indent` prop, default: 2 spaces)
- **Compact** button — minifies JSON to a single line
- Validation status indicator in the footer — "Valid JSON" / "Invalid JSON" with color-coded icon (`showValidation`)
- `onValidChange?: (isValid: boolean) => void` callback — fires whenever JSON validity changes
- Configurable syntax highlight colors via `highlightColors` prop (property names, strings, numbers, booleans, null)
- Full i18n via `Partial<JsonEditorTranslation>` — all toolbar tooltips, validation labels, and cursor position format
- Cursor position footer (`showLineColumn`)
- `readonly` mode — hides toolbar, editor is non-editable
- `disabled` mode — toolbar disabled, editor grayed out
- `error` + `helperText` for form integration consistent with MUI TextField
- `name` prop — hidden `<input type="hidden">` for native form submission
- `height` / `width` props — numeric values → px, CSS strings passed as-is, `"auto"` fills surrounding flex container
- 14 Storybook stories: Default, WithJson, WithValidation, InvalidJson, CompactJson, WithFixedHeight, WithAutoHeight, Controlled, IndentFour, ReadOnly, Disabled, WithError, NoLineNumbers, CustomHighlightColors, GermanTranslation, LargeDataset
- 17 Vitest unit tests covering all major use cases
- Bilingual user manual: `user-manuals/JsonEditor.md` (EN) and `user-manuals/JsonEditor.de.md` (DE)
- Added `@codemirror/lang-json` as dependency

---

## [1.2.0] — 2026-05-23

### Added

#### ConfirmDialog
- Declarative confirmation dialog system — replaces the `useState + Dialog + DialogTitle + DialogContent + DialogActions` boilerplate with a single hook call
- `ConfirmDialogProvider` — renders a single MUI Dialog at the app root; accepts optional default `translation` (confirm/cancel labels)
- `useConfirm` hook — returns an `async (options) => Promise<boolean>` function usable anywhere inside the provider
- `ConfirmDialogOptions` per-call configuration:
  - `title` — dialog heading
  - `description` — body text (`string`) or any React node (JSX, `<Stack>`, etc.)
  - `confirmLabel` / `cancelLabel` — per-call label overrides (fall back to provider `translation`)
  - `severity` — `"info"` | `"warning"` | `"error"` | `"success"`: tints the confirm button and shows a matching icon
  - `hideCancelButton` — alert mode with a single confirm button (useful for informational notices)
  - `maxWidth` — MUI Dialog max width (`"xs"` default through `"xl"`)
  - `showIcon` — show/hide the severity icon in the title (default: `true`)
- Backdrop click and Escape key resolve the promise as `false` (cancel)
- Sequential calls: a second `confirm()` while a dialog is open auto-cancels the first with `false`
- `DEFAULT_CONFIRM_DIALOG_TRANSLATION` exported for reference
- Exported types: `ConfirmDialogOptions`, `ConfirmDialogSeverity`, `ConfirmDialogTranslation`, `ConfirmDialogProviderProps`
- 11 Storybook stories: Default, NoDescription, Destructive, Warning, Success, AlertOnly, NoIcon, CustomLabels, LargeDialog, GermanTranslation, MultipleDialogs
- 16 Vitest unit tests covering all options, translations, severity, sequential calls, and ReactNode descriptions
- Bilingual user manual: `user-manuals/ConfirmDialog.md` (EN) and `user-manuals/ConfirmDialog.de.md` (DE)

---

## [1.1.0] — 2026-05-22

### Added

#### SqlEditor
- SQL code editor based on CodeMirror 6 with the same MUI Paper layout as `RichTextEditor`
- SQL syntax highlighting with MUI theme colors: keywords (`primary.main`, bold), strings (`success.main`, bold), identifiers (`info.main`), numbers (`warning.main`), functions (`secondary.main`), comments (`text.disabled`, italic)
- Dark mode support — all colors sourced from the active MUI theme
- 5 SQL dialects: Standard SQL, MySQL, PostgreSQL, SQLite, MS SQL Server
- **Format button** — prettifies SQL via `sql-formatter` (dialect-aware, try/catch safe)
- **Server-side linting** via async `onLint` callback (600 ms debounce); errors shown as wavy underlines and lint gutter markers
- **Schema-aware autocomplete** — `schema` prop accepts `SqlSchema` (`tables` with `name` + `columns`) and suggests table/column names with type hints in the dropdown
- **Configurable highlight colors** — `highlightColors` prop overrides keyword, string, and identifier colors independently
- SQL keyword autocomplete out of the box (`autocompletion()` + `completionKeymap`)
- Toolbar: Format, Copy (with "Copied!" feedback), Clear, Undo, Redo, Execute (off by default)
- Footer: cursor position (`Ln {line}, Col {col}`) and error count (`showErrorCount`)
- `toolbarConfig` prop to show/hide individual toolbar buttons
- `translation` prop for full i18n of all toolbar tooltips and footer labels
- `dialect` prop: `"standard"` | `"mysql"` | `"postgresql"` | `"sqlite"` | `"mssql"`
- `showLineNumbers`, `showLineColumn`, `showErrorCount` display flags
- Controlled mode via `value` / `onChange` (syncs without cursor jump)
- `readonly` mode (no toolbar) and `disabled` mode (grayed out)
- `error` state and `helperText` — consistent with MUI TextField
- `onBlur` / `onFocus` callbacks
- `onExecute` callback for the Execute button
- `name` prop for native form submission via hidden `<input type="hidden">`
- Configurable `height` and `width` (number → px, CSS strings, `"auto"` for flex containers)
- 17 Storybook stories covering all features
- Exported types: `SqlEditorProps`, `SqlEditorDialect`, `SqlEditorToolbarConfig`, `SqlEditorTranslation`, `SqlEditorHighlightColors`, `SqlLintError`, `SqlSchema`, `SqlTable`, `SqlColumn`
- Exported defaults: `DEFAULT_SQL_EDITOR_TOOLBAR_CONFIG`, `DEFAULT_SQL_EDITOR_TRANSLATION`

#### Storybook Docker Distribution
- New `npm run build-storybook-docker` script — builds a self-contained ZIP for sharing Storybook with non-developers
- ZIP contains a pre-built Docker image (nginx:alpine + Storybook static files), `docker-compose.yml`, `start.sh` (macOS/Linux), `start.bat` (Windows), and bilingual how-to guides
- Recipients only need Docker Desktop — no Node.js, no build step
- Output: `storybook-docker/storybook-{version}.zip`
- End-user guides: `storybook-docker/how-to.md` (EN) and `storybook-docker/how-to.de.md` (DE)

#### General
- Added `@lezer/highlight` as explicit dependency (was previously only a transitive dep, used directly in `SqlEditorContent`)
- Updated `package.json` description and keywords to include SqlEditor / CodeMirror / SQL
- Security: patched `ws` (8.20.0 → 8.20.1) and `brace-expansion` (5.0.5 → 5.0.6) via `npm audit fix`
- Updated `.gitignore`: `storybook-docker/storybook-*/`, `storybook-docker/*.tar`, `*.tgz` excluded from repository
- Bilingual user manual: `user-manuals/SqlEditor.md` (EN) and `user-manuals/SqlEditor.de.md` (DE)
- Updated `PROJECT-SHARE.md`: covers both `.tgz` (library) and Storybook Docker ZIP distribution

---

## [1.0.0] — 2026-05-21

Initial public release of `@thebuoyant-tsdev/mui-ts-library`.

### Added

#### GanttChart

A fully interactive project timeline built on React, MUI, and Zustand.

**Data model**
- Hierarchical task structure via flat `tasks` array + `parentId` — tree is built internally
- Task fields: `id`, `name`, `status`, `startDate`, `endDate`, `parentId?`, `dependencies?`, `isMilestone?`, `progress?`, `color?`
- 4 statuses: `"planned"` · `"in-progress"` · `"done"` · `"blocked"` — color-coded bars and status chips
- Milestone markers rendered as rotated diamonds (♦) instead of bars
- Per-task color override via `GanttTask.color` (any CSS color value)
- Progress field (0–100 %) shown as a semi-transparent overlay on the bar

**Timeline view**
- 4 zoom levels: `"days"` · `"weeks"` · `"months"` · `"quarters"` — user can switch via toolbar
- Z-shaped finish-to-start dependency arrows between tasks
- Today-line indicator with automatic horizontal scroll to center on load
- Weekend background highlights on the days scale
- Resizable left panel via draggable divider (`minPanelWidth`, `maxPanelWidth`)
- Virtualized row rendering for large datasets (`virtualizeRows`) via `@tanstack/react-virtual`
- `defaultRangeStart` / `defaultRangeEnd` to pin the visible date range

**Toolbar**
- Scale buttons, date range inputs with From/To fields, Expand All / Collapse All, Scroll to Today, Reset View
- Fine-grained control via `toolbarConfig` — show/hide individual toolbar elements independently
- `showToolbar={false}` to hide the entire toolbar

**Interaction**
- `draggable` — move task bars horizontally; updates `startDate` and `endDate` in sync
- `resizable` — drag right edge of a bar to change `endDate`
- `progressDraggable` — drag handle on bar to set progress (0–100 %) interactively
- `cascadeDependencies` — automatically shifts all finish-to-start successors when a predecessor moves (transitive, circular-dependency-safe)
- `showCriticalPath` — highlights the longest dependency chain that determines project duration
- `zoomable` — `Ctrl + mouse wheel` cycles through zoom levels
- `inlineEdit` — double-click task name in the left panel for direct editing
- Right-click context menu on task bars for instant status change (`onStatusChange` callback)
- Panel row reordering via drag & drop (`@dnd-kit`)

**CRUD dialogs**
- Built-in MUI dialogs for Add / Edit / Delete (`enableBuiltinDialogs={true}`, default)
- Dialog fields: name, start date, end date, status, parent task, milestone flag, dependencies (multi-select)
- `enableBuiltinDialogs={false}` — bypasses built-in dialogs and calls `onAddTask` / `onEditTask` / `onDeleteTask` instead (custom dialog integration)

**Theming** — via `ganttTheme: GanttTheme`
- `statusColors` — bar colors per status as CSS values
- `criticalPathColor` — highlight color for critical path (default: `error.main`)
- `milestoneColor` — diamond color (default: `warning.main`)
- `todayLineColor` — today-line color (default: `primary.main`)
- `weekendColor` — weekend column background (default: `action.hover`)
- `barBorderRadius` — task bar corner radius in px (default: `4`)

**Callbacks**
- `onTaskClick(task)` · `onMilestoneClick(task)` — click on bar / milestone diamond
- `onTaskMoved(task, newStart, newEnd)` — fired after a successful bar drag
- `onTaskResized(task, newEnd)` — fired after a resize drag
- `onStatusChange(task, status)` — fired after context menu status selection
- `onTasksChange(tasks)` — fires after every change with the complete current task list (central callback for data-driven architectures)
- `onTaskCreated(task)` · `onTaskUpdated(task)` · `onTaskDeleted(taskId)` — specific callbacks for built-in dialog actions
- `onAddTask(parent?)` · `onEditTask(task)` · `onDeleteTask(task)` — called when `enableBuiltinDialogs={false}`

**TypeScript exports**
- Types: `GanttTask`, `GanttTaskNode`, `GanttTaskStatus`, `GanttTimeScale`, `GanttTranslations`, `GanttTheme`, `GanttStatusColors`, `GanttChartProps`, `GanttToolbarConfig`
- `DEFAULT_GANTT_TRANSLATIONS` — pre-filled default translations (mix of German/English)

**i18n & accessibility**
- All UI texts overridable via `translations` prop — 30+ keys including dialog labels, toolbar tooltips, status labels, date locale
- Action icon tooltips double as `aria-label`; dialogs have focus trap + Escape handling
- Dark mode support via MUI theme

**Storybook & tests**
- Storybook stories covering all major scenarios
- Vitest unit tests (included in the 271-test total at v1.0.0)
- Bilingual user manual: `user-manuals/GanttChart.md` (EN) + `user-manuals/GanttChart.de.md` (DE)

#### TagSelection

Multi-tag selector with autocomplete, chip display, async support, and free-tag creation.

**Data model**
- `TagSelectionItem` fields: `id`, `label`, `selected?`, `disabled?`, `color?`, `foregroundColor?`, `backgroundColor?`
- `TagColor`: `"default"` · `"primary"` · `"secondary"` · `"error"` · `"info"` · `"success"` · `"warning"`
- Two color systems: semantic `color` (MUI theme, dark-mode-safe) or `foregroundColor`/`backgroundColor` (custom CSS) — mutually exclusive
- Disabled tags cannot be selected; already-selected disabled tags cannot be removed
- All chips and dropdown entries sorted alphabetically

**Display & visibility**
- `showSelectedTags` — show/hide the entire chip area
- `showSelectedTagsLabel` — show/hide the heading above the chips
- `showAutoComplete` — show/hide the search input (display-only mode when `false`)
- `inputSize` / `chipSize` — `"small"` or `"medium"` (MUI standard)

**Interaction**
- `maxTags` — maximum simultaneously selected tags; input auto-disables when limit reached, with hint text
- `maxVisibleChips` — excess chips hidden behind `+N` chip; clicking opens an overflow popover (`popoverPlacement`: `"top"` or `"bottom"`)
- `loading` — loading indicator in dropdown for async tag sources
- `disabled` — entire component locked; chips visible without delete icons
- `listboxMaxHeight` — max height of the autocomplete dropdown list in px

**Free tag creation** (`allowCreate={true}`)
- When typed text matches no existing tag, the input switches to create mode
- CheckIcon (confirm) + CloseIcon (cancel) appear in the field; 7 MUI theme color chips appear below for color selection
- Confirm by clicking CheckIcon **or pressing Enter**
- New tag is immediately marked as selected internally; `onTagCreate` fires for external state sync

**Callbacks**
- `onTagSelect(tag, selectedTags, allTags)` — tag selected from dropdown
- `onTagDelete(tag, selectedTags, allTags)` — chip removed
- `onTagsChange(selectedTags, allTags)` — central callback, fires after every selection change
- `onSearchChange(value)` — for server-side filtering and async loading
- `onTagCreate(label, color)` — new tag confirmed in create mode (`allowCreate={true}`)

**TypeScript exports**
- Types: `TagSelectionItem`, `TagSelectionProps`, `TagSelectionTranslation`, `TagColor`
- `DEFAULT_TAG_SELECTION_TRANSLATION`

**i18n** (7 keys): `selectedTagsLabel`, `autoCompleteLabel`, `noSelectedTagsText`, `noAvailableTagsText`, `placeholder`, `loadingText`, `maxTagsReachedText`

**Storybook & tests**
- Storybook stories covering all major scenarios (Storybook v10)
- Vitest unit tests (included in 271 total at v1.0.0)
- Bilingual user manual: `user-manuals/TagSelection.md` (EN) + `user-manuals/TagSelection.de.md` (DE)

#### PasswordStrengthMeter

Password input with animated strength bar, requirements checklist, and full form library integration.

**Core features**
- Live strength scoring (5 levels: empty/weak/ok/good/very good) on every keystroke
- Animated strength bar with configurable colors per level (`meterColors`)
- Requirements checklist with 5 criteria: minimum length, uppercase, lowercase, digits, special characters
- Visibility toggle button (show/hide password)
- Controlled and uncontrolled modes

**Props**
- `value` — controlled mode (external state)
- `passwordMinLength` (default: `8`) — minimum length threshold; passwords below always score `weak`
- `showMeter`, `showSummary`, `showPasswordAdornment` — show/hide individual UI sections independently
- `inputSize` — `"small"` or `"medium"` (MUI standard)

**Form integration**
- `name` — for native `<form>` submission and React Hook Form `register()`
- `inputRef` — ref to the native `<input>` for React Hook Form / Formik
- `disabled`, `error`, `helperText`, `autoComplete` — consistent with MUI `TextField`

**Color customization**
- `meterColors: Partial<MeterColors>` — bar colors for `weak`, `ok`, `good`, `veryGood`
- `checkColors: CheckColors` — icon colors for `failure` (unmet) and `success` (met) requirements
- `DEFAULT_METER_COLORS`, `DEFAULT_CHECK_COLORS` exported for reference

**Callback**
- `onPasswordChange(password: string, result: StrengthResult)` — fires on every keystroke

**`StrengthResult`** (returned in `onPasswordChange`)
- `score: 0|1|2|3|4`, `percent: 0|25|50|75|100`, `meterStatus: "weak"|"ok"|"good"|"very good"`
- `length`, `hasLower`, `hasUpper`, `hasDigit`, `hasSymbol`

**Scoring algorithm** (client-side, deterministic, no external services)
- Base: minimum length met +1, extra length bonus +1
- Character variety: 2 classes +1, 3 classes +1
- Penalties: repeated chars −2, known weak patterns (`1234`, `password`, …) −2
- Score clamped to 0–4

**TypeScript exports**
- Types: `PasswordStrengthMeterProps`, `PasswordStrengthMeterTranslation`, `StrengthResult`, `StrengthScore`, `MeterStatus`, `MeterColors`, `CheckColors`
- `DEFAULT_PASSWORD_TRANSLATIONS`, `DEFAULT_METER_COLORS`, `DEFAULT_CHECK_COLORS`

**Stable `data-testid` attributes**: `psm-input`, `psm-toggle`, `psm-meter`, `psm-summary`, `psm-req-success`, `psm-req-failure`

**i18n** (10 keys): `label`, `summaryHeaderLabel`, `summaryMinChars` (with `{n}` placeholder for `passwordMinLength`), `summaryCapitalLetter`, `summaryLowerCaseLetter`, `summaryNumber`, `summarySpecialChar`, `showPasswordLabel`, `hidePasswordLabel`, `meterAriaLabel`

**Storybook & tests**
- Storybook stories covering all major scenarios (Storybook v10)
- Vitest unit tests (included in 271 total at v1.0.0)
- Bilingual user manual: `user-manuals/PasswordStrengthMeter.md` (EN) + `user-manuals/PasswordStrengthMeter.de.md` (DE)

#### RichTextEditor

Full-featured WYSIWYG editor built on TipTap v3 and ProseMirror, zero external CSS dependencies.

**Toolbar** (all buttons individually toggleable via `toolbarConfig`)
- Text formatting: Bold, Italic, Underline, Strikethrough
- Headings: H1, H2, H3
- Lists: Bullet List, Ordered List
- Blocks: Blockquote, Code Block, Horizontal Rule
- Link: insert/edit dialog with URL field and Remove button
- Text Color + Highlight: color palette with 10 presets, rainbow swatch opens native browser color picker, trash removes color
- History: Undo, Redo, Clear Format

**Props**
- `value` / `onChange` — controlled mode; external sync without cursor jump
- `placeholder` — placeholder text when editor is empty
- `outputFormat` — `"html"` (default) or `"json"` (TipTap/ProseMirror document format)
- `showCharacterCount` — character counter at bottom right
- `maxCharacters` — hard limit; input is blocked when reached, counter turns red
- `height` / `width` — numeric → px, CSS strings, `"auto"` fills surrounding flex container
- `readonly` — no toolbar, non-editable
- `disabled` — toolbar disabled, editor grayed out
- `name` — hidden `<input type="hidden">` for native `<form>` submission
- `error` + `helperText` — consistent with MUI `TextField`
- `onBlur` / `onFocus` callbacks

**Markdown paste**
- Pasted Markdown (from `.md` files, GitHub READMEs, Markdown editors) is auto-converted to rich text via `tiptap-markdown` — headings, lists, bold, italic, blockquotes, code, links

**TypeScript exports**
- Types: `RichTextEditorProps`, `RichTextEditorOutputFormat`, `RichTextEditorToolbarConfig`, `RichTextEditorTranslation`
- `DEFAULT_RICH_TEXT_EDITOR_TRANSLATION`, `DEFAULT_RICH_TEXT_EDITOR_TOOLBAR_CONFIG`

**i18n** (26 keys): toolbar tooltips for all 18 buttons, link dialog labels (title/URL/Save/Cancel/Remove), character counter format strings (`{count}`, `{count}/{max}`)

**Storybook & tests**
- Storybook stories covering all major scenarios (Storybook v10)
- Vitest unit tests (included in 271 total at v1.0.0)
- Bilingual user manual: `user-manuals/RichTextEditor.md` (EN) + `user-manuals/RichTextEditor.de.md` (DE)

#### General
- Dual ESM + CJS output (`dist/index.js` / `dist/index.cjs`)
- Full TypeScript declarations (`.d.ts`) for all components and types
- Tree-shakeable (`sideEffects: false`)
- Peer dependencies: React 19, MUI 9, Emotion
- Storybook v10 stories for all components — multiple scenarios per component
- 271 unit tests with Vitest and Testing Library
- Bilingual documentation: English (`*.md`) and German (`*.de.md`)
