# Settings

The **Settings** tab changes the language and the look of Celestine Client, and what its window does when
the game opens. Each change takes effect at once and is kept for the next start. To open the tab, click
**Settings** at the top of the window.

## Interface settings

| Setting | Choices | What it does |
|---|---|---|
| **Language** | **English**, **한국어** | The language of Celestine Client. The first start follows your system's language. |
| **Theme** | **Same as system**, **Light**, **Dark** | Light or dark colours. **Same as system** follows your system's appearance. |
| **App icon** | **Blue**, **Light**, **Dark**, **Monochrome** | The icon of Celestine Client in the Dock (macOS) or the window list (Linux). |
| **Animation** | A slider from **Off** to 400 ms | The speed of the window's movements. The default is 150 ms, or **Off** when your system asks for reduced motion. It also sets the speed of Celestine's in-game menu and loading screen. |
| **Prism effect** | **Crystals**, **Spectrum line**, **Light rays**, **Off** | The picture on the **Home** tab. It shows the PrismMods mods that are on, in their own colours. |
| **Floating** | On or off | With **Crystals**, lets the crystals on the **Home** tab turn and float. Off by default. |
| **On Play** | **Glint**, **Turn and glint**, **Turn**, **Off** | With **Crystals**, what the crystals do when you click **Play**. The default is **Glint**. |

**Floating** and **On Play** appear only when **Prism effect** is **Crystals** and **Animation** is not
**Off**.

## Game settings

| Setting | What it does |
|---|---|
| **Bring the game to the front when it opens** | After **Play**, puts the game window in front of other windows once the game has started. This setting has no effect on Linux, where a new window opens in front anyway. |
| **Hide Celestine Client while the game is open** | Hides the Celestine Client window while you play, and shows it again when the game closes. On Linux, the window is minimized instead. |

Both settings are off by default.

### Example: Hide Celestine Client while you play

1. Click **Settings**.
2. Under **Game**, turn on **Hide Celestine Client while the game is open**.
3. Turn on **Bring the game to the front when it opens**.
4. Click **Home**, then click **Play**.
   The game starts and comes to the front, and the Celestine Client window disappears.
5. Close the game.
   The Celestine Client window returns, showing the **Home** tab.

## Settings in other places

- The settings of the Celestine mod loader are on the **Loader** tab of an instance. See
  [Celestine settings](loaders.md#celestine-settings).
- The command line keeps its own settings, such as the default mod loader and automatic updates. See
  [Command line](cli.md).
