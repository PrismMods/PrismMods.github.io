# Mod loaders

A **mod loader** is the program that starts mods together with *A Dance of Fire and Ice* (ADOFAI). The
**Loader** tab of an instance installs a mod loader, switches to another one, checks the installation for
problems, and holds the settings of Celestine. To open it, click **Instances**, click **Edit** on your
instance, then click **Loader**.

## Available mod loaders

| Mod loader | Loads | Notes |
|---|---|---|
| **Celestine** | UMM, MelonLoader and Celestine mods, all from `Mods/` | Made by PrismMods for macOS and Linux. Recommended for game version 3. See [Celestine loader](celestine.md). |
| **MelonLoader** | MelonLoader mods, and UMM mods from `UMMMods/` | Installed together with the UMMBridge plugin, which loads the UMM mods. |
| **NeoUMM** | UMM, MelonLoader and BepInEx mods, all from `Mods/` | The official copy by modlist.org, installed with its own installer. |
| **UMM (native)** | UMM mods | Unity Mod Manager, the official copy by newman55. Offered on Apple Silicon Macs, where it runs natively. |
| **UMM (Rosetta)**, or **UMM** | UMM mods | Unity Mod Manager with the classic patch. On an Apple Silicon Mac, the game then runs under Rosetta. On Linux, it requires the `mono` and `expect` programs. |

UMM is short for Unity Mod Manager. "UMM mods" are the mods made for Unity Mod Manager, which most ADOFAI
mods are.

Each offer on the **Loader** tab shows the same facts in one line, for example **Loads UMM, MelonLoader and
Celestine mods, all from Mods/ · By PrismMods · Native**. "Native" and "Rosetta" appear on Apple Silicon
Macs and say how the game runs with that mod loader.

On game version 2, the **Loader** tab offers UMM (Rosetta), and Celestine when it is available.

## Loader tab

With a mod loader installed, the **Loader** tab has these sections:

- **Current loader** shows the mod loader and its version, followed by **operational** when the
  installation check found no problems, or by the number of problems. Its buttons are **Update to …**
  (when a newer version exists), **Switch**, **Reinstall** and **Uninstall**. Below it, **Loads** says
  which mods the mod loader loads, and **Copy** says who made the copy that is installed.
- **Installation check** lists the problems that Celestine Client found. See
  [Installation check](#installation-check).
- **Celestine settings** appears when the mod loader is Celestine. See
  [Celestine settings](#celestine-settings).
- **Game** shows the game version, its folder, and its asynchronous input. See [Game section](#game-section).
- **Notes** repeats that mods can make the game unstable, and that Celestine Client is unofficial.

## Install a mod loader

When no mod loader is installed, the **Loader** tab shows the detected game version, for example
**Detected ADOFAI 3.4.0 r150. Choose a loader below.**, and lists the mod loaders that fit it. The one
that fits best is marked **recommended**.

1. Click **Install** next to a mod loader.
   The tab shows **Install Celestine** (with the mod loader's name) and the steps that Celestine Client is
   going to take, under **This will:**.
2. Read the steps, then click **Confirm**.
   The tab shows the progress and a log of each step. If Steam is open, it closes and opens again while
   Celestine Client sets the game's launch options.
3. When the panel says **Finished**, click **Done**.
   The **Current loader** section shows the new mod loader.

The [overview](index.md#example-install-a-loader-and-a-mod) has a complete example, from
installing a mod loader to playing with a mod.

### Steam launch options

On macOS and Linux, most mod loaders need Steam to start the game through a script that the mod loader
provides. Steam's **launch options** for the game tell it to do so. Celestine Client sets them for you: the
steps before **Confirm** include a line such as **Set the Steam launch options to "…/run.sh" %command%**.
Because Steam only reads its settings when it starts, Celestine Client closes Steam and opens it again for
this step.

Celestine Client keeps launch options that you added yourself. When you uninstall the mod loader, it
clears the launch options that it set.

## Switch to another mod loader

Switching uninstalls the current mod loader, installs the new one, and offers to move your mods to the
folder that the new mod loader reads.

### Example: Switch from MelonLoader to Celestine

1. Open the **Loader** tab. **Current loader** says **MelonLoader**.
2. Click **Switch**.
   The other mod loaders appear below, each with a **Choose** button. The **Switch** button changes to
   **Cancel**.
3. Click **Choose** next to **Celestine**.
   The tab shows **Switch to Celestine** and the steps under **This will:**, including lines that begin
   with **Uninstall MelonLoader** and **Install Celestine**. If you have mods in `UMMMods/`, a line such as **4 mods in
   UMMMods/:** lists them, with the buttons **Move to Mods/** and **Keep in UMMMods/**.
4. Leave **Move to Mods/** selected, so that Celestine loads those mods, and click **Confirm**.
   The progress and the log appear. Steam closes and opens again.
5. When the panel says **Finished**, click **Done**.
   **Current loader** says **Celestine**. The **Installed** tab lists the same mods as before.

Red lines in the steps are warnings, for example mods that the new mod loader cannot load. Read them
before you click **Confirm**.

## Reinstall, update or uninstall

- **Reinstall** installs the current mod loader again, with a list of steps to confirm first. Use it when
  the installation check reports missing files.
- **Update to …** installs the newer version of the mod loader. Your mods and their settings stay as they
  are. The **Home** tab offers the same update.
- **Uninstall** asks **Uninstall Celestine?** (with the mod loader's name) and removes the mod loader.
  Your mods stay in the game folder, but do not load until you install a mod loader again.

After a game update, mods can stop working until their authors update them. Uninstall the mod loader, and
install it again once your mods support the new game version.

## Installation check

The **installation check** looks for problems that stop mods from loading. It runs when Celestine Client
starts, each time its window comes to the front, and when you click **Run check** in the **Installation check** section; the section then
says when it last ran, for example **Checked at 14:02**. When it finds nothing, it says **No problems
found.** The **Loader** tab button shows the number of problems in a red badge, and the **Home** tab lists
each problem with its button.

Each finding has a button that fixes the problem, or opens the place where you can fix it:

| Finding | Button |
|---|---|
| **Steam does not start Celestine, so mods will not load** | **Fix** sets the launch options. Steam closes and opens again. |
| **Steam is set to start Celestine, which is not installed. The game may not start.** | **Fix** clears the launch options. |
| **Celestine is missing files: …** | **Reinstall** installs the mod loader again. |
| **… is not allowed to run, so the game cannot start** | **Fix** allows the file to run. |
| **Unity Mod Manager is still patched into the game alongside …** | **Fix** removes the leftover patch. |
| **Mods in UMMMods/ will not load with Celestine: …** | **Fix** moves them, or **Show** opens the **Installed** tab. |
| **… is installed more than once, and every copy is loaded.** | **Show** opens the **Installed** tab, where you remove the extra copy. |
| **This change was interrupted: …** | **Fix** undoes the interrupted change. |
| **… left files in the game folder. They are harmless.** | **Clean up** removes the files. |
| **Steam did not close properly. The game cannot start until Steam is restarted** | **Restart Steam** closes and reopens Steam. Downloads and running Steam games are interrupted. |
| **macOS blocks the game because its signature is damaged, so it closes right after starting** | **Fix** repairs the signature, or **Verify in Steam** starts Steam's check of the game files. |
| **… cannot run because the game is missing its Apple Silicon component. Verify the game files in Steam.** | **Verify in Steam**. See [Game files need to be verified](troubleshooting.md#game-files-need-to-be-verified). |
| **CamDisplay does not have access to the camera yet** | **Set up** prepares the game for the camera. See below. |

The mod loader's name in each finding is the one you have installed; the table uses Celestine as an
example.

**Set up** for CamDisplay gives the game access to the camera and signs the game again on your Mac. If
Steam is open, it closes and opens again. The first time, macOS forgets that you allowed the game to read
the keyboard (Input Monitoring). Allow it again in System Settings, or `Tab` and the F keys stop working in
the game; see [Asynchronous input](#asynchronous-input).

## Celestine settings

When the mod loader is Celestine, the **Celestine settings** section has three switches. Each change is
saved at once, also while the game runs.

| Setting | What it does |
|---|---|
| **Open the menu on startup** | Opens Celestine's in-game menu once the game has started. |
| **Loading screen** | Covers the game's splash screen while mods load. When off, the game stands still until the mods are loaded. |
| **Always show detailed loading bar** | Lists every mod on the loading screen. When off, the loading screen shows only how many mods are loaded, and `Tab` opens the list. |

The **Animation** setting on the [Settings](settings.md) tab also sets the speed of Celestine's menu and
loading screen.

## Game section

The **Game** section shows the game version, the version of Unity that it uses (**Unity 6** for game
version 3, **Unity 2022** for game version 2), and the number of installed mods. It also has:

- **Game files**, which opens to show the game folder, with **Open folder** and **Copy path**.
- The state of asynchronous input, with buttons to turn it on. See the next section.
- **Change version** (macOS), on an instance that holds an older game version. See
  [Instances and profiles](instances.md).

## Asynchronous input

**Asynchronous input** (async input) is a setting of the game that reads key presses separately from the
frames it draws. The **Game** section says **Async input is on.** or **Async input is off.**

To turn it on:

1. Close the game.
2. Click **Enable** next to **Async input is off.**
   A message asks **Enable async input in ADOFAI?** and explains that Celestine Client backs up your save
   first, because the setting is shared by every game version on your computer.
3. Click **Enable**.
   The section says **Async input is on.**

On macOS, the game also needs the **Input Monitoring** permission to read keys this way. When macOS blocked
it at the last launch, the section says **macOS blocked async input at the last launch.**

1. Click **Input Monitoring**.
   System Settings opens at **Privacy & Security → Input Monitoring**, and a small window shows the game's
   icon.
2. Drag the game's icon into the **Input Monitoring** list.
3. Turn on the switch next to **ADanceOfFireAndIce**.
4. Restart the game.

## Additional requirements

- On macOS, installing Unity Mod Manager also installs **Homebrew**, a package manager, when it is missing.
  macOS may ask for your password during that step.
- On Linux, Unity Mod Manager requires `mono` and `expect`. On Debian and Ubuntu, install them with
  `sudo apt install mono-complete expect`.
- When the game is on an AWC branch, Celestine Client offers only the official Unity Mod Manager, and only
  the mods and versions that the AWC list allows. The tab lists them under **AWC · Native Unity Mod
  Manager only · Allowed mods and minimum versions**.
