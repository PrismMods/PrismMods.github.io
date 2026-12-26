# PrismLib.UI

`PrismLib.UI.dll` holds the interface code that the Prism mods share. It references Unity, so it is a separate assembly from
`PrismLib.dll`. Each mod ships it in its own folder and calls it directly. Only one copy loads per session, so
`PrismBootstrap.SyncUi()` runs first; see [Call the Bootstrap](install.md#call-the-bootstrap).

## Built on Facet

PrismLib.UI is built on [Facet](/docs/facet/), which ships as `Facet.0.2.dll` beside it. Facet provides the windows,
controls, popups, undo history, navigation and search. PrismLib.UI keeps its own public types (`Surface`, `Window`, `Nav`,
`Tabs`, `Popup`, `Widgets`, `History`), which forward to Facet, and a mod may use either set. The [suite menu](suite-shell.md)
uses Facet types directly. Facet's [common pitfalls](/docs/facet/gotchas/) apply to every Prism window.

## Package Contents

| Area | Contents |
|---|---|
| Windows | `Surface`, `Window` (drag, resize and scale), `Nav`, `Tabs` and the rows: toggle, slider, choice, text, color and key binding. |
| Layers | `Layer` values `Hud`, `Window`, `Popup`, `Modal` and `Tooltip`. Popups always draw above windows. |
| Popups | `Popup.Open` and `Popup.Menu` show anchored menus, which close on a click outside them or on Escape. |
| Escape | `Ui.HandleEscape` closes the topmost popup or window once per key press, even when several mods poll Escape. |
| Input | `InputGate` and `MacKeys`; see [Input Gate](#input-gate) and [Read Alt Chords on a Mac](keys.md#read-alt-chords-on-a-mac). |
| Shared panels | `DebugPanel`, `SettingsPanel`, `LayoutEditor` and `FpsCounter`. |
| Fonts | Fonts loaded from files. `FontFix` lets operating-system fonts load on the Steam Linux runtime when their regular weight is not named "Regular". |
| Mod features | The [suite menu](suite-shell.md), the [update toast](toast.md) and the [reel pages](#reel-pages). |

## Suite Look

Every Prism window uses the suite skin, `Suite`, and each mod keeps its own accent color. Neutral grays, window corners
with a radius of 6, control corners with a radius of 3, no lines between rows. The accent shows only state.

- **`Theme.Default`** uses the skin with the accent in `Tokens.Accent`.
- **`Theme.FromAccent(color)`** creates a theme with the suite's sizes and looks around another accent.
- A panel builds its window in its constructor. Create it inside the theme's scope; setting `Theme` afterwards misses the window frame:

    ```csharp
    var myTheme = Theme.FromAccent(new Color(0.08f, 0.64f, 0.55f));
    SettingsPanel panel;
    using (Theme.Use(myTheme))
        panel = new SettingsPanel("My Mod · Settings", Rows);
    ```

- A mod with its own Facet host applies the skin with `Suite.Wear(theme)`, then sets `Role.Accent` and `Role.Focus`.

## Translate Text with Words

Text passes through `Words.T`, with the English text as the key. `Ui.Text`, `Ui.Btn`, row labels and tooltips are translated
automatically. Register the mod's translator once, and set the language:

```csharp
// Returns the translation, or null when the mod's table has none.
Words.AddTranslator(english => MyLoc.Lookup(english));

// "ko" selects Korean; any other value, or null, selects English.
Words.Language = () => MySettings.Instance.language;
```

A string is translated only by the table of the mod that wrote it. English keys carry no context, so a word such as "Undo"
in one mod must not pick up the translation of another mod's "Undo". A settings row therefore consults only its own mod's
translator, and a mod without a table shows English.

## Input Gate

The game reads the keyboard and the mouse wheel from `UnityEngine.Input` and its own input layer. While a visible surface has
`BlocksGameInput` set (the default), `InputGate` makes those reads return "nothing pressed": keys, the wheel, the scroll axes,
the game's mouse-button reads and the game's input entry points. Prism windows keep their clicks and their wheel, and typed text
is never gated.

Each mod applies the gate's patches with its own Harmony instance. Copy [`bootstrap/PrismGate.cs`](https://github.com/PrismMods/PrismLib/blob/main/bootstrap/PrismGate.cs)
into the mod unchanged, and call it from the mod's update:

```csharp
void Update()
{
    // Installs the patches once per process, by whichever mod calls first.
    PrismGate.Tick("MyMod", "com.example.mymod");

    // Without Exempt, the gate would hide the mod's own keys from the mod too.
    InputGate.Exempt(() =>
    {
        PollMyKeys();
        PrismBridge.Tick();
    });
}

void OnDisable() => PrismGate.Shutdown("MyMod");   // lets another mod's next Tick take over the patches
```

- **A uGUI panel of your own** stays clickable beside an open Prism window when you register it: `InputGate.AddMouseExemption(() => MyPanel.PointerOver)`.
- **A uGUI menu that should also keep input from the game** holds the gate: `InputGate.Block("MyMod.menu", () => MyMenu.Open)`, removed with `InputGate.Unblock("MyMod.menu")`.
- The key that closes a window stays held for the rest of that frame, so Escape does not also pause the game behind the window.
- `anyKeyDown` is not gated, so the game's "press any key" prompts still respond.

## Extra Window Sizes

The game's Resolution setting lists only the full-screen modes of the display, and a MacBook has no 16:9 mode among them.
`WindowSizes` adds the sizes of the player's **Extra window sizes** setting to that list, and the **Aspect ratio** setting
narrows it to one shape. The game still previews, applies and saves the size.

`PrismGate.cs` installs these patches with the gate's. A mod with its own installer makes two calls instead:

```csharp
// Installs the patches once per process; Patch is the mod's method that applies one patch with Harmony.
WindowSizes.EnsureInstalled("MyMod", Patch);

// When the mod switches off, so that another mod can take over the patches.
WindowSizes.Uninstalled("MyMod");
```

- Sizes are in pixels. On a Retina display, `2560x1440` is a window of 1280 by 720 points.
- Only sizes that fit are added. A window must fit the screen without the menu bar, the Dock and its title bar; in full screen, the size must fit the display.
- A size that the game already lists is not repeated. Text that is not a size is ignored. The size in use always stays listed.

The mod copies the two settings every frame; see [Apply Settings Every Frame](settings.md#apply-settings-every-frame).

## Loading Screen

On macOS, `LoadBar` shows the Prism logo and a progress bar while the game stands still during a level load. The bar moves while
the game is stuck, and fills over the time the same load took last time.

`PrismGate.cs` installs the loading patches with the gate's. A mod that loads something ahead of the game can use the same screen:

- **`LoadBar.Show(level)`** shows it before the game's own call.
- **`LoadBar.Hold`** keeps it up while `true`.
- **`LoadBar.Status(text)`** shows a line under the bar, such as a count of loaded files.

The mod copies the two switches every frame; see [Apply Settings Every Frame](settings.md#apply-settings-every-frame).

## Settings Rows and Key Capture

[`bootstrap/PrismSettingRows.cs`](https://github.com/PrismMods/PrismLib/blob/main/bootstrap/PrismSettingRows.cs) converts
the [settings schema](settings.md) into `SettingsPanel` rows and runs the key capture that those rows start. Copy it into the mod
unchanged, together with `PrismShortcut.cs`. Call its `Tick()` every frame in which the mod polls Prism input, `Cancel()` when
the mod switches off, and read `Rows()` only once PrismLib is `Available`:

```csharp
[MethodImpl(MethodImplOptions.NoInlining)]
private static void BuildSettingsWindow()
{
    _settings = new SettingsPanel("Prism · Settings", PrismLib.Bootstrap.PrismSettingRows.Rows);
}
```

Key capture is polled by the mod, because a panel consumes Tab, the arrow keys and Escape for navigation.

## Reel Pages

`ReelStage` plays full-window animated pages, one `ReelSection` each. A page is a function of its own time. A mod subclasses `ReelSection`:

```csharp
sealed class TitlePage : ReelSection
{
    public override float Length => 2f;                 // seconds until everything is at rest
    protected override void Create() { /* add elements under Root */ }
    protected override void Arrange(float width, float view) { /* place the elements at rest */ }
    public override void Pose(float t) { /* the page as it is t seconds in */ }
}

// In the window setup:
_stage = new ReelStage(root, new ReelSection[] { new TitlePage() });

// Once a frame while the page shows:
_stage.Tick();
```

- **`Replay()`** starts again from the first page. **`Jump(page, time)`** goes to a page at a time in its animation.
- **`Still`** shows every page at its end state. **`ReelSection.Hold`** is the seconds before the player may leave a page.
- **`ReelKit`** holds the drawing helpers.
