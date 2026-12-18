# Suite menu

`SuiteShell` is the Prism suite's menu: one Facet `SettingsWindow` whose rail holds three ruled groups
of categories, whose categories open a page or a tab row of pages, with search in the title bar, three
sidebar modes, the last page remembered, Escape, and a round trip to a layout editor ("Edit layout").
A mod drives it through a `SuiteAdapter` subclass.

- **The shell owns the frame:** the window, rail, tab rows, search box, sidebar modes, stored state,
  Escape and the layout round trip. It dresses the adapter host's theme in the
  [suite look](ui.md#the-suite-look) once, when it is constructed.
- **The adapter owns the content:** its Facet host, its categories and pages, how each page builds,
  extra search rows, the logo, scale, opacity, input blocking, and the hooks around Edit layout.

## An adapter

```csharp
sealed class MyModSuite : SuiteAdapter
{
    public override Facet.Host Host => MyUi.Host;
    public override string WindowId => "mymod.menu";        // geometry key: window.mymod.menu
    public override string Title => "My Mod";
    public override string HomePage => "general";

    public override IList<SuiteCategory> Categories() => new[]
    {
        new SuiteCategory
        {
            Key = "general", Label = "General", Group = 0,      // 0, 1 or 2: a ruled group of the rail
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

Build it with `new SuiteShell(new MyModSuite())`, then `Open(page)` or `Hide()` it and call `Tick()` every
frame. `Prebuild()` builds it ahead, hidden, so the first open is quick.

- **Categories** are asked at build and on every `Open`, so one added or removed later joins the same
  rail. `Tabs = true` makes a category's pages a tab row; without tabs, a category is its first visible
  page, and a search hit on the category reaches that page.
- **`Visible`** hides a page from its tab row (and as a `Go` target) or a category from the rail; a
  category with no visible page is off the rail. A `Visible` that throws is logged and counts as false.
- **`BuildPage`** is also called on a detached panel, when the search index reads the page.
- **Words.** Every shell label is a stable id with an English fallback, passed through
  `SuiteAdapter.Key(id, english)` and translated by the mod's own host. These words are the mod's, never
  PrismLib.UI's.
- **The host** wants more than `Translate`, `Language`, `Read` and `Write`: its own accent on its theme,
  `HostOptions.Cursor`, `HostOptions.WheelSpeed` and `HostOptions.Log`, or the window falls back to
  Facet's defaults for them.

## What the shell stores

Through the host's `Read` and `Write`: `menu.page` (the last page), `menu.sidebar` (`1` always shown,
`2` icons only, absent: can be folded), `menu.compact` (`1` while folded by the rail's button) and Facet's
`window.<WindowId>`. A shell built ahead and never shown stores no rect.

## Pages

Build pages with the shell's frames, so every mod's menu looks the same:

- **`Header`**, a page's header; **`FeatureFrame`**, a header and cards, with a preview in a right column
  that stacks below 760 px; **`ClassicCard`**, the "still in the classic menu" card; **`LayoutRow`**, shown
  while the adapter's `CanEditLayout` is true. The round trip to a classic menu is the mod's: its `open`
  hides the shell and brings it back when the classic panel closes.
- **The Settings page** uses `SettingsCard` and the shared rows `SidebarRow`, `SmoothRow`, `PrismLinkRow`,
  `ScrollSpeedRow` (20-300 px) and `ClassicMenuRow`. Cards go in this order:
    1. Menu: hotkey, show at startup, block input;
    2. Appearance: accent, scale, opacity, Sidebar;
    3. Animation: Smooth Scrolling and the Prism link (Animation duration);
    4. Behaviour: scroll speed;
    5. Language;
    6. Maintenance;
    7. Experimental and the classic-menu link;
    8. Credits.
- **`ScaleRow`** is the menu's size slider: it only picks a size, and an "Apply" button beside it writes it
  and resizes the window.

## The adapter's switches

- **`Master`** (with `MasterLabel`) pins the mod's on/off switch under the rail; with a `MasterIcon` it is
  a power button instead, red while off. It is no undo step.
- **`ApplyLook()`** re-reads `Scale`, `Opacity` and `BlockInput`: call it when one of them changes.
- **The title bar** shows `HeaderLogo` (the mod's mark without a background; `Logo` when not overridden),
  the title and `Version` (none when null). `Size` is the window's first size, before the suite's scale.
  `SidebarButton` false removes the button that folds the rail, which then always stays open.
- **Edit layout.** `OnLeaving`, `OpenLayoutEditor`, `LayoutEditorShowing`, `ReturnFromLayout` and
  `OnReturning` wrap the trip; `EditLayout(open, showing)` makes the same trip for another editor. The
  window comes back only if it was showing when the trip began.
- An adapter member the shell reads from `Tick` or Escape (`LayoutEditorShowing`, `KeepEscape`,
  `ReturnFromLayout`, `OnReturning`) may throw: it is logged once and the shell carries on.

## The hub

`SuiteHub`, over a shell, is the small window a mod's hotkey opens: the adapter's `HubButtons()`, each
shown while its `Visible`, with its `Icon` before the label, then a Settings button, under the menu's own
header, with `HotkeyText` named in the footer.

- A button's click hides the hub and runs it; with `Showing`, the hub comes back once what it opened
  closes (call `hub.Tick()` each frame). Settings grows the window into the shell's, and the shell's next
  close shrinks it back to the hub.
- **`Toggle()`** is the hotkey: it closes the hub and the menu however the menu was opened, ending any
  trip, and shows the hub only when neither was showing. While an editor is up it only ends the trip:
  nothing comes back when the editor closes, and the next press shows the hub.
- Escape and Close hide it. A hub left centred stays centred when its size changes; one the player moved
  keeps its place. `HubCentred` centres it each time it shows.

## Loading it safely

The suite menu is newer than some PrismLib.UI copies still installed, and only one copy loads per
session. A mod must cope with an older one:

- **The door.** One NoInlining probe touches `typeof(SuiteShell)` inside a `try`, caches the answer, and
  logs one line when it fails ("PrismLib.UI has no suite shell": an older copy another mod loaded first).
  Everything else is gated on it; without the shell the mod keeps its own older menu.
- **The adapter** (`class MyModSuite : SuiteAdapter`) is the only class of the mod that derives from, or
  has a field or signature naming, a shell type, and it is constructed only inside a NoInlining build
  helper reached after the probe.
- **The rest of the mod** holds the shell as `object` and calls NoInlining helpers whose signatures name
  only Facet and .NET types. A facade member checks the handle for null itself and then calls the helper,
  because a NoInlining method that names `SuiteShell` is compiled whole, null check and all, before it
  runs.
- **A member added to `SuiteAdapter` or `SuiteShell` after their first release** needs its own probe.
- **Check it:** `tools/check-bridge.sh`, with an older `PrismLib.UI.dll` copied beside the mod's DLL,
  compiles the facade and gate methods you list against a copy that has no shell; each must print `ok`.
  Run it again whenever a facade member is added.
- **`Dispose`** the shell (and a `SuiteHub` over it) when the mod shuts down or its master switch goes off,
  and build a new one when it comes back. `Dispose` raises no `Hidden`, so nothing the mod hangs on a close
  (its hub, a classic menu) reopens behind it. Every other hide raises `Hidden`.
- **Releasing.** A release of a mod that uses the shell needs a PrismLib release carrying it first, so the
  bootstrap replaces older copies beside other mods.
