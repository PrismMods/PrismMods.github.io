# Undo history

`History` is one undo stack for the whole session. Every value row records how to put its change back and
how to make it again, so the player can undo any change made in a Facet window. You use `History`
directly when your mod changes data outside a row: a button that changes several settings at once, a drag
on a canvas, or an import that replaces a whole document.

In the examples on this page, `MyModUi.Host` is your mod's host, and `Cfg`, `Doc` and `Load` stand for
your mod's own code.

## How the history works

- **By value.** A step stores the actions that undo and redo one change, never a copy of your settings
  object.
- **Coalescing.** Changes to the same key within `CoalesceSeconds` (0.9 seconds) form one step, which keeps
  the first undo and the last redo. A slider drag is therefore one step, not one step per frame. A step
  with a null key never coalesces.
- **One history per Facet copy.** The undo chord (`Input.HandleUndo`, see
  [Use it from a mod](quickstart.md)) undoes this Facet copy's history, whichever mod recorded the step
  and whichever mod's window is in front. The arrows in each window's header do the same, and their
  tooltips name the step they would undo or redo.
- **A limit of 500 steps.** The oldest steps are dropped beyond that.

## What rows record

These rows record their changes: `Toggle`, `Slider`, `IntSlider`, `Number`, `Choice`, `Dropdown`, `Text`,
`Colour` and `Key`, and the switch of a `Tile` or a `PageHeader`. Two row options control it:

- **`Undoable = false`** makes a row record nothing, for a mod that records the change itself.
- **`UndoDocument`** binds each of the row's steps to the document on which it was made (see
  [Step validity](#step-validity)).

An undo or redo of a row's step writes the bind once, shows the value, and raises the row's `Committed`
event; `History.Applying` is true inside that handler. The row shows the value and raises `Committed`
only while it is on a panel. A row whose page was removed or whose window closed is left alone, but its
bind is still written. Work that must follow every undo therefore belongs in the bind's setter (or in
`Bind<T>.Then`), not in a `Committed` handler.

## Record a change yourself

`History.Record(label, key, undo, redo, translate)` records one step from two actions. The following
button swaps two colour settings and makes the swap undoable:

```csharp
Controls.Action(page, "Swap the colours", "Swap", () =>
{
    Color primary = Cfg.Primary, secondary = Cfg.Secondary;
    Cfg.Primary = secondary;
    Cfg.Secondary = primary;
    History.Record("Swap the colours", null,
        undo: () => { Cfg.Primary = primary; Cfg.Secondary = secondary; },
        redo: () => { Cfg.Primary = secondary; Cfg.Secondary = primary; },
        translate: MyModUi.Host.Translate);
});
```

The change is made first, and then recorded. The two actions capture the values before and after, so
the undo does not depend on what the settings hold later. The label is an English key that the header
shows in its tooltip, translated through `translate`.

**Pass your own host's translator as `translate`** to `Record`, `Step` and `Snapshot`. The history is
shared by every mod, so a label must be translated by the mod that wrote it, never by another mod's
table. Rows pass their own host's translator automatically.

## Group several changes into one step

`History.Step(label, key, valid, translate)` opens a scope. Everything recorded until the scope is
disposed (`Record` calls, row writes and snapshots) becomes one step. The following code moves every
selected item and records the move as a single step:

```csharp
using (History.Step("Move", null, History.BoundTo(() => Doc), MyModUi.Host.Translate))
{
    foreach (var item in selected)
    {
        float was = item.X, now = was + dx;
        item.X = now;
        History.Record("Move", null, () => item.X = was, () => item.X = now);
    }
}
```

An undo runs the step's parts in reverse order and a redo in the original order. Each part runs on its
own, so a part that throws is logged and the others still run.

- A nested scope joins the outer one. An empty scope records nothing.
- **Close a scope in the call that opened it**, always with `using`. Never keep a scope open across
  frames or a `yield`. A scope still open 5 seconds after it opened is closed by the next record, and
  Facet logs this once. `History.Clear()` abandons an open scope.

## Snapshots

`History.Snapshot(label, key, capture, restore, change, valid, translate)` suits a change that is easier
to copy than to describe. It captures a value, runs `change` with recording turned off, and captures
again. If the two captures are equal, nothing is recorded. Otherwise an undo restores the first capture
and a redo the second.

The following import replaces the whole document as one undoable step:

```csharp
// Load first: an exception from Load reaches you, and the snapshot only swaps.
var loaded = Load(path);
History.Snapshot("Import", "import", () => Doc, d => Doc = d, () => Doc = loaded,
                 translate: MyModUi.Host.Translate);
```

- **Captures are compared by value** (`EqualityComparer<T>.Default`). Return a copy or an immutable
  value: a list changed in place equals itself, and its change records nothing.
- An exception from `capture` or `change` is logged and swallowed. Whatever `change` did before the
  exception is still recorded when the captures differ, so do the work that can fail before the
  snapshot, as the example does, and only swap inside `change`.
- Snapshots with the same key coalesce: the first capture before and the last capture after.

## Step validity

A step can be bound to the document it was made on, so that undoing it after the player opened another
document does nothing harmful. A step is **live** while its `valid` function returns true; otherwise it
is **stale**.

- `Undo` and `Redo` skip a stale step (one whose `valid` returns false or throws) and apply the nearest
  live step below it. They return false when no step is live.
- `CanUndo`, `CanRedo`, `NextUndo`, `NextRedo` and their `…Text` forms skip stale steps too, so the
  header never names a step that would do nothing.
- A skipped step stays where it is. When its `valid` returns true again, it is live again.

`History.BoundTo(() => doc)` reads the document once, when the step is recorded, and stays true while the
function returns that same object. A row's `UndoDocument` option does the same for every step the row
records:

```csharp
Controls.Slider(inspector, "Hue", Bind.To(() => Doc.Selected.Hue, v => Doc.Selected.Hue = v),
                o => o.UndoDocument = () => Doc);
```

After the player opens another document, the steps recorded on the old one are stale until the old
document is open again. After you replace a document, call `History.Invalidate()`; it raises `Changed`,
so the headers read the history again.

**`BoundTo` and `UndoDocument` compare by reference.** Return the document object itself, never an id
number or a computed string: a new boxed number or string is never the same reference, so every step
would be stale at once. If the document function throws when the step is recorded, the step is dropped,
and the exception is logged at most once every 10 seconds.

To make the undo chord skip a window's steps while that window is hidden, bind them with
`valid: () => surface.Visible`, where `surface` is the window's `Surface`.

## React to undo and redo

- **`History.Changed`** is raised whenever what the undo and redo buttons show may have changed, for
  example to enable or disable a toolbar button. A change that only coalesces into the top step, and
  leaves the header as it was, raises nothing.
- **`History.AfterApply`** is raised after each undo or redo, once Facet has refreshed its own windows.
  It is raised for every mod's steps, because the history is shared.
- **`History.Applying`** is true while an undo or redo is being applied. Check it in a handler that must
  not record a new step in response.

The following handler saves your settings after an undo or redo, with the same function that saves after
an ordinary change:

```csharp
History.AfterApply += SaveSettings;   // SaveSettings stands for your own save function
```

## Undo contract

Validity is by reference, so a document must keep its identity across undo and redo:

1. **A restore keeps the document's reference.** It loads into the same object, or puts back the very
   object it captured, never a copy. A copy would make every step bound to the original stale.
2. **Keys survive a restore.** A step that names an item finds it by its key, so an undo that rebuilds
   the items gives them the keys they had.
3. **A step that swaps the document passes `valid: null`.** An import or a profile switch replaces the
   document, so a step bound to it would be stale from the moment it was recorded. The import example
   above therefore passes no `valid`.
