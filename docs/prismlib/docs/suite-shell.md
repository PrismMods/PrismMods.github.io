# Suite Menu

`SuiteShell` is the menu that all Prism mods share in appearance. It is one Facet `SettingsWindow` with a rail of categories,
arranged in up to three groups. A category opens a page or a row of tabbed pages. The window has a search box in its title bar,
three sidebar modes, Escape handling and a round trip to the layout editor. It remembers the last page that was open.

![The suite menu of an example mod, with six numbered parts](assets/suite-shell.webp)

1. The title and version from the adapter.
2. The search box.
3. The **Suggest** and **Report** buttons.
4. The rail: the categories, in groups.
5. The tab row: the pages of the open category.
6. The master switch, from `Master` and `MasterLabel`.

A mod supplies the content by subclassing `SuiteAdapter`:

- **The shell** owns the window, the rail, the tab rows, the search box, the sidebar modes, the stored state, Escape and the
  layout round trip. When it is constructed, it applies the [suite look](ui.md#suite-look) to the adapter's host theme once.
- **The adapter** owns the host, the categories and pages, how each page is built, extra search entries, the logo, the scale,
  the opacity, input blocking and the hooks around the layout editor.

## Example: Write a Minimal Adapter

The adapter below produces a menu with one category and one page that holds a single switch:

```csharp
sealed class MyModSuite : SuiteAdapter
{
    public override Facet.Host Host => MyUi.Host;          // the mod's Facet host
    public override string WindowId => "mymod.menu";        // stored geometry key: window.mymod.menu
    public override string Title => "My Mod";
    public override string HomePage => "general";

    public override IList<SuiteCategory> Categories() => new[]
    {
        new SuiteCategory
        {
            Key = "general", Label = "General", Group = 0,      // 0, 1 or 2: the group of the rail it sits in
            Pages = () => new[] { new SuitePage { Key = "general", Label = "General" } },
        },
    };

    public override void BuildPage(VisualElement panel, SuitePage page)
    {
        if (page.Key == "general")
            Facet.Controls.Toggle(panel, "Enabled", Facet.Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v));
    }
}
```

`MyUi.Host` stands for the mod's own Facet host; the [Facet hosts page](/docs/facet/hosts/) explains how to create one.
`Facet.Bind.To(get, set)` connects a control to a setting. The control reads the value with `get` and writes changes with `set`.

## Example: Write an Adapter with Tabs

A category with `Tabs = true` shows its pages as a row of tabs. A page with a `Visible` condition is listed only while it holds:

```csharp
public override IList<SuiteCategory> Categories() => new[]
{
    new SuiteCategory
    {
        Key = "overlay", Label = "Overlay", Group = 0, Tabs = true,
        Pages = () => new[]
        {
            new SuitePage { Key = "overlay.look", Label = "Appearance" },
            new SuitePage { Key = "overlay.position", Label = "Position" },
            new SuitePage { Key = "overlay.debug", Label = "Debug", Visible = () => Cfg.DebugMode },
        },
    },
    new SuiteCategory
    {
        Key = "settings", Label = "Settings", Group = 2,
        Pages = () => new[] { new SuitePage { Key = "settings", Label = "Settings" } },
    },
};
```

`BuildPage` switches on `page.Key` as in the minimal adapter.

## Create, Open and Update the Shell

Construct the shell with the adapter, open it on a page, and call `Tick()` every frame:

```csharp
_menu = new SuiteShell(new MyModSuite());
_menu.Prebuild();                 // optional: builds the window hidden, so the first open is quick

// From the mod's hotkey:
if (_menu.Visible) _menu.Hide(); else _menu.Open();   // Open() returns to the last page; Open("overlay.look") opens that page

// Every frame:
_menu.Tick();
```

- **Categories** are read when the shell is built and on every `Open`, so a category that is added or removed later
  changes the rail. Without tabs, a category opens its first visible page. A search result for the category leads to that page.
- **`Visible`** hides a page from its tab row, or a category from the rail. A category with no visible page is removed. A
  `Visible` condition that throws is logged and treated as `false`.
- **The search box** also finds PrismLib's own settings once a mod has built Prism · Settings.
- **`BuildPage`** can run on a detached panel when the search index reads the page, so it must not assume that the panel is on screen.
- **Words.** Every label of the shell is a stable id with an English fallback, passed through `SuiteAdapter.Key(id, english)`.
  The mod translates these words through its own host.
- **The host** needs its own accent on its theme, and the `HostOptions` `Cursor`, `WheelSpeed` and `Log`. Otherwise the window falls back to Facet's defaults.

## Stored Data

The shell stores these keys through the host's `Read` and `Write`:

| Key | Meaning |
|---|---|
| `menu.page` | The last page that was open. |
| `menu.sidebar` | `1` when the rail is always shown, `2` when it shows icons only. Absent when it can be folded. |
| `menu.compact` | `1` while the rail is folded by its button. |
| `window.<WindowId>` | Facet's stored window geometry. A shell that was built ahead and never shown stores none. |

## Build Pages

Build pages with the shell's frames, so that every mod's menu has the same structure:

| Frame | Purpose |
|---|---|
| `Header` | The header of a page. |
| `FeatureFrame` | A header followed by cards, with a preview in a right column. The preview moves below the cards when the window is narrower than 760 pixels. |
| `ClassicCard` | A card that points to a feature still in the mod's older menu. |
| `LayoutRow` | A row that opens the layout editor. Shown while `CanEditLayout` is `true`. |
| `SettingsCard` | A card of the Settings page, with the shared rows `SidebarRow`, `SmoothRow`, `PrismLinkRow`, `ScrollSpeedRow` and `ClassicMenuRow`. |
| `ScaleRow` | The size slider. It only selects a size; an **Apply** button beside it saves the size and resizes the window. |

The Settings page lists its cards in this order: Menu, Appearance, Animation, Behavior, Language, Maintenance, Experimental
and Credits. The round trip to an older menu belongs to the mod: its `open` action hides the shell and shows the shell again
when the older panel closes.

## Adapter Switches

| Member | Effect |
|---|---|
| `Master`, `MasterLabel` | Places the mod's on/off switch under the rail. With `MasterIcon`, it is a power button, red while the mod is off, and turning the mod off takes a second click within three seconds. Toggling it is not an undo step. |
| `Scale`, `Opacity`, `BlockInput` | Look and input. Call `ApplyLook()` on the shell when one of them changes. |
| `HeaderLogo`, `Logo`, `Title`, `Version`, `Size` | The title bar. `Size` is the initial size, before the suite scale. `Version` shows nothing when `null`. |
| `SidebarButton` | `false` removes the button that folds the rail; the rail then stays open. |
| `BlockRows` | `true` draws every row as a filled block, and a slider as a bar with its name on the bar. `BarTheme` sets the theme whose accent the bars wear. |
| `KeepEscape` | `true` keeps Escape for the adapter, for example while a key is being captured. |
| `CanEditLayout`, `OpenLayoutEditor`, `LayoutEditorShowing`, `ReturnFromLayout`, `OnLeaving`, `OnReturning` | The round trip to the layout editor. The window returns only if it was showing when the trip began. |
| `HubButtons`, `HubCentred`, `HotkeyText` | Used by [`SuiteHub`](#suite-hub). |

Escape steps back once per press: it closes an open sub-page, then clears the search box, then hides the window.

```csharp
public override bool BlockRows { get { return true; } }
public override Facet.Theme BarTheme { get { return _faint; } }   // null: the page's accent
```

An adapter member that the shell reads from `Tick` or on Escape may throw. The exception is logged once and the shell continues.

`SuiteRows.Dress(root)` gives the same look to rows outside the shell's pages; `SuiteRows.DressRow(row, bars)` dresses one row.

## Suite Hub

`SuiteHub` is a small window over a shell, which a mod's hotkey opens. It shows the adapter's `HubButtons()`, each while its
`Visible` condition holds, with its `Icon` before the label. A Settings button follows, and `HotkeyText` appears in the footer.

```csharp
public override IList<SuiteHubButton> HubButtons() => new[]
{
    new SuiteHubButton { Id = "layout", Label = "Edit layout", Click = PrismBridge.EditLayout },
};

// In the mod:
_hub = new SuiteHub(_menu);
if (HotkeyPressed()) _hub.Toggle();
_hub.Tick();   // every frame
```

- A button hides the hub and runs its action. A button with a `Showing` condition returns the hub when what it opened closes.
  The Settings button expands the hub into the shell's window, and the shell's next close shrinks it back.
- **`Toggle()`** serves the hotkey. It closes the hub and the menu, however the menu was opened, and shows the hub only when neither was showing.
- Escape and the Close button hide the hub. A centered hub (`HubCentred`) stays centered when its size changes; a hub the player moved keeps its position.

## Load the Suite Menu Safely

Some installed PrismLib.UI copies predate the suite menu, and only one copy loads per session. A mod must cope with an older copy:

- **A single probe.** One `NoInlining` method touches `typeof(SuiteShell)` in a `try`, caches the result and logs one line on failure.
  Without the shell, the mod keeps its own older menu.

    ```csharp
    private static bool? _hasShell;

    internal static bool HasShell()
    {
        if (_hasShell == null)
        {
            try { _hasShell = ProbeShell(); }
            catch (Exception) { _hasShell = false; MyLog.Info("PrismLib.UI has no suite shell"); }
        }
        return _hasShell.Value;
    }

    [MethodImpl(MethodImplOptions.NoInlining)]
    private static bool ProbeShell() => typeof(SuiteShell) != null;
    ```

- **The adapter** (`class MyModSuite : SuiteAdapter`) is the only class of the mod that derives from a shell type. It is constructed only inside a `NoInlining` helper that runs after the probe succeeds.
- **The rest of the mod** holds the shell as `object`, and calls `NoInlining` helpers whose signatures name only Facet and .NET types. A
  facade member checks the handle for `null` before it calls the helper.
- **A member added to `SuiteAdapter` or `SuiteShell` after their first release** needs its own probe.
- **Check it.** Run `tools/check-bridge.sh` with an older `PrismLib.UI.dll` beside the mod's DLL. Each facade and gate method you list must print `ok`.
- **`Dispose`** the shell, and any `SuiteHub` over it, when the mod shuts down or its master switch turns off. `Dispose` raises no
  `Hidden` event, so nothing attached to a close reopens behind it. Every other way of hiding the shell raises `Hidden`.
- **Release order.** A mod release that uses the shell needs a PrismLib release that contains it first, so that the bootstrap replaces the older copies.
