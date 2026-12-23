# Suite menu

`SuiteShell` is the menu that every Prism mod shares in appearance. It is one Facet `SettingsWindow` with a
side rail of categories, arranged in up to three groups separated by rules. Each category opens a page, or a
row of tabbed pages. The window has a search box in its title bar, three sidebar modes, Escape handling, and
a round trip to a layout editor ("Edit layout"), and it remembers the last page that was open.

A mod supplies the content by subclassing `SuiteAdapter`. The work is divided as follows:

- **The shell owns the frame:** the window, the rail, the tab rows, the search box, the sidebar modes, the
  stored state, Escape and the layout round trip. When it is constructed, it applies the
  [suite look](ui.md#suite-look) to the theme of the adapter's host once.
- **The adapter owns the content:** its Facet host, its categories and pages, how each page is built, extra
  search entries, the logo, the scale, the opacity, input blocking, and the hooks around "Edit layout".

## Example: Write a minimal adapter

The following adapter produces a menu with one category and one page containing a single switch:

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

`MyUi.Host` stands for the mod's own Facet host; Facet's [Hosts](/docs/facet/hosts/) page explains how to
create one. `Facet.Bind.To(get, set)` connects the switch to the mod's setting: the switch reads the value
with `get` and writes changes with `set`.

## Example: Write an adapter with tabs

A real menu usually has several categories. In the following example, the "Overlay" category shows its
pages as a row of tabs, and the "Settings" category sits in the rail's last group:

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

public override void BuildPage(VisualElement panel, SuitePage page)
{
    switch (page.Key)
    {
        case "overlay.look":
            Facet.Controls.Slider(panel, "Opacity", Facet.Bind.To(() => Cfg.Opacity, v => Cfg.Opacity = v),
                o => { o.Min = 0f; o.Max = 1f; o.Step = 0.05f; });
            break;
        case "overlay.position":
            Facet.Controls.Choice(panel, "Corner", Facet.Bind.To(() => Cfg.Corner, v => Cfg.Corner = v),
                o => o.Items = new[] { "Top left", "Top right", "Bottom left", "Bottom right" });
            break;
        // ...
    }
}
```

The "Debug" tab is listed only while `Cfg.DebugMode` is true, through its `Visible` condition.

## Create, open and update the shell

Construct the shell with the adapter, open it on a page, and call `Tick()` every frame:

```csharp
_menu = new SuiteShell(new MyModSuite());
_menu.Prebuild();                 // optional: builds the window ahead of time, hidden, so the first open is quick

// From the mod's hotkey:
if (_menu.Visible) _menu.Hide(); else _menu.Open();   // Open() returns to the last page; Open("overlay.look") opens that page

// Every frame:
_menu.Tick();
```

- **Categories** are read when the shell is built and on every `Open`, so a category added or removed later
  joins the same rail. With `Tabs = true`, a category's pages form a tab row. Without tabs, a category opens
  its first visible page, and a search result that matches the category leads to that page.
- **`Visible`** hides a page from its tab row (and as a navigation target) or a category from the rail. A
  category with no visible page is removed from the rail. A `Visible` condition that throws is logged and
  treated as false.
- **`BuildPage`** is also called on a detached panel when the search index reads the page, so it must not
  assume that the panel is on screen.
- **Words.** Every label of the shell is a stable id with an English fallback. It is passed through
  `SuiteAdapter.Key(id, english)` and translated by the mod's own host. These words belong to the mod, never
  to PrismLib.UI.
- **The host** needs more than `Translate`, `Language`, `Read` and `Write`: give it its own accent on its
  theme, `HostOptions.Cursor`, `HostOptions.WheelSpeed` and `HostOptions.Log`, or the window falls back to
  Facet's defaults for them.

## Data the shell stores

The shell stores the following keys through the host's `Read` and `Write`:

| Key | Meaning |
|---|---|
| `menu.page` | The last page that was open. |
| `menu.sidebar` | `1` when the rail is always shown, `2` when it shows icons only; absent when it can be folded. |
| `menu.compact` | `1` while the rail is folded by its button. |
| `window.<WindowId>` | Facet's stored window geometry. |

A shell that was built ahead of time and never shown stores no window rectangle.

## Build pages

Build pages with the shell's frames, so that every mod's menu has the same structure:

- **`Header`** is a page's header. **`FeatureFrame`** is a header followed by cards, with a preview in a right
  column that moves below the cards when the window is narrower than 760 pixels. **`ClassicCard`** is the
  card that points to a feature still found in the mod's older menu. **`LayoutRow`** is shown while the
  adapter's `CanEditLayout` is true. The round trip to an older menu belongs to the mod: its `open` action
  hides the shell and shows the shell again when the older panel closes.
- **The Settings page** uses `SettingsCard` and the shared rows `SidebarRow`, `SmoothRow`, `PrismLinkRow`,
  `ScrollSpeedRow` (20 to 300 pixels) and `ClassicMenuRow`. Its cards appear in this order:
    1. Menu: the hotkey, "show at startup" and "block input";
    2. Appearance: the accent, the scale, the opacity and the sidebar;
    3. Animation: smooth scrolling and the link to the Prism animation duration;
    4. Behaviour: the scroll speed;
    5. Language;
    6. Maintenance;
    7. Experimental, and the link to the older menu;
    8. Credits.
- **`ScaleRow`** is the menu's size slider. It only selects a size; an "Apply" button beside it saves the
  size and resizes the window.

## Adapter switches

- **`Master`** (with `MasterLabel`) places the mod's on/off switch under the rail. With a `MasterIcon`, it is
  shown as a power button instead, red while the mod is off. Toggling it is not recorded as an undo step.
- **`ApplyLook()`** on the shell reads `Scale`, `Opacity` and `BlockInput` again. Call it when one of them
  changes.
- **The title bar** shows `HeaderLogo` (the mod's mark without a background; `Logo` when `HeaderLogo` is not
  overridden), the title, and `Version` (nothing when it is `null`). `Size` is the window's initial size,
  before the suite's scale is applied. Setting `SidebarButton` to false removes the button that folds the
  rail, which then always stays open.
- **`BlockRows`** set to true draws every row of a card as a filled, rounded block, and a slider as a bar
  that fills its whole block with the name on the bar and the number as plain text at the end. Card titles
  lose their rule. `SuiteRows.Dress(root)` does the same for rows outside the shell's pages.
  `BarTheme` names the theme whose accent the bars wear, for example a theme with a fainter accent; left
  null, the bars wear the page's accent. `SuiteRows.DressRow(row, bars)` gives one row outside the pages the
  same theme.

  ```csharp
  public override bool BlockRows { get { return true; } }
  public override Facet.Theme BarTheme { get { return _faint; } }   // null: the page's accent
  ```
- **Escape** steps back once for each press: it closes an open sub-page, then clears the search box, then
  hides the window. `KeepEscape` set to true keeps the key for the adapter, for example while a key is
  being captured.
- **Edit layout.** `OnLeaving`, `OpenLayoutEditor`, `LayoutEditorShowing`, `ReturnFromLayout` and
  `OnReturning` surround the trip to the layout editor. `EditLayout(open, showing)` makes the same trip to
  another editor. The window returns only if it was showing when the trip began.
- An adapter member that the shell reads from `Tick` or on Escape (`LayoutEditorShowing`, `KeepEscape`,
  `ReturnFromLayout`, `OnReturning`) may throw: the exception is logged once and the shell continues.

For example, an adapter that offers a master switch and the layout editor overrides these members:

```csharp
public override Facet.Bind<bool> Master => Facet.Bind.To(() => Cfg.Enabled, v => Cfg.Enabled = v);
public override string MasterLabel => "My Mod";
public override bool CanEditLayout => Cfg.Enabled;
public override void OpenLayoutEditor() => PrismBridge.EditLayout();   // see the layout editor page
```

## Suite hub

`SuiteHub` is a small window over a shell that a mod's hotkey opens. It shows the adapter's `HubButtons()`
(each while its `Visible` condition holds, with its `Icon` before the label), followed by a Settings button,
under the menu's own header, with `HotkeyText` shown in the footer.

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

- Clicking a button hides the hub and runs the button's action. If the button has a `Showing` condition,
  the hub returns once what it opened has closed. The Settings button expands the window into the shell's
  window, and the shell's next close shrinks it back to the hub.
- **`Toggle()`** is meant for the hotkey. It closes the hub and the menu however the menu was opened, ending
  any trip, and shows the hub only when neither was showing. While an editor is open, it only ends the trip:
  nothing returns when the editor closes, and the next press shows the hub.
- Escape and the Close button hide the hub. A hub that is centred stays centred when its size changes; a hub
  the player moved keeps its position. `HubCentred` centres it each time it is shown.

## Load the suite menu safely

The suite menu is newer than some PrismLib.UI copies that players still have installed, and only one copy
loads per session. A mod must therefore cope with an older copy:

- **A single probe.** One `NoInlining` method touches `typeof(SuiteShell)` inside a `try`, caches the
  result, and logs one line when it fails ("PrismLib.UI has no suite shell": an older copy that another mod
  loaded first). Everything else depends on that result; without the shell, the mod keeps its own older
  menu.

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

- **The adapter** (`class MyModSuite : SuiteAdapter`) is the only class of the mod that derives from a shell
  type, or has a field or signature that names one. It is constructed only inside a `NoInlining` build helper
  that runs after the probe has succeeded.
- **The rest of the mod** holds the shell as `object` and calls `NoInlining` helpers whose signatures name
  only Facet and .NET types. A facade member checks the handle for `null` itself before it calls the helper,
  because a `NoInlining` method that names `SuiteShell` is compiled in full, including its null check, before
  it runs.
- **A member added to `SuiteAdapter` or `SuiteShell` after their first release** needs its own probe.
- **Check it.** Run `tools/check-bridge.sh` with an older `PrismLib.UI.dll` copied beside the mod's DLL. It
  compiles the facade and gate methods you list against a copy that has no shell, and each must print `ok`.
  Run it again whenever a facade member is added.
- **`Dispose`** the shell (and any `SuiteHub` over it) when the mod shuts down or its master switch turns
  off, and build a new one when the mod is switched on again. `Dispose` raises no `Hidden` event, so nothing
  that the mod attaches to a close (its hub, an older menu) reopens behind it. Every other way of hiding the
  shell raises `Hidden`.
- **Releasing.** A mod release that uses the shell requires a PrismLib release that contains it first, so
  that the bootstrap replaces older copies beside other mods.
