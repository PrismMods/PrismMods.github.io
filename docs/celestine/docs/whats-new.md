# Release notes

This page lists the changes in Celestine Client 3.0.0.0, compared with version 2.1.2, and the first release
of the Celestine mod loader.

## Celestine Client 3.0.0.0

Celestine Client 3.0.0.0 is staged and not yet published. Version 2.1.2, published on 4 November 2026, was
called **Installer**, and its command was `amm`.

### Name and platforms

- The app is named Celestine Client, and its command is `cmm`, with the shortcuts `cmmtui` and `cmmgui`.
- Version numbers have four parts: major, minor, patch and small, as in 3.0.0.0.
- The app runs on macOS 12 or later; version 2.1.2 required macOS 13.
- The app is a small native window, about 16 MB on macOS and 8 MB on Linux, in English and Korean.
- The Linux app requires WebKitGTK 4.1, version 2.40 or later.

### Game start

- The new **Home** tab starts the game with **Play**, and lists mod updates, a newer mod loader and
  installation problems, each with a button that deals with it.
- **Play** can start the game without Steam when Steam is closed, and says what is lost without Steam.
- Changes made while the game runs wait until it closes, and **Apply changes now** restarts the game to
  apply them at once.
- **Quit game** closes the game from the app, and **Force quit** closes a game that does not respond.
- Celestine Client never closes Steam while the game is running, and detects a Steam that did not close
  properly.
- Settings can bring the game to the front when it opens, and hide Celestine Client while you play.

### Mod loaders

- Celestine Client installs Celestine, the new mod loader by PrismMods, and recommends it on macOS and
  Linux for game version 3.
- Celestine Client installs, updates and removes NeoUMM.
- On macOS, Celestine Client installs the official Unity Mod Manager by newman55 in place of a modified
  copy.
- The **Loader** tab shows each mod loader's version, the mods it loads, who made the copy, and whether it
  runs natively on Apple Silicon.
- A mod loader change first lists every step it will take, and asks whether to move your mods to the
  folder that the new mod loader reads.
- A mod loader change cleans up the files that the previous mod loader left behind.
- Newer versions of the installed mod loader are offered on the **Home** and **Loader** tabs.
- The settings of Celestine, such as the loading screen and opening its menu on startup, are on the
  **Loader** tab.

### Mod discovery

- The mod list includes TUF as a third source, next to modlist.org and the list of Celestine Client.
- Each mod opens in a card with its description, changelog, author, downloads, categories and sources.
- Descriptions show formatting such as tables, GitHub alerts and badges.
- Download counts include every release file of the mod's GitHub project.
- Every published version of a mod is checked against the code of each public game build, and the app
  says whether it fits your game version and what to do when it does not.
- The **Browse** and **Installed** tabs can show only compatible, incompatible or unchecked mods.
- Installing a mod picks the file made for your game version.
- The card can install an older version, a beta version, or the newest version of a modlist.org branch.
- When a mod needs another mod loader, Celestine Client offers to switch the mod loader and install the
  mod in one step.
- Mods built on JALib point you to Celestine, which loads them.

### Mod management

- A click on a mod's switch turns it on or off, and a disabled mod keeps its files and settings.
- Under Celestine and Unity Mod Manager, mods that support it switch on or off in the running game.
- **Select** acts on several mods at once: enable, disable, update, move or remove.
- **Recent changes** lists your changes to mods, and **Undo** reverses them.
- The **Installed** tab lists the mods that reported errors during the last game session, with a button
  that turns each one off.
- A mod's card on the **Installed** tab changes its version or the branch its updates come from.
- Mods that you copied into the game folder yourself can be turned off, removed and given another version.
- A mod keeps its name when it is turned off.
- Removing a mod also removes the libraries that only that mod used.

### Game versions

- On macOS and Linux, the **Instances** tab adds older public game versions as instances, downloaded by Steam with
  your own account.
- Each instance has its own mod loader and mods, and on macOS and Linux its own profiles; game saves are shared.
- The **Instances** tab explains how to switch Steam branches, and can keep a copy of a private branch's
  build.
- On macOS and Linux, mods can be moved from one instance to another.
- The app helps turn on the game's asynchronous input, and on macOS to allow it under Input Monitoring.

### Problems and reports

- The installation check finds missing loader files, wrong Steam launch options, duplicate mods, mods made
  for another mod loader, interrupted changes and leftover files, and fixes what it can.
- On macOS, Celestine Client repairs a game whose signature is damaged, and sets up the camera for
  CamDisplay.
- **Report** sends a problem report with your logs and setup, and shows everything it sends first.
- A report removes your home folder, user name and Steam IDs, and can be saved as a file when sending
  fails.
- Release lists load through the Celestine server first, so that many players behind one internet address
  do not reach GitHub's limit.
- Self-updates are checked against the checksums of the downloaded files.

### Command line

- New commands: `cmm history` and `cmm revert` undo changes, and `cmm pending` manages queued changes.
- New commands: `cmm doctor` checks the installation, `cmm failed` lists mods that failed to load, and
  `cmm report` sends a problem report.
- New commands: `cmm quit` quits the game, and `cmm restore` turns on a mod that `cmm mr --keep` turned off.
- `cmm install` installs Celestine (`--celestine`) and NeoUMM (`--neoumm`), and mods from a modlist.org
  branch (`--beta`, `--branch`).
- `cmm reinstall --dry-run` shows the steps of a mod loader change without making them.
- On Linux, `cmm` installs Celestine, MelonLoader, NeoUMM and Unity Mod Manager.

## Celestine 1.0.0.0

Celestine 1.0.0.0, published on 18 December 2026, is the first public release of the Celestine mod loader.

- Celestine loads Unity Mod Manager, MelonLoader and Celestine mods side by side, from the game's `Mods`
  folder.
- Mods built on JALib load under Celestine.
- Each mod loads after the mods it requires.
- The in-game menu opens with `Ctrl+F10`, and lists every mod with its settings in one window that you can
  move and resize.
- The menu is in English, Korean and Simplified Chinese, and follows the game's language.
- The menu opens in the centre of the screen at each start, and shows the full four-part version of
  Celestine.
- Mods turn on or off at once when they support it, and otherwise after the menu's **Restart**.
- Mods that depend on each other turn on and off together.
- Mods that support it reload their updated files without a restart.
- A loading screen shows the progress of each mod while the game starts.
- When the game closes while a mod is starting, Celestine turns that mod off at the next start.
- Celestine explains why a mod failed to load, for example a part of the game code that the installed game
  version lacks.
- With Celestine Client, the menu shows mod updates and mods that do not fit the installed game version.
- Celestine Client can switch supported mods while the game runs, and Celestine restores its list of
  switched-off mods if that file disappears.
- Workshop levels that Steam has downloaded stay playable without Steam on game version 3.4.0 and later.
- Celestine runs on macOS 12 or later, natively on Apple Silicon, and on 64-bit Linux.
- AWC Submission Helper does not work with Celestine, because it accepts only the official Unity Mod
  Manager.
