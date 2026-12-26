# API Reference

This page indexes Facet 0.2's public API by area. Each entry is listed once, with the page that explains its use.

## API Conventions

- **The parent comes first.** Every part takes the element it is added to as its first argument:

    ```csharp
    Ui.Text(card, "Speed");
    Ui.Btn(card, "Reset", ResetSpeed);   // ResetSpeed is your own method
    Controls.Toggle(card, "Enabled", Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v));
    ```

- **Notifications are events.** Subscribe with `+=`; each handler runs under its own guard.

    ```csharp
    window.Raised += () => surface.BringToFront();
    History.AfterApply += SaveSettings;   // SaveSettings is your own method
    ```

- **Escape is answered by a function.** `Surface.EscapeHandler` runs in place of hiding the surface. It returns true
  when it took the key:

    ```csharp
    surface.EscapeHandler = () =>
    {
        if (!string.IsNullOrEmpty(SearchText)) { SearchText = ""; return true; }   // SearchText is your own field
        surface.Visible = false;
        return true;
    };
    ```

## Hosts, Surfaces and Windows

| Area | API | Page |
|---|---|---|
| Host | `Host.Create(name, configure)`; `HostOptions`: `Log`, `Translate`, `SearchAlias`, `Language` (`Func<string>`, returns a BCP-47 tag), `Read`, `Write`, `Theme`, `Cursor`, `WheelSpeed` (`Func<float>`), `RefreshMs`, `SansFonts`, `MonoFonts`, `LabelIds`; `Host.Use`, `Host.Theme`, `Host.Translate`, `Host.RelabelSurfaces`, `Host.DisposeSurfaces` | [Hosts](hosts.md) |
| Facet's own words | `Words.Own(english, host)`, `Words.OwnF(format, host, args)`, `Words.T(english, host)` | [Hosts](hosts.md#built-in-text) |
| Surface | `Surface(host, name, layer)`; `Layer` (`Hud`, `Window`, `Popup`, `Modal`, `Tooltip`); `Root`, `Visible`, `Theme`, `BlocksGameInput`, `EscapeHandler`, `Hidden`, `Refresh()`, `BringToFront()`, `Dispose()` | [Use It from a Mod](quickstart.md) |
| Window | `Window(parent, id, title, rect)`; `Body`, `Rect`, `Scale` (0.6 to 2.5), `HasStoredGeometry`, `Search`, `Raised`, `CloseRequested`, `SetFooter(hint, version)`, `TitleBarLeft`, `TitleBarRight` | [Use It from a Mod](quickstart.md) |
| Settings window | `SettingsWindow.Open(host, id, title, pages, configure)`; `Tick()`, `Dispose()`; `SettingsWindowOptions` (`Initial`, `InitialFraction`, `Search`, `CompactRail`, `Icon`, `RailWidth`) | [Settings Window](settings-window.md) |
| Sidebar | `NavItem(title, build)` with `Title`, `Tooltip`, `Icon`, `Build`, `Children`, `Revision`, `Owner`, `VisibleWhen`, `Group`, `OnHit`; `NavItem.Heading`; `Nav.Active`; `Nav`: `Go`, `Push`, `Pop`, `Back`, `Refresh`, `Rebuild`, `RemoveOwner`, `Compact`, `CompactButton`, `CompactChanged`, `Collapsible`, `ToggleRail`, `Inset`, `InsetChanged`; `Sizes.Icon` | [Settings Window](settings-window.md) |
| Search | `Nav.AddSearchSource(source)`; `Nav.SearchKeys(field)`; `SearchIndex(translate, alias)` and `SearchIndex(translate)`; `SearchIndex.Entry` (`Label`, `Where`, `Open`, `Tip`); `SearchIndex.Hit` (`Label`, `Key`, `Page`, `PageRef`, `Section`, `Tab`); `NavItem.OnHit` | [Settings Window](settings-window.md#search-results-for-other-content) |
| Input | `Input.HandleEscape()`, `ConsumeEscape()`, `HandleUndo(ctrlOrCmd, shift, z, y)`, `TickWheel(screen, delta)`, `ReadChord(down, held, chord, mouse)`, `ChordCancel`; queries `AnyWindowOpen`, `BlocksGameInput`, `BlocksGameKeys`, `PointerOverWindow(screen)`, `TextFocused`, `WantsInput(screen)`; `Ui.OpenWindows` (read-only `int`) | [Use It from a Mod](quickstart.md#4-call-facet-every-frame) |
| Cursors | `Cursors.Kind`; `HostOptions.Cursor` | [Canvas](canvas.md#cursor-hooks) |

## Theme and Motion

| Area | API | Page |
|---|---|---|
| Theme | `Theme.Dark`, `new Theme()`, `Theme.FromAccent(accent, tint)`, `Recolour`, `SetAccent`, `this[Role]`, `Notify()`, `Changed`; `Theme.Use`, `Theme.For`; `Surface.Theme` | [Theming](theming.md) |
| Roles | `Role` enum (16 members) | [Theme Roles](theming.md#theme-roles) |
| Sizes and looks | `Sizes`; `Looks`; `Look` and its presets, `Look.Copy()`; `Paint.Forget`, `Paint.Tint` | [Sizes and Looks](theming.md#sizes-and-looks) |
| Overlay scale | `OverlayScale` (`Min`, `Max`, `Normalize`, `PixelsPerUnit`) | [Rows](rows.md#numbers) |
| Fonts | `Fonts.Has(font, text)` | [Language Selection](hosts.md#language-selection) |
| Motion | `Anim.Speed`, `Anim.SmoothScroll`, `Anim.Hover` (60 ms) | [Shared state](compatibility.md#state-shared-by-loaded-copies) |
| Wheel | `HostOptions.WheelSpeed`, in panel pixels per notch; 60 when unset or not positive | [Hosts](hosts.md) |

## Rows and Page Structure

| Area | API | Page |
|---|---|---|
| Binds | `Bind.To`, `Bind.Value`, `Bind.Many`; `Bind<T>.Then`, `Bind<T>.Mixed` | [Rows](rows.md#bind-your-data) |
| Value rows | `Controls.Toggle`, `Slider`, `Number`, `IntSlider`, `Range`, `Choice`, `Dropdown`, `Text`, `Colour`, `Key`, `Info`, `ScaleSlider`, `BeginCapture`; the event `Controls.Refused`; options `SliderOptions` (`Scale`, `Scrub`), `RangeOptions`, `TextOptions` (`Live`, `Placeholder`, `MaxLength`), `KeyOptions` (`Chord`, `Prompt`, `Mouse`), `InfoOptions.Tone` | [Rows](rows.md#value-rows) |
| Typed rows | `Controls.Dropdown<T>`, `Choice<T>`, `Enum<TEnum>`; `DropdownOptions<T>` (`ItemFace`), `ChoiceOptions<T>` | [Rows](rows.md#choices) |
| Buttons | `Controls.Action`, `Danger`, `DangerButton` | [Rows](rows.md#buttons) |
| Row options | `ControlOptions` (`Id`, `Tooltip`, `TooltipText`, `EnabledWhen`, `VisibleWhen`, `ContextMenu`, `ContextMenuItems`, `Help`, `Undoable`, `UndoDocument`); `Options<T>.Default`; `Control<T>` (`Value`, `Mixed`, `Changed`, `Committed`, `Set`, `Refresh`) | [Row Options](rows.md#row-options) |
| Cards | `Controls.Card`, `CardOptions` (`Actions`, `Note`, `NoteText`); `Controls.Advanced`; `Controls.PageHeader`, `PageHeaderOptions` | [Cards](layout.md#cards-and-page-layout) |
| Forms | `Form.Build(parent, fields, configure)`; `Field` (`Help`, `Advanced`, `Id`, `Committed`, `UndoDocument`) | [Rows](rows.md) |
| Columns and previews | `Controls.Columns` returns `Columns` (`Root`, `Left`, `Right`); `ColumnsOptions` (`Left`, `Right`, `Sticky`, `RightFill`, `StackBelow`); `Controls.Preview`, `PreviewOptions` (`Aspect`, `MinHeight`, `MaxHeight`, `EveryMs`, `Show`, `Tick`, `Hide`, `Note`, `NoteText`) | [Columns](layout.md#columns-previews-and-tabs) |
| Tiles | `Controls.Tiles`, `TilesOptions`; `Controls.Tile`, `TileOptions`; `Controls.MaskTiles`, `MaskTile`, `MaskTilesOptions`, `MaskTiles.SetAll` | [Tiles](layout.md#tiles) |
| Tabs | `Tabs.Pages(parent, pages, selected, onSelect)`; `Tabs` (`Selected`, `SelectedName`, `Content`, `Element`, `Select`, `Rebuild`) | [Tabs](layout.md#columns-previews-and-tabs) |
| Regions | `Controls.When`, `Hook`, `Live`, `ToggleGroup`, `LeadingToggleGroup` (the switch before the label), `Section` (`SectionOptions.Open`), `SubPage`, `ToggleSubPage`, `AfterChange` | [Regions](layout.md#regions) |
| Status | `Controls.Status`, `StatusLine` (`Root`, `Show`, `Clear`) | [Status Line](layout.md#status-line) |
| Primitives | `Ui.Box`, `Row`, `Card`, `Text`, `Muted`, `Caps`, `Btn`, `IconButton`, `List`, `Scroll`, `Search`; `Ui.Pointer`, `Ui.Every`, `Ui.WhileAttached`, `Ui.ScrollEnd` | [Hooks and Composition](rows.md#hooks-and-composition) |

`Controls.Info` also has an overload that takes an `Action<ControlOptions>`, for mods built against it. `Toggle`,
`PageHeader` and `Tile` flip on Enter or Space as well as on a click.

## Editor APIs

| Area | API | Page |
|---|---|---|
| Undo | `History.Record`, `Step`, `Snapshot<T>`, `BoundTo`, `Invalidate`, `Undo`, `Redo`, `Clear`; `Changed`, `AfterApply`, `Applying`; `CanUndo`, `CanRedo`, `NextUndo`, `NextRedo` and their `…Text` forms | [Undo History](undo.md) |
| Canvas | `Controls.Canvas<T>`; `CanvasOptions<T>`; `Canvas<T>` (`Selection`, `SelectionVersion`, `SelectionChanged`, `Changed`, `Committed`, `Select`, `Clear`, `Refresh`) | [Canvas](canvas.md) |
| Menus | `MenuItem` (`Text`, `Shortcut`, `Items`, `Run`, `Enabled`, `Checked`, `Danger`, `Id`), `MenuItem.Separator`; `Controls.MenuBar`; `MenuBar` (`Root`, `Left`, `Tools`, `IsOpen`, `Open`, `Close`); `Menus.HandleKeys`; `Popup.Menu`, `Popup.Context` | [Menus](menus.md) |
| Toolbar | `Controls.Toolbar`; `Toolbar` (`Search`, `Chips`, `Icon`, `Glyph`, `Button`, `Toggle`, `Label`, `UndoRedo`, `Spacer`); `Controls.Chips<T>` | [Toolbar](menus.md#toolbar) |
| Popups and dialogs | `Popup.Open`, `Popup.Confirm`, `Popup.CloseAll`, `Popup.Close`; `ConfirmOptions` (`Ok`, `Cancel`, `Danger`) | [Confirmation Dialogs](menus.md#confirmation-dialogs) |
| Inspector | `Bind.Many`, `Control<T>.Mixed`, `ColumnsOptions.RightFill`, `Controls.Live` | [Inspector](inspector.md) |
| Lists | `Controls.Reorder<T>`, `Controls.Repeat<T>`, `Controls.CardGrid<T>`, `Controls.ImageCards<T>`, `Controls.SearchList` with `ListState` and `MoreState` | [Lists](lists.md) |
