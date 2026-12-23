# PrismLib.UI

`PrismLib.UI.dll` contains the interface code that the Prism mods share. It references Unity, so it is a
separate assembly from `PrismLib.dll`, which depends only on the .NET base library so that it can load
early and be tested outside the game.

Interface code does not need a single instance across mods: when two mods each draw their own update notice,
both notices are correct. A mod therefore ships `PrismLib.UI.dll` in its own folder as an ordinary
dependency, and its calls into the assembly need no `Available` check. Only one copy loads per session, so
`PrismBootstrap.SyncUi()` first brings every mod folder's copy up to the newest one present (see
[Install and reference](install.md)).

## Built on Facet

PrismLib.UI is built on [Facet](/docs/facet/), and `Facet.0.2.dll` ships beside it. Windows, controls,
popups, the undo history, navigation and search are provided by Facet. PrismLib.UI keeps its own public
types (`Surface`, `Window`, `Nav`, `Tabs`, `Popup`, `Widgets`, `History`), which forward to Facet, and adds
what is specific to the Prism mods. A mod may use either set of types; newer features, such as the
[suite menu](suite-shell.md), use Facet's types directly.

- PrismLib.UI's default Facet host is named `PrismLib`. It connects Facet's log, language, stored window
  geometry and theme to PrismLib.UI's own. A settings row is built under a host named `PrismLib/<owner>`,
  so that it is translated with the owning mod's words.
- Facet's [common pitfalls](/docs/facet/gotchas/) apply to every Prism window as well.

## Package contents

- **Windows on UI Toolkit:** `Surface`, `Window` (drag, resize and scale), `Nav`, `Tabs`, and a set of rows
  (toggle, slider, choice, text, colour and key binding).
- **Layers:** each surface belongs to a layer (`Hud`, `Window`, `Popup`, `Modal` or `Tooltip`), so popups
  always draw above windows.
- **Popups:** `Popup.Open` and `Popup.Menu` show anchored menus that close on a click outside them or on
  Escape.
- **Escape:** `Ui.HandleEscape` closes the topmost popup or window once per key press, even when several
  mods poll the Escape key.
- **The input gate:** `InputGate` keeps keys, the scroll wheel and mouse clicks away from the game while a
  Prism window is open ([described below](#input-gate)).
- **Shared panels:** `DebugPanel` (the logs and fields of every mod), `SettingsPanel` (which draws the
  [settings schema](settings.md)), `LayoutEditor` and `FpsCounter`.
- **Fonts** loaded from files, and `FontFix`, which allows operating-system fonts whose regular weight is
  not named "Regular" to load on the Steam Linux runtime.
- **The [suite menu](suite-shell.md)** and the **[update toast](toast.md)**.

## Suite look

Every Prism window uses the suite skin, `Suite`, while each mod keeps its own accent colour. Every theme
that PrismLib.UI creates follows the skin: neutral greys, window corners with a radius of 6 and control
corners with a radius of 3, no lines between rows, and the accent used only to show state.

- **`Theme.Default`** uses the skin in full, with the accent colour that a mod placed in `Tokens.Accent`.
- **`Theme.FromAccent(colour)`** creates a theme with the suite's sizes and looks around a different accent.
- A panel builds its window in its constructor, so create it inside your theme's scope rather than setting
  its `Theme` property afterwards, which would miss the window frame:

    ```csharp
    var myTheme = Theme.FromAccent(new Color(0.08f, 0.64f, 0.55f));
    SettingsPanel panel;
    using (Theme.Use(myTheme))
        panel = new SettingsPanel("My Mod · Settings", Rows);
    ```

- A mod with a Facet host of its own applies the skin to that host's theme with `Suite.Wear(theme)`, then
  sets `Role.Accent` and `Role.Focus`, and calls `theme.Notify()` after any later change.

## Translate text with `Words`

Text is passed through `Words.T`, with the English text as the key. `Ui.Text`, `Ui.Btn`, row labels and
tooltips are translated automatically, so page code never calls `Words.T` itself. Register your mod's
translator once, and tell PrismLib.UI which language is in use:

```csharp
// Returns the translation, or null when the mod's table has none.
Words.AddTranslator(english => MyLoc.Lookup(english));

// "ko" selects Korean; any other value, or null, selects English.
Words.Language = () => MySettings.Instance.language;
```

**A string is translated only by the table of the mod that wrote it.** English keys carry no context: one
mod's "Undo" (removing a patch) was once shown with the level editor's word for undoing an edit. For this
reason a settings row consults only its own mod's translator, and a mod without a table shows English.

## Input gate

The game reads the keyboard and the mouse wheel directly from `UnityEngine.Input` and from its own input
layer. Without a gate, typing into a search box would place tiles, and scrolling a list would zoom the
editor. While a visible surface has `BlocksGameInput` set (the default), `InputGate` makes the game's reads
return "nothing pressed": keys, the wheel and the scroll axes, the game's mouse-button reads, and the game's
own input entry points. Prism windows keep their clicks and their wheel, and typed text is never gated.

PrismLib.UI has no Harmony of its own, so each mod applies the gate's patches with its own Harmony instance.
Copy [`bootstrap/PrismGate.cs`](https://github.com/PrismMods/PrismLib/blob/main/bootstrap/PrismGate.cs) into
your mod unchanged, and call it from the mod's update:

```csharp
void Update()
{
    // Installs the patches once per process, by whichever mod calls first.
    PrismGate.Tick("MyMod", "com.example.mymod");

    // The mod's own hotkey polls and UI update. Without Exempt, the gate would hide the keys from the mod too.
    InputGate.Exempt(() =>
    {
        PollMyKeys();
        PrismBridge.Tick();
    });
}

void OnDisable() => PrismGate.Shutdown("MyMod");   // lets another mod's next Tick take over the patches
```

- **A uGUI panel of your own** remains clickable beside an open Prism window when you register it:
  `InputGate.AddMouseExemption(() => MyPanel.PointerOver)`.
- **A uGUI menu of your own that should also keep input from the game** holds the same gate:
  `InputGate.Block("MyMod.menu", () => MyMenu.Open)`. `InputGate.Unblock("MyMod.menu")` removes it.
- **The key that closes a window is still held down for the rest of that frame.** The gate stays closed
  until the frame ends, so pressing Escape to close a window does not also pause the game behind it.
- **`anyKeyDown` is not gated**, so the game's "press any key" prompts still respond.

## Extra window sizes

The game's Resolution setting lists only the full-screen modes of the display, and a MacBook has no 16:9 mode
among them. `WindowSizes` adds the sizes of the player's **Extra window sizes** setting to that list, so that
a recording can fill a 16:9 video frame, and the **Aspect ratio** setting narrows the list to one shape. The
game itself still previews, applies and saves the size.

`PrismGate.cs`, described under [Input gate](#input-gate), installs these patches together with the gate's,
so a mod that calls `PrismGate.Tick` needs only to
[copy the settings every frame](settings.md#apply-settings-every-frame). A mod with its own installer makes
two calls instead:

```csharp
// Installs the patches once per process; Patch is the mod's own method, which applies one patch with Harmony.
WindowSizes.EnsureInstalled("MyMod", Patch);

// When the mod switches off, so that another mod can take over the patches.
WindowSizes.Uninstalled("MyMod");
```

- **Sizes are in pixels.** On a Retina display, `2560x1440` is a window of 1280 by 720 points.
- **Only sizes that fit are added.** A window must fit the screen without the menu bar, the Dock and its own
  title bar; in full screen, the size must fit the display.
- **A size that the game already lists is not repeated**, and text that is not a size is ignored.
- **The size in use always stays listed**, even when its shape does not match the aspect ratio.

## Settings rows and key capture

[`bootstrap/PrismSettingRows.cs`](https://github.com/PrismMods/PrismLib/blob/main/bootstrap/PrismSettingRows.cs)
converts the [settings schema](settings.md) into `SettingsPanel` rows, because PrismLib.UI does not reference
`PrismLib.dll`, and it runs the key-binding capture that those rows start. Copy it into your mod unchanged and
call it as follows:

- **`Tick()`** every frame in which you poll Prism input;
- **`Cancel()`** when your mod switches off;
- **`Rows()`** only once PrismLib is `Available`.

For example, the mod that hosts Prism · Settings builds the panel over every mod's rows:

```csharp
[MethodImpl(MethodImplOptions.NoInlining)]
private static void BuildSettingsWindow()
{
    _settings = new SettingsPanel("Prism · Settings", PrismLib.Bootstrap.PrismSettingRows.Rows);
}
```

Key capture is polled by the mod rather than read from a UI event, because Tab, the arrow keys and Escape
are worth binding, and a panel consumes them for navigation.
