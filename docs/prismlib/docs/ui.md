# PrismLib.UI

`PrismLib.UI.dll` holds the interface code the Prism mods share. It references Unity, so it is a
separate assembly from `PrismLib.dll`, which depends only on the .NET base library and can load early
and be tested outside the game.

Interface code needs no single instance across mods (two mods each drawing their own toast is correct),
so a mod ships `PrismLib.UI.dll` in its own folder as an ordinary dependency, and calls into it need no
`Available` check. Only one copy loads per session: `PrismBootstrap.SyncUi()` brings every mod folder's
copy up to the newest before any of them loads (see [Install and reference](install.md)).

## Built on Facet

PrismLib.UI stands on [Facet](/docs/facet/), and `Facet.0.2.dll` ships beside it. Windows, controls,
popups, the undo history, navigation and search are Facet's; PrismLib.UI keeps its own public types
(`Surface`, `Window`, `Nav`, `Tabs`, `Popup`, `Widgets`, `History`) and forwards them to Facet, and adds
what is Prism-only. A mod may use either; anything newer, such as the [suite menu](suite-shell.md), names
Facet's types directly.

- Its default Facet host is named `PrismLib`, and wires Facet's log, language, stored geometry and theme
  to PrismLib.UI's own. A settings row is built under a host named `PrismLib/<owner>`, so it translates in
  the owning mod's words.
- Facet's [gotchas](/docs/facet/gotchas/) apply to every Prism window too.

## What it holds

- **Windows on UI Toolkit**: `Surface`, `Window` (drag, resize, scale), `Nav`, `Tabs` and a set of rows
  (toggle, slider, choice, text, colour, keybind).
- **Layers**: each surface belongs to a layer (`Hud`, `Window`, `Popup`, `Modal`, `Tooltip`), so popups
  always draw above windows.
- **Popups**: `Popup.Open` and `Popup.Menu`, anchored menus that close on an outside click or Escape.
- **Escape**: `Ui.HandleEscape` closes the topmost popup or window once per key press, even when
  several mods poll Escape.
- **The input gate**: `InputGate` keeps keys, the scroll wheel and mouse clicks from the game while a Prism
  window is open (below).
- **Shared panels**: `DebugPanel` (logs and fields from every mod), `SettingsPanel` (renders the
  [settings schema](settings.md)), `LayoutEditor` and `FpsCounter`.
- **Fonts** loaded from files, and `FontFix`, which lets OS fonts whose regular weight is not named
  "Regular" load on the Steam Linux runtime.
- **The [suite menu](suite-shell.md)** and the **[update toast](toast.md)**.

## The suite look

Every Prism window wears the suite skin, `Suite`; each mod keeps its own accent. Every theme PrismLib.UI
makes is shaped by it: neutral greys, window corners of 6 and control corners of 3, no lines between
rows, and the accent only on state.

- **`Theme.Default`** wears the skin whole, with the accent a mod pushed in `Tokens.Accent`.
  **`Theme.FromAccent(colour)`** makes a theme in the suite's sizes and looks around another accent.
- A panel builds its window in its constructor, so build it inside your theme's scope,
  `using (Theme.Use(myTheme)) panel = new SettingsPanel(…);`, not by setting `.Theme` afterwards, which
  misses the window's frame.
- A mod with a Facet host of its own dresses that host's theme with `Suite.Wear(theme)`, then sets
  `Role.Accent` and `Role.Focus` (and calls `theme.Notify()` after a later change).

## Words

Text goes through `Words.T`, with English as the key: `Ui.Text`, `Ui.Btn`, row labels and tooltips are
translated for you, so page code never calls it. Add your translator once with
`Words.AddTranslator(Loc.T)`, and set `Words.Language` from your language setting.

**A string is translated only by the table of whoever wrote it.** English keys carry no context: a mod's
"Undo" (remove a patch) once came out in the editor's word for undoing an edit. So a settings row asks only
its own mod's translator, and a mod with no table shows English.

## The input gate

The game reads the keyboard and the wheel straight from `UnityEngine.Input` and its own input layer, so
typing into a search box would place tiles and scrolling a list would zoom the editor. While a visible
surface has `BlocksGameInput` (the default), `InputGate` makes the game's reads come back as "nothing
pressed": keys, the wheel and the scroll axes, the game's mouse-button reads, and the game's own input
entry points. Prism windows keep their clicks and wheel, and typed text is never gated.

PrismLib.UI has no Harmony, so a mod applies the patches with its own. Copy
[`bootstrap/PrismGate.cs`](https://github.com/PrismMods/PrismLib/blob/main/bootstrap/PrismGate.cs) into
your mod unchanged and call it:

```csharp
void Update()
{
    PrismGate.Tick("MyMod", "com.example.mymod");   // installs once per process, whoever comes first
    InputGate.Exempt(() =>
    {
        // Your own UI update and hotkey polls: without Exempt the gate would hide your keys from you too.
        PollMyKeys();
        PrismBridge.Tick();
    });
}

void OnDisable() => PrismGate.Shutdown("MyMod");   // lets another mod's next Tick take over
```

- **A uGUI panel of your own** stays clickable beside an open Prism window with
  `InputGate.AddMouseExemption(() => MyPanel.PointerOver)`.
- **A uGUI menu of your own that should block the game too** holds the same gate:
  `InputGate.Block("MyMod.menu", () => MyMenu.Open)`; `Unblock` removes it.
- **The key that closes a window is still down for the rest of that frame.** The gate stays shut until the
  frame ends, so Escape closing a window does not also pause the game behind it.
- **`anyKeyDown` is not gated**, so the game's "press any key" prompts still see a key.

## Settings rows and key capture

[`bootstrap/PrismSettingRows.cs`](https://github.com/PrismMods/PrismLib/blob/main/bootstrap/PrismSettingRows.cs)
converts the [settings schema](settings.md) into `SettingsPanel` rows (PrismLib.UI does not reference
`PrismLib.dll`) and runs the keybind capture those rows start. Copy it in unchanged, call its `Tick` every
frame you poll Prism input, `Cancel` when your mod switches off, and `Rows` only once PrismLib is
`Available`.

Key capture is polled by the mod, not read from a UI event: Tab, the arrows and Escape are worth binding,
and a panel eats them as navigation.
