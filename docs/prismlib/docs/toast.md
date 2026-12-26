# Update Toast

`Toast` is the card that a mod shows in a corner of the screen when an update is available, downloading or installed. The
toast draws the card and remembers which messages the player has dismissed. The mod passes the content as plain values, so a
worker thread can update it without touching a Unity object.

![A toast with the title Update available: 1.2.0, the hint Click to update and a close button](assets/update-toast.webp){ width="380" }

## Show a Message

Create one `Toast` per mod, describe the message on screen with `Set`, and call `Tick` every frame:

```csharp
_toast = new Toast("MyMod");                  // its canvas is named "MyModUpdateToastCanvas"
_toast.Theme.Accent = MyTheme.Accent;         // theme values may change while the game runs

// In the mod's update, every frame:
_toast.Set(new ToastContent {
    Key = "avail:" + tag,                     // dismissing one key does not hide a message with another key
    Title = "Update available: " + tag,
    Hint = "Click to update",
    AutoHide = true,
    OnClick = () => UpdateService.Install(),
});
_toast.Tick();
```

`Set` describes the message that should be visible now. Passing `null` hides the card. Call `Set` every frame if you
need to: the card appears again only when the key changes, and while it is visible, its text and progress follow the latest content.

## Example: Follow an Update Through Its Stages

Each stage of an update uses its own key, so the player can dismiss "update available" and still see "update installed" later.
This method chooses the message from the mod's own update state and runs every frame:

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

The download card has no `AutoHide`, so it stays while the work runs.

## Toast Reference

**`ToastContent`**

| Field | Default | Meaning |
|---|---|---|
| `Key` | none | Identifies the message. A new key shows the card again. |
| `Title` | none | The first line. |
| `Hint` | none | The second line. |
| `Progress` | `-1` | A value from 0 to 1 draws a progress bar. A negative value draws none. |
| `AutoHide` | `false` | Closes the card after 5 seconds. |
| `Width` | `380` | The width of the card. |
| `OnClick` | none | Runs when the card is clicked. |

**`ToastTheme`** has the colors `Background`, `BackgroundHover`, `Border`, `Text`, `TextMuted`, `Accent` and `CloseHover`, and
`Font`, which `null` replaces with TextMesh Pro's default font. A new theme uses the suite's colors. Pass a theme to the
constructor, `new Toast("MyMod", theme)`; `Theme` is read-only on the toast, so change the theme's fields instead.

**`Dispose()`** removes the card and its canvas.

## Update a Mod from Its GitHub Releases

`ModUpdate` updates a mod that has no update service of its own. Once per session, it compares the installed version with the
releases of `PrismMods/<mod>` on GitHub. When a newer one exists, it shows the toast. When the player clicks the toast, it
downloads the zip, checks it, replaces the mod's files and offers a restart.

```csharp
// Unity Mod Manager: the zip holds the mod's folder
_update = new ModUpdate("MyMod", version, "MyMod", modFolder, "MyMod/", Log);
// MelonLoader: the zip holds the folders of the game
_update = new ModUpdate("MyMod", version, "ML-MyMod", gameFolder, "", Log);

_update.Tick();      // every frame, on the main thread
_update.Dispose();   // at shutdown
```

| Parameter | Meaning |
|---|---|
| `mod` | The mod's name, which is also the name of its repository. |
| `version` | The installed version. |
| `asset` | The zip's name without the version. `MyMod.zip` and `MyMod-1.2.0.zip` both match. |
| `into` | The folder the files are copied to. |
| `top` | The folder in the zip whose contents are copied to `into`. |
| `log` | An `Action<string>` that receives the messages. |

- A release is used only when GitHub lists a SHA-256 digest for its zip, and the download must match it.
- A version with a suffix, such as `1.2.0-b1`, is offered only to players who already have such a version.
- **`Auto`** set to `true` installs a newer version without a click; it is used from the next start of the game, and the toast only reports that it was installed.
- Without a connection, nothing is shown. The reason is written to the log.

## Stack Toasts from Several Mods

`ToastStack` keeps the toasts of different mods from overlapping. Each mod names its canvas `<Mod>UpdateToastCanvas` and its
card `UpdateToast`. Cards are measured in screen pixels, so canvases with different scalers stack correctly. Quartz uses the same names.

The toast uses uGUI rather than UI Toolkit for this reason. A UI Toolkit panel has no `Canvas`, so the other mods' search for
toast canvases would not find it, and the cards would overlap again.
