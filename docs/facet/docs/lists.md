# Lists

`Controls.Reorder<T>(parent, o => …)` is a group of items the user picks, drags into a new order, renames in place
and right-clicks: a tab strip, or with `Vertical` a list of rows. One `Reorder` is one group; two groups side by side
(hands and feet, say) are two.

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

- **Keys.** `Key` names an item across refreshes. Left null, the item itself is its key (by `Equals`): a `string`
  item (an id) is its own key, and any other item is the same item while it is the same object, so two items with
  the same text stay two. Set `Key` when `Items` hands back new objects for the same item (a reloaded document).
- **Refresh.** Items are rebuilt only when their keys change; `Text` (shown as returned, not translated), `Selected`
  and `Active` (a ● before the text) are re-read on every refresh pass of the surface and on `Refresh()`, allocating
  nothing when nothing changed. `Build(item, e)` adds content to each item as it is built.
- **Layout.** A strip wraps onto a new line when full; with `Scroll` it stays on one line inside a horizontal
  `ScrollView` that the wheel scrolls sideways (on the panel's own wheel event and on the polled path) and that a drag
  held still near either edge keeps scrolling, every frame, until it leaves the edge or ends. `Vertical` stacks the rows.
- **Click and drag.** A click calls `Select`. A drag past 5 px (with at least two items and a `Move`) shows a drop
  marker at the slot under the pointer; the release calls `Move(from, to)` once when the slot differs, `to` being the
  index in the new order (remove at `from`, insert at `to`). The drag is the frame's gesture, so Escape cancels it
  with no `Move` and the window stays open. A lost pointer capture cancels it too: a canvas drag commits on a lost
  capture because it has written the model on every frame, but a reorder has changed nothing until it drops.
- **Rename.** A double-click, or `BeginRename(item)`, swaps the item's text for a focused field holding its name.
  Enter (or focus leaving) calls `Rename` with a name that is not blank and not unchanged; Escape (the key in the
  field, or the host's `Input.HandleEscape`, which blurs it) and an empty name cancel. When the items are rebuilt
  while the field is open (their keys changed), the field closes with no `Rename`: the typed name never lands on
  another item.
- **Menus.** A right-click opens `Menu(item)` at the pointer. `Add` puts a ＋ after the items that opens its menu
  under it; `TitleMenu` makes the `Title` caption a button that opens its menu under it.
- **Drags from the text.** With `DragFromText` an item puts its mark and text on a row of their own (`<Id>-head`)
  with its `Build` content under it, and only a press on that row picks, drags, renames or opens the item's menu. A
  press inside the `Build` content (a slider, a nested `Reorder`) is left to that content, so a nested list's drag
  moves only its own items. Off, an item is one row and a press anywhere on it is the item's.
- Of the inherited options only `Id` (the group; its parts are `Id-item`, `Id-head` (with `DragFromText`),
  `Id-text`, `Id-mark`, `Id-title`, `Id-add`, `Id-drop` and `Id-rename`) and `Tooltip` apply.

## Repeat

`Controls.Repeat<T>(parent, items, key, build)` is one box per item, keyed by `key`: `build(box, item)` runs once per
new key. Each refresh pass of the surface re-reads `items`; boxes of new keys are built in place, boxes of gone keys
removed, and the rest put in the new order without being rebuilt. A box whose place did not change stays on its panel
and its rows keep their state; a box that moves (the order changed) is taken off its panel and put back, which ends a
key capture or a text edit running inside it. Nothing allocates when the keys did not change. Returns the box that holds them (`repeat`; each box is `repeat-item`).

## Card grid

`Controls.CardGrid<T>(parent, o => …)` is a switcher of cards that wrap, `Sizes.CardWidth` wide: a thumbnail box
(`ThumbAspect`, 16:9 by default) the consumer draws into through `Thumb`, a title with a ● in the accent colour while
`Active`, and a note.

```csharp
var grid = Controls.CardGrid<Layout>(page, o =>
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

- **Refresh.** Cards are rebuilt only when the keys change (`Key`, else the item itself, as in a `Reorder`); `Title`
  and `Note` (shown as returned, not translated) and `Active` are re-read on every refresh pass and on `Refresh()`.
- **Thumbnails.** `Thumb(box, item)` draws into the emptied box when the card is built and on `Redraw(item)`, and at
  no other time: call `Redraw` when the item's look changed. A throwing `Thumb` leaves the box empty and is logged
  (at most once per 10 s, as every `Safe` site).
- **Pointer.** A click calls `Click` at once; a second click on the same card within 0.3 s also calls `DoubleClick`.
  A right-click opens `Menu(item)` at the pointer. With `Add`, a trailing "＋ `AddLabel`" card (an English key, the
  host translates it) opens `Add()` under it.
- **Rename.** `BeginRename(item)` (a card menu's "Rename") swaps the title for a focused field, as a `Reorder`'s
  rename does: Enter commits a changed, non-blank name through `Rename`; Escape, focus leaving with no change, or an
  empty name cancel. A rebuild while the field is open closes it with no call.
- Of the inherited options only `Id` (the grid; its parts are `Id-card`, `Id-thumb`, `Id-title`, `Id-mark`,
  `Id-note`, `Id-add` and `Id-rename`) and `Tooltip` apply.

## Image cards

`Controls.ImageCards<T>(parent, o => …)` is a list of cards over images that arrive late (thumbnails a download
or a decoder hands in), one per row or a responsive grid, with full-width content under a card's row.

```csharp
var cards = Controls.ImageCards<Entry>(page, o =>
{
    o.Items = () => Doc.Entries; o.Key = e => e.Id; o.Grid = () => Settings.Grid;
    o.Image = e => Thumbs.TryGet(e.Id);              // null: not ready yet
    o.Body = (box, e) => Ui.Text(box, "").text = e.Name;
    o.Click = e => Doc.Open(e);
    o.Below = e => e == Doc.Expanded ? (Action<VisualElement>)(box => DrawDetails(box, e)) : null;
});
Thumbs.Ready += () => cards.ImagesChanged();
```

- **Keys.** On each `Refresh` (and each refresh pass of the surface) the cards follow `Items` by `Key`: new keys
  build, gone keys go, kept cards move into place without a rebuild. `Body` runs once per key, and only while the
  root is attached: a build into a detached element (a search index building a page) makes keyed empty cards, and
  attaching fills them. `Redraw(item)` builds one card's `Body` (and its `Below`) again.
- **Columns.** With `Grid` false or null there is one card per row. With it true the count is
  `clamp(floor((width + Gap) / (MinWidth + Gap)), 1, MaxColumns)`, recomputed when the root's width changes;
  a change regroups the rows without rebuilding a card. `Columns` reads it.
- **Below.** `Below(item)` returns a builder for full-width content after the row that holds the item (after the
  card in one column, after the whole row in a grid), or null. It is built when it turns from null to a builder,
  removed when it turns back, and rebuilt on `Redraw`.
- **The image window.** `Image` is asked only for cards in the window: the nearest ancestor `ScrollView`'s viewport
  grown by `ImageMargin` above and below (0: one viewport height), or every card when there is no `ScrollView`. A
  card is asked when it enters the window (attach, scroll, layout, a `Refresh` that adds it) and again on
  `ImagesChanged`. A card that leaves the window drops its image, so a texture its owner has since destroyed is
  never drawn; coming back asks again. Nothing is asked while the root is detached or not displayed. A texture is
  assigned only when the reference changes; null clears it.
- **Look.** The image fills the card behind its content, cropped to cover, under a `Role.Panel` scrim at `Scrim`
  opacity, and fades in over 0.28 s (`Anim.Speed` scales it).
- **Clicks.** With `Click` a card is a button: a click or Submit on it calls `Click`. Controls inside `Body` keep
  their own clicks.
- A throwing `Image`, `Body` or `Below` leaves that part of its card blank and is logged once per key.
- Parts are named `image-cards`, `image-cards-card`, `-body`, `-below`, `-layer`, `-image` and `-scrim`.

## Search list

`Controls.SearchList(parent, o => …)` is a search row over a list the consumer draws in `Body`, with the list's
loading, error, empty and paging states. It is not a `Control`: it has no label or row.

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

- **Search row.** A `Toolbar` whose search field writes `Query` on every change, takes at most `MaxLength` characters
  (128; a longer paste is cut), is single line and records nothing in History; `Tools` adds after it. Escape in the
  field blurs it first. `Search` false leaves the field out (the row stays when there are `Tools`). While the field
  is not focused a refresh shows `Query`'s value.
- **States**, re-read on each `Refresh` and each refresh pass of the surface. `Body` shows only in `Ready`.
  `Loading` shows a spinner and `Message()`; `Error` shows `Message()` wrapped, a `RetryLabel` button calling
  `Retry` when `Retry` is set, and `ErrorExtra`, built anew each time Error begins; `Empty` shows `Message()` muted;
  `Idle` shows nothing.
- **Footer** under a `Ready` list: `More()` `Loading` shows a spinner, `Error` a `RetryLabel` button calling
  `LoadMore`, `End` `EndText()` muted, `None` nothing.
- **Paging.** `LoadMore` runs when `Body`'s end comes within `EndMargin` (400) of the viewport's bottom (`Ui.ScrollEnd`)
  while the state is `Ready` and `More()` is `None`. `Refresh` runs the same test once more, so a footer back from
  `Error` to `None` with nothing scrolled still pages. The consumer still guards repeats (`More()` going `Loading`
  at once does it). A paged list belongs inside a `ScrollView`: with none, `Body` always counts as at the end, so
  each page that lands asks for the next until `More()` is `End`.
- Spinners turn through `Anim.Speed` (still at 0) and only while shown. Parts are named `search-list`,
  `-field`, `-status`, `-spinner`, `-extra`, `-body` and `-footer`.

## Scroll end

`Ui.ScrollEnd(e, margin, reached)` calls `reached` when `e`'s end is within `margin` of the bottom of the nearest
ancestor `ScrollView`'s viewport, or `e` is no taller than the viewport. It checks after a scroll and after a
geometry change of `e` or the viewport, while `e` is attached, displayed and laid out, at most once per frame,
under `Safe`; lengths compare in whole units, since a scaled panel snaps layout to device pixels. With no
`ScrollView`, `e` counts as at the end. Detaching `e` pauses it; disposing the handle stops it.
