# Rows and regions

A page is a column of rows. A **value row** shows a label and a control, and connects the control to your
data through a `Bind<T>`. This page describes every value row, the options they share, how to group rows
into cards and sections, and the hooks for reacting to changes.

## Binding your data

A `Bind<T>` is a getter and a setter. Facet calls the getter on every refresh pass of the window (every
100 ms by default, see `HostOptions.RefreshMs`) and calls the setter on each change the player makes. The
following page shows the three ways to create one. In the examples on this page, `Cfg` is your mod's
settings object, and names such as `Preview`, `Audio` and `SaveSettings` stand for your mod's own code:

```csharp
// A field of your settings object.
Controls.Toggle(page, "Enabled", Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v));

// A value with no field of its own: Bind.Value keeps it, and the callback sees each change.
Controls.Slider(page, "Preview speed", Bind.Value(1f, v => Preview.Speed = v));

// A property of many selected items at once: see Inspector.
```

Because the getter is read again on every pass, a change made outside the window shows without a
rebuild. This includes replacing the settings object itself, as a profile switch does. `Bind.Many`, which
edits many items at once, is described on the [Inspector](inspector.md) page.

Every row function has the same shape, `Controls.X(parent, label, bind, configure)`, and returns a
`Control<T>`. The label is an English key that the host translates. The optional `configure` lambda sets
the row's options.

## Value rows

| Row | Binds | Notes |
|---|---|---|
| `Toggle` | `bool` | A drawn switch. A click, Enter or Space flips it. |
| `Slider`, `Number` | `float` | A track with a number box, or the number box alone. Options: `SliderOptions`. |
| `IntSlider` | `int` | A whole-number slider. Options: `IntSliderOptions` (`Min`, `Max`). |
| `Range` | `Vector2` | A low and a high end on one track (see [Ranges](#ranges)). |
| `Choice`, `Dropdown` | `int`, or `T` in the typed forms | Segmented buttons, or a dropdown menu. |
| `Enum<TEnum>` | an enum | A dropdown of every value; the value names are their English keys. |
| `Text` | `string` | Written on Enter or when focus leaves; `TextOptions.Live` sees every keystroke. |
| `Colour` | `Color` | A swatch that opens a colour picker. |
| `Key` | `string` | Key capture, polled by your host (see [Key capture](#key-capture)). |
| `Info` | `Func<string>` | A read-only, wrapped value, suited to long text such as a path. |
| `Action`, `Danger` | a click | A button row. `Danger` asks for confirmation first. |

### Switches, sliders and numbers

The following rows cover the common numeric cases:

```csharp
Controls.Toggle(page, "Show overlay", Bind.To(() => Cfg.Overlay, v => Cfg.Overlay = v));

Controls.Slider(page, "Volume", Bind.To(() => Cfg.Volume, v => Cfg.Volume = v),
                o => { o.Min = 0f; o.Max = 1f; o.Step = 0.01f; o.Format = "0.00"; });

Controls.Slider(page, "Zoom", Bind.To(() => Cfg.Zoom, v => Cfg.Zoom = v),
                o => { o.Min = 0.25f; o.Max = 4f; o.Scale = ValueScale.Log; });

Controls.Number(page, "Offset", Bind.To(() => Cfg.OffsetMs, v => Cfg.OffsetMs = v),
                o => { o.Step = 1f; o.Format = "0' ms'"; o.Scrub = true; });

Controls.IntSlider(page, "Columns", Bind.To(() => Cfg.Columns, v => Cfg.Columns = v),
                   o => { o.Min = 1; o.Max = 8; });
```

- **`Min` and `Max`.** A slider's range is 0 to 1 unless you set it. A `Number` is unbounded unless you
  set a range with `Min` lower than `Max`; it is then clamped to that range.
- **`Step`** snaps the value to multiples of the step counted from `Min`. Zero, the default, does not
  snap.
- **`Format`** is a .NET numeric format string for the number box (default `"0.##"`). Text in single
  quotes is shown as written, so `"0' ms'"` shows `12 ms`; a player who edits only the digits keeps the
  unit.
- **`Scale`** decides how the value maps onto the track. `ValueScale.Log` makes equal distances along the
  track multiply the value, which suits a zoom or a speed. It needs `Min` greater than 0, and behaves as
  `ValueScale.Linear` otherwise.
- **`Scrub`** (a `Number` only) turns the row's label into a drag handle. Dragging changes the value by
  one unit for every 4 pixels, where the unit is `Step`, else `(Max - Min) / 200`, else 1. Shift
  multiplies the change by 10 and Alt by 0.1. The result is clamped and snapped as a typed value is, and
  each drag is one undo step.

### Ranges

`Controls.Range(parent, lowLabel, highLabel, bind, configure)` edits a pair of values, a low end and a
high end, in one row. The bind is a `Vector2`, whose `x` is the low end and whose `y` is the high end.
The row shows the low label, a number box, a track with two thumbs and an accent span between them, a
second number box, and the high label. The following row limits the speeds at which an effect plays:

```csharp
Controls.Range(page, "Slowest", "Fastest",
               Bind.To(() => new Vector2(Cfg.MinSpeed, Cfg.MaxSpeed),
                       v => { Cfg.MinSpeed = v.x; Cfg.MaxSpeed = v.y; }),
               o => { o.Min = 0.5f; o.Max = 4f; o.Step = 0.25f; o.Format = "0.00'x'"; });
```

`RangeOptions` has `Min`, `Max`, `Step` (counted from `Min`) and `Format`, as a slider does. Moving one
end past the other pushes the other end to the same value. Each drag and each typed number is one undo
step.

With `Names`, the two ends step through a list of names instead of numbers, and one read-only text shows
the two chosen names in place of the number boxes:

```csharp
Controls.Range(page, "From", "To", Bind.To(() => Cfg.Difficulty, v => Cfg.Difficulty = v),
               o => o.Names = new[] { "Easy", "Normal", "Hard", "Expert" });
```

Here `Cfg.Difficulty` is a `Vector2` whose components are indexes into the list (0 to 3). `Min`, `Max`
and `Step` are ignored with `Names`. `Track` runs once after the track is built and draws into its bar,
under the span and the thumbs, for example to mark ranges of your own; what it draws takes no pointer.

### Default values

Every row that holds a value accepts a `Default`. A row whose value differs from its default shows a small
marker, and a middle-click on the row resets it:

```csharp
Controls.Slider(page, "Opacity", Bind.To(() => Cfg.Opacity, v => Cfg.Opacity = v),
                o => { o.Min = 0f; o.Max = 1f; o.Default = 0.8f; });
```

A middle-click on a row that already holds its default does nothing, so it records no empty undo step.

### Choices

A `Choice` shows segmented buttons and a `Dropdown` shows a menu. Each comes in two forms. The int form
binds an index into a list of English keys. The typed form binds the values themselves and names each
one through a function:

```csharp
// The int form: the bind holds the index of the chosen item.
Controls.Choice(page, "Size", Bind.To(() => Cfg.SizeIndex, v => Cfg.SizeIndex = v),
                o => o.Items = new[] { "Small", "Medium", "Large" });

// The typed form: the bind holds the value, and the function names it.
Controls.Choice(page, "Frame cap", Bind.To(() => Cfg.FrameCap, v => Cfg.FrameCap = v),
                new[] { 60, 120, 240, 0 }, fps => fps == 0 ? "Unlimited" : fps.ToString());

// An enum: a dropdown of every value, named by its English key.
enum Corner { TopLeft, TopRight, BottomLeft, BottomRight }
Controls.Enum(page, "Corner", Bind.To(() => Cfg.Corner, v => Cfg.Corner = v));
```

- The names are English keys, translated like a label. A name that the host's table does not know, such
  as `"120"`, is shown as given. With a null naming function, `ToString` names each value.
- Values are matched by `EqualityComparer<T>.Default`. A bound value that is not in the list shows blank
  and selects nothing.
- The values and their names are copied when the row is built. A list that changes later needs a
  rebuild, for example inside a `Controls.Live` region (see [Inspector](inspector.md)).
- Over a mixed multi-selection, the dropdown reads "Mixed" with no item marked, and the segments select
  none.
- **`DropdownOptions<T>.ItemFace`** draws each item of the open menu in its own `FontAsset`, for example
  a font picker that previews each font. It runs for every item each time the menu opens, so create each
  face once and keep it; a `FontAsset` created from a `Font` is never freed by the garbage collector.
  A null result, or an exception, draws that item in the menu's own face:

    ```csharp
    var faces = new Dictionary<Font, FontAsset>();   // lives as long as the fonts, not the menu
    Controls.Dropdown(page, "Font", Bind.To(() => Cfg.Font, v => Cfg.Font = v), AvailableFonts, f => f.name,
                      x => x.ItemFace = f => faces.TryGetValue(f, out var fa) ? fa : (faces[f] = FontAsset.CreateFontAsset(f)));
    ```

    The int forms keep their own options: `DropdownOptions.Items` and `ItemFont`, and
    `ChoiceOptions.Items`.

### Text, colour and information

```csharp
Controls.Text(page, "Profile name", Bind.To(() => Cfg.Profile, v => Cfg.Profile = v), o =>
{
    o.Placeholder = "Untitled";          // an English key, shown while the field is empty
    o.MaxLength = 32;                    // longer text is cut before Live or the bind sees it
    o.Live = text => PreviewTitle(text); // every keystroke; the bind is still written on Enter or blur
});

Controls.Colour(page, "Outline", Bind.To(() => Cfg.Outline, v => Cfg.Outline = v), o => o.Alpha = true);

Controls.Info(page, "Save folder", () => SaveFolder);
Controls.Info(page, "Watcher", () => Watcher.Error ?? "Running",
              o => o.Tone = () => Watcher.Error != null ? Role.Danger : Role.TextMuted);
```

- A `Text` row writes its bind when the player presses Enter or focus leaves the field. `Live` runs on
  every keystroke for a preview or a search.
- `ColourOptions.Alpha` adds an alpha channel to the picker.
- An `Info` row wraps its text, so a long value such as a path stays readable. `InfoOptions.Tone` paints
  the value in the role it returns, and is read again with the text on every refresh pass.

### Buttons

```csharp
Controls.Action(page, "Open the save folder", "Open", () => Application.OpenURL("file://" + SaveFolder));
Controls.Danger(page, "Reset every setting", "Reset", () => Cfg = new Settings());
Controls.DangerButton(page, "Delete all profiles", () => Profiles.Clear());
```

`Action` runs its callback on each click. `Danger` and `DangerButton` ask first: the first click changes
the button to **Sure?**, and only a second click runs the callback. `DangerButton` is a button that is its
own label, for an action whose name reads better on the button than beside it. A row with an empty label
is found by search under its button's text.

## Row options

Every row's `configure` lambda receives `ControlOptions`, or a subclass of it. The shared options are:

- **`Id`** names the row. It becomes the element's name and the row's key in the undo history.
- **`Tooltip`** (an English key) or **`TooltipText`** (a function, shown as returned).
- **`Help`**, an English key shown as a muted line under the label. Search also finds the row by it.
- **`VisibleWhen`** and **`EnabledWhen`**, asked on every refresh pass and immediately after a write.
- **`ContextMenu`** (a list of names and actions) or **`ContextMenuItems`** (a function returning
  [menu items](menus.md)), opened by a right-click on the row.
- **`Undoable`** (default true) and **`UndoDocument`**: see [Undo history](undo.md).
- **`Default`**, for rows that hold a value (see [Default values](#default-values)).

The following row uses most of them:

```csharp
Controls.Toggle(page, "Show timings", Bind.To(() => Cfg.Timings, v => Cfg.Timings = v), o =>
{
    o.Id = "timings";
    o.Tooltip = "Shows the offset of each hit";
    o.Help = "Draws a small number under each judgement.";
    o.EnabledWhen = () => Cfg.Enabled;
    o.Default = false;
});
```

### The returned control

Each value row returns a `Control<T>`:

- `Value` is what the row shows; `Mixed` is true over a selection whose items disagree.
- `Changed` is raised on every change, including each frame of a drag.
- `Committed` is raised at the end of a change: a click, Enter, or the release of a drag.
- `Set(value, notify)` writes the bind and shows the value, as a player's change would.

The following code saves once per finished change instead of once per drag frame:

```csharp
var volume = Controls.Slider(page, "Volume", Bind.To(() => Cfg.Volume, v => Cfg.Volume = v));
volume.Changed += v => Audio.SetVolume(v);   // follow the drag live
volume.Committed += v => SaveSettings();     // write the file once, at the release
```

## Key capture

A `Key` row lets the player bind a key. Facet does not read the key itself: Tab, the arrow keys and
Escape are all worth binding, and a panel consumes them for navigation. Instead, the row asks your host
to read the keyboard. The row calls `KeyOptions.Capture` with a callback; your mod then reads keys every
frame with `Input.ReadChord` until a key arrives, and passes it to the callback.

```csharp
static Action<string> _keyDone;   // set while a Key row waits for a key

Controls.Key(page, "Toggle overlay", Bind.To(() => Cfg.ToggleKey, v => Cfg.ToggleKey = v), o =>
{
    o.Chord = true;                             // accept Ctrl, Shift and Alt combinations
    o.Prompt = true;                            // show "Press a key or chord" with a Cancel button
    o.Capture = done => _keyDone = done;        // start reading keys
    o.CancelCapture = () => _keyDone = null;    // stop reading keys
});

// In your per-frame update:
if (_keyDone != null)
{
    string key = Facet.Input.ReadChord(UnityEngine.Input.GetKeyDown, UnityEngine.Input.GetKey, chord: true);
    if (key != null) { var done = _keyDone; _keyDone = null; done(key); }
}
```

### Reading a key

`Input.ReadChord(down, held, chord, mouse)` is called every frame while a capture runs. `down` and `held`
are your key reads (`UnityEngine.Input.GetKeyDown` and `GetKey`, or your own).

- It returns null until a key other than a modifier goes down. It then returns the key as `KeyCode`
  spells it: `K`, `Alpha1`, `F8`.
- With `chord`, the held modifiers come first, as `Ctrl+Shift+Alt+Key`; Command counts as Ctrl. A
  modifier pressed and released with no other key returns its own name (`LeftShift`) on the release.
- Escape returns `Input.ChordCancel`, never "Escape". Passing `Input.ChordCancel` to the row's callback
  cancels the capture: nothing is written, and `CancelCapture` runs.
- Mouse buttons count only when `mouse` is true (`Mouse0` to `Mouse6`). The left button does not count
  while the pointer is over a Facet window.

### Key row options

- **`Chord`** stores and shows the value as a chord, the way a menu shows a shortcut (⌘⇧K on a Mac;
  ⌘1 for `Ctrl+Alpha1`).
- **`Prompt`** opens a popup under the row while the capture runs (**Press a key**, or **Press a key or
  chord** with `Chord`), with a **Cancel** button. The popup closes when the capture ends; Cancel, a click
  outside it or Escape cancel the capture. The row is scrolled into view first.
- **`Mouse`**, together with `Prompt`, binds mouse buttons as well. The prompt then covers every window,
  binds the button pressed on it (the left button included, as `Mouse0`), and keeps that press from
  everything beneath. `CancelCapture` is not called, because a bind is not a cancel, and your next
  `ReadChord` returns that button once, so your poll ends as it does on a key it read itself. Only
  Cancel and Escape cancel the capture in this mode. Without `Prompt`, `Mouse` does nothing (Facet logs
  this once).

### Starting a capture from code

`keyRow.BeginCapture()` does what a click on the row does, for a "Rebind key" command. It returns false
when the row is not a Key row, has no `Capture`, or is not on a panel. For an editor's "Rebind key",
select the item, select the tab that holds the row with `Tabs.Select`, call `Surface.Refresh()` so that a
`Live` inspector rebuilds for the new selection, and then call `BeginCapture()` on the row that the
rebuild made.

## Cards and page layout

Rows can be grouped into cards, folded sections, switch groups, columns, tile grids and tab rows. The
following page uses several of them:

```csharp
static void BuildOverlayPage(VisualElement page)
{
    // The page's title, a one-line description, and the feature's on/off switch.
    Controls.PageHeader(page, "Overlay", Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v),
                        o => o.Description = "Draws the counter over the game");

    // A card of rows, with an Advanced fold at its bottom.
    var look = Controls.Card(page, "Look");
    Controls.Slider(look, "Opacity", Bind.To(() => Cfg.Opacity, v => Cfg.Opacity = v));
    Controls.Colour(look, "Colour", Bind.To(() => Cfg.Colour, v => Cfg.Colour = v));
    var advanced = Controls.Advanced(look);
    Controls.Number(advanced, "Outline width", Bind.To(() => Cfg.Outline, v => Cfg.Outline = v));

    // A switch whose rows show only while it is on.
    var timings = Controls.ToggleGroup(page, "Show timings", Bind.To(() => Cfg.Timings, v => Cfg.Timings = v));
    Controls.IntSlider(timings, "Decimals", Bind.To(() => Cfg.Decimals, v => Cfg.Decimals = v),
                       o => { o.Min = 0; o.Max = 3; });

    // A section that starts folded; the reader's choice is stored through the host.
    var extra = Controls.Section(page, "Extra", o => o.Open = false);
    Controls.Toggle(extra, "Log each hit", Bind.To(() => Cfg.LogHits, v => Cfg.LogHits = v));
}
```

- **`Controls.PageHeader`** shows the page title, a description and the feature's switch. Pass a null
  bind for a header without a switch.
- **`Controls.Card(parent, title, configure)`** returns the card's body; build its rows into that.
  `CardOptions.Note` (an English key) or `NoteText` (a function, shown as returned) adds muted text to the
  header, and `Actions` adds header links such as "All" and "None".
- **`Controls.Advanced(card)`** adds a fold at the bottom of a card for rows most players never need. Call
  it after the card's other rows. It starts folded, and a search hit inside it unfolds it.
- **`Controls.ToggleGroup`** is a switch row whose body is hidden while the switch is off.
- **`Controls.Section`** is a header that folds its body. Its fold is stored through the host.

### Tiles

A tile grid shows many switches compactly, each as a tile that the player clicks. `Controls.MaskTiles`
binds a grid to the bits of one `int`. The following card has "All" and "None" links that set every
tile in one undo step:

```csharp
MaskTiles shown = null;
var card = Controls.Card(page, "Judgements shown", o => o.Actions = new List<KeyValuePair<string, Action>>
{
    new KeyValuePair<string, Action>("All", () => shown.SetAll(true)),
    new KeyValuePair<string, Action>("None", () => shown.SetAll(false)),
});
shown = Controls.MaskTiles(card, Bind.To(() => Cfg.ShownMask, v => Cfg.ShownMask = v), new[]
{
    new MaskTile("Perfect", 0, t => t.Colour = new Color(0.40f, 0.90f, 0.45f)),
    new MaskTile("Early", 1),
    new MaskTile("Late", 2),
}, o => o.Columns = 3);
```

Each `MaskTile` names a bit by its index (0 is the lowest bit). Bits that no tile names never change.
For tiles over separate `bool` values, use `Controls.Tiles(parent, configure)` for the grid and
`Controls.Tile(grid, label, bind, configure)` for each tile. A tile has no `Help` line; use `Tooltip`.

### Columns, previews and tabs

`Controls.Columns(parent, configure)` returns a `Columns` with `Left` and `Right` elements. Below
`ColumnsOptions.StackBelow` pixels of width (560 by default) the right column moves under the left one.
A common layout puts settings on the left and a live preview on the right:

```csharp
var cols = Controls.Columns(page);
BuildSettings(cols.Left);
Controls.Preview(cols.Right, "Preview", o =>
{
    o.Show = stage => _preview = new OverlayPreview(stage);   // the stage became visible
    o.Tick = stage => _preview.Update(Time.unscaledTime);    // every frame while it stays visible
    o.Hide = () => _preview = null;                          // the page, window or pane was hidden
    o.Note = "Updates as you change the settings";
});
```

A preview costs nothing while it is hidden: `Show` runs when its stage becomes visible, `Tick` runs every
`EveryMs` milliseconds (0, the default, means every frame) while it remains visible, and `Hide` runs once
when it stops being visible.

`Tabs.Pages(parent, pages)` adds a tab row. Only the selected tab's page is built, fresh on every
selection, and the page it replaces is removed. The chosen tab is stored through the host:

```csharp
Tabs.Pages(page, new List<NavItem>
{
    new NavItem("General", BuildGeneral),
    new NavItem("Colours", BuildColours),
});
```

The [API table](api.md) lists every part together with its options.

## Regions

A region is a container whose content depends on your data.

- **`Controls.When(parent, shown)`** returns a box whose rows show only while `shown()` is true. It is
  asked on every refresh pass, and immediately after a write:

    ```csharp
    var custom = Controls.When(page, () => Cfg.Mode == Mode.Custom);
    Controls.Slider(custom, "Custom speed", Bind.To(() => Cfg.CustomSpeed, v => Cfg.CustomSpeed = v));
    ```

- **`Controls.Hook(e, configure)`** gives any element a row's options: `Tooltip` and `TooltipText`,
  `EnabledWhen`, `VisibleWhen` (asked while the element is on a panel), `ContextMenu` and
  `ContextMenuItems`, and an `Id` that names it.
- **`Controls.ToggleGroup(parent, label, bind, out toggle, configure)`** also hands back the group's
  switch as a `Control<bool>` (its `Value`, `Changed` and `Committed`). The body still hides while the
  switch is off.
- **`Controls.Section(parent, title, configure)`** takes `SectionOptions`. `Open` sets how the section
  starts before the reader folds it (default true). `Id` names the header row and stores the fold under
  the id instead of the title, so two sections with the same title fold separately. `VisibleWhen` hides
  the header and the body together, and showing them again restores the fold. `Tooltip`, `EnabledWhen`
  and `ContextMenu` apply to the header. The overload with a `bool defaultOpen` argument remains
  available.
- **`Controls.Live(parent, key, build)`** builds its content once and rebuilds it whenever `key()`
  changes. It is described on the [Inspector](inspector.md) page.
- **`HostOptions.LabelIds`** (off by default) makes a value row built without an `Id` take its label as
  its `Id`. Its history key then reads `…/<label>#<label>` and its element is named by the label. The
  second row with the same label on a page takes `label#2`, the third `label#3`, skipping any `Id` that
  an earlier row on the page already has. An explicit `Id` is never changed, so give it before the
  labelled rows it could clash with. The count is per page build and per tab, and a `Controls.Live`
  rebuild counts as its first build did. Rows built outside any `Nav` count on through the session.
  Without `LabelIds`, an unnamed row is numbered.

## Status line

`Controls.Status(parent)` adds one line of feedback, typically under an editor:

```csharp
var status = Controls.Status(page);
status.Show(() => Doc.Items.Count + " items");          // the resting line, read on every refresh pass
Controls.Action(page, "Export the layout", "Export", () =>
{
    Export();
    status.Show("Saved", Role.Accent, 3f);               // shown for 3 seconds, then the resting line returns
});
```

- `Show(key, role, seconds)` shows an English key, translated by the host (and translated again on a
  relabel), painted in `role` (`TextMuted` by default).
- `Show(func, role, seconds)` shows what the function returns, read again on every refresh pass. Use it
  for text that is already formatted or translated.
- With `seconds` greater than 0, the text fades out after that time and the line returns to its resting
  text: the last `Show` without seconds, or nothing if there was none. A later `Show` or `Clear`
  overrides a pending or running fade.
- `Clear()` empties the line and drops the resting text.

## Hooks and composition

These parts let you react to changes with plain delegates, so your code never needs to name a UI
Toolkit event type.

- **`Bind<T>.Then(after)`** returns the same bind with `after(v)` run once each write has landed, and
  again after each undo and redo of a write that a row recorded through it. Use it for work that must
  follow every change, wherever the change came from:

    ```csharp
    var volume = Bind.To(() => Cfg.Volume, v => Cfg.Volume = v).Then(v => Audio.SetVolume(v));
    Controls.Slider(page, "Volume", volume);
    ```

    A throwing `after` is logged through `History.Log`, and the value stays written. `Then(a).Then(b)`
    runs `a`, then `b`. On a write, an undo and a redo the order is the same: `after`, then the row's
    `Committed`, then `AfterChange`. For a `Bind.Many`, `after` receives the first item's value.

- **`Controls.AfterChange(container, after)`** runs `after` once per `Committed` of any row under
  `container`: once per click, typed commit or finished drag (not per drag frame), and once per undo or
  redo of a row's step while that row is on a panel. It is the simplest way to save a whole window:

    ```csharp
    Controls.AfterChange(window.Body, SaveSettings);
    ```

    Nested containers each run their own handler, innermost first. A canvas's commits do not count as
    rows'.

- **A write refreshes its surface at once.** After a row's write (a click, a drag frame, `Set`) or an
  `Action` button's click, the surface's refresh pass runs in the same frame, so a row whose
  `VisibleWhen` reads the written value shows or hides immediately. Writes made inside a write (a
  `Committed` or `AfterChange` handler that writes another row, or an `Action` that writes several rows)
  join it: one pass runs when the outermost write returns. At most one such pass runs per frame.
- **`Ui.Pointer(e, down, move, up)`** reports a press, every move and the release on `e`, at positions
  local to `e`, for buttons 0, 1 and 2. A press captures the pointer until its release, so a drag's
  moves arrive even outside `e`. A lost capture, or `e` leaving its panel, ends the drag like a release.
  Disposing the returned handle unregisters the callbacks.
- **`Ui.Every(e, ms, tick)`** runs `tick` every `ms` milliseconds (0 means every frame), but only while
  `e` is on a panel and its surface is visible. Three exceptions in a row stop it until `e` is attached
  again; disposing the handle stops it for good:

    ```csharp
    var clock = Ui.Text(page, "");
    Ui.Every(clock, 500, () => clock.text = DateTime.Now.ToString("HH:mm:ss"));
    ```

- **`Ui.WhileAttached(e, attached, detached)`** runs `attached` whenever `e` joins a panel (at once if it
  is already on one) and `detached` whenever it leaves.
- **`Ui.Search(parent, changed, placeholder)`** is a search field on its own, with a ✕ that clears it.
  `changed` runs on every keystroke.
