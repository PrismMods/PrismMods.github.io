# Mod Loaders

The **Loader** tab installs a mod loader, switches to another one, checks the installation and holds the
settings of Celestine. To open it, click **Mods**, then **Loader**.

## Available Mod Loaders

| Mod loader | Supported mods | Notes |
|---|---|---|
| **Celestine** | UMM, MelonLoader and Celestine mods, all from `Mods/` | Made by PrismMods. See [Celestine Loader](celestine.md). |
| **MelonLoader** | MelonLoader mods, and UMM mods from `UMMMods/` | Installed with the UMMBridge plugin, which loads the UMM mods. |
| **NeoUMM** | UMM, MelonLoader and BepInEx mods, all from `Mods/` | The official copy by modlist.org. |
| **UMM (native)** | UMM mods | The official Unity Mod Manager by newman55. Apple silicon Macs only. |
| **UMM (Rosetta)**, or **UMM** | UMM mods | Unity Mod Manager with the classic patch. On Apple silicon, the game then runs under Rosetta. |

UMM is short for Unity Mod Manager, which most ADOFAI mods are made for. Mods built on the JALib library,
such as JipperResourcePack, work with Celestine and MelonLoader. On game version 2, the tab offers
**UMM (Rosetta)**, and Celestine when it is available.

## Loader Tab

![The Loader tab of Celestine Client, with seven numbered parts](assets/client-loader.webp)

1. The mod loader that is installed, and its version.
2. **Switch** changes to another mod loader.
3. **Reinstall** installs the mod loader again.
4. **Uninstall** removes the mod loader.
5. **Installation check** lists problems that stop mods from loading.
6. **Celestine settings** holds the switches of Celestine.
7. **Game** shows the game version, the asynchronous input state and the game folder.

With a mod loader installed, **Current loader** shows **working** or the number of problems.

## Install a Mod Loader

With no mod loader installed, the tab says **Detected ADOFAI 3.4.0 r150. Choose a loader below.** The best
choice is marked **Recommended**.

1. Click **Install** next to a mod loader.
   The tab shows **Install Celestine** (with the mod loader's name). **What will happen** lists the steps.
2. Click **Install Celestine**.
   If Steam is open, it closes and opens again while the launch options are set. When the installation
   ends, the tab says **Celestine is installed. Now pick some mods.**
3. Click **Browse mods**, or **Done**.

### Steam Launch Options

On macOS and Linux, most mod loaders need Steam to start the game through a script. Celestine Client sets the
game's **launch options** in Steam for this, and keeps launch options that you added yourself. Uninstalling
the mod loader clears the ones that it set.

## Switch to Another Mod Loader

Switching uninstalls the current mod loader and installs the new one.

1. Click **Switch**, then click **Choose** next to the new mod loader.
   The tab shows **Switch to Celestine** (with the mod loader's name). Read any red warnings.
2. If your mods are in a folder that the new mod loader does not read, leave **Move to Mods/** (with the
   folder's name) selected.
3. Click **Switch to Celestine**.
4. When the installation ends, click **Done**.
   The **Installed** tab lists the same mods as before.

## Reinstall, Update or Uninstall

- **Reinstall** installs the current mod loader again. Use it when files are missing.
- **Update to …** installs a newer version. Your mods and settings stay.
- **Uninstall** asks for confirmation; click **Uninstall Celestine** (with the mod loader's name). Your mods
  stay in the game folder.

After a game update, mods can stop working until their authors update them. See
[Incompatible Mods After a Game Update](troubleshooting.md#incompatible-mods-after-a-game-update).

## Installation Check

The check runs when Celestine Client starts, when its window comes to the front, and when you click
**Run check**. It groups problems as **Stops the game or mods**, **Other problems** and **Harmless**.
**Fix all** repairs what it can.

| Finding | Button |
|---|---|
| **Steam does not start Celestine, so mods will not load** | **Fix** sets the launch options. |
| **Steam is set to start Celestine, which is not installed. The game may not start.** | **Fix** clears the launch options. |
| **Celestine is missing files: …** | **Reinstall** |
| **… is not allowed to run, so the game cannot start** | **Fix** |
| **Unity Mod Manager is still patched into the game alongside …** | **Fix** removes the leftover patch. |
| **Mods in UMMMods/ will not load with Celestine: …** | **Fix** moves them. |
| **… is installed more than once, and every copy is loaded.** | **Show** opens the **Installed** tab. |
| **This change was interrupted: …** | **Fix** undoes the change. |
| **… left files in the game folder. They are harmless.** | **Clean up** |
| **Steam did not close properly. The game cannot start until Steam is restarted** | **Restart Steam**. Downloads and running Steam games are interrupted. |
| **macOS blocks the game because its signature is damaged, so it closes right after starting** | **Fix**, or **Verify in Steam** |
| **… cannot run because the game is missing its Apple Silicon component. Verify the game files in Steam.** | **Verify in Steam** |
| **CamDisplay does not have access to the camera yet** | **Set up** |

The findings name your mod loader; the table uses Celestine as an example.

**Set up** for CamDisplay signs the game again on your Mac. If Steam is open, it closes and opens again.
The first time, macOS forgets the **Input Monitoring** permission of the game. Allow it again, or `Tab` and
the F keys stop working in the game; see [Asynchronous Input](#asynchronous-input).

## Celestine Settings

The switches appear when Celestine is installed. Each change is saved at once, also while the game runs.

| Setting | Purpose | Default |
|---|---|---|
| **Open the menu on startup** | Opens Celestine's menu when the game has started. | On |
| **Loading screen** | Covers the splash screen while mods load. Off, the game stands still until they are loaded. | On |
| **Always show detailed loading bar** | Lists every mod on the loading screen. Off, it shows the number loaded, and `Tab` opens the list. | Off |

The [Animation](settings.md) setting also sets the speed of Celestine's menu and loading screen.

## Game Section

**Game** shows the game version, its Unity version and the number of installed mods. **Game files** has
**Open folder** and **Copy path**. An instance with an added game version also has **Change version**; see
[Instances and Profiles](instances.md#update-or-remove-an-instance).

## Asynchronous Input

**Asynchronous input** (async input) is a game setting that reads key presses separately from the frames. To
turn it on:

1. Close the game.
2. Click **Enable** next to **Async input is off.**
3. Click **Enable** in the message. Celestine Client first backs up your save, because every game version on
   your computer shares this setting.

On macOS, the game also needs the **Input Monitoring** permission. When the tab says **macOS blocked async
input at the last launch.**:

1. Close the game.
2. Click **Fix**, and enter your Mac password.
   The game starts, and macOS asks again for the permission.
3. In the **Input Monitoring** list that opens, turn on **ADanceOfFireAndIce**.
4. Quit the game, then click **Play**.

To open the list yourself, click **Input Monitoring** in the **Game** section.

## Additional Requirements

- On macOS, installing Unity Mod Manager also installs **Homebrew**, a package manager, when it is missing.
  macOS may ask for your password.
- On Linux, **UMM** needs `mono` and `expect`. On Debian and Ubuntu, run
  `sudo apt install mono-complete expect`.
- On an AWC branch of the game, Celestine Client offers only the official Unity Mod Manager, and only the
  mods and versions on the AWC list.
