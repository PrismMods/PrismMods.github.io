# Update toast

`Toast` is the small card a mod shows when an update is available, downloading or installed. It draws the
card itself (layout, position, animation, hover, the close button, a progress bar) and remembers what the
player dismissed. The mod supplies the content as plain values, so an update check running on a worker
thread never touches a Unity object.

```csharp
_toast = new Toast("Sapphire");              // its canvas is named "SapphireUpdateToastCanvas"
_toast.Theme.Accent = MyTheme.Accent;        // theme values can change at run time
_toast.Set(new ToastContent {                // null hides the card; call it every tick
    Key = "avail:" + tag,                    // dismissing one key does not suppress another
    Title = "Update available: " + tag,
    Hint = "Click to update",
    AutoHide = true,                         // closes after 5 seconds; leave it off while work is in flight
    OnClick = () => UpdateService.Install(),
});
_toast.Tick();
```

- **`ToastContent`**: `Key`, `Title`, `Hint`, `Progress` (0 to 1 draws a progress bar; below 0 none),
  `AutoHide`, `Width` (380 by default) and `OnClick`.
- **`ToastTheme`**: `Background`, `BackgroundHover`, `Border`, `Text`, `TextMuted`, `Accent`,
  `CloseHover`, and the TextMesh Pro `Font` (null: TextMesh Pro's default). It starts in the suite's
  colours.
- **`Dispose()`** removes the card and its canvas.

## Several mods, one corner

`ToastStack` keeps toasts from different mods from overlapping. Each mod names its toast canvas
`<Mod>UpdateToastCanvas` and its card `UpdateToast`; cards are measured in screen pixels, so canvases with
different scalers stack correctly. Quartz follows the same convention.

That convention is also why the toast stays on uGUI rather than UI Toolkit: a UI Toolkit panel has no
`Canvas`, so a ported toast would be invisible to the other mods' scan, and the cards would overlap again.
