# Inspector

An inspector edits whatever is selected in an editor: one row per property, applied to every selected
item at once. It is built from three parts: `Bind.Many`, which binds one row to many items;
`Controls.Live`, which rebuilds the rows when the selection changes; and `ColumnsOptions.RightFill`, which
keeps the inspector beside the editor while the page scrolls.

In the examples on this page, `Box` is your item type, `Editor.Doc` is your document, and `menus` is your
menu list.

## One row over many items

`Bind.Many(items, get, set, key, all)` creates a bind over a list of items. It reads the first item and
writes every item. The following slider edits the hue of every selected box on a [canvas](canvas.md):

```csharp
Controls.Slider(box, "Hue", Bind.Many(() => canvas.Selection, b => b.Hue, (b, v) => b.Hue = v));
```

When the selected items disagree, the row shows a mixed state, and any write sets every item to the new
value:

| Row | Mixed state |
|---|---|
| `Slider`, `IntSlider`, `Number` | Reads **Mixed**; a slider's thumb sits at the first item's value. |
| `Colour` | An off swatch and **Mixed**. |
| `Text` | Empty. Leaving the field without typing writes nothing. |
| `Choice` | No segment selected. |
| `Dropdown`, `Key` | Reads **Mixed**. |
| `Toggle` | An off track with the knob centred. A click sets every item on. |

`Bind<T>.Mixed` and `Control<T>.Mixed` are true while any item's value differs from the first, compared
with `EqualityComparer<T>.Default`. Both are false for every other kind of bind.

## Example: Build a complete inspector

The following page places a menu bar, a canvas and an inspector in the right column, with other
content in the left column:

```csharp
var cols = Controls.Columns(page, o => { o.Left = 36f; o.Right = 64f; o.RightFill = true; });
var right = cols.Right;
var bar = Controls.MenuBar(right, menus);
var canvas = Controls.Canvas<Box>(right, "Canvas", o => { /* ... */ });
var scroll = Ui.Scroll(right);
Controls.Live(scroll, () => canvas.SelectionVersion, box =>
{
    Controls.Slider(box, "Hue", Bind.Many(() => canvas.Selection, b => b.Hue, (b, v) => b.Hue = v,
                                          key: b => b.Key, all: () => Editor.Doc.Items),
                    o => o.UndoDocument = () => Editor.Doc);
});
```

- **`Controls.Columns`** splits the page into two columns; `Left` and `Right` are flex weights, so 36 and
  64 give the right column about two thirds of the width.
- **`Controls.Live(scroll, () => canvas.SelectionVersion, build)`** builds the inspector's rows and
  builds them again whenever the selection changes.
- **`key` and `all`** let an undo find the items again by key, even after they were replaced by new
  objects (see below).
- **`UndoDocument`** binds each step to the document it was made on (see
  [Undo history](undo.md#step-validity)).

`Editor.Doc` is a static field, not a local variable, and this matters. The `all` and `UndoDocument`
functions are held by every undo step for the rest of the session, so they must not capture the page's
locals. C# gives the lambdas of one scope one shared closure, and `() => canvas.Selection` puts the
canvas, and with it the whole page, into that closure.

## Undo with `Bind.Many`

A write through a row records one step. The step stores the items it wrote (or, with `key`, their keys)
and each item's own old value. An undo puts each value back, so a mixed selection comes back mixed. A
redo writes the same items again, whatever is selected by then.

- **By key.** With `key`, an undo or redo looks each key up in `all` (else in `items`) and skips a key
  that no longer exists. Items that your mod rebuilt, after an undone snapshot or an import, therefore
  still get their values back.
- **Coalescing.** Steps coalesce only over the same set of items. Edits to two different selections are
  two steps, however close together, even when the row was rebuilt between them. A drag over one set is
  one step, and its frames allocate nothing (with `key`, provided `key` itself allocates nothing).
- **What a step holds.** A step holds `set`, `key`, `all` and the captured items or keys, never `items`
  or the row, so `() => canvas.Selection` does not keep a removed page alive. With `key` and no `all`,
  the step finds the keys through `items`, which it then holds.
- **Typing across a selection change.** While a `Text`, `Number` or slider number box has focus, the row
  keeps writing to the items that were selected when it took focus. A press on another item therefore
  commits the typing to the first set of items.

## Live regions

`Controls.Live(parent, key, build)` builds its content once, then rebuilds it whenever `key()` changes,
compared with `object.Equals`. A `Func<int>` key, such as a selection's version, is compared by value and
allocates nothing per check. The key is checked on every refresh pass and on every `Surface.Refresh()`.

`Controls.Live(parent, build)` builds once and never rebuilds. Use it to give a block of rows the same
context as a live region.

- A rebuild runs in the context of the first build (its page and its tab). A `Tabs.Pages` row inside the
  region therefore keeps its chosen tab while the new tabs still have that name, and falls back to the
  first tab otherwise.
- Rows built inside a live region, including a tab's rows built later on a click, include the region's
  rebuild count in their undo key. Rows from two builds therefore never coalesce, even over the same
  object.

## Right column that fills the view

With `ColumnsOptions.RightFill`, the right column is as tall as the page's visible area, less whatever
sits above the columns while that is still in view. It stays pinned to the top while the left column
scrolls, until the columns' bottom reaches it; it then scrolls up with them, so the content after the
columns is never covered.

The right column's children stack vertically. A `Ui.Scroll` (a styled vertical `ScrollView` that grows to
fill the space) takes the height that is left, and the mouse wheel over it scrolls it rather than the
page. Below `ColumnsOptions.StackBelow` the columns stack, and the right column is as tall as its content
again.
