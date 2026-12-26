# Menus, Toolbar and Dialogs

Editor windows share one menu model. A list of `MenuItem` objects fills a menu bar, opens as a context or popup
menu, and answers keyboard shortcuts. This page also covers the toolbar, popup cards and confirmation dialogs.

In the examples, `canvas` is a [canvas](canvas.md), `_surface` and `window` are your window's `Surface` and
`Window`, and `SaveLayout` and `Profiles` stand for your mod's own code.

## Menu Items

The following list builds a **File** menu and an **Edit** menu for a layout editor:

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
        new MenuItem { Text = "Show grid", Checked = () => canvas.ShowGrid,
                       Run = () => canvas.ShowGrid = !canvas.ShowGrid },
    } },
};
```

| Member | Purpose |
|---|---|
| `Text` | An English key, translated by the host of the element that opens the menu. |
| `TextOf` | A `Func<string>` read on each opening, shown as returned. It takes precedence over `Text`. |
| `Shortcut` | A key such as `"Ctrl+Shift+C"`, `"Delete"`, `"["` or `"Ctrl+0"`. Cmd counts as Ctrl. The row shows it at the right, as ⌘⇧⌥ and the key on a Mac. |
| `Enabled` | Read on each opening. A disabled row is faded and does not run. |
| `Checked` | Read on each opening. A menu with any `Checked` item reserves a column for the check mark. |
| `Run` | The action. Picking a row closes the open menus, then runs `Run`. |
| `Items` | Makes the row a submenu, which opens beside the row. |
| `Danger` | Paints the text in the `Danger` role. |
| `Id` | Names the row. |

`MenuItem.Separator` is a rule between rows.

## Menu Bar

![A menu bar with the Edit menu open, which shows two items with shortcuts, a rule and a checked item](assets/menu-bar-edit.webp){ width="520" }

`Controls.MenuBar(parent, menus)` shows each top-level item's `Text` as a title. A click opens its `Items`. While a
menu is open, moving the pointer onto another title opens that menu. A top-level item without `Items` is a command
that runs on a click.

```csharp
var bar = Controls.MenuBar(window.Body, MenuItems);
window.Raised += () => _surface.BringToFront();   // see Keyboard shortcuts below
```

`Left` holds controls placed before the titles, and `Tools` is a [toolbar](#toolbar) at the right end. `Open(index)`,
`Close()` and `IsOpen` control the menus from code.

## Keyboard Shortcuts

`Menus.HandleKeys(owner, items, down, ctrlOrCmd, shift, alt)` runs the first enabled item, submenus included, whose
`Shortcut` key went down with exactly the held modifiers. It returns true when it ran an item. Call it each frame,
after the canvas's `PollKeys` (the order is in the [Quickstart](quickstart.md)):

```csharp
bool ctrl = UnityEngine.Input.GetKey(KeyCode.LeftControl) || UnityEngine.Input.GetKey(KeyCode.RightControl)
    || UnityEngine.Input.GetKey(KeyCode.LeftCommand) || UnityEngine.Input.GetKey(KeyCode.RightCommand);
bool shift = UnityEngine.Input.GetKey(KeyCode.LeftShift) || UnityEngine.Input.GetKey(KeyCode.RightShift);
bool alt = UnityEngine.Input.GetKey(KeyCode.LeftAlt) || UnityEngine.Input.GetKey(KeyCode.RightAlt);
if (!canvas.PollKeys(UnityEngine.Input.GetKeyDown, UnityEngine.Input.GetKey))
    Menus.HandleKeys(bar.Root, MenuItems, UnityEngine.Input.GetKeyDown, ctrl, shift, alt);
```

- Shortcuts run only while the owner's window is the topmost one, so no item runs under an open menu or dialog.
- Shortcuts never run while a text field has focus, a key capture runs, or a drag is in progress.
- Ctrl+Z, Ctrl+Shift+Z and Ctrl+Y belong to undo and never run an item. An **Undo** item may still show Ctrl+Z.
- A window whose menus answer keys must come to the front when pressed, as the menu bar example does.
  Otherwise a click into the window leaves another window in front.

## Context Menus and Popup Menus

`ControlOptions.ContextMenuItems` is asked on each right-click, and its items open at the pointer. It takes
precedence over `ContextMenu`, the simpler list of names and actions.

```csharp
var look = Controls.Card(page, "Look", o => o.ContextMenuItems = () => new List<MenuItem>
{
    new MenuItem { Text = "Reset this card", Run = ResetLook },
});
```

Two calls open a menu from code:

- **`Popup.Menu(anchor, items)`** opens the menu under an element, such as a button.

    ```csharp
    Button more = null;
    more = Ui.Btn(row, "More", () => Popup.Menu(more, ProfileMenu(profile)));
    ```

- **`Popup.Context(owner, local, items)`** opens the menu with its top-left corner at `local`, a point in `owner`'s
  coordinates, such as the position that a `Ui.Pointer` handler receives. The menu moves inside the panel when it
  would overflow.

    ```csharp
    Ui.Pointer(thumbnail, (position, button) =>
    {
        if (button == 1) Popup.Context(thumbnail, position, ProfileMenu(profile));
    });
    ```

## Popup Cards

`Popup.Open(anchor, build, onClose)` opens a card of your own under an element, or above it when there is no room
below. The popup closes on a click outside it, on Escape, when its window hides, or when the anchor leaves the
panel. `onClose` then runs.

```csharp
Button details = null;
details = Ui.Btn(row, "Details", () => Popup.Open(details, card =>
{
    Ui.Text(card, "Recorded on " + Doc.Date);
}));
```

## Toolbar

`Controls.Toolbar(parent)` is a row of tools over a canvas or a list, placed left to right with `Sizes.Gap`
between them.

```csharp
var tools = Controls.Toolbar(page);
tools.Search(text => Filter = text, "Filter boxes");
tools.Chips(Bind.To(() => Cfg.View, v => Cfg.View = v), new[] { View.List, View.Grid }, v => v.ToString());
tools.Spacer();
tools.UndoRedo();
```

| Tool | Purpose |
|---|---|
| `Search(changed, placeholder)` | A search field with a clear button. |
| `Chips(bind, values, text)` | One segment per value, with the bound value selected. `Controls.Chips<T>` is the same control outside a toolbar. |
| `Icon(icon, tooltip, click)` | A square button that shows a `Background`. |
| `Glyph(glyph, tooltip, click)` | A text glyph button, drawn like the header's ↶ and ↷. |
| `Button(text, click)` | A button in the theme's button look. |
| `Toggle(text, bind, tooltip)` | A button that shows as selected while the bind is true, and flips it on a click. |
| `Label(text)` | A `Func<string>` read on each refresh, such as a zoom readout. |
| `UndoRedo()` | The window header's ↶ and ↷. |
| `Spacer()` | Takes the free width, so what follows sits at the right end. |

`Toggle` and `Chips` record nothing in the undo history. A change to the document belongs in a labelled row, such as
`Choice`.

## Confirmation Dialogs

`Popup.Confirm(owner, title, body, done, configure)` asks a yes-or-no question in a card over the window that
`owner` sits in. The following dialog confirms a deletion:

```csharp
Popup.Confirm(window.Root, "Delete this profile?", "The profile and its key bindings are removed.", ok =>
{
    if (ok) Profiles.Remove(profile);
}, o => { o.Ok = "Delete"; o.Danger = true; });
```

- `ConfirmOptions` has `Ok` (default `"OK"`), `Cancel` (default `"Cancel"`) and `Danger`, which paints **OK** in the
  danger look. A null `Cancel` shows **OK** alone, as a notice.
- **OK** has focus, so Enter confirms. Escape, **Cancel**, a click outside the card, or the owner's window hiding
  call `done(false)`. `done` runs once, after the card has closed.
