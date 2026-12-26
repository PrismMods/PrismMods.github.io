# Theming

A theme decides how every Facet window looks. It holds:

- **Colors by role.** Elements never store a literal color. Each element records the *role* it draws with, and the theme
  maps each role to a color.
- **Sizes** (`Theme.Sizes`): corner radii, line widths, padding, row heights, type sizes and control sizes.
- **Looks** (`Theme.Looks`): for each part of a control, a `Look` that lists the roles for each state (normal, hover,
  pressed, selected and focused).

Each host has its own theme. A host created without one receives its own copy of `Theme.Dark`, so its changes never
affect another mod's windows.

## Give Your Host a Theme

`Theme.FromAccent` derives every role from one accent color, and chooses text colors that stay readable on it:

```csharp
public static readonly Host Host = Host.Create("MyMod", o =>
{
    o.Theme = Theme.FromAccent(new Color(0.20f, 0.65f, 0.55f));
});
```

The optional `tint` argument (default 1) sets how far the panel grays lean toward the accent. 0 is neutral.

## Theme Roles

`Role` lists every color that a theme holds. Read or write one through the indexer, for example `theme[Role.Accent]`.

| Role | Purpose |
|---|---|
| `Panel`, `PanelBorder` | The window body, popups and their border. |
| `TitleBar` | The title bar and footer. |
| `Row` | Input fields, tiles and a hovered rail entry. |
| `RowAlt` | A button's background. |
| `RowHover` | A hovered button, field or tile. |
| `Text`, `TextMuted` | Ordinary text; help lines and notes. |
| `Accent`, `AccentText` | The accent (an on switch, a selected button, a slider thumb) and the text drawn on it. |
| `Danger` | Destructive actions and error text. |
| `Focus` | The keyboard focus ring. |
| `Rail` | The settings window's side rail. |
| `Line` | Hairline rules and separators. |
| `Off` | The track of an off switch or a slider. |
| `Guide` | A canvas's snap guides. |

## Change Colors While Windows Are Open

Colors apply to open windows at once.

- **`SetAccent(color)`** changes `Accent` and `Focus`, and derives `AccentText`. Other roles, sizes and looks stay.
- **`Recolour(accent, tint)`** derives every role again, as `FromAccent` does. Sizes and looks stay.
- **The indexer, then `Notify()`.** A write through the indexer redraws nothing by itself. Call `Notify()` once after
  the last write.

```csharp
// The player picked a new accent: every open window of this host repaints at once.
MyModUi.Host.Theme.SetAccent(Settings.Accent);

// Several roles at once: set them, then notify once.
var theme = MyModUi.Host.Theme;
theme[Role.Panel] = new Color(0.10f, 0.11f, 0.13f);
theme[Role.TitleBar] = new Color(0.08f, 0.09f, 0.10f);
theme.Notify();
```

## Sizes and Looks

Sizes and looks apply when a part is built. Set them before the windows are built, or the change appears on the next
page build. The following theme sets a corner radius, a row height, rules and a card of rows:

```csharp
public static readonly Host Host = Host.Create("MyMod", o =>
{
    o.Theme = new Theme();                                        // a copy of Theme.Dark that can be changed
    o.Theme.Sizes.Radius = 6f;                                    // control corners
    o.Theme.Sizes.RowHeight = 36f;                                // setting rows
    o.Theme.Looks.Rule = new Look { Bg = Role.Line };             // hairline rules
    o.Theme.Looks.Group = new Look { Bg = Role.Row, Border = Role.Line };   // a card of rows
});
```

| Look | Applies to |
|---|---|
| `Looks.Card` | The window shell and popups. |
| `Looks.Group` | A card of rows on a page (`Controls.Card`). |
| `Looks.Stage` | The stage of a preview or a canvas. |
| `Looks.Rule` | Rules between card rows, the rail separators and the line under a tab row. Draws nothing until `Bg` is set. |

`Look` has the presets `Button`, `FlatButton`, `AccentButton`, `DangerButton`, `Row`, `RailItem`, `Field`, `Ring`, `Card`
and `Chrome`. Each read returns a new copy.

The following image shows two themes side by side, each on its own window:

![Two windows with the same rows: the default theme with a blue accent, and a green accent theme](assets/theme-two-windows.webp){ width="684" }

## One Theme for One Window

A surface uses its host's theme unless it is created inside a `Theme.Use` scope:

```csharp
var alert = Theme.FromAccent(new Color(0.85f, 0.25f, 0.25f));
using (Theme.Use(alert))
{
    _alertSurface = new Surface(MyModUi.Host, "MyModAlert", Layer.Window);
    var window = new Window(_alertSurface.Root, "alert", "Check your settings", new Rect(200, 160, 360, 200));
    Ui.Text(window.Body, "Two bindings use the same key.");
}
```

`Surface.Theme` replaces a surface's theme later, and the surface redraws.

## Theme Rules

- **`Theme.Dark` cannot be changed.** It is shared by every mod. Writing a role throws, and writes to its `Sizes` or
  `Looks` have no effect. Give a host its own theme with `new Theme()`, a copy of Dark.
- **Paint.Forget before a literal color.** Facet reapplies roles on hover, focus and re-theme, so a literal color is lost
  unless the element is forgotten first:

    ```csharp
    var button = Ui.Btn(row, "Preview", ShowPreview);   // ShowPreview is your own method
    Paint.Forget(button);
    button.style.color = item.Colour;                   // item is your own object
    ```

- **Read `Theme.Looks` outside per-frame code.** On `Theme.Dark`, each read copies every look.
