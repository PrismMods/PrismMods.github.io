# Canvas

The canvas's geometry is plain BCL code ([`Facet/Core/CanvasMath.cs`](https://github.com/PrismMods/Facet/blob/main/Facet/Core/CanvasMath.cs), tested offline), in canvas units with y down.

- **Move.** A drag snaps the moved box's edges or centre line to the canvas centre or to another item's line
  within reach, drawing a guide; on an axis with nothing in reach, that edge (the box's left or top) lands on the
  grid, whose step grows as the view zooms out. A snapped box lands on a whole unit even where the line is a half
  unit (an odd size's centre line); the guide stays on the line. With snapping off, or Alt held, it moves in whole
  units. A drag locked to one axis (Shift) leaves the other where it was, with no guide.
- **Resize.** The opposite edges stay put and sizes come out in whole units, snapping on or off; while snapping
  the dragged side rounds to the grid, then to another item's size within reach. Shift keeps the aspect: on a
  corner the larger relative change drives, and the other side follows in whole units, so it may sit off the
  grid. On an edge the other side grows about the box's centre line rather than from a fixed top or left edge;
  its position stays whole, so it is centred to within half a unit of that line.

`Controls.Canvas<T>(parent, label, o => …)` puts the consumer's items on a stage inside a `Controls.Preview` pane
(`o.Pane` configures it) and lets the user select, move and resize them. Rects are canvas units, y down; Facet
reads and writes them only through `GetRect` and `SetRect`, and every consumer delegate runs under `Safe`.

- **Who draws what.** The consumer draws its items into `Canvas.Content`, a layer in canvas units that the zoom
  scales and the pan moves; it never takes the pointer. Facet paints the chrome over it in stage px, so it keeps
  its size at any zoom: the selection outlines, the eight handles of a lone resizable item, the snap guides
  (`Role.Guide`), the marquee and the grid (`ShowGrid`), with `Sizes.Line` hairlines, in the theme the canvas wears
  when it paints (replacing or recolouring that theme repaints it, no rebuild). The zoom badge is a `Label` over
  them. `Stage` takes the pointer, in stage px; `Root` is the pane.
- **The pane** is a `Controls.Preview`: `Id` names its stage (`Id-pane` the pane), and
  `VisibleWhen`, `EnabledWhen`, `Tooltip`/`TooltipText`, `ContextMenu` and `ContextMenuItems` act on the pane, as on a preview's.
  `EnabledWhen` false also stops the stage taking the pointer. `Help` is not shown. The stage keeps its right and
  middle presses from the pane, so the pane's context menu opens only around the stage; the stage's own is `Menu`.
- **Selection.** A click selects the topmost selectable item, and Ctrl, Cmd or Shift toggles it in or out. A drag
  on empty stage draws a marquee (a modifier adds to the selection); a click there clears it. `Selection`,
  `Primary` (the item a drag snaps by), `SelectionVersion`, `Select`, `SelectAll`, `Clear`.
- **Events.** `SelectionChanged` when the selection changes, including when a `Refresh` maps it onto new objects
  with the same keys. `Changed` on every frame of a drag: redraw the items from their rects. `Committed` at the
  end of a gesture that changed something: save. A gesture with no net change records and commits nothing. After
  an undo or redo see Undo: `Changed` comes once on every canvas on a panel, `Committed` only on the step's.
- **Undo.** A gesture is one step ("Move" or "Resize"), bound to `UndoDocument` when it is set. It holds each
  changed item's key with its rect before and after, and finds the item again through `Find`, else by `Key` in
  `Items()`, else by reference, so an undo still reaches an item after `Items()` switched to another set or the
  page was rebuilt. After an undo or redo, each canvas on a panel whose name (`Id`, else label) is the step's
  `Refresh`es and raises `Changed`, then `Committed`, once each, inside the apply: `History.Applying` is true
  there, as in a row's undo `Committed`, so a handler that also saves from `History.AfterApply` skips the save
  while `Applying`. Every other canvas on a panel `Refresh`es and raises `Changed` once after the apply
  (`Applying` false). Off a panel (its page switched away, its window closed) no canvas re-reads or commits: the
  undo only writes each rect through `SetRect`, with `History.Applying` true. So work that must follow every
  undo (marking the document for saving, updating what the rects drive) belongs in `SetRect` under
  `History.Applying`, not only in `Committed`. `Undoable = false` records no steps; the events still fire.
- **What History keeps.** A canvas step holds each changed item's key and rects (with no `Key`, the item itself),
  the `Items`, `Key`, `Find` and `SetRect` delegates and the `UndoDocument` getter, and whatever those capture, for
  as long as History keeps the step (500 steps, session-long); never the canvas, its page or its options. Keep
  those delegates on the document, not on the page.
- **`Refresh()`** re-reads `Items` and the rects, keeps the selection by key (now as the new objects, with one
  `SelectionChanged` if that changed it) and redraws the chrome. Call it after changing the items or their rects
  outside the canvas; every press calls it first.
- **`Ghosts`** is only for the companion tab: rects that are snap targets, never hit, selected or moved. A hidden
  item is not a ghost: keep it in `Items` and draw it dim, so it can still be selected and shown again.
- **Cursors.** Over a canvas the host's cursor hook (`HostOptions.Cursor`) is asked for `Move` over a movable
  item and `ResizeHorizontal`, `ResizeVertical`, `ResizeCorner` or `ResizeCornerNESW` over a handle. A hook must
  return false for a kind it does not know, so Facet draws that one: `Cursors.Kind` is appended to within a minor,
  and a hook that claims every kind shows its own arrow for the new ones.
- **A lost pointer capture commits.** Losing the capture, or the canvas's window hiding, ends a gesture as a
  release does: one step and one `Committed`. A canvas drag has written every frame's rect to the model already,
  so the loss keeps what the user saw. A drag that changes nothing until its drop (a list reorder) cancels on a
  lost capture instead: there is nothing on screen yet to keep.
- **Draw on `Changed`, save on `Committed`.** `Changed` comes on every move, nudge, delete and z-step (and after an
  undo); `Committed` once at the end of each: a release, an arrow key let go, a delete or a z-step.

## View

- `Zoom` (0.3 to 4; setting it keeps the view centre), `Pan` (the stage position of canvas (0, 0)), `ZoomBy`,
  `Fit` (every item with 40 px padding; with none, `ResetView`), `Centre` (the items at the current zoom),
  `ResetView` (zoom 1, centred), `StageToCanvas`, `CanvasToStage`, `ViewCentre`, `HitTest`. `ViewChanged` fires
  once per change, and the zoom badge follows. The first time the stage has a size the canvas runs `ResetView`, so
  a stage point is `CanvasToStage` of a canvas point, never the canvas point itself.
- **The wheel** over the stage pans 20 stage px a notch on both axes (a trackpad's sideways scroll included); Shift
  turns a vertical-only wheel sideways; Ctrl or Cmd zooms at the pointer by 0.1 a notch. The panel's own
  `WheelEvent` (3 a notch) and the host's polled `Input.TickWheel` (when the stage is what the pointer is on, not an
  element over it, it feeds the canvas, not the page's scrollers; x and the modifiers are read from Unity's input in that call) feed one handler that takes at most one
  of them a frame (the poll also skips the frame after an event's, which can carry the same notch), and the page
  around the stage neither scrolls nor glides. Both paths pan the same way for the same swipe; `InvertWheelPan`
  (a `Func<bool>`, read at each step) pans with the swipe instead, on both axes, and leaves zoom alone.
- **The middle button** drags the view at once. **The right button** under 5 stage px of travel is a click: the
  item under the press is selected (alone, unless it was selected) and `Menu(item)` opens there through
  `Popup.Context` (null on empty stage; a null or empty list opens nothing). From 5 px it drags the view and opens
  no menu.
- **Double-click.** A second press on the same item within 0.3 s raises `Activated(item)` once.

## Keys

- **Focus.** A press on a stage focuses that canvas (and blurs a text field); one canvas of a Facet copy is
  `Focused` at a time. A press anywhere else on a Facet surface, or the canvas's surface hiding, unfocuses it; a
  press in a popup (picking from the canvas's own menu) does not.
  `Hovered` follows the pointer.
- **`PollKeys(down, held)`**, which the host calls every frame with its key reads. Nothing while a text field has
  focus, a key capture or a drag runs, or Ctrl, Cmd or Alt is held (chords are the menus'; Shift is ignored).
  Focused: the arrows nudge the selection 1 canvas unit whatever the snap, repeating after 0.4 s every 0.05 s, as
  one "Nudge" step per selection (so a held or re-pressed arrow within 0.9 s is one step, whose end each repeat moves
  in place, allocating nothing) with `Committed` when the
  key is let go; Delete and Backspace run `DeleteSelection`; `]` and `[` run `StepZ(true/false)`. Focused or
  hovered: `+`/`=` zoom in, `-` out, `0` `ResetView`. It returns true when it acted: an arrow that moved nothing
  (nothing selected, or every item at the limit) returns false, so the host's menus get the key. A `Nudge` call
  commits at once, and ends a key nudge so its release commits nothing more.
- **The host's order:** `PollKeys` first, `Menus.HandleKeys` only when it returned false, so a key that is both a
  canvas key and a menu shortcut (Edit › Delete on Delete) runs once.
- **`Delete` and `ZOrder` must record.** `DeleteSelection` calls `Delete(selection)` and `StepZ` calls
  `ZOrder(the whole list in its new draw order)` inside a step Facet opens ("Delete", "Bring forward", "Send
  backward"; each its own step, never merged with the last); the callback records its change (`History.Snapshot`
  or `Record`) or the step is empty and nothing is undoable. Then the canvas re-reads, raises `Changed` and
  `Committed`. Menu items call `DeleteSelection` and `StepZ` too. Their undo needs no redraw of the consumer's own: the
  canvas re-reads and raises `Changed` after the apply.
- **Escape.** A drag in progress takes the frame's Escape first, whichever mod's host (and Facet version) asked:
  the items (or the view) go back and nothing is recorded. Otherwise, after a focused text field, a focused canvas with a selection clears it, and the window
  stays open; the next Escape reaches the window.
