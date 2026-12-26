# Settings Window

`SettingsWindow.Open` builds a window with a side rail of pages, a search box in its title bar and the content of the
selected page. Each page is a `NavItem`: a title and a function that builds the page's rows.

## Open a Settings Window

In this example, `MyModUi.Host` is the host from [Use It from a Mod](quickstart.md#1-create-a-host), and the `Build…`
methods are your own functions that add rows to a page:

```csharp
static SettingsWindow _settings;

static void ToggleSettings()
{
    if (_settings != null) { _settings.Surface.Visible = !_settings.Surface.Visible; return; }
    _settings = SettingsWindow.Open(MyModUi.Host, "settings", "My Mod", new List<NavItem>
    {
        NavItem.Heading("General",
            new NavItem("Overlay", BuildOverlayPage),
            new NavItem("Keys", BuildKeysPage)),
        NavItem.Heading("Advanced",
            new NavItem("Logging", BuildLoggingPage)),
    }, o => o.RailWidth = 180f);
}

// In your per-frame update:
if (_settings != null && _settings.Surface.Visible) _settings.Tick();
```

- `Tick()` must run every frame while the window is shown. It places the window on its first layout and rebuilds the
  open page when the page's `Revision` changes.
- `NavItem.Heading(title, children)` is a group heading. Its pages are always visible, with nothing to expand.
- `Dispose()` disposes the window's surface, for example when your mod unloads.

A page's build function runs on every visit to the page, so a page never shows a value that changed while it was hidden.

![A settings window titled My Mod with a rail of pages, with four numbered parts](assets/settings-window-main.webp)

1. The search box, which filters the rail and searches the rows.
2. A group, from `NavItem.Heading`.
3. The open page, from `NavItem`.
4. The content of the page.

## Window Options

`SettingsWindowOptions` has these settings:

| Option | Default | Purpose |
|---|---|---|
| `Search` | `true` | Shows a search box that filters the rows of every page. |
| `Icon` | none | A `Background` drawn at the start of the title bar. |
| `CompactRail` | `false` | Starts the rail as a strip of icons. |
| `RailWidth` | 200 | Width of the open rail, in pixels. |
| `Initial` | none | The first rect, in panel points, when the window id has no stored rect. |
| `InitialFraction` | 0.8 × 0.8 | When `Initial` is not set: the share of the panel's width and height that a first open takes, centered. |

### Initial Window Position

A window whose id has a stored rect opens there, and `Window.HasStoredGeometry` is true. Otherwise the window is
placed once, on the first layout while its surface is visible, at the first of these that is set:

1. the `Window.Rect` set before that layout;
2. `Initial`;
3. `InitialFraction` of the panel, centered.

Each position is clamped to the panel.

## Pages

### Icons, Visibility and Owners

A `NavItem` has more than a title and a build function:

```csharp
var logging = new NavItem("Logging", BuildLoggingPage)
{
    Tooltip = "Where the mod writes its log",
    Icon = Background.FromTexture2D(LogIcon),   // drawn left of the title
    VisibleWhen = () => Cfg.DeveloperMode,      // hidden from the rail and from search while false
    Owner = "MyMod",                            // Nav.RemoveOwner("MyMod") removes the page
};
```

`VisibleWhen` is asked whenever the rail is built. Call `Nav.Rebuild()` after its condition changes.

### Asynchronous Page Content

A page that shows data arriving after it is built, such as a downloaded list, sets `Revision`. `Tick` polls it while the
page is open, and rebuilds the page when the number changes:

```csharp
new NavItem("Downloads", BuildDownloadsPage) { Revision = () => Downloads.Version }
```

Increase `Downloads.Version` each time the list changes.

### Sub-Pages

`Controls.SubPage(parent, label, build)` adds a row with an arrow. The arrow opens a page that slides in from the right.
`Controls.ToggleSubPage` is the same, with a switch on the row.

```csharp
Controls.SubPage(page, "Colours per judgement", sub =>
{
    Controls.Colour(sub, "Perfect", Bind.To(() => Cfg.PerfectColour, v => Cfg.PerfectColour = v));
    Controls.Colour(sub, "Early", Bind.To(() => Cfg.EarlyColour, v => Cfg.EarlyColour = v));
});
```

Enter or Space on the row opens the sub-page. Its back link takes the focus, and going back returns the focus to the row.

`Nav.Push(title, build)` and `Nav.Pop()` do the same from code. `Nav.Back()` closes an open sub-page and returns true, or
returns false when none is open. Use it so that Escape steps back before it closes the window:

```csharp
window.Surface.EscapeHandler = () =>
{
    if (!window.Nav.Back()) window.Surface.Visible = false;
    return true;
};
```

### Search Results for Other Content

`Nav.AddSearchSource` adds results for content that Facet did not build, such as the pages of an older menu. Choosing a
result runs its `Open` action:

```csharp
_settings.Nav.AddSearchSource(() => new[]
{
    new SearchIndex.Entry { Label = "Hit sounds", Where = "Classic menu", Open = () => ClassicMenu.Open("sounds") },
});
```

`Label` and `Where` are English keys, translated by the host. `NavItem.OnHit` runs when a search result lands on a page.

### Keyboard Navigation

Tab and the arrow keys move through the rail entries and the search results, and Enter opens the focused one. To move from
the search box to the results with the Down key, and to open the first result with Enter, connect the box once:

```csharp
_settings.Nav.SearchKeys(_settings.Window.Search);
```

## Parts

For anything the options do not cover, `SettingsWindow` exposes:

- `Surface`: `Visible`, `EscapeHandler`, the `Hidden` event and `Refresh()`.
- `Window`: the frame, with `Rect`, `Raised` and `CloseRequested`.
- `Nav`: `Go`, `Push`, `Pop`, `Rebuild`, `Filter`, `AddSearchSource`, `SearchKeys`, `Compact` and `Inset`.

`Window` and `Nav` are null when the surface could not be created. The host's log reports this.
