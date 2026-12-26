# Layout and Regions

Rows can be grouped into cards, folded sections, switch groups, columns, tile grids and tab rows. A region is a container whose content depends on your data.

## Cards and Page Layout

```csharp
static void BuildOverlayPage(VisualElement page)
{
    Controls.PageHeader(page, "Overlay", Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v),
                        o => o.Description = "Draws the counter over the game");

    var look = Controls.Card(page, "Look");
    Controls.Slider(look, "Opacity", Bind.To(() => Cfg.Opacity, v => Cfg.Opacity = v));
    var advanced = Controls.Advanced(look);
    Controls.Number(advanced, "Outline width", Bind.To(() => Cfg.Outline, v => Cfg.Outline = v));

    var timings = Controls.ToggleGroup(page, "Show timings", Bind.To(() => Cfg.Timings, v => Cfg.Timings = v));
    Controls.IntSlider(timings, "Decimals", Bind.To(() => Cfg.Decimals, v => Cfg.Decimals = v),
                       o => { o.Min = 0; o.Max = 3; });

    var extra = Controls.Section(page, "Extra", o => o.Open = false);
    Controls.Toggle(extra, "Log each hit", Bind.To(() => Cfg.LogHits, v => Cfg.LogHits = v));
}
```

- **`PageHeader`**: a title, a description and a switch. Pass a null bind for a header without a switch.
- **`Card`**: returns the body. `CardOptions.Note` adds muted text to the header, and `Actions` adds header links.
- **`Advanced`**: a fold at the bottom of a card for rarely used rows. It starts folded, and a search hit inside it unfolds it.
- **`ToggleGroup`**: a switch whose body is hidden while the switch is off.
- **`Section`**: a header that folds its body. The fold state is stored through the host.

### Tiles

`Controls.MaskTiles` binds a grid of tiles to the bits of one `int`. Each `MaskTile` names a bit by its index,
where 0 is the lowest. Bits that no tile names never change.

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

For tiles that bind separate `bool` values, use `Controls.Tiles` for the grid and `Controls.Tile` for each tile.

### Columns, Previews and Tabs

`Controls.Columns` returns a `Columns` with `Left` and `Right`. Below `ColumnsOptions.StackBelow` pixels of width
(560 by default), the right column moves under the left one.

```csharp
var cols = Controls.Columns(page);
BuildSettings(cols.Left);
Controls.Preview(cols.Right, "Preview", o =>
{
    o.Show = stage => _preview = new OverlayPreview(stage);   // the stage became visible
    o.Tick = stage => _preview.Update(Time.unscaledTime);     // every frame while visible
    o.Hide = () => _preview = null;                           // the stage became hidden
    o.Note = "Updates as you change the settings";
});
```

A preview costs nothing while hidden. `Tick` runs every `EveryMs` milliseconds (0 means every frame).

`Tabs.Pages` adds a tab row. Only the selected tab's page is built, fresh on each selection. The chosen tab is stored
through the host.

```csharp
Tabs.Pages(page, new List<NavItem>
{
    new NavItem("General", BuildGeneral),
    new NavItem("Colours", BuildColours),
});
```

## Regions

A region is a container whose content depends on your data.

- **`Controls.When(parent, shown)`** returns a box whose rows show only while `shown()` is true.

    ```csharp
    var custom = Controls.When(page, () => Cfg.Mode == Mode.Custom);
    Controls.Slider(custom, "Custom speed", Bind.To(() => Cfg.CustomSpeed, v => Cfg.CustomSpeed = v));
    ```

- **`Controls.Hook(e, configure)`** gives any element the row options above, such as `Tooltip`, `VisibleWhen` and `Id`.
- **`Controls.Section(parent, title, configure)`** takes `SectionOptions`. `Open` sets the start state. `Id` stores the
  fold under the id instead of the title, so two sections with one title fold separately.
- **`Controls.Live(parent, key, build)`** builds its content and rebuilds it when `key()` changes. See [Inspector](inspector.md).
- **`HostOptions.LabelIds`** (off by default) gives a row built without an `Id` its label as its `Id`. A second row
  with the same label on a page takes `label#2`. An explicit `Id` is never changed.

## Status Line

`Controls.Status` adds one line of feedback, typically under an editor.

```csharp
var status = Controls.Status(page);
status.Show(() => Doc.Items.Count + " items");           // the resting line
Controls.Action(page, "Export the layout", "Export", () =>
{
    Export();
    status.Show("Saved", Role.Accent, 3f);               // shown for 3 seconds, then the resting line returns
});
```

- `Show(key, role, seconds)` shows an English key. `Show(func, role, seconds)` shows the function's text, read on
  every refresh pass.
- With `seconds` above 0, the text fades out and the resting text returns. `Clear()` empties the line and the resting text.

