# Rows

A page is a column of rows. A value row shows a label and a control, and binds the control to your data through a `Bind<T>`. Every value row has the same form, `Controls.X(parent, label, bind, configure)`, and returns a `Control<T>`. The label is an English key that the host translates. The optional `configure` lambda sets the row's options.

In the examples on this page, `Cfg` is your mod's settings object. `Preview`, `Audio` and `SaveSettings` are your mod's own code.

## Bind Your Data

A `Bind<T>` is a getter and a setter. Facet calls the getter on every refresh pass (`HostOptions.RefreshMs`, 100 ms by default) and calls the setter on each change. A change made outside the window appears without a rebuild, including the replacement of the settings object itself.

```csharp
// A field of the settings object.
Controls.Toggle(page, "Enabled", Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v));

// A value with no field of its own.
Controls.Slider(page, "Preview speed", Bind.Value(1f, v => Preview.Speed = v));
```

`Bind.Many` edits one property of several items at once. See [Inspector](inspector.md).

## Value Rows

| Row | Binds | Options | Notes |
|---|---|---|---|
| `Toggle` | `bool` | `Options<bool>` | A switch. |
| `Slider`, `Number` | `float` | `SliderOptions` | A track with a number box. `Number` is the number box alone. |
| `IntSlider` | `int` | `IntSliderOptions` | A whole-number slider. |
| `Range` | `Vector2` | `RangeOptions` | A low and a high end. See [Ranges](#ranges). |
| `Choice`, `Dropdown` | `int`, or `T` in the typed forms | `ChoiceOptions`, `DropdownOptions` | Segmented buttons, or a menu. See [Choices](#choices). |
| `Enum<TEnum>` | an enum | `DropdownOptions<TEnum>` | A menu of every value. |
| `Text` | `string` | `TextOptions` | Written on Enter or when focus leaves the field. |
| `Colour` | `Color` | `ColourOptions` | A swatch that opens a picker. |
| `Key` | `string` | `KeyOptions` | Captures a key or chord. See [Key Capture](#key-capture). |
| `Info` | `Func<string>` | `InfoOptions` | Read-only text that wraps. |
| `Action` | a click | `ControlOptions` | A button row. |
| `Danger`, `DangerButton` | a click | `ControlOptions` | A button row that asks for confirmation. |

![A window with nine rows, one of each kind, numbered from top to bottom](assets/rows-kinds.webp)

1. `Controls.Toggle`
2. `Controls.Slider`
3. `Controls.Choice`
4. `Controls.Dropdown`
5. `Controls.Text`
6. `Controls.Colour`
7. `Controls.Key`
8. `Controls.Info`
9. `Controls.Danger`

### Numbers

```csharp
Controls.Slider(page, "Volume", Bind.To(() => Cfg.Volume, v => Cfg.Volume = v),
                o => { o.Min = 0f; o.Max = 1f; o.Step = 0.01f; o.Format = "0.00"; });

Controls.Slider(page, "Zoom", Bind.To(() => Cfg.Zoom, v => Cfg.Zoom = v),
                o => { o.Min = 0.25f; o.Max = 4f; o.Scale = ValueScale.Log; });

Controls.Number(page, "Offset", Bind.To(() => Cfg.OffsetMs, v => Cfg.OffsetMs = v),
                o => { o.Step = 1f; o.Format = "0' ms'"; o.Scrub = true; });
```

- **`Min`, `Max`**: a slider runs from 0 to 1 unless you set them.
- **`Step`**: snaps the value to multiples of the step, counted from `Min`. Zero, the default, does not snap.
- **`Format`**: a .NET numeric format for the number box. Default `"0.##"`. Text in single quotes is shown
  as written, so `"0' ms'"` shows `12 ms` and the unit stays when the player edits the digits.
- **`Scale`**: `ValueScale.Log` makes equal distances along the track multiply the value. It requires `Min` above 0.
- **`Scrub`** (`Number` only): dragging the label changes the value by one unit per 4 pixels. The unit is
  `Step`, else `(Max - Min) / 200`, else 1. Shift multiplies the change by 10, and Alt by 0.1.

Text that is not a number restores the previous value, and the field flashes. A number outside the range becomes the
nearest end of the range. Both raise the event `Controls.Refused` with the `TextField`. Its tooltip states the range when both
ends are finite.

`Controls.ScaleSlider(parent, label, multiplier)` edits a scale as a percentage from 50 to 200, with a **Reset** button.
The bind holds the multiplier, so 100% is `1`. `OverlayScale.PixelsPerUnit` turns that multiplier into the scale of an
overlay for the size of the screen.

### Ranges

`Controls.Range` edits a pair of values in one row. The bind is a `Vector2`: `x` is the low end and `y` is the high end.

```csharp
Controls.Range(page, "Slowest", "Fastest",
               Bind.To(() => new Vector2(Cfg.MinSpeed, Cfg.MaxSpeed),
                       v => { Cfg.MinSpeed = v.x; Cfg.MaxSpeed = v.y; }),
               o => { o.Min = 0.5f; o.Max = 4f; o.Step = 0.25f; o.Format = "0.00'x'"; });
```

`RangeOptions` takes `Min`, `Max`, `Step` and `Format`, as a slider does. Moving one end past the other moves
the other end with it.

With `Names`, the ends step through a list of names instead of numbers. `Min`, `Max` and `Step` are then ignored.
The bind holds indexes into the list.

```csharp
Controls.Range(page, "From", "To", Bind.To(() => Cfg.Difficulty, v => Cfg.Difficulty = v),
               o => o.Names = new[] { "Easy", "Normal", "Hard", "Expert" });
```

### Default Values

A row that holds a value accepts `Default`. A row whose value differs from its default shows a dot before its label.
A click on the dot, a middle-click on the row, or **Reset to default** in the row's right-click menu resets the value.

```csharp
Controls.Slider(page, "Opacity", Bind.To(() => Cfg.Opacity, v => Cfg.Opacity = v),
                o => { o.Min = 0f; o.Max = 1f; o.Default = 0.8f; });
```

## Choices

`Choice` shows segmented buttons, and `Dropdown` shows a menu. Each has an int form, which binds an index into a
list, and a typed form, which binds the values and names each one with a function.

```csharp
// Int form: the bind holds the index of the chosen item.
Controls.Choice(page, "Size", Bind.To(() => Cfg.SizeIndex, v => Cfg.SizeIndex = v),
                o => o.Items = new[] { "Small", "Medium", "Large" });

// Typed form: the bind holds the value, and the function names it.
Controls.Choice(page, "Frame cap", Bind.To(() => Cfg.FrameCap, v => Cfg.FrameCap = v),
                new[] { 60, 120, 240, 0 }, fps => fps == 0 ? "Unlimited" : fps.ToString());

// Enum: a menu of every value, named by its English key.
enum Corner { TopLeft, TopRight, BottomLeft, BottomRight }
Controls.Enum(page, "Corner", Bind.To(() => Cfg.Corner, v => Cfg.Corner = v));
```

- Names are English keys, translated like a label. A name the host does not know is shown as given.
- A bound value that is not in the list shows blank and selects nothing.
- Over a mixed selection, a `Dropdown` reads **Mixed** and no segment is selected.
- `DropdownOptions<T>.ItemFace` draws each item of the open menu in its own `FontAsset`. It runs for every item
  each time the menu opens, so cache the faces. A null result draws the item in the menu's own face.

## Text, Color and Information

```csharp
Controls.Text(page, "Profile name", Bind.To(() => Cfg.Profile, v => Cfg.Profile = v), o =>
{
    o.Placeholder = "Untitled";          // an English key, shown while the field is empty
    o.MaxLength = 32;
    o.Live = text => PreviewTitle(text); // every keystroke; the bind is still written on Enter or blur
});

Controls.Colour(page, "Outline", Bind.To(() => Cfg.Outline, v => Cfg.Outline = v), o => o.Alpha = true);

Controls.Info(page, "Watcher", () => Watcher.Error ?? "Running",
              o => o.Tone = () => Watcher.Error != null ? Role.Danger : Role.TextMuted);
```

- `Alpha` adds an alpha channel to the picker.
- `Tone` paints the value in the role it returns, read on every refresh pass.

## Buttons

```csharp
Controls.Action(page, "Save folder", "Open", () => Application.OpenURL("file://" + SaveFolder));
Controls.Danger(page, "Reset every setting", "Reset", () => Cfg = new Settings());
Controls.DangerButton(page, "Delete all profiles", () => Profiles.Clear());
```

`Action` runs its callback on each click. `Danger` and `DangerButton` change the button to **Sure?** on the first
click, and run the callback only on the second.

## Row Options

Every row's `configure` lambda receives its options class, which derives from `ControlOptions`:

| Option | Purpose |
|---|---|
| `Id` | Names the row. It is the element's name and its key in the undo history. |
| `Tooltip`, `TooltipText` | A tooltip as an English key, or as the text a function returns. |
| `Help` | An English key shown as a muted line under the label. Search finds the row by it. |
| `VisibleWhen`, `EnabledWhen` | Functions asked on every refresh pass and after each write. |
| `ContextMenu`, `ContextMenuItems` | Items opened by a right-click on the row. See [Menus](menus.md). |
| `Undoable`, `UndoDocument` | Whether writes are undo steps, and the document each step is bound to. See [Undo History](undo.md). |
| `Default` | The default value. See [Default Values](#default-values). |

```csharp
Controls.Toggle(page, "Show timings", Bind.To(() => Cfg.Timings, v => Cfg.Timings = v), o =>
{
    o.Id = "timings";
    o.Tooltip = "Shows the offset of each hit";
    o.EnabledWhen = () => Cfg.Enabled;
    o.Default = false;
});
```

### Returned Control

- `Value` is the shown value. `Mixed` is true over a selection whose items disagree.
- `Changed` is raised on every change, including each drag frame.
- `Committed` is raised at the end of a change: a click, Enter, or the release of a drag.
- `Set(value, notify)` writes the bind and shows the value.

```csharp
var volume = Controls.Slider(page, "Volume", Bind.To(() => Cfg.Volume, v => Cfg.Volume = v));
volume.Changed += v => Audio.SetVolume(v);   // every drag frame
volume.Committed += v => SaveSettings();     // once, at the release
```

## Key Capture

Facet does not read the keyboard for a `Key` row, because Tab, the arrow keys and Escape are used for navigation.
The row calls `KeyOptions.Capture` with a callback, and your mod reads the keys with `Input.ReadChord` until one
arrives.

```csharp
static Action<string> _keyDone;   // set while a Key row waits for a key

Controls.Key(page, "Toggle overlay", Bind.To(() => Cfg.ToggleKey, v => Cfg.ToggleKey = v), o =>
{
    o.Chord = true;                        // accept Ctrl, Shift and Alt combinations
    o.Prompt = true;                       // show "Press a key or chord" with a Cancel button
    o.Capture = done => _keyDone = done;   // start reading keys
    o.CancelCapture = () => _keyDone = null;
});

// In your per-frame update:
if (_keyDone != null)
{
    string key = Facet.Input.ReadChord(UnityEngine.Input.GetKeyDown, UnityEngine.Input.GetKey, chord: true);
    if (key != null) { var done = _keyDone; _keyDone = null; done(key); }
}
```

- `ReadChord` returns null until a non-modifier key goes down. It then returns the key name, such as `K`, `Alpha1` or `F8`.
- With `chord`, held modifiers come first, as `Ctrl+Shift+Alt+Key`. Command counts as Ctrl.
- Escape returns `Input.ChordCancel`. Passing it to the callback cancels the capture; `CancelCapture` runs.
- `mouse: true` also reports `Mouse0` to `Mouse6`.

| Option | Purpose |
|---|---|
| `Chord` | Stores and shows the value as a chord, as a menu shows a shortcut (⌘⇧K on a Mac). |
| `Prompt` | Opens a popup under the row while the capture runs, with a **Cancel** button. |
| `Mouse` | With `Prompt`, binds mouse buttons too. Only Cancel and Escape cancel the capture. Without `Prompt`, it does nothing. |

`keyRow.BeginCapture()` starts a capture from code, as a click does. It returns false when the row is not a
`Key` row with a `Capture`.

## Hooks and Composition

- **`Bind<T>.Then(after)`** returns the same bind, with `after(v)` run after each write, and after each undo and
  redo of that write.

    ```csharp
    var volume = Bind.To(() => Cfg.Volume, v => Cfg.Volume = v).Then(v => Audio.SetVolume(v));
    Controls.Slider(page, "Volume", volume);
    ```

- **`Controls.AfterChange(container, after)`** runs `after` once per `Committed` of any row under `container`, and
  once per undo or redo of such a row's step. It is the simplest way to save a window:

    ```csharp
    Controls.AfterChange(window.Body, SaveSettings);
    ```

- A write refreshes its surface in the same frame, so a `VisibleWhen` that reads the written value updates at once.
