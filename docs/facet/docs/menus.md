# Menus, toolbar and dialogs

Editor windows share one menu model. A list of `MenuItem` objects fills a menu bar, opens as a context
menu or a popup menu, and answers its keyboard shortcuts. This page also covers the toolbar, popups and
confirmation dialogs.

In the examples on this page, `canvas` is a [canvas](canvas.md), `_surface` and `window` are your
window's `Surface` and `Window`, and names such as `SaveLayout` and `Profiles` stand for your mod's own
code.

## Menu items

A `MenuItem` describes one row of a menu. The following list makes a **File** menu and an **Edit** menu
for a layout editor:

```csharp
static IList<MenuItem> MenuItems;

MenuItems = new List<MenuItem>
{
    new MenuItem { Text = "File", Items = new List<MenuItem>
    {
        new MenuItem { Text = "Save", Shortcut = "Ctrl+S", Run = SaveLayout },
        MenuItem.Separator,
        new MenuItem { Text = "Close", Run = () => _surface.Visible = false },
    } },
    new MenuItem { Text = "Edit", Items = new List<MenuItem>
    {
        new MenuItem { Text = "Delete", Shortcut = "Delete", Run = () => canvas.DeleteSelection(),
                       Enabled = () => canvas.Selection.Count > 0 },
        new MenuItem { Text = "Bring forward", Shortcut = "]", Run = () => canvas.StepZ(true) },
        new MenuItem { Text = "Show grid", Checked = () => canvas.ShowGrid,
                       Run = () => canvas.ShowGrid = !canvas.ShowGrid },
    } },
};
```

| Member | What it does |
|---|---|
| `Text` | An English key, translated by the host of the element the menu opens from. |
| `TextOf` | A function read each time the menu opens and shown as returned; it takes precedence over `Text`. |
| `Shortcut` | A key such as `"Ctrl+Shift+C"`, `"Delete"`, `"["` or `"Ctrl+0"` (Cmd counts as Ctrl). It is shown right-aligned on the row, as ⌘⇧⌥ on a Mac and `Ctrl+Shift+Alt+Key` elsewhere. |
| `Enabled` | Read when the menu opens. A disabled row is faded and does not run. |
| `Checked` | Read when the menu opens. A menu with any `Checked` item keeps a column for the check mark. |
| `Run` | The action. Picking a row closes every open menu of its chain, then runs `Run` under a guard. |
| `Items` | Makes the row a submenu, which opens beside the row on hover or click and shows ›. |
| `Danger` | Paints the text in the `Danger` role. |
| `Id` | Names the row. |

`MenuItem.Separator` is a rule between rows; each read returns a new one. Escape closes the newest open
menu, once per frame.

## Menu bar

`Controls.MenuBar(parent, menus)` shows each top-level item's `Text` as a title, and opens its `Items`
under the title on a click. While a menu is open, moving the pointer onto another title opens that menu
instead. A top-level item with no `Items` is a command: its `Run` runs on a click alone.

```csharp
var bar = Controls.MenuBar(window.Body, MenuItems);
window.Raised += () => _surface.BringToFront();   // see "Keyboard shortcuts" below
```

`MenuBar.Left` holds controls placed before the titles, and `MenuBar.Tools` is a [toolbar](#toolbar) at
the right end. `Open(index)`, `Close()` and `IsOpen` control the menus from code.

## Keyboard shortcuts

Shortcuts run only when your host passes keys on. Call `Menus.HandleKeys` every frame from your key
poll, after `Input.HandleEscape`, `Input.HandleUndo` and a canvas's `PollKeys`:

```csharp
// In your per-frame update.
bool ctrl = UnityEngine.Input.GetKey(KeyCode.LeftControl) || UnityEngine.Input.GetKey(KeyCode.RightControl)
    || UnityEngine.Input.GetKey(KeyCode.LeftCommand) || UnityEngine.Input.GetKey(KeyCode.RightCommand);
bool shift = UnityEngine.Input.GetKey(KeyCode.LeftShift) || UnityEngine.Input.GetKey(KeyCode.RightShift);
bool alt = UnityEngine.Input.GetKey(KeyCode.LeftAlt) || UnityEngine.Input.GetKey(KeyCode.RightAlt);
if (!canvas.PollKeys(UnityEngine.Input.GetKeyDown, UnityEngine.Input.GetKey))
    Menus.HandleKeys(bar.Root, MenuItems, UnityEngine.Input.GetKeyDown, ctrl, shift, alt);
```

`HandleKeys(owner, items, down, ctrlOrCmd, shift, alt)` runs the first enabled item, submenus included,
whose `Shortcut` key went down with exactly the held modifiers, and returns true when it ran one.

- It acts only while `owner`'s surface is the topmost visible window, menu, popup or dialog, so nothing
  runs underneath an open menu, dropdown or dialog.
- It never acts while a text field has focus, a key capture runs or a drag is in progress.
- It never runs Ctrl+Z, Ctrl+Shift+Z or Ctrl+Y, which belong to the undo chord. An **Undo** item may
  still show Ctrl+Z as its shortcut.
- **A window whose menus answer keys must come to the front when pressed**, as in the menu bar example
  (`window.Raised += () => _surface.BringToFront();`). Otherwise a click into it leaves another window in
  front, and the keys go on reaching that window.

## Context menus and popup menus

Any row can open a menu on a right-click. `ControlOptions.ContextMenuItems` is asked at each right-click,
and its items open at the pointer. It takes precedence over `ContextMenu`, the simpler list of names and
actions. The following card offers to reset itself:

```csharp
var look = Controls.Card(page, "Look", o => o.ContextMenuItems = () => new List<MenuItem>
{
    new MenuItem { Text = "Reset this card", Run = ResetLook },
});
```

The same option works on a card, a preview or canvas pane, a tile grid and a toolbar button.

Two calls open a menu from your own code:

- **`Popup.Menu(anchor, items)`** opens the menu under any element, such as a button:

    ```csharp
    Button more = null;
    more = Ui.Btn(row, "More", () => Popup.Menu(more, ProfileMenu(profile)));
    ```

- **`Popup.Context(owner, local, items)`** opens the menu with its top-left corner at `local`, a point in
  `owner`'s own coordinates, such as the position a `Ui.Pointer` handler receives. The menu moves inside
  the panel when it would overflow:

    ```csharp
    Ui.Pointer(thumbnail, (position, button) =>
    {
        if (button == 1) Popup.Context(thumbnail, position, ProfileMenu(profile));
    });
    ```

## Popup cards

`Popup.Open(anchor, build, onClose)` opens a small card of your own under an element, or above it when
there is no room below. `build` fills the card. The popup closes on a click outside it, on Escape, when
its window hides, or when the anchor leaves the panel; `onClose` then runs.

```csharp
Button details = null;
details = Ui.Btn(row, "Details", () => Popup.Open(details, card =>
{
    Ui.Text(card, "Recorded on " + Doc.Date);   // text the host does not know is shown as given
}));
```

The popup takes its anchor's window scale, and sits on the popup layer, above every window.

## Toolbar

`Controls.Toolbar(parent)` is a row of tools over a canvas or a list, placed left to right with
`Sizes.Gap` between them. Its edges are padded as a card pads its rows, so it lines up with the cards
around it at any scale. The following toolbar filters a list, switches its view and offers undo:

```csharp
var tools = Controls.Toolbar(page);
tools.Search(text => Filter = text, "Filter boxes");
tools.Chips(Bind.To(() => Cfg.View, v => Cfg.View = v), new[] { View.List, View.Grid }, v => v.ToString());
tools.Spacer();
tools.UndoRedo();
```

| Tool | What it adds |
|---|---|
| `Search(changed, placeholder)` | A search field with a clear button. |
| `Chips(bind, values, text)` | One segment per value; see `Controls.Chips` below. |
| `Icon(icon, tooltip, click)` | A square button showing a `Background` at `Sizes.Icon`, tinted like text and lit on hover. |
| `Glyph(glyph, tooltip, click)` | A text glyph drawn like the header's ↶ and ↷. |
| `Button(text, click)` | A button in the theme's `Looks.Button`. |
| `Toggle(text, bind, tooltip)` | A button that shows as selected while the bind is true and flips it on a click. |
| `Label(text)` | A `Func<string>` read on every refresh and shown as returned, such as a zoom readout. |
| `UndoRedo()` | The window header's ↶ and ↷, with the same tooltips and enabled state. |
| `Spacer()` | Takes the free width, so what follows sits at the right end. |

The `configure` lambda of `Icon`, `Glyph` and `Button` takes `Id`, `Tooltip`, `TooltipText`,
`EnabledWhen`, `VisibleWhen` and the context menus, as a button row does.

`Toggle` is meant for view switches such as snapping or the grid, and records nothing in the undo
history. `Controls.Chips<T>(parent, bind, values, text)` is one segment per value, with the bound value
selected; `text` names each value with an English key. Chips have no label to name an undo step, so
they record nothing either. A change to the document itself belongs in a labelled row such as `Choice`.

## Confirmation dialogs

`Popup.Confirm(owner, title, body, done, configure)` asks a yes-or-no question in a card on the modal
layer. The card is centred over the window that `owner` sits in (or on the screen when `owner` is null),
behind a catcher that blocks clicks to the window. The following dialog confirms a deletion:

```csharp
Popup.Confirm(window.Root, "Delete this profile?", "The profile and its key bindings are removed.", ok =>
{
    if (ok) Profiles.Remove(profile);
}, o => { o.Ok = "Delete"; o.Danger = true; });
```

- `title`, `body`, `Ok` and `Cancel` are English keys translated by the owner's host. `Ok` and `Cancel`
  default to Facet's own **OK** and **Cancel**.
- **OK** has focus, so Enter confirms. Escape, **Cancel**, a click outside the card, the owner's window
  hiding, or the owner leaving its panel all mean no. The window under the dialog stays open.
- `done` runs exactly once, under a guard, after the card has closed.
- `Danger` paints **OK** in the theme's `DangerButton` look.
- A null `Cancel` shows **OK** alone, as a notice. Escape and a click outside still give `done(false)`.
