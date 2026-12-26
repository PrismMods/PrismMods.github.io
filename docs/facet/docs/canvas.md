# Canvas

A canvas is a stage where the player selects, moves and resizes your items, with snapping, a grid, zoom and
pan. Your mod keeps the items and their rectangles. The canvas reads and writes the rectangles through
delegates, and draws the selection and the resize handles.

## Example: Build a Canvas

The example arranges colored boxes. `Box`, `Doc`, `ChangeBoxes` and `SaveLayout` stand for your mod's own code.

![A canvas in a window with three boxes, one of them selected, with four numbered parts](assets/canvas-window.webp)

1. The canvas title.
2. The selected item.
3. A resize handle. Every edge and corner of a selected item has one.
4. The zoom.

```csharp
class Box { public string Key; public Rect Rect; public Color Colour; }
class Layout { public List<Box> Boxes = new List<Box>(); }
static Layout Doc = new Layout();   // static, so the delegates capture no page locals

static Canvas<Box> BuildCanvas(VisualElement page)
{
    var canvas = Controls.Canvas<Box>(page, "Layout", o =>
    {
        o.Items = () => Doc.Boxes;              // draw order: the last item is on top
        o.Key = b => b.Key;
        o.GetRect = b => b.Rect;
        o.SetRect = (b, r) => b.Rect = r;
        o.Size = new Vector2(800, 450);
        o.UndoDocument = () => Doc;
        o.Delete = gone => ChangeBoxes(list => list.RemoveAll(b => gone.Contains(b)));
        o.ZOrder = order => ChangeBoxes(list => { list.Clear(); list.AddRange(order); });
    });
    canvas.Changed += () => DrawBoxes(canvas);
    canvas.Committed += SaveLayout;
    DrawBoxes(canvas);
    return canvas;
}

// Delete and ZOrder must record their change; a snapshot of the list does it.
static void ChangeBoxes(Action<List<Box>> change) =>
    History.Snapshot("Boxes", null, () => Doc.Boxes.ToArray(),
                     saved => { Doc.Boxes.Clear(); Doc.Boxes.AddRange(saved); },
                     () => change(Doc.Boxes));
```

- Rectangles are in **canvas units**, with y pointing down.
- **Draw on `Changed`, save on `Committed`.** `Changed` is raised on every frame of a move, nudge or change of
  draw order. `Committed` is raised once per finished gesture.
- `Delete` and `ZOrder` run inside an undo step that Facet opens (**Delete**, **Bring forward** or
  **Send backward**). Each must record its change, or the step is empty.

### Draw the Items

Draw the items into `canvas.Content`, a layer in canvas units that the zoom scales and the pan moves. Facet
draws the selection, the handles, the guides and the grid over it in stage pixels, at a constant size.
`Content` takes no pointer input.

```csharp
static readonly Dictionary<string, VisualElement> Drawn = new Dictionary<string, VisualElement>();

static void DrawBoxes(Canvas<Box> canvas)
{
    foreach (var e in Drawn.Values) e.style.display = DisplayStyle.None;   // hide deleted boxes
    foreach (var box in Doc.Boxes)
    {
        if (!Drawn.TryGetValue(box.Key, out var e))
        {
            Drawn[box.Key] = e = new VisualElement();
            e.style.position = Position.Absolute;
            canvas.Content.Add(e);
        }
        e.BringToFront();
        e.style.display = DisplayStyle.Flex;
        e.style.backgroundColor = box.Colour;
        e.style.left = box.Rect.x; e.style.top = box.Rect.y;
        e.style.width = box.Rect.width; e.style.height = box.Rect.height;
    }
}
```

## Canvas Options

| Option | Default | Purpose |
|---|---|---|
| `Items` | — | The items, in draw order. |
| `Key` | null | Identity of an item across rebuilds of `Items`. Null compares items by reference. |
| `Find` | null | Finds an item by key in the whole document, for an undo that reaches an item `Items` no longer lists. |
| `GetRect`, `SetRect` | — | Read and write an item's rectangle. |
| `Size` | 800 × 450 | The logical canvas. Its center lines are snap targets. |
| `Selectable`, `Movable`, `Resizable` | null (every item) | The items the player may select, move and resize. |
| `Ghosts` | null | Rectangles that are snap targets only. They are never hit, selected or moved. |
| `Grid`, `SnapDistance`, `SizeSnap`, `MinSize`, `Limit` | 5, 8, 4, 10, 8000 | In canvas units: the grid step, the reach of a line snap, the reach of a size snap, the smallest size, and the largest distance of a position from the origin. |
| `Snap`, `ShowGrid`, `ShowGuides` | true | Snapping, the grid and the snap guides. Each is also a property of `Canvas<T>`. |
| `Menu` | null | The right-click menu for the item under the pointer (null on empty stage). A null or empty list opens nothing. |
| `Delete`, `ZOrder` | null | Remove items, and apply a new draw order. Each must record its change. |
| `Pane` | null | Configures the `Controls.Preview` pane around the stage. |
| `UndoDocument` | null | The document that undo steps are bound to. |

The pane takes the usual row options. `Id` names the stage and `Id-pane` names the pane. `EnabledWhen` false
also stops the stage from taking the pointer.

## Selection and Events

- A click selects the topmost selectable item. Ctrl, Cmd or Shift toggles an item in or out of the selection.
  A drag on empty stage draws a marquee, and a click there clears the selection.
- `Selection` lists the selected items, and `Primary` is the item that a drag snaps by. `SelectionVersion`
  changes with the selection. `Select(items, additive)`, `SelectAll()` and `Clear()` change it from code.
- `SelectionChanged` is raised when the selection changes. `Activated(item)` is raised when the same item is
  pressed twice within 0.3 seconds.
- `Refresh()` reads `Items` and the rectangles again and keeps the selection by key. Call it after you change
  the items outside the canvas.

```csharp
canvas.SelectionChanged += () => Inspector.Show(canvas.Selection);
canvas.Activated += box => OpenEditor(box);
```

## Move and Resize Items

- **Move.** The moved box's edges or center line snap to the canvas center, or to another item's edge or center
  line within `SnapDistance`, and a guide is drawn. Otherwise the box snaps to the grid. Shift locks the drag
  to one axis. With snapping off, or with Alt held, the box moves in whole units.
- **Resize.** The opposite edges stay in place. Shift keeps the aspect ratio.
- **Lost capture.** A lost pointer capture ends a gesture as a release does.
- **Hidden items.** Keep a hidden item in `Items` and draw it dimmed, so the player can still select it.

## Undo Steps

Each gesture is one undo step (**Move** or **Resize**), bound to `UndoDocument`. The step stores each changed
item's key and its rectangles before and after. An undo finds each item by `Find`, else by `Key`, else by
reference.

- **On a panel**, an undo makes each canvas of the step raise `Changed`, then `Committed`, while
  `History.Applying` is true. Skip a save on both events while `History.Applying` is true. See
  [Undo History](undo.md).
- **Off a panel**, an undo only calls `SetRect`. Work that must follow every undo, such as marking the document
  as unsaved, belongs there:

    ```csharp
    o.SetRect = (b, r) =>
    {
        b.Rect = r;
        if (History.Applying) Doc.Unsaved = true;
    };
    ```

- Keep the delegates on the document, as the example keeps `Doc`, and not on the page.

## Zoom and Pan

- `Zoom` ranges from 0.3 to 4, and setting it keeps the view's center. `Pan` is the stage position of the canvas
  point (0, 0). `ZoomBy(delta)` changes the zoom by a step. `ViewChanged` is raised on each change.
- `Fit()` shows every item with 40 pixels of padding. `Centre()` centers the items at the current zoom.
  `ResetView()` returns to zoom 1, centered.
- `StageToCanvas`, `CanvasToStage` and `HitTest(stagePoint)` convert between stage points and canvas points.
- **Wheel.** Over the stage, the wheel pans 20 stage pixels per notch. Ctrl or Cmd zooms at the pointer by
  0.1 per notch. `InvertWheelPan` (`Func<bool>`) reverses the pan direction.
- **Right button.** A click (travel under 5 stage pixels) selects the item under the pointer and opens `Menu`.

## Key Handling

A press on the stage focuses the canvas. A focused canvas answers these keys:

| Keys | Action |
|---|---|
| Arrow keys | Nudge the selection by 1 canvas unit. A held key repeats after 0.4 seconds, every 0.05 seconds. |
| Delete, Backspace | `DeleteSelection()` |
| `]`, `[` | `StepZ(true)`, `StepZ(false)` |
| `+`, `-`, `0` | Zoom in, zoom out, `ResetView()`. These also work on a hovered canvas. |

Call `PollKeys(down, held)` each frame in the order given in the [Quickstart](quickstart.md). It returns true only
when it acted, so pass the key to your menus when it returns false:

```csharp
bool tookKey = canvas.PollKeys(UnityEngine.Input.GetKeyDown, UnityEngine.Input.GetKey);
```

It does nothing while a text field has focus, while a key capture or a drag runs, or while Ctrl, Cmd or Alt
is held. Escape cancels a drag in progress, and nothing is recorded.

## Cursor Hooks

Over a canvas, `HostOptions.Cursor` is asked for `Move` over a movable item and for the resize cursors over a
handle. The hook contract is in the [API Reference](api.md).
