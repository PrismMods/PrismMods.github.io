# Lists

Facet has five list parts, each for a different kind of collection:

- **`Controls.Reorder<T>`**: items the player selects, drags into a new order, renames and right-clicks,
  shown as a tab strip or as a list of rows.
- **`Controls.Repeat<T>`**: one box of your own content per item, kept in step with a list.
- **`Controls.CardGrid<T>`**: a wrapping grid of cards with thumbnails, for switching between documents.
- **`Controls.ImageCards<T>`**: cards over images that arrive late, such as downloaded thumbnails.
- **`Controls.SearchList`**: a search field over a list you draw, with loading, error, empty and paging
  states.

Each part follows `Items` by key: it rebuilds only the entries whose keys appeared or disappeared, and
reads the rest again in place. In the examples on this page, `Doc`, `Profile`, `Layout` and the other
names stand for your mod's own code.

## Reorder group

`Controls.Reorder<T>(parent, configure)` shows a group of items as a tab strip, or as a list of rows with
`Vertical`. One `Reorder` is one group; two groups side by side, such as hands and feet, are two
`Reorder`s. The following strip lists profiles that the player can open, reorder and rename:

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

`Selected` marks the profile being edited, and `Active` marks the profile in use with a ● before its
name. `Move` receives the old and new index, and `Menu` and `Add` return lists of
[menu items](menus.md).

- **Keys.** `Key` names an item across refreshes. When it is null, the item itself is its key (compared
  with `Equals`): a `string` item is its own key, and any other item is the same item while it is the same
  object. Set `Key` when `Items` returns new objects for the same items, as a reloaded document does.
- **Refresh.** Items are rebuilt only when their keys change. `Text` (shown as returned, not translated),
  `Selected` and `Active` are read again on every refresh pass and on `Refresh()`, allocating nothing
  when nothing changed. `Build(item, element)` adds content of your own to each item as it is built.
- **Layout.** A strip wraps onto a new line when it is full. With `Scroll`, it stays on one line inside a
  horizontal scroll view that the mouse wheel scrolls sideways; a drag held near either edge keeps
  scrolling it. `Vertical` stacks the items as rows.
- **Click and drag.** A click calls `Select`. A drag of more than 5 pixels (with at least two items and a
  `Move`) shows a drop marker at the slot under the pointer. The release calls `Move(from, to)` once,
  when the slot differs, where `to` is the index in the new order (remove at `from`, then insert at
  `to`). Escape cancels the drag with no `Move`, and the window stays open. A lost pointer capture also
  cancels it, because a reorder changes nothing until it drops.
- **Rename.** A double-click, or `BeginRename(item)`, replaces the item's text with a focused field that
  holds its name. Enter, or focus leaving, calls `Rename` with the new name if it is not blank and not
  unchanged. Escape and an empty name cancel. When the items are rebuilt while the field is open, the
  field closes with no `Rename`, so the typed name never lands on another item.
- **Menus.** A right-click opens `Menu(item)` at the pointer. `Add` puts a ＋ after the items that opens
  its menu under it, and `TitleMenu` turns the `Title` caption into a button that opens its menu.
- **Drags from the text.** With `DragFromText`, an item puts its mark and text on a row of their own,
  with its `Build` content under it, and only a press on that row selects, drags, renames or opens the
  item's menu. A press inside the `Build` content (a slider, or a nested `Reorder`) is left to that
  content, so a nested list's drag moves only its own items.
- Of the inherited options, only `Id` and `Tooltip` apply. The parts are named `Id-item`, `Id-head`
  (with `DragFromText`), `Id-text`, `Id-mark`, `Id-title`, `Id-add`, `Id-drop` and `Id-rename`.

## Repeat boxes

`Controls.Repeat<T>(parent, items, key, build)` builds one box per item, keyed by `key`, and keeps the
boxes in step with the list. The following code shows one card of rows per key binding:

```csharp
Controls.Repeat(page, () => Cfg.Bindings, b => b.Id, (box, binding) =>
{
    var card = Controls.Card(box, binding.Name);
    Controls.Key(card, "Key", Bind.To(() => binding.Key, v => binding.Key = v), o => o.Capture = StartCapture);
    Controls.Toggle(card, "Enabled", Bind.To(() => binding.Enabled, v => binding.Enabled = v));
});
```

`build(box, item)` runs once for each new key. On each refresh pass the part reads `items` again: boxes
for new keys are built in place, boxes for removed keys are removed, and the rest are put in the new
order without being rebuilt. A box that keeps its place keeps its rows' state. A box that moves is taken
off its panel and put back, which ends a key capture or a text edit inside it. Nothing allocates when the
keys did not change. `Repeat` returns the element that holds the boxes (named `repeat`; each box is named
`repeat-item`).

## Card grid

`Controls.CardGrid<T>(parent, configure)` shows wrapping cards, each `Sizes.CardWidth` wide (168 by
default). A card has a thumbnail that you draw, a title with a ● in the accent colour while `Active`,
and a note. The following grid switches between saved layouts:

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

- **Refresh.** Cards are rebuilt only when the keys change. `Title`, `Note` (both shown as returned, not
  translated) and `Active` are read again on every refresh pass and on `Refresh()`.
- **Thumbnails.** `Thumb(box, item)` draws into the emptied box when the card is built and when you call
  `Redraw(item)`, and at no other time. Call `Redraw` when the item's appearance changes. A `Thumb` that
  throws leaves the box empty and is logged.
- **Pointer.** A click calls `Click` at once; a second click on the same card within 0.3 seconds also
  calls `DoubleClick`. A right-click opens `Menu(item)` at the pointer. With `Add`, a trailing card
  labelled ＋ and `AddLabel` (an English key) opens `Add()` under it.
- **Rename.** `BeginRename(item)`, typically from a card menu's **Rename**, replaces the title with a
  focused field, as a `Reorder` does.
- The thumbnail's shape is `ThumbAspect`, 16:9 by default. Of the inherited options only `Id` and
  `Tooltip` apply; the parts are named `Id-card`, `Id-thumb`, `Id-title`, `Id-mark`, `Id-note`, `Id-add`
  and `Id-rename`.

## Image cards

`Controls.ImageCards<T>(parent, configure)` shows a list of cards over images that arrive late, such as
thumbnails from a download or a decoder. It shows one card per row, or a responsive grid, with optional
full-width content under a row. The following list shows entries whose thumbnails load in the background:

```csharp
var cards = Controls.ImageCards<Entry>(page, o =>
{
    o.Items = () => Doc.Entries; o.Key = e => e.Id; o.Grid = () => Settings.Grid;
    o.Image = e => Thumbs.TryGet(e.Id);              // null: not ready yet
    o.Body = (box, e) => Ui.Text(box, e.Name);
    o.Click = e => Doc.Open(e);
    o.Below = e => e == Doc.Expanded ? (Action<VisualElement>)(box => DrawDetails(box, e)) : null;
});
Thumbs.Ready += () => cards.ImagesChanged();
```

`Image` returns null until a thumbnail is ready. When one arrives, `ImagesChanged()` asks again for the
cards near the visible area.

- **Keys.** On each `Refresh`, and on each refresh pass of the surface, the cards follow `Items` by `Key`:
  new keys are built, removed keys go, and kept cards move into place without a rebuild. `Body` runs once
  per key, and only while the list is attached to a panel. `Redraw(item)` builds one card's `Body` and
  `Below` again.
- **Columns.** With `Grid` false or null there is one card per row. With `Grid` true the number of
  columns is `clamp(floor((width + Gap) / (MinWidth + Gap)), 1, MaxColumns)`, recomputed when the width
  changes; `Columns` reads it. A change regroups the rows without rebuilding any card.
- **Below.** `Below(item)` returns a builder for full-width content after the row that holds the item
  (after the card with one column, after the whole row in a grid), or null. The content is built when the
  builder appears, removed when it returns to null, and rebuilt on `Redraw`.
- **The image window.** `Image` is asked only for cards near the visible area: the nearest scroll view's
  visible area, extended by `ImageMargin` above and below (0 means the height of the visible area), or every card when
  there is no scroll view. A card that leaves that area drops its image, so a texture that its owner has
  since destroyed is never drawn; coming back asks again.
- **Appearance.** The image fills the card behind its content, cropped to cover it, under a `Role.Panel`
  overlay at `Scrim` opacity (0.5 by default), and fades in over 0.28 seconds (scaled by `Anim.Speed`).
- **Clicks.** With `Click`, a card is a button: a click, Enter or Space calls `Click`. Controls inside
  `Body` keep their own clicks.
- A throwing `Image`, `Body` or `Below` leaves that part of its card blank and is logged once per key.
  The parts are named `image-cards`, `image-cards-card`, `-body`, `-below`, `-layer`, `-image` and
  `-scrim`.

## Search list

`Controls.SearchList(parent, configure)` is a search row over a list that you draw into `Body`, together
with the list's loading, error, empty and paging states. It is not a row: it has no label. The following
list searches a remote store and loads more entries as the player scrolls:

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

Your store reports a `ListState` (`Idle`, `Loading`, `Error`, `Empty` or `Ready`) for the list and a
`MoreState` (`None`, `Loading`, `Error` or `End`) for its footer, and the part shows the matching state.

- **Search row.** A toolbar whose search field writes `Query` on every change. It takes at most
  `MaxLength` characters (128), is single-line, and records nothing in the undo history. `Tools` adds
  controls after the field. `Search = false` leaves the field out.
- **States**, read again on each `Refresh` and each refresh pass. `Body` shows only in `Ready`.
  `Loading` shows a spinner and `Message()`. `Error` shows `Message()`, a `RetryLabel` button that calls
  `Retry` when it is set, and `ErrorExtra`. `Empty` shows `Message()` in muted text. `Idle` shows
  nothing.
- **Footer**, under a `Ready` list: `Loading` shows a spinner, `Error` a `RetryLabel` button that calls
  `LoadMore`, `End` shows `EndText()` in muted text, and `None` shows nothing.
- **Paging.** `LoadMore` runs when the end of `Body` comes within `EndMargin` pixels (400) of the bottom
  of the visible area, while the state is `Ready` and `More()` is `None`. Your store must still guard
  against repeated calls; returning `Loading` from `More()` at once does this. Place a paged list inside a
  scroll view: without one, `Body` always counts as at the end, so each page that arrives asks for the
  next until `More()` returns `End`.
- Spinners turn at `Anim.Speed` (and stand still at 0) only while shown. The parts are named
  `search-list`, `-field`, `-status`, `-spinner`, `-extra`, `-body` and `-footer`.

## Detect scroll end

`Ui.ScrollEnd(e, margin, reached)` calls `reached` when the end of `e` comes within `margin` pixels of
the bottom of the nearest scroll view's visible area, or when `e` is no taller than that area. It is the
paging test of `SearchList`, available for a list of your own:

```csharp
var rows = Ui.Box(scroll);
var paging = Ui.ScrollEnd(rows, 300f, () => { if (!Store.Busy) Store.NextPage(); });
```

It checks after a scroll and after a size change of `e` or the scroll view, while `e` is attached,
displayed and laid out, at most once per frame. With no scroll view, `e` counts as at the end. Detaching
`e` pauses the check, and disposing the returned handle stops it.
