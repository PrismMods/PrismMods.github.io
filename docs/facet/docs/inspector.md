# Inspector

An inspector edits the selected items of an editor, one row per property, and applies each change to every selected
item. It uses `Bind.Many` to bind a row to many items, `Controls.Live` to rebuild its rows when the selection changes,
and `ColumnsOptions.RightFill` to keep it beside the editor while the page scrolls.

In the examples, `Box` is your item type, `Editor.Doc` is your document and `menus` is your menu list.

## One Row over Many Items

`Bind.Many(items, get, set, key, all)` reads the first item and writes every item. The following slider edits the hue
of every selected box on a [canvas](canvas.md):

```csharp
Controls.Slider(box, "Hue", Bind.Many(() => canvas.Selection, b => b.Hue, (b, v) => b.Hue = v));
```

When the selected items disagree, the row shows a mixed state. A write sets every item to the new value.

| Row | Mixed state |
|---|---|
| `Slider`, `IntSlider`, `Number` | **Mixed** in the number box; the slider thumb sits at the first item's value. |
| `Colour` | An off swatch and **Mixed**. |
| `Text` | Empty. Leaving the field without typing writes nothing. |
| `Choice` | No segment marked. |
| `Dropdown`, `Key` | **Mixed**. |
| `Toggle` | An off track with the knob centered. A click sets every item on. |

`Bind<T>.Mixed` and `Control<T>.Mixed` are true while the items' values differ, compared with
`EqualityComparer<T>.Default`.

## Example: Build a Complete Inspector

![A canvas with two selected boxes and an inspector beside it, with three numbered parts](assets/inspector-window.webp)

1. The canvas, whose selection the inspector follows.
2. The rows of the inspector, built in `Controls.Live`.
3. A row bound with `Bind.Many`. It shows **Mixed** because the two boxes have different values.

The following page places a menu bar, a canvas and an inspector in the right column, with other content on the left:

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

- **`Controls.Live(scroll, () => canvas.SelectionVersion, build)`** rebuilds the rows whenever the selection changes.
- **`key` and `all`** let an undo find the items again by key, even after the mod replaced them with new objects.
- **`UndoDocument`** binds each undo step to the document it was made on. See [Step Validity](undo.md#step-validity).

`Editor.Doc` must be a static member, not a local variable. Every undo step holds the `all` and `UndoDocument`
functions for the session. The lambdas in one scope share a closure, so a local that the page captures would keep the
whole page alive.

## Undo with Bind.Many

A write through a row records one step that holds the items it wrote (or their keys) and each item's previous value.
An undo restores each value, so a mixed selection comes back mixed. A redo writes the same items again.

- **By key.** With `key`, an undo or redo looks each key up in `all`, or in `items` when `all` is null, and skips a key
  that no longer exists.
- **Coalescing.** Writes coalesce only over the same set of items, so a drag over one set is one step.
- **References.** A step holds `set`, `key`, `all` and the captured items, never `items` or the row.

## Live Regions

`Controls.Live(parent, key, build)` rebuilds its content whenever `key()` changes, compared with `object.Equals`. A
`Func<int>` key is compared by value. `Controls.Live(parent, build)` builds once and never rebuilds.

A rebuild runs in the context of the first build, including its page and tab. Rows from two builds never coalesce in
undo, even over the same object.

## Full-Height Right Column

With `ColumnsOptions.RightFill`, the right column is as tall as the visible part of the page, less any content above
the columns. It stays at the top while the left column scrolls. When the columns end, it scrolls with them.

`ColumnsOptions.StackBelow` sets the width below which the columns stack. In the stacked layout the right column is
as tall as its content.
