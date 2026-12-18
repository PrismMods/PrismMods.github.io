# Inspector

An editor's inspector edits whatever is selected, one row per property, over every selected item at once.

```csharp
var cols = Controls.Columns(page, o => { o.Left = 36f; o.Right = 64f; o.RightFill = true; });
var right = cols.Right;
var bar = Controls.MenuBar(right, menus);
var canvas = Controls.Canvas<Item>(right, "Canvas", o => { /* ... */ });
var scroll = Ui.Scroll(right);
Controls.Live(scroll, () => canvas.SelectionVersion, box =>
{
    Controls.Slider(box, "Hue", Bind.Many(() => canvas.Selection, i => i.Hue, (i, v) => i.Hue = v,
                                          key: i => i.Key, all: () => Editor.Doc.Items),
                    o => o.UndoDocument = () => Editor.Doc);
});
```

`Editor.Doc` is a static field, not a local: `all` and `UndoDocument` are held by every step, so they must not
capture the page's locals (C# gives the lambdas of one scope one shared closure, and `() => canvas.Selection`
puts the canvas, and with it the page, in that closure).

- **`Bind.Many(items, get, set, key, all)`** reads the first item (`default` with none) and writes every item.
  `Bind<T>.Mixed` is true while any item's value differs from the first (`EqualityComparer<T>.Default`); it is false
  for every other bind. A row's write records one step that captures the items it wrote, or with `key` their keys,
  and each one's own old value: undo puts each value back (a mixed selection comes back mixed) and redo writes the
  same items again, whatever is selected by then. By key, undo and redo find each key again in `all` (else `items`)
  and skip a key that has gone, so items the consumer rebuilt (an undone snapshot, an import) still get their
  values back. Steps coalesce only over the same captured set: two selections' edits are two steps, however close,
  even when the row was rebuilt between them; a drag over one set is one step and its frames allocate nothing (with
  `key`, as long as `key` does not). A step holds `set`, `key`, `all` and the captured items or keys, never `items`
  or the row, so `() => canvas.Selection` does not keep a removed page alive; with `key` and no `all` it finds the
  keys through `items`, which it then holds. While a `Text`, `Number` or slider number box is focused, the row keeps
  writing the items selected when it took focus, so a press on another item commits the typing to the first set.
- **Mixed.** A row over a mixed selection shows it: `Slider`/`IntSlider`/`Number` read "Mixed" (the thumb at the
  first value), `Colour` shows an `Off` swatch and "Mixed", `Text` is empty, `Choice` selects nothing, `Dropdown` and
  `Key` read "Mixed", `Toggle` draws an off track with the knob centred. Any write sets every item (a click on a
  mixed toggle sets them all on); leaving a mixed `Text` without typing writes nothing.
- **`ColumnsOptions.RightFill`**: the right column is as tall as the page's viewport (less whatever sits above the
  columns while it is still in view) and stays pinned to its top while the left column scrolls, until the columns'
  bottom reaches it: then it scrolls up with them, so what follows the columns stays uncovered. Its children stack;
  a `Ui.Scroll` (a skinned vertical `ScrollView`, `flexGrow` 1, `minHeight` 0) takes the height that is left, and the
  wheel over it scrolls it, not the page. Stacked (below `StackBelow`) the column is its content's height again.
- **`Controls.Live(parent, key, build)`** builds once, then rebuilds whenever `key()` changes (`object.Equals`; a
  `Func<int>` key such as a selection's version is compared by value and allocates nothing per pass),
  checked on every refresh pass and every `Surface.Refresh()`; `Controls.Live(parent, build)` builds once and never
  rebuilds (`Live(parent, null, build)` does not compile: both keyed forms take a null). A rebuild runs in the context of the first build (its
  Nav page and tab), so a `Tabs.Pages` inside keeps its chosen tab while the new tabs still have that name and falls
  back to the first otherwise. Rows built inside, including a tab's rows built later on a click, have the rebuild
  count of every enclosing Live region in their history key: rows of two builds never coalesce, even over one
  object.
