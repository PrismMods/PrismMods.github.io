# Canvas

A canvas is a stage on which the player selects, moves and resizes your items, with snapping, a grid,
zoom and pan. Use it for a layout editor: positioning on-screen elements, arranging cards, or any
document whose items have a rectangle. Your mod keeps the items and their rectangles; the canvas reads
and writes them through delegates, draws the selection and handles the pointer.

## Example: Build a minimal canvas

The following page shows a layout of coloured boxes that the player can arrange. In the examples on this
page, `Box`, `Doc`, `SaveLayout` and `menuItems` stand for your mod's own code:

```csharp
class Box { public string Key; public Rect Rect; public Color Colour; }
class Layout { public List<Box> Boxes = new List<Box>(); }
static Layout Doc = new Layout();   // a static field, so the delegates below capture no page locals

static Canvas<Box> BuildCanvas(VisualElement page)
{
    var canvas = Controls.Canvas<Box>(page, "Layout", o =>
    {
        o.Items = () => Doc.Boxes;                // draw order: the last item is on top
        o.Key = b => b.Key;                       // identity across reloads
        o.GetRect = b => b.Rect;
        o.SetRect = (b, r) => b.Rect = r;
        o.Size = new Vector2(800, 450);           // the logical canvas, in canvas units
        o.UndoDocument = () => Doc;
        o.Delete = gone => ChangeBoxes(list => list.RemoveAll(b => gone.Contains(b)));
        o.ZOrder = order => ChangeBoxes(list => { list.Clear(); list.AddRange(order); });
    });
    canvas.Changed += () => DrawBoxes(canvas);   // redraw on every frame of a drag
    canvas.Committed += SaveLayout;              // save once per finished gesture
    DrawBoxes(canvas);
    return canvas;
}

// Delete and ZOrder must record their change; a snapshot of the list does it.
static void ChangeBoxes(Action<List<Box>> change) =>
    History.Snapshot("Boxes", null, () => Doc.Boxes.ToArray(),
                     saved => { Doc.Boxes.Clear(); Doc.Boxes.AddRange(saved); },
                     () => change(Doc.Boxes));
```

- Rectangles are in **canvas units**, with y pointing down. Facet reads and writes them only through
  `GetRect` and `SetRect`, and every delegate you give the canvas runs under a guard that logs exceptions.
- **Draw on `Changed`, save on `Committed`.** `Changed` is raised on every move, nudge, delete and change
  of draw order (and after an undo). `Committed` is raised once at the end of each: a release, an arrow
  key let go, a delete, or a change of draw order.
- `Delete` and `ZOrder` run inside an undo step that Facet opens (**Delete**, **Bring forward** or
  **Send backward**). Each must record its change, or the step is empty and nothing can be undone.

### Draw the items

The canvas does not draw your items; you draw them into `canvas.Content`, a layer in canvas units that
the zoom scales and the pan moves. The following function keeps one element per box and reuses it,
because `Changed` is raised on every frame of a drag:

```csharp
static readonly Dictionary<string, VisualElement> Drawn = new Dictionary<string, VisualElement>();

static void DrawBoxes(Canvas<Box> canvas)
{
    foreach (var e in Drawn.Values) e.style.display = DisplayStyle.None;   // deleted boxes stay hidden
    foreach (var box in Doc.Boxes)
    {
        if (!Drawn.TryGetValue(box.Key, out var e))
        {
            Drawn[box.Key] = e = new VisualElement();
            e.style.position = Position.Absolute;
            canvas.Content.Add(e);
        }
        e.BringToFront();                        // follow the list's draw order
        e.style.display = DisplayStyle.Flex;
        e.style.backgroundColor = box.Colour;
        e.style.left = box.Rect.x; e.style.top = box.Rect.y;
        e.style.width = box.Rect.width; e.style.height = box.Rect.height;
    }
}
```

`Content` never takes the pointer. Facet paints the selection over it in stage pixels, so the chrome keeps
its size at any zoom: the selection outlines, the eight handles of a single resizable item, the snap
guides (`Role.Guide`), the marquee and the grid (`ShowGrid`). `Stage` is the element that takes the
pointer, in stage pixels, and `Root` is the pane around it.

## Canvas options

| Option | Default | What it does |
|---|---|---|
| `Items` | — | The items, in draw order (the last on top). |
| `Key` | null | An item's identity across reloads of `Items`; null compares items by reference. |
| `Find` | null | Finds an item by key anywhere in the document, so an undo can reach an item that `Items` no longer lists (one on another tab). |
| `GetRect`, `SetRect` | — | Read and write an item's rectangle. |
| `Size` | 800 × 450 | The logical canvas. Its centre lines are snap targets. |
| `Selectable`, `Movable`, `Resizable` | every item | Which items the player may select, move and resize. |
| `Ghosts` | null | Rectangles that are snap targets only, never hit, selected or moved. |
| `Grid`, `SnapDistance`, `SizeSnap`, `MinSize`, `Limit` | 5, 8, 4, 10, 8000 | In canvas units: the grid step, a line snap's reach, a size snap's reach, the smallest size, and how far from the origin a position may go. |
| `Snap`, `ShowGrid`, `ShowGuides` | true | Snapping, the grid and the snap guides. Each is also a property of the canvas, for a toolbar switch. |
| `Menu` | null | The right-click menu. It receives the item under the pointer, or null on empty stage; a null or empty list opens nothing. |
| `Delete`, `ZOrder` | null | Remove items, and apply a new draw order. Each must record its change. |
| `Pane` | null | Configures the `Controls.Preview` pane around the stage (`Note`, `MinHeight` and so on). |

The pane takes the usual row options: `Id` names the stage (`Id-pane` names the pane), and `VisibleWhen`,
`EnabledWhen`, `Tooltip`, `TooltipText`, `ContextMenu` and `ContextMenuItems` act on the pane. `EnabledWhen`
false also stops the stage from taking the pointer. `Help` is not shown.

## Selection and events

- **Selecting.** A click selects the topmost selectable item; Ctrl, Cmd or Shift toggles it in or out of
  the selection. A drag on empty stage draws a marquee (a modifier adds to the selection), and a click
  there clears the selection.
- **The selection API.** `Selection` lists the selected items, `Primary` is the item a drag snaps by, and
  `SelectionVersion` changes whenever the selection does. `Select(items, additive)`, `SelectAll()` and
  `Clear()` change it from code.
- **`SelectionChanged`** is raised when the selection changes, including when a `Refresh` maps it onto new
  objects with the same keys.
- **`Activated(item)`** is raised once when the player presses the same item twice within 0.3 seconds.
- **`Refresh()`** reads `Items` and the rectangles again, keeps the selection by key, and redraws the
  chrome. Call it after you change the items or their rectangles outside the canvas. Every press calls
  it first.

The following code connects an inspector to the selection and opens an item's editor on a double-click
(`Inspector` and `OpenEditor` stand for your own code):

```csharp
canvas.SelectionChanged += () => Inspector.Show(canvas.Selection);
canvas.Activated += box => OpenEditor(box);
```

The [Inspector](inspector.md) page shows a fuller inspector that rebuilds on `SelectionVersion`.

## Move and resize items

The canvas's geometry is plain .NET code
([`Facet/Core/CanvasMath.cs`](https://github.com/PrismMods/Facet/blob/main/Facet/Core/CanvasMath.cs)),
tested outside Unity.

- **Move.** A drag snaps the moved box's edges or centre line to the canvas centre, or to another item's
  edge or centre line within reach, and draws a guide. On an axis with nothing in reach, the box's left or
  top edge lands on the grid, whose step grows as the view zooms out. A snapped box lands on a whole unit
  even where the line is at a half unit (the centre line of an odd size); the guide stays on the line.
  With snapping off, or with Alt held, the box moves in whole units. Shift locks the drag to one axis and
  leaves the other where it was, with no guide.
- **Resize.** The opposite edges stay in place, and sizes come out in whole units whether snapping is on
  or off. While snapping, the dragged side rounds to the grid and then to another item's size within
  reach. Shift keeps the aspect ratio: on a corner the larger relative change drives and the other side
  follows in whole units, so it may sit off the grid. On an edge, the other side grows about the box's
  centre line rather than from a fixed edge, and is centred to within half a unit of that line.
- **A lost pointer capture commits.** Losing the pointer capture, or the canvas's window hiding, ends a
  gesture as a release does: one step and one `Committed`. A canvas drag writes every frame's rectangle
  to your model, so ending it keeps what the player saw.
- **Ghosts.** `Ghosts` returns rectangles that items snap to but that cannot be selected, such as the
  items of another tab. A hidden item is not a ghost: keep it in `Items` and draw it dimmed, so the player
  can still select it and show it again.

## Undo steps

Each gesture is one undo step (**Move** or **Resize**), bound to `UndoDocument` when it is set. A step
stores each changed item's key with its rectangle before and after, and finds the item again through
`Find`, else by `Key` in `Items()`, else by reference. An undo therefore still reaches an item after
`Items()` switched to another set or the page was rebuilt.

- **On a panel.** After an undo or redo, each canvas on a panel whose name (`Id`, else its label) matches
  the step's refreshes and raises `Changed`, then `Committed`, once each, inside the undo;
  `History.Applying` is true there. Every other canvas on a panel refreshes and raises `Changed` once
  after the undo. A handler that saves both on `Committed` and in `History.AfterApply` should skip the
  save while `History.Applying` is true, so it saves once.
- **Off a panel.** When the canvas's page is switched away or its window is closed, no canvas reads or
  commits anything: the undo only writes each rectangle through `SetRect`, with `History.Applying` true.
  Work that must follow every undo, such as marking the document as unsaved, therefore belongs in
  `SetRect`:

    ```csharp
    o.SetRect = (b, r) =>
    {
        b.Rect = r;
        if (History.Applying) Doc.Unsaved = true;   // an undo or redo, perhaps with no canvas on screen
    };
    ```

- **`Undoable = false`** records no steps; the events are still raised.
- **What the history keeps.** A step holds each changed item's key and rectangles (or the item itself
  when there is no `Key`), the `Items`, `Key`, `Find` and `SetRect` delegates, the `UndoDocument`
  function, and whatever those capture, for as long as the history keeps the step. It never holds the
  canvas, its page or its options. Keep those delegates on the document, as the first example does with
  the static `Doc`, and not on the page.

## Zoom and pan

- **Zoom and pan.** `Zoom` ranges from 0.3 to 4, and setting it keeps the view's centre. `Pan` is the
  stage position of the canvas point (0, 0). `ZoomBy(delta)` changes the zoom by a step. `ViewChanged` is
  raised once per change, and the canvas's zoom badge follows it.
- **Framing.** `Fit()` shows every item with 40 pixels of padding (or calls `ResetView` when there are no
  items), `Centre()` centres the items at the current zoom, and `ResetView()` returns to zoom 1, centred.
  The canvas runs `ResetView` the first time its stage has a size.
- **Coordinates.** `StageToCanvas` and `CanvasToStage` convert points, `ViewCentre` is the canvas point at
  the stage's centre, and `HitTest(stagePoint)` returns the item under a stage point. A stage point is
  never the same as a canvas point; always convert.
- **The wheel** over the stage pans 20 stage pixels per notch on both axes (a trackpad's sideways scroll
  included). Shift turns a vertical wheel sideways, and Ctrl or Cmd zooms at the pointer by 0.1 per notch.
  The page around the stage does not scroll meanwhile. `InvertWheelPan` (a `Func<bool>`, read on each step)
  pans with the swipe instead, on both axes, and does not affect zoom.
- **The middle button** drags the view. **The right button** is a click when it travels less than 5 stage
  pixels: the item under it is selected (alone, unless it was already selected) and `Menu(item)` opens
  there. From 5 pixels on it drags the view and opens no menu.

The following toolbar shows the zoom and offers view controls (see [Menus, toolbar and dialogs](menus.md)
for `Toolbar`):

```csharp
var bar = Controls.Toolbar(page);
bar.Button("Fit", () => canvas.Fit());
bar.Toggle("Snap", Bind.To(() => canvas.Snap, v => canvas.Snap = v), "Snap to the grid and to other items");
bar.Spacer();
bar.Label(() => Mathf.RoundToInt(canvas.Zoom * 100f) + "%");
```

## Key handling

A canvas answers keys only when your host passes them on. Call `PollKeys(down, held)` every frame with
your key reads, after `Input.HandleEscape` and `Input.HandleUndo`, and pass a key to your menus only
when the canvas did not take it:

```csharp
// In your per-frame update; ctrl, shift and alt are the held modifiers (Command counts as Ctrl).
bool tookKey = canvas.PollKeys(UnityEngine.Input.GetKeyDown, UnityEngine.Input.GetKey);
if (!tookKey) Menus.HandleKeys(bar.Root, menuItems, UnityEngine.Input.GetKeyDown, ctrl, shift, alt);
```

This order makes a key that is both a canvas key and a menu shortcut (**Edit › Delete** on Delete) run
once.

- **Focus.** A press on a stage focuses that canvas (and removes focus from a text field). Only one
  canvas per Facet copy is `Focused` at a time. A press anywhere else on a Facet surface, or the canvas's
  surface hiding, removes its focus; a press in a popup, such as the canvas's own menu, does not.
  `Hovered` follows the pointer.
- **Keys of a focused canvas.** The arrow keys nudge the selection by 1 canvas unit, whatever the snap,
  repeating after 0.4 seconds every 0.05 seconds. A held or repeatedly pressed arrow within 0.9 seconds is
  one **Nudge** step, with `Committed` when the key is let go. Delete and Backspace run
  `DeleteSelection()`; `]` and `[` run `StepZ(true)` and `StepZ(false)`.
- **Keys of a focused or hovered canvas.** `+` and `=` zoom in, `-` zooms out, and `0` runs `ResetView`.
- **When it does nothing.** `PollKeys` does nothing while a text field has focus, a key capture or a drag
  runs, or Ctrl, Cmd or Alt is held (those chords belong to the menus; Shift is ignored). It returns
  true only when it acted: an arrow that moved nothing returns false, so your menus receive the key.
- **From code.** `Nudge(dx, dy)` commits at once. `DeleteSelection()` and `StepZ(forward)` are what menu
  items call. After their undo the canvas reads the items again and raises `Changed`, so your drawing
  follows without extra code.
- **Escape.** A drag in progress takes the frame's Escape first, whichever mod's host asked: the items, or
  the view, return to where they were and nothing is recorded. Otherwise, after a focused text field, a
  focused canvas with a selection clears the selection, and the window stays open; the next Escape
  reaches the window.

## Cursor hooks

Over a canvas, the host's cursor hook (`HostOptions.Cursor`) is asked for `Move` over a movable item, and
for `ResizeHorizontal`, `ResizeVertical`, `ResizeCorner` or `ResizeCornerNESW` over a handle. A hook must
return false for a kind it does not know, so that Facet draws that cursor itself.
