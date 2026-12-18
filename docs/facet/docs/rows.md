# Rows and regions

A page is a column of rows. A **value row** shows a label and a control bound to your data through a
`Bind<T>`: a getter Facet re-reads on every refresh pass, and a setter it calls on each change.

```csharp
var page = window.Body;
Controls.Toggle(page, "Enabled", Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v));
Controls.Slider(page, "Opacity", Bind.To(() => Cfg.Opacity, v => Cfg.Opacity = v),
                o => { o.Min = 0f; o.Max = 1f; o.Step = 0.05f; o.Tooltip = "How see-through the overlay is"; });
Controls.Enum(page, "Corner", Bind.To(() => Cfg.Corner, v => Cfg.Corner = v));
Controls.Action(page, "Reset everything", "Reset", () => Cfg.Reset());
```

Because the getter is re-read, replacing `Cfg` wholesale (a profile switch) shows through without a
rebuild.

## Value rows

| Row | Binds | Notes |
|---|---|---|
| `Toggle` | `bool` | A drawn switch; flips on a click or Submit (Enter, Space). |
| `Slider`, `Number` | `float` | `SliderOptions`: `Min`, `Max`, `Step`, `Format`, `Scrub`. |
| `IntSlider` | `int` | `IntSliderOptions`: `Min`, `Max`. |
| `Choice`, `Dropdown` | `int`, or `T` in the typed forms | Segments, or a dropdown menu. |
| `Enum<TEnum>` | an enum | Its names are its English keys. |
| `Text` | `string` | Written on Enter or blur; `TextOptions.Live` sees every keystroke. |
| `Colour` | `Color` | A swatch that opens a picker. |
| `Key` | `string` | Key capture, polled by your host (below). |
| `Info` | `Func<string>` | A read-only, wrapped value: use it for long text such as a path. |
| `Action`, `Danger` | a click | A button row; `Danger` asks to confirm. |

Every row's `configure` takes `ControlOptions`, or a subclass of it:

- **`Id`** names the row (its element name, and its key in the undo history).
- **`Tooltip`** (an English key) or **`TooltipText`** (a func, shown as returned).
- **`VisibleWhen`** and **`EnabledWhen`**, asked on every refresh pass and right after a write.
- **`ContextMenu`** or **`ContextMenuItems`**, opened on a right-click.
- **`Help`**, help text shown with the row.
- **`Undoable`** (default true) and **`UndoDocument`**: see [Undo history](undo.md).

Rows group into cards (`Controls.Card`), page headers (`Controls.PageHeader`), columns
(`Controls.Columns`), tile grids (`Controls.Tiles`) and tab rows (`Tabs.Pages`); the
[API table](api.md) lists every part with its options.

## Rows: scrub and key capture

- **Scrub.** `Controls.Number(…, o => o.Scrub = true)` makes the row's label a handle (the cursor shows
  `ResizeHorizontal` over it): a drag sets the value to its start + (pixels / 4) x unit, the unit being `Step`, else
  `(Max - Min) / 200`, else 1; Shift multiplies by 10 and Alt by 0.1. The value clamps and snaps as a typed one does.
  Each drag is one undo step, even when the next drag follows within the coalescing window.
- **Reading a key.** A host's capture poll calls `Input.ReadChord(down, held, chord, mouse)` every frame while a
  capture runs (`down`/`held` are `UnityEngine.Input.GetKeyDown`/`GetKey`, or the host's own). It returns null until
  a non-modifier key goes down, then the key as `KeyCode` spells it (`K`, `Alpha1`, `F8`); with `chord` the held
  modifiers come first as `Ctrl+Shift+Alt+Key` (Command counts as Ctrl), and a modifier pressed and released with no
  other key returns its own name (`LeftShift`) on the release. Escape returns `Input.ChordCancel`, never "Escape".
  Mouse buttons count only with `mouse` (`Mouse0`-`Mouse6`), and the left one not while the pointer is over a Facet
  window; none while a Key row's `Mouse` prompt is up, whose catcher binds them (one bind per press, whichever runs
  first). The poll after the catcher bound a button returns that button once, so the host's poll ends as it does on a
  key it read itself.
- **Key rows.** `KeyOptions.Capture` gets a callback; handing it `Input.ChordCancel` ends the capture as a cancel: no
  write, and `CancelCapture` runs. `Chord` shows the value the way a menu shows a shortcut (⌘⇧K on a Mac; ⌘1 for `Ctrl+Alpha1`, ⌘Space for `Ctrl+Space`).
  `Prompt` opens a popup under the row while the capture runs ("Press a key", or "Press a key or chord" with
  `Chord`) with Cancel; it closes when the capture ends, and Cancel, an outside click or Escape cancel the capture.
  The row is scrolled into view first and the card placed from where the row is after that scroll (a row with no
  layout yet, as one a `Live` just rebuilt, is waited for; one that gets none within a few frames, as in a folded
  section or a tab not shown, has its prompt opened over its window). With `Prompt` and `Mouse`, the prompt's catcher
  (over every window) binds the button pressed on it, the left one included (`Mouse0`), and nothing beneath sees that
  press; `CancelCapture` is not called (a bind is no cancel), and the host's next `ReadChord` returns that button
  once. Only Cancel and Escape cancel then. `Mouse` needs `Prompt`: on its own it does nothing (Facet logs it once),
  so a click is not bound and also reaches what lies beneath it.
- **`keyRow.BeginCapture()`** does what clicking the row does, for a "Rebind key" command: false when the row is not a
  Key row, has no `Capture`, or is off its panel. A row on a page that is not built yet needs it built first. For an
  editor's "Rebind key": select the item, `Tabs.Select` the tab holding the row, `Surface.Refresh()` (so a `Live`
  inspector rebuilds for the new selection), then `BeginCapture()` on the row that rebuild made.

## Status

`Controls.Status(parent)` is one line of feedback under an editor. `Show(key, role, seconds)` shows an English key
translated by the host (again on a relabel), painted in `role` (`TextMuted` by default); `Show(func, role, seconds)`
shows what the func returns, re-read on every refresh pass, for text already formatted or translated (an import's
result). `seconds > 0` fades it out after that long, then the line falls back to the resting line: the last `Show`
with no seconds (a count under the timed "Saved"), or empty if there is none. A later `Show` or `Clear` wins over a
pending or running fade. `Clear` empties it and drops the resting line.

`Controls.Info(…, o => o.Tone = () => role)` paints an Info row's value in the role `Tone` returns, re-read with the
text on every refresh pass (`Danger` for a problem). `Info`'s `configure` takes `InfoOptions`, a `ControlOptions`.

## Hooks and composition

Parts a consumer wires with plain delegates, for code that must not name a UI Toolkit event type.

- **`Bind<T>.Then(after)`** is the same bind with `after(v)` run once each write has landed, and once after each
  undo and redo of a write a row recorded through it, a `Bind.Many`'s included (its undo writes the items directly,
  so `after` gets the first item's restored value). A throwing `after` is logged through `History.Log` and the value
  stays written. `Mixed` and a Many bind's per-item recording are kept; `Then(a).Then(b)` runs `a`, then `b`. An
  undo of a row off every panel still runs `after`: it is part of the write, not of the row. The order is the same
  on a write, an undo and a redo, for both kinds: `after`, then the row's `Committed`, then `AfterChange`.
- **`Ui.Pointer(e, down, move, up)`** reports a press, every move and the release on `e`, at positions local to `e`,
  buttons 0, 1 and 2. A press captures the pointer until its release, so a drag's moves and release arrive outside
  `e`; a lost capture, or `e` leaving its panel, ends it like a release. Disposing the returned handle unregisters.
  Each delegate runs under `Safe`, through fields, so a drag allocates nothing.
- **`Ui.Every(e, ms, tick)`** runs `tick` every `ms` (0: every frame) only while `e` is on a panel and its surface is
  visible. Three throws in a row stop it until `e` is attached again; disposing stops it.
- **`Ui.WhileAttached(e, attached, detached)`** runs `attached` whenever `e` joins a panel (at once if it is on one)
  and `detached` whenever it leaves.
- **`Ui.Search(parent, changed, placeholder)`** is the toolbar's search field on its own (a ✕ that clears it);
  `changed` runs on every keystroke. **`TextOptions.Live`** does the same for a `Text` row, whose bind is still written
  only on Enter or blur; **`TextOptions.Placeholder`** is an English key shown while the field is empty;
  **`TextOptions.MaxLength`** (0: none) is the most characters the field takes, and longer text is cut before `Live`
  or the bind sees it.
- **`Controls.AfterChange(container, after)`** runs `after` once per `Committed` of any row under `container`: once
  per click, typed commit or finished drag (not per drag frame), and once per undo or redo of a row's step while
  that row is on a panel. Nested containers each run theirs, innermost first. A canvas's commits are not rows'.
- **A write refreshes its surface at once.** After a row's write (a click, a drag frame, `Set`) or an `Action`
  button's click, the surface's refresh pass runs in the same frame, so a row whose `VisibleWhen` reads what was
  written shows or hides now, not at the next tick. Writes made inside a write (a `Committed` or `AfterChange`
  handler writing another row, an `Action` writing several rows) join it: one pass runs when the outermost returns,
  so all of them and the outer row's own follow-ups show together. At most one such pass per frame: a second
  outermost write in the same frame waits for the timer, and a write made during a refresh pass starts none.
- **Typed choices.** `Controls.Dropdown<T>(parent, label, bind, values, text)`, `Controls.Choice<T>(…)` and
  `Controls.Enum<TEnum>(parent, label, bind)` take the values themselves; `text` names each one (an English key;
  null: `ToString`, so an enum's names are its keys). Values match by `EqualityComparer<T>.Default`: one not in the
  list shows blank and selects nothing. The values and their names are copied at build, so a list that changes later
  needs a rebuild (a `Controls.Live` region), as the int rows' `Items` do. Over a mixed `Bind.Many` the dropdown
  reads "Mixed" with no item marked and the segments select none. `DropdownOptions<T>.ItemFace` draws each item of
  the open menu in its own `FontAsset`; null or a throw draws that item in the menu's face. It runs for every item
  each time the menu opens, so fonts are not created per open: create each face once and keep it (a `Font` converts
  through `FontAsset.CreateFontAsset`, whose asset the collector never frees), as `Fonts.Mono` does:

    ```csharp
    var faces = new Dictionary<Font, FontAsset>();   // lives as long as the fonts, not the menu
    x.ItemFace = f => faces.TryGetValue(f, out var fa) ? fa : (faces[f] = FontAsset.CreateFontAsset(f));
    ```

    The int rows (`DropdownOptions.Items`/`ItemFont`, `ChoiceOptions.Items`) stay.

## Regions

- **`Controls.When(parent, shown)`** is a box whose rows show only while `shown()` is true, asked on every refresh
  pass of its surface (and after a write, in the same frame).
- **`Controls.Hook(e, configure)`** gives any element a row's options: `Tooltip`/`TooltipText`, `EnabledWhen`,
  `VisibleWhen` (asked while it is on a panel), `ContextMenu`/`ContextMenuItems`, and `Id` naming it.
- **`Controls.ToggleGroup(parent, label, bind, out toggle, configure)`** hands back the group's switch (its `Value`,
  `Changed`, `Committed`); the body still hides while it is off.
- **`Controls.Section(parent, title, o => …)`** takes `SectionOptions`: `Open` is how it starts before the reader
  folds it (default true); `Id` names the header row and keys the stored fold in place of the title, so two sections
  with one title fold apart; `VisibleWhen` hides the header and the body together, and showing it again restores the
  fold (a search hit that unfolds it meanwhile leaves the body hidden until then); `Tooltip`, `EnabledWhen` and
  `ContextMenu` go on the header. The `bool defaultOpen` overload stays.
- **`HostOptions.LabelIds`** (off by default): a value row (`Toggle`, `Slider`, `Number`, `IntSlider`, `Choice`,
  `Dropdown`, `Enum`, `Text`, `Colour`, `Key`, `Info`, `Action`, `Danger`, `DangerButton`) built with no `Id` takes its
  label as `Id`, so its history key reads `…/<label>#<label>` and its element is named by the label. The second row
  with the same label on a page takes `label#2`, the third `label#3`, skipping an `Id` an earlier row on the page
  already has (a row given `Id = "Gap"`, then an unnamed `Gap` row: `Gap#2`); an explicit `Id` is never changed, so
  give it before the label rows it could clash with. The count is per page build, per tab, and a
  `Controls.Live` rebuild counts as its first build did; rows built outside any `Nav` count on through the session,
  whatever pages are built in between. Without it an unnamed row is numbered, as before.

