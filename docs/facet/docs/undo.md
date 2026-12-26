# Undo History

`History` is one undo stack for each loaded Facet copy. Value rows record their own changes. Use `History` directly for
a change made outside a row: a button that changes several settings, a canvas drag, or an import.

In the examples, `MyModUi.Host` is your host, and `Cfg`, `Doc` and `Load` are your mod's own code.

## History Behavior

- **By value.** A step holds the actions that undo and redo a change, never a copy of the settings.
- **Coalescing.** Steps with the same non-null key within `History.CoalesceSeconds` (0.9) merge into one. The merged
  step keeps the first undo and the last redo. A null key never coalesces.
- **Scope and limit.** The undo chord (`Input.HandleUndo`, see [Use It from a Mod](quickstart.md)) and the header arrows
  act on this copy's history, which keeps 500 steps (`History.Limit`).

## Recorded Row Changes

`Toggle`, `Slider`, `IntSlider`, `Number`, `Choice`, `Dropdown`, `Text`, `Colour` and `Key` record their changes, as do
the switches of `Tile` and `PageHeader`. Two row options control this:

- **`Undoable = false`** records nothing, for a mod that records the change itself.
- **`UndoDocument`** binds the row's steps to a document. See [Step Validity](#step-validity).

An undo or redo writes the row's bind and shows the value. `History.Applying` is true meanwhile, and a row on a panel
raises `Committed`. Put work that must follow every undo in the bind's setter or in `Bind<T>.Then`, not in a
`Committed` handler.

## Record a Change Yourself

`History.Record(label, key, undo, redo, translate)` records one step from two actions. The following button swaps two
colors and makes the swap undoable:

```csharp
Controls.Action(page, "Swap the colors", "Swap", () =>
{
    Color primary = Cfg.Primary, secondary = Cfg.Secondary;
    Cfg.Primary = secondary;
    Cfg.Secondary = primary;
    History.Record("Swap the colors", null,
        undo: () => { Cfg.Primary = primary; Cfg.Secondary = secondary; },
        redo: () => { Cfg.Primary = secondary; Cfg.Secondary = primary; },
        translate: MyModUi.Host.Translate);
});
```

Make the change first, then record it; the actions hold the values captured before and after. `label` is an English key
that the header shows. Pass your host's `Translate` as `translate` to `Record`, `Step` and `Snapshot`, so that each
label is translated by the mod that wrote it.

## Group Several Changes into One Step

`History.Step(label, key, valid, translate)` returns a scope. Every record made before the scope is disposed becomes one
step. The following code moves the selected items as one step:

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

- Undo runs the parts in reverse order, and redo in the original order. A part that throws is logged; the others run.
- A nested scope joins the outer one. An empty scope records nothing.
- Close a scope in the call that opened it, with `using`. A scope still open after 5 seconds is closed by the next record,
  and Facet logs it. `History.Clear()` abandons an open scope.

## Snapshots

`History.Snapshot(label, key, capture, restore, change, valid, translate)` records a change that is easier to copy than
to describe. It captures a value, runs `change` with recording off, and captures again. If the captures are equal,
nothing is recorded. Otherwise undo restores the first capture, and redo the second.

The following import replaces the whole document as one step:

```csharp
// Load first: an exception from Load reaches you, and the snapshot only swaps.
var loaded = Load(path);
History.Snapshot("Import", "import", () => Doc, d => Doc = d, () => Doc = loaded,
                 translate: MyModUi.Host.Translate);
```

- Captures compare with `EqualityComparer<T>.Default`. Return a copy or an immutable value, because a list changed in
  place equals itself.
- An exception from `capture` or `change` is logged and swallowed. Put work that can fail before the snapshot, as the
  example does.

## Step Validity

A step is **live** while its `valid` function returns true, and **stale** otherwise. `Undo` and `Redo` skip stale steps
and apply the nearest live one, returning false when none is live. `CanUndo`, `CanRedo`, `NextUndo` and `NextRedo`, and
their `…Text` forms, skip stale steps too. A skipped step keeps its place.

`History.BoundTo(() => doc)` binds steps to a document. It reads the document when the step is recorded, and the step
stays live while the function returns that same object. A row's `UndoDocument` option does the same for each of its
steps:

```csharp
Controls.Slider(inspector, "Hue", Bind.To(() => Doc.Selected.Hue, v => Doc.Selected.Hue = v),
                o => o.UndoDocument = () => Doc);
```

- **Compare by reference.** Return the document object itself. A number or string built from it is a new reference, and
  every step would be stale at once.
- **A throw drops the step.** If the document function throws while the step is recorded, the step is dropped and the
  exception is logged.
- **Hidden windows.** `valid: () => surface.Visible` skips a window's steps while it is hidden.
- **Replaced documents.** After you replace a document, call `History.Invalidate()`, which raises `Changed`.

## React to Undo and Redo

- **`History.Changed`** is raised when the undo and redo buttons may have changed.
- **`History.AfterApply`** is raised after each undo or redo, for every mod's steps. Check `History.Applying` in a
  handler that must not record a step.

```csharp
History.AfterApply += SaveSettings;   // SaveSettings is your own method
```

## Undo Contract

Validity is checked by reference, so a document must keep its identity across undo and redo:

1. **A restore keeps the document's reference.** It loads into the same object or puts back the captured object. A copy
   would leave every step bound to the original stale.
2. **Keys survive a restore.** A step that names an item finds it by key, so an undo that rebuilds items gives them their
   keys back.
3. **A step that replaces the document passes `valid: null`.** An import or a profile switch would otherwise be stale as
   soon as it is recorded. The import example above passes no `valid`.
