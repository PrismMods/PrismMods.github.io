# Settings window

`SettingsWindow.Open` builds a complete settings window in one call: a window with a side rail of pages,
a search box in its title bar, and the content of the selected page. Use it when your mod has more
settings than fit comfortably on one page. Each page is a `NavItem`, a title and a function that builds
the page's rows.

## Open a settings window

The following code opens a window with two groups of pages and keeps it ticking while it is visible.
In the examples on this page, `MyModUi.Host` is your mod's host, and `BuildOverlayPage` and the other
`Build…` methods are your own functions that add rows to a page:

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

- **`id`** (`"settings"`) is the key under which the window's position is stored, as for a `Window`.
- **`title`** is shown in the title bar, translated through the host.
- **`pages`** is the list of `NavItem`s for the rail. `NavItem.Heading(title, children)` is a group: a
  heading whose pages are always visible, with nothing to expand. Groups keep a long rail organised
  without hiding anything from the player.
- **`Tick()`** must run every frame while the window is shown. It places the window on its first layout
  and rebuilds the open page when that page's `Revision` changes (see below).
- **`Dispose()`** disposes the window's surface, for example when your mod unloads.

A page's build function is called on every visit to the page. Build the page fresh each time rather than
caching it, so that a page never shows a value that changed while it was hidden.

## Window options

`SettingsWindowOptions` has the following settings:

| Option | Default | What it does |
|---|---|---|
| `Search` | true | Shows a search box in the title bar that filters every page's rows. Its placeholder is the key `"Search"`, translated by the host, else Facet's own word. |
| `Icon` | none | A `Background` drawn at the start of the title bar. |
| `CompactRail` | false | Starts the rail as a strip of icons (`Nav.Compact`). |
| `RailWidth` | 200 | The open rail's width in pixels. |
| `Initial` | none | The first rect when the id has no stored one, in panel points. |
| `InitialFraction` | 0.8 × 0.8 | When `Initial` is not set: the share of the panel's width and height that a first open takes, centred. |

### Where the window opens

A window whose id has a stored rect, from earlier in the session or from the host's `Read` of
`window.<id>`, opens there, and `Window.HasStoredGeometry` is true. Otherwise the window is placed once,
on the first layout of its surface while the surface is visible:

1. at a `Window.Rect` set before that layout, if any (for example, a rect carried over from another
   key);
2. otherwise at `Initial`, if it is set;
3. otherwise at `InitialFraction` of the panel, centred.

Each position is clamped to the panel. Until that first placement the rect is stored nowhere, so a window
built in advance and never shown leaves no stored rect behind.

## Window pages

### Icons, visibility and owners

A `NavItem` has more than a title and a build function:

```csharp
var logging = new NavItem("Logging", BuildLoggingPage)
{
    Tooltip = "Where the mod writes its log",
    Icon = Background.FromTexture2D(LogIcon),  // drawn left of the title, tinted like it
    VisibleWhen = () => Cfg.DeveloperMode,    // hidden from the rail and from search while false
    Owner = "MyMod",                          // Nav.RemoveOwner("MyMod") removes it
};
```

`VisibleWhen` is asked whenever the rail is built; call `Nav.Rebuild()` after the condition changes.

### Pages whose content arrives later

A page that shows data arriving after it is built, such as a downloaded list or a folder scan, can set
`Revision`. The window's `Tick` polls it while the page is open and rebuilds the page when the number
changes:

```csharp
new NavItem("Downloads", BuildDownloadsPage) { Revision = () => Downloads.Version }
```

Increase `Downloads.Version` each time the list changes.

### Pages behind a row

`Controls.SubPage(parent, label, build)` adds a row with an arrow that opens a page of its own, which
slides in from the right in place of the current page. `Controls.ToggleSubPage` is the same with a switch on the row:

```csharp
Controls.SubPage(page, "Colours per judgement", sub =>
{
    Controls.Colour(sub, "Perfect", Bind.To(() => Cfg.PerfectColour, v => Cfg.PerfectColour = v));
    Controls.Colour(sub, "Early", Bind.To(() => Cfg.EarlyColour, v => Cfg.EarlyColour = v));
});
```

`Nav.Push(title, build)` and `Nav.Pop()` do the same from code. `Nav.Back()` closes the open sub-page and
returns true, or returns false when no sub-page is open. Use it to make one key step back before it closes
the window:

```csharp
window.Surface.EscapeHandler = () =>
{
    if (!window.Nav.Back()) window.Surface.Visible = false;
    return true;
};
```

A sub-page row takes the keyboard focus with Tab and opens with Enter. The page it opens puts the focus on
its back link, and closing the page from the keyboard returns the focus to the row.

### Search results for your own content

Search covers every row on every page. `Nav.AddSearchSource` adds results for things Facet did not build,
for example the pages of a mod's older menu. Choosing such a result runs its `Open`:

```csharp
_settings.Nav.AddSearchSource(() => new[]
{
    new SearchIndex.Entry { Label = "Hit sounds", Where = "Classic menu", Open = () => ClassicMenu.Open("sounds") },
});
```

`Label` and `Where` are English keys, translated by the host. The source is asked again each time the
search index is rebuilt. `NavItem.OnHit` runs when a search result lands on that page.

## Window parts

`SettingsWindow` exposes its parts for anything the options do not cover:

- **`Surface`**: `Visible`, `EscapeHandler`, the `Hidden` event and `Refresh()`.
- **`Window`**: the frame, its `Rect`, `Raised` and `CloseRequested` events.
- **`Nav`**: `Go`, `Push`, `Pop`, `Rebuild`, `Filter`, `AddSearchSource`, `Compact` and `Inset`.

`Window` and `Nav` are null when the surface could not be created (its `Root` is null); the host's log
reports this. `Nav.Inset` is where the content pane starts: the open rail's width and its 7-pixel
handle, the handle alone with the rail shut, or the icon strip when compact.

The window raises itself when pressed, through a `Window.Raised` handler of Facet's own. Your own
handlers can be added beside it with `+=`.
