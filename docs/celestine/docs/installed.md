# Manage Installed Mods

The **Installed** tab lists the mods of an instance, on and off, including mods that you copied into the game
folder yourself. To open it, click **Mods**.

## Installed List

| Control | Purpose |
|---|---|
| Compatibility menu | Shows all, **Compatible**, **Incompatible** or **Unchecked** mods. |
| Sort menu | Sorts by **Name**, **Updates first** or **Enabled first**. The arrow reverses the order. |
| **Select** | Picks several mods. See [Act on Several Mods](#act-on-several-mods). |
| **Update all** | Updates every mod that is on and has a newer version. |
| **⋯** | **Open mod folder** and **Open log** (the mod loader's log). |

An update shows both version numbers, for example `1.2.0 → 1.3.0`. Only updates that fit your game version
are offered. A red line means that the installed version does not fit your game version; see
[Game Version Checks](browse.md#game-version-checks).

## Turn a Mod On or Off

Click the round switch at the left of the mod's row. A disabled mod does not load, but keeps its files and
settings. While the game runs, the change usually
[waits until the game closes](playing.md#change-mods-while-the-game-runs).

## Change a Mod's Version

Click the mod's row to open its card, which has the same **Version** and **Updates from** menus as in
[Browse](browse.md#versions-and-branches):

- Pick a version, then click **Install 1.2.0** (with that version).
- Pick a branch, then click **Get updates from beta** (with that branch). **Stable** returns to the default
  branch.

The mod keeps its settings.

## Remove a Mod

1. Click **Remove** on the mod's row.
   A message asks **Remove Topaz?** (with the mod's name).
2. Click **Remove**, or, for a disabled mod, **Delete permanently**.

A mod that was on can be restored with [Undo](#undo-recent-changes). A disabled mod is deleted for good. To
keep a mod but stop it from loading, turn it off instead.

## Act on Several Mods

Click **Select**, then click the mods. The buttons act on every selected mod:

| Button | Purpose |
|---|---|
| **Select all** / **Select none** | Selects every mod in the list, or none. |
| **Enable** / **Disable** | Turns the selected mods on or off. |
| **Update** | Updates the selected mods that have a newer version. |
| **Move** | [Moves the mods to another instance](#move-mods-to-another-instance). |
| **Remove** | Removes the selected mods, after a confirmation. |
| **Done** | Ends the selection. |

## Mods with Errors

A box at the top lists the mods that reported errors during the last game session, each with its error under
**Details** and a button such as **Disable Topaz**. See
[Mod Errors](troubleshooting.md#mod-errors).

## Queued Changes

While the game runs, changes wait under **Waiting for ADOFAI to close**. **Cancel** drops one change, and
**Cancel all** drops them all. After the game closes, **Apply now** applies any that remain.

## Undo Recent Changes

**Recent changes**, at the bottom of the tab, lists changes to your mods, newest first. **Undo** reverses a
change and every change made after it. Deleting a disabled mod cannot be undone.

## Move Mods to Another Instance

Both instances need a [profile](instances.md#profiles).

1. Click **Select**, and click the mods to move.
2. Click **Move**.
3. Pick the other instance in the menu, then click **Move**.
