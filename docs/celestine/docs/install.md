# Install

[Download Celestine Client](https://github.com/PrismMods/CelestineClient/releases/latest){ .md-button .md-button--primary }

| Platform | Requirements |
|---|---|
| macOS | macOS 12 or later, on Apple silicon or Intel. |
| Linux | A 64-bit (x64) PC with GTK 3 and WebKitGTK 4.1, version 2.40 or later. |
| Windows | No build is available yet. |

Celestine Client works with ADOFAI game versions 2 and 3. Its window is in English and Korean. On Linux, it
has been tested only briefly, on Arch Linux.

Install the game through Steam first. The download is at the bottom of the releases page, under **Assets**:

| Operating system | File |
|---|---|
| macOS with Apple silicon (M1 or later) | `Installer-macos-apple-silicon.zip` |
| macOS with an Intel processor | `Installer-macos-intel.zip` |
| Linux | `Installer-linux.tar.gz` |

## Install on macOS

1. Open the Apple menu in the top-left corner of the screen, and choose **About This Mac**.
   If the window shows **Chip**, the Mac has Apple silicon. If it shows **Processor**, the Mac has an
   Intel processor.
2. On the [releases page](https://github.com/PrismMods/CelestineClient/releases/latest), click
   `Installer-macos-apple-silicon.zip` for a Mac with Apple silicon, or `Installer-macos-intel.zip` for
   a Mac with an Intel processor.
   Your browser saves the file in your **Downloads** folder.
3. Open Finder, open the **Go** menu, and choose **Downloads**.
4. Double-click the file you downloaded.
   A new item named **Celestine Client** appears next to the zip file.
5. Open a second Finder window (`Command+N`), and click **Applications** in its sidebar.
6. Drag **Celestine Client** from the **Downloads** window into the **Applications** window.
7. In **Applications**, double-click **Celestine Client**.
   The Celestine Client window opens on the **Home** tab. If macOS shows a warning instead, follow the
   next section.

### Allow the App to Open

Celestine Client is not notarized by Apple, so macOS can warn that it cannot verify the developer the first
time you open the app.

1. Close the warning. Do not choose **Move to Trash**.
2. Open the **Apple** menu and choose **System Settings**.
3. Click **Privacy & Security** in the sidebar, and scroll down to the **Security** section.
   A line says that **Celestine Client** was blocked, with an **Open Anyway** button.
4. Click **Open Anyway**, and confirm with your password or Touch ID.
5. In the message that appears, click **Open Anyway** again.
   Celestine Client opens, and the warning does not return.

!!! warning "Stop if macOS reports malware"
    Only allow a copy that you downloaded yourself from the
    [releases page](https://github.com/PrismMods/CelestineClient/releases/latest). If macOS reports
    malware, or says that the app is damaged, do not open it. Delete it, and download it again from the
    releases page. Apple's guide
    [Open a Mac app from an unknown developer](https://support.apple.com/en-us/102445) explains these
    warnings.

## Install on Linux

1. Open a terminal, and install WebKitGTK 4.1 with the command for your distribution:

    | Distribution | Command |
    |---|---|
    | Debian and Ubuntu | `sudo apt install libwebkit2gtk-4.1-0` |
    | Fedora | `sudo dnf install webkit2gtk4.1` |
    | Arch Linux | `sudo pacman -S webkit2gtk-4.1` |

    Enter your password when the terminal asks for it. If WebKitGTK is already installed, the command says
    so and changes nothing.

2. On the [releases page](https://github.com/PrismMods/CelestineClient/releases/latest), click
   `Installer-linux.tar.gz`.
   Your browser saves the file in your `Downloads` folder.
3. Open your file manager and go to your home folder. Create a folder for the app there, for example
   `Apps`.
4. Move `Installer-linux.tar.gz` from `Downloads` into that folder.
5. Right-click `Installer-linux.tar.gz` and choose **Extract Here**.
   A folder named `adofai-mod-installer` appears.
6. Open `adofai-mod-installer`, and double-click `adofai_mod_installer`.
   The Celestine Client window opens on the **Home** tab. This first launch also adds **Celestine Client**
   to your application menu.

From now on, open Celestine Client from the application menu. Keep the `adofai-mod-installer` folder where
it is: the menu entry starts the app from that folder.

If the window does not open, see
[Failed Launch on Linux](troubleshooting.md#failed-launch-on-linux).

## Install the Command Line

The command-line tool, `cmm`, is optional. To install it:

1. Open a terminal. On macOS, open **Applications → Utilities → Terminal**.
2. Paste this command and press `Return`:

    ```sh
    curl -fsSL https://raw.githubusercontent.com/PrismMods/CelestineClient/main/cli/install.sh | bash
    ```

    The command downloads `cmm` and its shortcuts `cmmtui` and `cmmgui` into the `.local/bin` folder in
    your home folder, and says `Installed cmm to` and the folder.

3. If the output ends with `Open a new terminal to use cmm`, close the terminal and open a new one.
4. Type `cmm status` and press `Return`.
   `cmm` shows the game folder, the mod loader and the number of mods.

[Command Line](cli.md) lists every command.

## Update Celestine Client

When a newer version exists, the bottom-right corner of the window says **Version 3.0.1.1 is available**
(with the new version number).

1. Click **Update**.
   Celestine Client downloads the new version, replaces itself, and opens again.

The command line updates itself and the app once a day, before the first command of the day. To update at
once, run `cmm update`. To turn the daily update off, run `cmm auto-update off`. The `cmm` command replaces
the `amm` command of version 2, which was called **Installer**.

## Uninstall Celestine Client

Removing Celestine Client keeps the mod loader and your mods in the game. To remove the mod loader, first
[uninstall it](loaders.md#reinstall-update-or-uninstall).

### Uninstall on macOS

1. Quit Celestine Client: open the **Celestine Client** menu and choose **Quit Celestine Client**, or
   press `Command+Q`.
2. In Finder, open **Applications**.
3. Drag **Celestine Client** to the **Trash** in the Dock.

### Uninstall on Linux

1. Close Celestine Client.
2. Delete the `adofai-mod-installer` folder.
3. To remove the menu entry, delete the file
   `~/.local/share/applications/com.sbrothers.adofai_mod_installer.desktop`.

### Uninstall the Command Line

Run this command in a terminal:

```sh
curl -fsSL https://raw.githubusercontent.com/PrismMods/CelestineClient/main/cli/uninstall.sh | bash
```

It removes `cmm`, its shortcuts and its settings. To keep the settings, add `-s -- --keep-config` after
`bash`. Mod loaders, mods and the app stay.
