# Update toast

`Toast` is the small card a mod shows in a corner of the screen when an update is available, downloading or
installed. The toast draws the card itself (its layout, position, animation, hover state, close button and
progress bar) and remembers which messages the player has dismissed. The mod supplies the content as plain
values, so an update check that runs on a worker thread never needs to touch a Unity object.

## Show a message

Create one `Toast` per mod, describe the message that should be on screen with `Set`, and call `Tick` every
frame:

```csharp
_toast = new Toast("MyMod");                  // its canvas is named "MyModUpdateToastCanvas"
_toast.Theme.Accent = MyTheme.Accent;         // theme values may change while the game runs

// In the mod's update, every frame:
_toast.Set(new ToastContent {
    Key = "avail:" + tag,                     // dismissing one key does not hide a message with another key
    Title = "Update available: " + tag,
    Hint = "Click to update",
    AutoHide = true,                          // closes after 5 seconds, unless the pointer is over it
    OnClick = () => UpdateService.Install(),
});
_toast.Tick();
```

`Set` describes the message that should be visible now; passing `null` hides the card. It is safe to call
every frame: the card is shown anew only when the key changes, and while it is visible its text and
progress follow the latest content.

## Example: Follow an update through its stages

The key identifies one message. Because each stage of an update uses its own key, the player can dismiss
"update available" and still see "update installed" later. The following method chooses the message from
the state of the mod's own update service and is called every frame:

```csharp
void ShowUpdateState()
{
    var u = UpdateService.State;   // the mod's own record, written by its worker thread
    ToastContent c = null;

    if (u.Available && !u.Downloading)
        c = new ToastContent { Key = "avail:" + u.Tag, Title = "Update available: " + u.Tag,
                               Hint = "Click to update", AutoHide = true, OnClick = UpdateService.Install };
    else if (u.Downloading)
        c = new ToastContent { Key = "dl:" + u.Tag, Title = "Downloading " + u.Tag,
                               Progress = u.Fraction };   // 0 to 1 draws a progress bar
    else if (u.Installed)
        c = new ToastContent { Key = "done:" + u.Tag, Title = "Installed " + u.Tag,
                               Hint = "Restart the game to use it", AutoHide = true };

    _toast.Set(c);
    _toast.Tick();
}
```

`AutoHide` stays off while the download is in progress, so the card does not close while work is still
running.

## Toast reference

- **`ToastContent`**: `Key`, `Title`, `Hint`, `Progress` (from 0 to 1 draws a progress bar; any negative
  value, the default, draws none), `AutoHide`, `Width` (380 by default) and `OnClick`.
- **`ToastTheme`**: `Background`, `BackgroundHover`, `Border`, `Text`, `TextMuted`, `Accent`, `CloseHover`,
  and the TextMesh Pro `Font` (`null` uses TextMesh Pro's default font). A new theme starts in the suite's
  colours. Pass one to the constructor, `new Toast("MyMod", theme)`, or change the toast's `Theme`.
- **`Dispose()`** removes the card and its canvas.

## Stack toasts from several mods

`ToastStack` keeps the toasts of different mods from overlapping. Each mod names its toast canvas
`<Mod>UpdateToastCanvas` and its card `UpdateToast`. The cards are measured in screen pixels, so canvases
with different scalers stack correctly. Quartz follows the same convention.

The same convention is the reason the toast still uses uGUI rather than UI Toolkit. A UI Toolkit panel has
no `Canvas`, so a toast ported to UI Toolkit would be invisible to the other mods' search for toast
canvases, and the cards would overlap again.
