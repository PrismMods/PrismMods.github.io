# API reference

This page lists Facet 0.2's public API by area, with a short note on each part and a link to the page
that explains it with examples. Use it to find the name of a part; read the linked page before you use
the part for the first time.

## API conventions

Four conventions hold across the whole API.

**The parent comes first.** Every part takes the element it is added to as its first argument, `Ui`'s
text and list helpers included:

```csharp
Ui.Text(card, "Speed");
Ui.Btn(card, "Reset", ResetSpeed);   // ResetSpeed stands for your own code
Controls.Toggle(card, "Enabled", Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v));
```

**Notifications are events.** Add a handler with `+=`, so that one subscriber never removes another.
`Window.Raised`, `Nav.InsetChanged`, `Nav.CompactChanged`, `History.Changed` and `History.AfterApply` are
events, and each handler runs under its own guard:

```csharp
window.Raised += () => surface.BringToFront();
History.AfterApply += SaveSettings;
```

**Escape is answered by a function.** `Surface.EscapeHandler` is a `Func<bool>`, not an event, because it
answers whether it took the key. When Escape reaches a surface that has a handler, the handler runs in
place of hiding the surface, so the surface hides only if the handler hides it. The following handler
clears an open search on the first Escape and closes the window on the next (`SearchText` stands for
your own code):

```csharp
surface.EscapeHandler = () =>
{
    if (!string.IsNullOrEmpty(SearchText)) { SearchText = ""; return true; }   // first Escape
    surface.Visible = false;                                                    // next Escape
    return true;
};
```

**`Input` holds every input query.** `AnyWindowOpen`, `BlocksGameInput`, `BlocksGameKeys`,
`PointerOverWindow`, `TextFocused`, `WantsInput`, `TickWheel`, `HandleEscape`, `ConsumeEscape` and
`HandleUndo` are all members of `Facet.Input`. `Ui.OpenWindows` is read-only, and Facet keeps it.

## Hosts, surfaces and windows

| Area | API | Page |
|---|---|---|
| Host | `Host.Create(name, configure)`; `HostOptions` (`Log`, `Translate`, `Language` as a BCP-47 tag, `Read`, `Write`, `Theme`, `Cursor`, `WheelSpeed`, `RefreshMs`, `SansFonts`, `MonoFonts`, `LabelIds`); `Host.RelabelSurfaces`, `Host.DisposeSurfaces` | [Hosts](hosts.md) |
| Facet's own words | A host answers Facet's own words under `Facet:` keys; `Words.Own(english, host)`, `Words.OwnF(format, host, args)` | [Hosts](hosts.md#facets-own-words) |
| Surface | `Surface(host, name, layer)`; `Layer` (`Hud`, `Window`, `Popup`, `Modal`, `Tooltip`); `Visible`, `BlocksGameInput`, `EscapeHandler`, `Refresh`, `BringToFront`, `Dispose` | [Use it from a mod](quickstart.md) |
| Window | `Window(parent, id, title, rect)`; `Body`, `Raised`, `CloseRequested`, `Rect`, `Scale` (0.6 to 2.5), `HasStoredGeometry`, `SetFooter`, `TitleBarLeft`, `TitleBarRight` | [Use it from a mod](quickstart.md) |
| Settings window | `SettingsWindow.Open` (`Surface`, `Window`, `Nav`, `Tick`, `Dispose`); `SettingsWindowOptions` (`Initial`, `InitialFraction`, `Search`, `CompactRail`, `Icon`, `RailWidth`) | [Settings window](settings-window.md) |
| Sidebar | `NavItem` (`Title`, `Tooltip`, `Icon`, `Build`, `Children`, `Revision`, `Owner`, `VisibleWhen`, `Group`, `OnHit`), `NavItem.Heading`; `Nav.Go`, `Push`, `Pop`, `Refresh`, `Rebuild`, `RemoveOwner`, `Compact`, `CompactButton`, `CompactChanged`, `Collapsible`, `ToggleRail`, `Inset`, `InsetChanged`; `Sizes.Icon` (16) | [Settings window](settings-window.md) |
| Search | `Nav.AddSearchSource` with `SearchIndex.Entry` (`Label`, `Where`, `Open`, `Tip`; `Label` and `Where` are English keys); `SearchIndex.Hit.Tab`; `NavItem.OnHit` | [Settings window](settings-window.md) |
| Input | `Input.HandleEscape`, `HandleUndo`, `TickWheel`, `ReadChord`, `ChordCancel`, and the queries listed under [Conventions](#api-conventions) | [Use it from a mod](quickstart.md) |
| Cursors | `HostOptions.Cursor`, asked first to set the OS cursor for a `Cursors.Kind` (and every frame while it is held); a hook returns false for a kind it does not know, and Facet then draws that cursor itself | [Canvas](canvas.md#cursor-hooks) |

## Theme and motion

| Area | API | Page |
|---|---|---|
| Theme | `Theme.Dark`, `new Theme()`, `Theme.FromAccent`, `Recolour`, `SetAccent`, `theme[role]`, `Notify`; `Theme.Use`, `Surface.Theme` | [Theming](theming.md) |
| Roles | `Role` (`Panel`, `PanelBorder`, `TitleBar`, `Row`, `RowAlt`, `RowHover`, `Text`, `TextMuted`, `Accent`, `Danger`, `AccentText`, `Focus`, `Rail`, `Line`, `Off`, `Guide`) | [Theming](theming.md#theme-roles) |
| Sizes and looks | `Theme.Sizes` (`Sizes`, including `ControlPad`, `FieldPad`, `ItemHeight`, `RowPadY`, `TabGap`, `CardWidth`, `DialogMinWidth`, `DialogMaxWidth` and the `Canvas…` sizes); `Theme.Looks` (`Looks`, including `Group`, `Stage` and `Rule`); `Look` (including `SelectedBorder`) and `Look.Copy()`; `Paint.Forget`, `Paint.Tint` | [Theming](theming.md) |
| Fonts | Facet's own fonts, with Chinese and Japanese support; `Fonts.Has(font, text)` tells whether every character of a text draws through a font and its fallbacks | [Hosts](hosts.md#language-selection) |
| Motion | `Anim.Speed` (shared by every loaded copy); `Anim.SmoothScroll` (shared, off by default), which makes a wheel step glide over 200 ms at speed 1; `Anim.Hover` (60 ms) | [Versions and coexistence](compatibility.md) |
| Wheel | `Input.TickWheel`, once per frame; `HostOptions.WheelSpeed`, the panel pixels per wheel notch (60 when unset) | [Hosts](hosts.md) |

## Rows and page structure

| Area | API | Page |
|---|---|---|
| Binds | `Bind.To`, `Bind.Value`, `Bind.Many` (by key); `Bind<T>.Then`, `Bind<T>.Mixed` | [Rows](rows.md#bind-your-data) |
| Value rows | `Controls.Toggle`, `Slider`, `Number`, `IntSlider`, `Range`, `Choice`, `Dropdown`, `Text`, `Colour`, `Key`, `Info`; their options (`SliderOptions` with `Scale` and `Scrub`, `RangeOptions`, `TextOptions` with `Live`, `Placeholder` and `MaxLength`, `KeyOptions` with `Chord`, `Prompt` and `Mouse`, `InfoOptions.Tone`); `Controls.BeginCapture` | [Rows](rows.md#value-rows) |
| Typed rows | `Controls.Dropdown<T>`/`DropdownOptions<T>` (with `ItemFace`), `Controls.Choice<T>`/`ChoiceOptions<T>`, `Controls.Enum<TEnum>` | [Rows](rows.md#choices) |
| Buttons | `Controls.Action`, `Controls.Danger`, `Controls.DangerButton` | [Rows](rows.md#buttons) |
| Row options | `ControlOptions` (`Id`, `Tooltip`, `TooltipText`, `EnabledWhen`, `VisibleWhen`, `ContextMenu`, `ContextMenuItems`, `Help`, `Undoable`, `UndoDocument`); `Options<T>.Default`; `Control<T>` (`Value`, `Mixed`, `Changed`, `Committed`, `Set`, `Refresh`) | [Rows](rows.md#row-options) |
| Cards | `Controls.Card`/`CardOptions` (`Actions`, `Note`, `NoteText`); `Controls.Advanced`; `Controls.PageHeader`/`PageHeaderOptions` | [Rows](rows.md#cards-and-page-layout) |
| Forms | `Form.Build(parent, fields, FormOptions)`; `Field` (including `Help`, `Advanced`, `Id`, `Committed`, `UndoDocument`) | [Rows](rows.md) |
| Columns and previews | `Controls.Columns` returns a `Columns` (`Root`, `Left`, `Right`); `ColumnsOptions` (`Left`, `Right`, `Sticky`, `RightFill`, `StackBelow`); `Controls.Preview`/`PreviewOptions` (`Show`, `Tick`, `Hide`, `MinHeight`, `MaxHeight`, `Note`, `NoteText`) | [Rows](rows.md#columns-previews-and-tabs) |
| Tiles | `Controls.Tiles`/`TilesOptions`, `Controls.Tile`/`TileOptions`; `Controls.MaskTiles` with `MaskTile`, and `MaskTiles.SetAll` | [Rows](rows.md#tiles) |
| Tabs | `Tabs.Pages`; a `Tabs` object's `Selected`, `SelectedName`, `Content`, `Select` | [Rows](rows.md#columns-previews-and-tabs) |
| Regions | `Controls.When`, `Controls.Hook`, `Controls.Live`, `Controls.ToggleGroup` (with an `out` toggle), `Controls.Section` (with `SectionOptions.Open`), `Controls.SubPage`, `Controls.ToggleSubPage`; `HostOptions.LabelIds` | [Rows](rows.md#regions) |
| Status | `Controls.Status`/`StatusLine` (`Root`, `Show(key, role, seconds)`, `Show(func, role, seconds)`, `Clear`) | [Rows](rows.md#status-line) |
| Composition | `Controls.AfterChange`; a row's write or an `Action` click refreshes its surface in the same frame | [Rows](rows.md#hooks-and-composition) |
| Primitives and hooks | `Ui.Box`, `Row`, `Text`, `Muted`, `Caps`, `Btn`, `IconButton`, `List`, `Scroll`, `Search`; `Ui.Pointer`, `Ui.Every`, `Ui.WhileAttached`, `Ui.ScrollEnd` | [Rows](rows.md#hooks-and-composition) |

`Controls.Info` takes an `Action<InfoOptions>`. Its overload that takes an `Action<ControlOptions>`
remains, so a mod built against it still loads. Every switch (`Toggle`, `PageHeader`, `Tile`) flips on
Enter or Space as it does on a click.

## Editor APIs

| Area | API | Page |
|---|---|---|
| Undo | `History.Record`, `Step`, `Snapshot<T>`, `BoundTo`, `Invalidate`, `Undo`, `Redo`, `Clear`; `Changed`, `AfterApply`, `Applying`; `CanUndo`, `CanRedo`, `NextUndo`, `NextRedo` | [Undo history](undo.md) |
| Canvas | `Controls.Canvas<T>`; `CanvasOptions<T>` and `Canvas<T>` | [Canvas](canvas.md) |
| Menus | `MenuItem`, `MenuItem.Separator`; `Controls.MenuBar`/`MenuBar` (`Root`, `Left`, `Tools`, `IsOpen`, `Open`, `Close`); `Menus.HandleKeys`; `Popup.Menu`, `Popup.Context` | [Menus](menus.md) |
| Toolbar | `Controls.Toolbar`/`Toolbar` (`Search`, `Chips`, `Icon`, `Glyph`, `Button`, `Toggle`, `Label`, `UndoRedo`, `Spacer`); `Controls.Chips<T>` | [Menus](menus.md#toolbar) |
| Popups and dialogs | `Popup.Open` and a popup's `Close`, `Popup.CloseAll`; `Popup.Confirm` with `ConfirmOptions` (`Ok`, `Cancel`, `Danger`) | [Menus](menus.md#confirmation-dialogs) |
| Inspector | `Bind.Many`, `Control<T>.Mixed`, `ColumnsOptions.RightFill`, `Controls.Live` | [Inspector](inspector.md) |
| Lists | `Controls.Reorder<T>`, `Controls.Repeat<T>`, `Controls.CardGrid<T>`, `Controls.ImageCards<T>`, `Controls.SearchList` with `ListState` and `MoreState` | [Lists](lists.md) |
