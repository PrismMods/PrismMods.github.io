# Theming

A **theme** decides how every Facet window looks. It holds three things:

- **Colours by role.** Facet never paints an element with a literal colour. Each element records the
  *role* it draws with (panel, text, accent and so on), and the theme maps each role to a colour.
- **Sizes** (`Theme.Sizes`): corner radii, line widths, padding, row heights, type sizes and control sizes.
- **Looks** (`Theme.Looks`): for each part of a control, a `Look`, which is a recipe of roles for each
  state (normal, hover, pressed, selected, focused).

Every host has its own theme. When a host is created without one, it receives its own copy of
`Theme.Dark`, so changes to it never affect another mod's windows.

## Give your host a theme

In the examples on this page, `MyModUi.Host` is your mod's host (see [Use it from a mod](quickstart.md)),
and `Settings`, `ShowPreview` and `item` stand for your mod's own code.

The quickest theme is derived from one accent colour. `Theme.FromAccent` derives every role from it: the
panel greys lean slightly toward the accent, and the text that sits on the accent is chosen to stay
readable. Pass the theme to the host when you create it:

```csharp
public static readonly Host Host = Host.Create("MyMod", o =>
{
    o.Theme = Theme.FromAccent(new Color(0.20f, 0.65f, 0.55f));
});
```

`FromAccent` takes an optional second argument, `tint` (default 1). At 0 the panel greys are neutral; at
1 they lean toward the accent.

## Theme roles

`Role` lists every colour a theme holds. Read or write one through the theme's indexer, for example
`theme[Role.Accent]`.

| Role | Used for |
|---|---|
| `Panel`, `PanelBorder` | The window body and popups, and their border. |
| `TitleBar` | The title bar and footer. |
| `Row` | Input fields and tiles, and a hovered rail entry. |
| `RowAlt` | A button's background. |
| `RowHover` | A hovered button, field or tile. |
| `Text`, `TextMuted` | Ordinary text, and secondary text such as help lines and notes. |
| `Accent`, `AccentText` | The accent (a switch that is on, a selected button, a slider's thumb), and text drawn on it. |
| `Danger` | Destructive actions and error text. |
| `Focus` | The keyboard focus ring. |
| `Rail` | The settings window's side rail. |
| `Line` | Hairline rules and separators. |
| `Off` | A switch's track while it is off, and a slider's track. |
| `Guide` | A canvas's snap guides. |

## Change colours while windows are open

Colours apply to open windows immediately. A theme offers three ways to change them:

- **`SetAccent(colour)`** changes only the accent. `Accent` and `Focus` take the colour, and `AccentText`
  becomes the text colour that reads on it. Every other role, and the sizes and looks, stay as they are,
  so a skin keeps its panel colours and radius.
- **`Recolour(accent)`** derives every role again from a new accent, as `FromAccent` does, and keeps the
  sizes and looks.
- **The indexer, then `Notify()`.** Setting a role through the indexer does not redraw anything by
  itself; call `Notify()` once after the last change.

The following code follows an accent colour setting, and gives the panel a custom colour:

```csharp
// The player picked a new accent: every open window of this host repaints at once.
MyModUi.Host.Theme.SetAccent(Settings.Accent);

// Several roles at once: set them, then notify once.
var theme = MyModUi.Host.Theme;
theme[Role.Panel] = new Color(0.10f, 0.11f, 0.13f);
theme[Role.TitleBar] = new Color(0.08f, 0.09f, 0.10f);
theme.Notify();
```

## Sizes and looks

Sizes and looks apply when a part is built, not to windows that are already open. Set them before you
build your windows; a change made later shows the next time a page is built. The following theme has
rounder corners, taller rows, visible rules between rows, and cards of rows on a fill of their own:

```csharp
o.Theme = Theme.FromAccent(new Color(0.20f, 0.65f, 0.55f));
o.Theme.Sizes.Radius = 6f;                                     // control corners
o.Theme.Sizes.RowHeight = 36f;                                 // setting rows
o.Theme.Looks.Rule = new Look { Bg = Role.Line };              // draw the hairline rules
o.Theme.Looks.Group = new Look { Bg = Role.Row, Border = Role.Line };   // a card of rows
```

Three looks set the surfaces of a page:

- `Looks.Card` is the window shell and popups.
- `Looks.Group` is a card of rows on a page (`Controls.Card`).
- `Looks.Stage` is the stage of a preview or a canvas.

`Looks.Rule` is invisible by default, because Facet 0.1 drew no rules. Give it a colour (its `Bg`), as in
the example, and every rule takes that colour: a card's header and rows, the rule between groups in the
side rail, and the line under a tab row.

`Look` has the presets `Look.Button`, `Look.FlatButton`, `Look.AccentButton`, `Look.DangerButton`,
`Look.Row`, `Look.RailItem`, `Look.Field`, `Look.Ring`, `Look.Card` and `Look.Chrome`. Each read of a
preset returns a fresh copy, so you can change the copy without affecting anything else.

## One theme for one window

A surface wears its host's theme unless it was created inside a `Theme.Use` scope. Use a scope to give
one window a different theme, for example a warning dialog in red:

```csharp
var alert = Theme.FromAccent(new Color(0.85f, 0.25f, 0.25f));
using (Theme.Use(alert))
{
    _alertSurface = new Surface(MyModUi.Host, "MyModAlert", Layer.Window);
    var window = new Window(_alertSurface.Root, "alert", "Check your settings", new Rect(200, 160, 360, 200));
    Ui.Text(window.Body, "Two bindings use the same key.");
}
```

A surface's theme can also be replaced later through `Surface.Theme`; everything already built on it
redraws in the new colours.

## Theme rules

- **`Theme.Dark` is shared by every mod and cannot be changed.** Writing a role on it throws an
  exception, and its `Sizes` and `Looks` return a fresh copy on each read, so writing to them changes
  nothing. Give your host its own theme (`new Theme()` is a copy of Dark that you can change).
- **A literal colour on a Facet element does not stay.** Facet applies the element's roles again on
  hover, focus and re-theme. Call `Paint.Forget(element)` before you set a colour of your own:

    ```csharp
    var button = Ui.Btn(row, "Preview", ShowPreview);
    Paint.Forget(button);                 // the button no longer follows the theme
    button.style.color = item.Colour;
    ```

- **Keep reads of `Theme.Looks` off per-frame code.** On `Theme.Dark` each read copies every look.
