# Lists

Facet has five list parts. Each follows `Items` by key: it rebuilds the entries whose keys appeared or
disappeared, and reads the other entries again in place.

| Part | Purpose |
|---|---|
| `Controls.Reorder<T>` | Items that the player selects, reorders, renames and right-clicks, as a tab strip or as rows. |
| `Controls.Repeat<T>` | One box of your own content per item. |
| `Controls.CardGrid<T>` | A wrapping grid of cards with thumbnails. |
| `Controls.ImageCards<T>` | Cards over images that arrive late, such as downloaded thumbnails. |
| `Controls.SearchList` | A search field over a list that you draw, with loading, error, empty and paging states. |

In the examples, `Doc`, `Profile`, `Layout` and `Entry` stand for your mod's own code.

## Reorder Group

![A strip of three profiles named Main, Night and Practice, with three numbered parts](assets/reorder-profiles.webp){ width="520" }

1. The selected item, from `Selected`. The ● before its name comes from `Active`.
2. An item that is not selected.
3. The button that opens the `Add` menu.

`Controls.Reorder<T>(parent, configure)` shows a group of items as a tab strip, or as rows with `Vertical`.
Two groups side by side are two `Reorder`s. The following strip lists profiles:

```csharp
var tabs = Controls.Reorder<Profile>(row, o =>
{
    o.Id = "profiles"; o.Title = "Profiles"; o.Scroll = true;
    o.Items = () => Doc.Profiles; o.Key = p => p.Id; o.Text = p => p.Name;
    o.Selected = p => p == Doc.Open; o.Active = p => p == Doc.InUse;
    o.Select = p => Doc.Open = p;
    o.Move = (from, to) => { var p = Doc.Profiles[from]; Doc.Profiles.RemoveAt(from); Doc.Profiles.Insert(to, p); };
    o.Rename = (p, name) => p.Name = name;
    o.Menu = p => ProfileMenu(p); o.Add = () => NewProfileMenu();
});
```

| Option | Type | Purpose |
|---|---|---|
| `Items` | `Func<IReadOnlyList<T>>` | The items. |
| `Key` | `Func<T, string>` | Identity across refreshes. Null uses the item itself, compared with `Equals`. |
| `Text` | `Func<T, string>` | The caption, shown as returned (not translated). |
| `Selected` | `Func<T, bool>` | Marks the item being edited. |
| `Active` | `Func<T, bool>` | Puts a ● before the item's name. |
| `Select` | `Action<T>` | Called on a click. |
| `Move` | `Action<int, int>` | Called once on a drop, with the old index and the new one. It is not called when the slot is unchanged. |
| `Rename` | `Action<T, string>` | Called with a new name that is not blank and differs from the current name. |
| `Menu` | `Func<T, IList<MenuItem>>` | The menu opened by a right-click. |
| `Add` | `Func<IList<MenuItem>>` | Puts a ＋ after the items, which opens this menu. |
| `Title` | `string` | A caption before the items. |
| `TitleMenu` | `Func<IList<MenuItem>>` | Turns `Title` into a button that opens this menu. |
| `Vertical` | `bool`, false | Stacks the items as rows. |
| `Scroll` | `bool`, false | Keeps the items on one line in a horizontal scroll view. |
| `Build` | `Action<VisualElement, T>` | Adds content of your own to each item. |
| `DragFromText` | `bool`, false | Limits selecting, dragging, renaming and the menu to the item's text row. |

- **Drag.** A drag of more than 5 pixels shows a drop marker. The release calls `Move(from, to)`, where `to` is the
  index in the new order. Escape cancels the drag.
- **Rename.** A double-click, or `BeginRename(item)`, opens a field that holds the name. Enter or leaving the field
  calls `Rename`. Escape cancels. When the items are rebuilt during a rename, the field closes without calling
  `Rename`.
- **Refresh.** `Text`, `Selected` and `Active` are read again on each refresh pass and on `Refresh()`.
- **Parts.** `Id-item`, `Id-text`, `Id-mark`, `Id-title`, `Id-add`, `Id-drop` and `Id-rename`. Only `Id` and `Tooltip`
  apply among the inherited options.

## Repeat Boxes

`Controls.Repeat<T>(parent, items, key, build)` builds one box per key and keeps the boxes in step with the list.
The following code builds one card per key binding:

```csharp
Controls.Repeat(page, () => Cfg.Bindings, b => b.Id, (box, binding) =>
{
    var card = Controls.Card(box, binding.Name);
    Controls.Key(card, "Key", Bind.To(() => binding.Key, v => binding.Key = v), o => o.Capture = StartCapture);
    Controls.Toggle(card, "Enabled", Bind.To(() => binding.Enabled, v => binding.Enabled = v));
});
```

`build(box, item)` runs once for each new key. A box that keeps its place keeps the state of its rows. A box that
moves is detached and re-attached, which ends a key capture or a text edit inside it. The function returns the
container, named `repeat`; each box is named `repeat-item`.

## Card Grid

`Controls.CardGrid<T>(parent, configure)` shows wrapping cards, each `Sizes.CardWidth` wide (168 by default).

```csharp
CardGrid<Layout> grid = null;
grid = Controls.CardGrid<Layout>(page, o =>
{
    o.Id = "layouts"; o.Items = () => Doc.Layouts; o.Key = l => l.Id;
    o.Title = l => l.Name; o.Note = l => l.Keys + " keys"; o.Active = l => l == Doc.InUse;
    o.Thumb = (box, l) => DrawMiniature(box, l);
    o.Click = l => Doc.Open = l; o.DoubleClick = l => Doc.Use(l);
    o.Menu = l => new List<MenuItem> { new MenuItem { Text = "Rename", Run = () => grid.BeginRename(l) } };
    o.Rename = (l, name) => l.Name = name;
    o.AddLabel = "New layout"; o.Add = () => NewLayoutMenu();
});
```

- `Title` and `Note` are shown as returned. `Active` adds a ● in the accent color to the title.
- `Thumb(box, item)` draws the thumbnail when the card is built and on `Redraw(item)`. Call `Redraw` when the
  item's appearance changes.
- A second click on a card within 0.3 seconds calls `DoubleClick`. `ThumbAspect` sets the thumbnail's shape
  (16:9 by default).

## Image Cards

`Controls.ImageCards<T>(parent, configure)` shows one card per row, or a responsive grid, over images that arrive
late. The following list loads thumbnails in the background:

```csharp
var cards = Controls.ImageCards<Entry>(page, o =>
{
    o.Items = () => Doc.Entries; o.Key = e => e.Id; o.Grid = () => Settings.Grid;
    o.Image = e => Thumbs.TryGet(e.Id);              // null until the thumbnail is ready
    o.Body = (box, e) => Ui.Text(box, e.Name);
    o.Click = e => Doc.Open(e);
});
Thumbs.Ready += () => cards.ImagesChanged();
```

| Option | Default | Purpose |
|---|---|---|
| `Image` | — | Returns the card's texture, or null while it is not ready. |
| `Body` | — | Builds the card's content, once per key. |
| `Below` | null | Returns a builder for full-width content after the card's row, or null. |
| `Click` | null | Makes the card a button. Enter and Space also call it. |
| `Grid` | null | `Func<bool>`. True lays the cards in a grid. |
| `MinWidth`, `MaxColumns`, `Gap` | 268, 6, 8 | Grid column width, the column limit and the gap, in pixels. |
| `Scrim` | 0.5 | The opacity of the layer over the image. |
| `ImageMargin` | 0 | Extends the visible area, above and below, within which images load. 0 uses the visible height. |
| `Inset` | null | `Func<T, float>`. Indents a card from the left by this many pixels while the cards stand in one column, such as the depth in a tree. |

- `Image` is asked only for cards near the visible area. A card that leaves it drops its image.
- `ImagesChanged()` asks again for the visible cards. `Redraw(item)` builds one card's `Body` and `Below` again.

## Search List

`Controls.SearchList(parent, configure)` is a search row over a list that you draw into `Body`, with the list's
states. It has no label.

```csharp
var list = Controls.SearchList(page, o =>
{
    o.Query = Bind.To(() => Filter.Text, v => { Filter.Text = v; Store.Search(v); });
    o.Placeholder = "Find an entry";
    o.Tools = tb => tb.Chips(sortBind, sorts, s => s.Name);
    o.State = () => Store.State; o.Message = () => Store.Message;
    o.RetryLabel = "Retry"; o.Retry = Store.Reload;
    o.More = () => Store.More; o.EndText = () => Store.Count + " entries"; o.LoadMore = Store.NextPage;
});
DrawEntries(list.Body);
Store.Changed += list.Refresh;
```

Your store reports a `ListState` (`Idle`, `Loading`, `Error`, `Empty` or `Ready`) and a `MoreState` (`None`, `Loading`,
`Error` or `End`). `Body` shows only in `Ready`.

| Option | Default | Purpose |
|---|---|---|
| `Search` | true | Shows the search field. |
| `Query` | — | `Bind<string>` written on each change. The field takes at most `MaxLength` characters. |
| `Tools` | null | Adds controls after the field, through a `Toolbar`. |
| `State`, `Message` | — | The list state, and the text for the loading, error and empty states. |
| `RetryLabel`, `Retry` | null | A button shown in the error state. |
| `More`, `EndText`, `LoadMore` | — | The footer's state and its end text, and the request for the next page. |
| `EndMargin` | 400 | Pixels from the end of `Body` at which `LoadMore` is called. |

Place a paged list inside a scroll view. Without one, `Body` always counts as at the end. `More()` must return
`Loading` while a request runs, so that `LoadMore` is not called twice.

## Detect Scroll End

`Ui.ScrollEnd(e, margin, reached)` calls `reached` when the end of `e` comes within `margin` pixels of the bottom of
the nearest scroll view's visible area. It is the paging test of `SearchList`, for a list of your own:

```csharp
var rows = Ui.Box(scroll);
var paging = Ui.ScrollEnd(rows, 300f, () => { if (!Store.Busy) Store.NextPage(); });
```

It returns a handle. Disposing the handle stops the check.
