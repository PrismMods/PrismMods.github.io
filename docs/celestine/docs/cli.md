# Command line

`cmm` is the command-line tool of Celestine Client, for macOS and Linux. It installs mod loaders and mods,
and manages them like the app does: the app, the terminal menu and `cmm` all work on the same game folder,
mod loader and mods. Use it when you prefer a terminal, or to run a task in a script. To install it, see
[Install the command line](install.md#install-the-command-line).

## Run a command

Open a terminal (on macOS, **Applications → Utilities → Terminal**), type `cmm`, a space and the command,
and press `Return`. For example, `cmm status` shows the game folder, the mod loader and the number of mods.

A command that changes something asks first, with a question that ends in `[y/N]`. Type `y` and press
`Return` to go ahead; anything else cancels. Add `-y` to a command to answer yes without a question. `cmm
help`, or `-h` after a command, shows the list of commands.

## Command reference

These are the commands as `cmm help` lists them.

### Mod loader commands

| Command | What it does |
|---|---|
| `cmm install` | Installs the default mod loader, or shows what is installed. |
| `cmm install --<loader>` | Installs that mod loader. See [Mod loader names](#mod-loader-names). |
| `cmm reinstall` | Reinstalls the current mod loader. |
| `cmm reinstall --<loader>` | Switches to another mod loader. Your mods stay, and `cmm` offers to move them. |
| `cmm reinstall --dry-run` | Shows the steps of the reinstall without making them. |
| `cmm uninstall` | Removes the mod loader. Mods stay in place. |
| `cmm default [<loader>]` | Shows the default mod loader, or sets it. |
| `cmm status` | Shows the game, the mod loader and the number of mods. |
| `cmm doctor` | Checks the installation, like the **Installation check** in the app. |
| `cmm doctor --fix` | Checks the installation and repairs what it can. |

### Mod commands

| Command | What it does |
|---|---|
| `cmm list`, or `cmm -l` | Lists the installed mods. |
| `cmm search [<text>]`, or `cmm -s [<text>]` | Searches the mod list. Without text, lists every mod with its versions and game versions. |
| `cmm install --mod <slug>...`, or `cmm mi <slug>...` | Installs one or more mods. |
| `cmm install --mod <slug> --beta` | Installs a mod from its modlist.org beta branch. |
| `cmm install --mod <slug> --branch <name>` | Installs a mod from the modlist.org branch with that name. |
| `cmm mr <name>...` | Removes mods. |
| `cmm mr <name>... --keep` | Turns mods off, and keeps their files and settings. |
| `cmm restore <name>` | Turns a mod that was turned off with `--keep` back on. |
| `cmm upgrade` | Updates every installed mod. |
| `cmm upgrade <name>...` | Updates the named mods. |
| `cmm failed` | Lists the mods that failed to load at the last launch. |

A **slug** is the short name by which the mod list identifies a mod, such as `topaz`. `cmm search` shows
it in its first column.

### History and queue commands

| Command | What it does |
|---|---|
| `cmm history` | Lists the changes that can be undone, numbered, newest first. |
| `cmm revert <number>` | Undoes the change with that number from `cmm history`, and every change after it. |
| `cmm pending` | Shows the changes that wait for the game to close. |
| `cmm pending apply` | Applies them. |
| `cmm pending apply --wait` | Waits for the game to close, then applies them. |
| `cmm pending apply --restart` | Closes the game, applies them, and starts the game again. |
| `cmm pending clear` | Discards them. |
| `cmm quit` | Quits the game. |

While the game runs, a command that changes mods does not run at once. It says **ADOFAI is running, so
this waits**, adds the change to the queue, and tells you how to apply it.

### Other commands

| Command | What it does |
|---|---|
| `cmm report` | Sends a problem report. See [Send a problem report](troubleshooting.md#send-a-problem-report). |
| `cmm report --note <text> --discord <name>` | Adds your description of the problem, and your Discord name for a reply. |
| `cmm update` | Updates `cmm`, the terminal menu and the app to the newest release. |
| `cmm auto-update [on\|off]` | Shows or sets automatic updates. When on, `cmm` checks once a day, before a command. On by default. |
| `cmm tui`, or `cmmtui` | Opens the terminal menu. |
| `cmmgui` | Opens the Celestine Client app. |
| `cmm help` | Shows the list of commands. |

### Mod loader names

| Name | Mod loader |
|---|---|
| `celestine` | Celestine |
| `ml` | MelonLoader |
| `neoumm` | NeoUMM |
| `native` | Unity Mod Manager, native |
| `umm`, or `rosetta` | Unity Mod Manager with the classic patch. Only an Apple Silicon Mac runs it under Rosetta. |

On Linux, `cmm` supports Celestine, MelonLoader, NeoUMM and `umm`. The `umm` method on Linux requires `mono`
and `expect`, for example `sudo apt install mono-complete expect` on Debian and Ubuntu. On macOS, `cmm`
installs the programs it needs, such as `mono`, `expect` and `wget`, with Homebrew.

## Example: Install Celestine and Topaz with cmm

1. Run `cmm status`.
   `cmm` shows the game folder after `Game:`, the game version after `Version:`, and `Loader: none`.
2. Run `cmm install --celestine`.
   `cmm` installs Celestine. If Steam is open, `cmm` asks **Steam has to close to save the launch options.
   Close and reopen it now? [y/N]**.
3. Type `y` and press `Return`.
   Steam closes and opens again. `cmm` says **Celestine installed.** `cmm status` now shows
   `Loader: Celestine` with its version.
4. Run `cmm search topaz`.
   `cmm` prints a table with the columns `SLUG`, `VERSION`, `GAME`, `LOADERS`, `SOURCE` and `NAME`. The
   first column of the Topaz row says `topaz`.
5. Run `cmm install --mod topaz`.
   `cmm` says **Installing: topaz**, downloads Topaz and installs it.
6. Run `cmm list`.
   The list shows Topaz with its version, the folder it is in, and the list it came from.

To undo the installation of Topaz, run `cmm history`, find the number of that change, and run
`cmm revert` with the number.

## Terminal menu

`cmmtui` opens a menu in the terminal. Each item has a key: **Show status** (`S`), **Install loader**
(`i`), **Reinstall loader** (`R`), **Uninstall loader** (`U`), **Set default method** (`d`), **List
installed mods** (`l`), **Search & install mods** (`s`), **Remove mods** (`r`), **Upgrade mods** (`u`),
**Check for updates** (`c`) and **Quit** (`q`). Press the key of an item to choose it.

## Command-line settings

`cmm` keeps its settings, such as the default mod loader and automatic updates, in the `.config/amm`
folder in your home folder. To turn automatic updates off for one command only, set the environment
variable `FINAL_NO_AUTO_UPDATE=1`.
