# Command Line

`cmm` is the command-line tool of Celestine Client, for macOS and Linux. It works on the same game folder,
mod loader and mods as the app. To install it, see
[Install the Command Line](install.md#install-the-command-line).

## Run a Command

Open a terminal (on macOS, **Applications → Utilities → Terminal**), type `cmm` and the command, and press
`Return`. A command that changes something asks first, with `[y/N]`: type `y` and press `Return` to go
ahead. `-y` answers yes in advance, and `-h` or `cmm help` shows the commands.

## Command Reference

### Mod Loader Commands

| Command | Purpose |
|---|---|
| `cmm install` | Installs the default mod loader, or shows what is installed. |
| `cmm install --<loader>` | Installs that mod loader. See [Mod Loader Names](#mod-loader-names). |
| `cmm reinstall` | Reinstalls the current mod loader. |
| `cmm reinstall --<loader>` | Switches to another mod loader. Your mods stay, and `cmm` offers to move them. |
| `cmm reinstall --dry-run` | Shows the steps of the reinstall without making them. |
| `cmm uninstall` | Removes the mod loader. Mods stay in place. |
| `cmm default [<loader>]` | Shows the default mod loader, or sets it. |
| `cmm status` | Shows the game, the mod loader and the number of mods. |
| `cmm doctor` | Checks the installation, like the **Installation check** in the app. |
| `cmm doctor --fix` | Checks the installation and repairs what it can. |

### Mod Commands

| Command | Purpose |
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

### History and Queue Commands

| Command | Purpose |
|---|---|
| `cmm history` | Lists the changes that can be undone, numbered, newest first. |
| `cmm revert <number>` | Undoes the change with that number from `cmm history`, and every change after it. |
| `cmm pending` | Shows the changes that wait for the game to close. |
| `cmm pending apply` | Applies them. |
| `cmm pending apply --wait` | Waits for the game to close, then applies them. |
| `cmm pending apply --restart` | Closes the game, applies them, and starts the game again. |
| `cmm pending cancel <number>` | Discards one of them. |
| `cmm pending clear` | Discards them all. |
| `cmm quit` | Quits the game. |

While the game runs, a command that changes mods says **ADOFAI is running, so this waits**, and queues the
change.

### Other Commands

| Command | Purpose |
|---|---|
| `cmm report` | Sends a problem report. See [Send a Problem Report](troubleshooting.md#send-a-problem-report). |
| `cmm report --note <text> --discord <name>` | Adds your description of the problem, and your Discord name for a reply. |
| `cmm update` | Updates `cmm`, the terminal menu and the app to the newest release. |
| `cmm auto-update`, with `on` or `off` | Shows or sets automatic updates. When on, `cmm` checks once a day, before a command. On by default. |
| `cmm tui`, or `cmmtui` | Opens the terminal menu. |
| `cmmgui` | Opens the Celestine Client app. |
| `cmm help` | Shows the list of commands. |

### Mod Loader Names

| Name | Mod loader |
|---|---|
| `celestine` | Celestine |
| `ml` | MelonLoader |
| `neoumm` | NeoUMM |
| `native` | Unity Mod Manager, native |
| `umm`, or `rosetta` | Unity Mod Manager with the classic patch. |

On Linux, `cmm` supports `celestine`, `ml`, `neoumm` and `umm`; `umm` needs
[`mono` and `expect`](loaders.md#additional-requirements). On macOS, `cmm` installs the programs that it
needs with Homebrew.

## Example: Install Celestine and Topaz with cmm

1. Run `cmm install --celestine`.
   If Steam is open, `cmm` asks **Steam has to close to save the launch options. Close and reopen it now?
   [y/N]**.
2. Type `y` and press `Return`.
   `cmm` says **Celestine installed.**
3. Run `cmm install --mod topaz`.
   `cmm` downloads and installs Topaz.
4. Run `cmm list`.
   The list shows Topaz.

## Terminal Menu

`cmmtui` opens a menu in the terminal. Each item shows its key; press that key to choose the item.

## Command-Line Settings

`cmm` keeps its settings in the `.config/amm` folder in your home folder. To turn automatic updates off for
one command, set the environment variable `CMM_NO_AUTO_UPDATE=1`.
