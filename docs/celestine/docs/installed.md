# Manage installed mods

The **Installed** tab lists the mods of an instance, both the ones that are on and the ones that are off.
Use it to turn mods on and off, update them, change their version, remove them, and undo recent changes.
To open it, click **Instances**, click **Edit** on your instance, then click **Installed**.

## Installed list

The header above the list says how many mods are installed, for example **Installed · 6**. It has these
controls:

| Control | What it does |
|---|---|
| **Open mod folder** | Opens the folder that holds the mods, in Finder or your file manager. |
| **Open log** | Opens the mod loader's log file, which records what the mod loader did at the last launch. |
| Compatibility menu | Shows **All** mods, or only the **Compatible**, **Incompatible** or **Unchecked** ones. |
| Sort menu | Sorts by **Name**, **Updates first** or **Enabled first**. The arrow button reverses the order. |
| **Select** | Lets you pick several mods and act on all of them. See [Act on several mods](#act-on-several-mods). |
| **Update all** | Appears when updates exist. Updates every mod that is on and has a newer version. |

Each row shows a round switch, the mod's name and version, and buttons. When an update exists, the version
shows both numbers, for example `1.2.0 → 1.3.0`. A red line under the name means that the installed version
does not fit your game version; see [Game version checks](browse.md#game-version-checks).

The list includes mods that you copied into the game folder yourself. Celestine Client can turn them on and
off and remove them like any other mod.

## Turn a mod on or off

A mod that is **disabled** (turned off) stops loading with the game, but keeps its files and settings. To
turn a mod off, click the round switch at the left of its row, or click **Disable** on the right. To turn it
on again, click the switch or **Enable**. The row says **Disabling…** or **Enabling…** while the change
runs.

While the game runs, turning a mod on or off usually waits until the game closes; see
[Change mods while the game runs](playing.md#change-mods-while-the-game-runs). With Celestine or Unity Mod
Manager, a mod that supports it is switched in the running game at once.

### Example: Test the game without one mod

1. Open the **Installed** tab.
2. Click the round switch at the left of the mod's row.
   The row says **Disabling…**, then the switch shows that the mod is off. The mod stays in the list.
3. Click **Home**, then click **Play**.
   The game starts without that mod.
4. Close the game, open the **Installed** tab, and click the switch again.
   The switch turns on, and the mod loads at the next start with its settings unchanged.

## Update mods

**Update** appears on the row of a mod that has a newer version. It installs the newest version for your
game version. **Update all** in the header updates every mod that is on and has a newer version. The
**Home** tab offers the same through its **Updates are available** row.

Only updates that fit your game version are offered.

## Change a mod's version

Clicking a mod's row opens its card. The card of an installed mod shows the changelog first, and the same
version menu and **Updates from** menu as in the **Browse** tab:

- Pick a version in the version menu, then click **Install 1.2.0** (with the version you picked). The mod
  changes to that version, and keeps its settings.
- Pick a branch in **Updates from**, then click **Get updates from beta** (with the branch you picked). The
  mod changes to that branch's newest version, and later updates come from that branch. **Stable** returns
  to the default branch.

The card also has **Disable** or **Enable**, **Update** when a newer version exists, and **Remove**.

## Remove a mod

1. Click **Remove** on the mod's row.
   A message asks **Remove Topaz?** (with the mod's name) and suggests disabling the mod instead to keep
   it.
2. Click **Delete permanently**.
   The button changes to **Click again to confirm**.
3. Click **Click again to confirm**.
   Celestine Client removes the mod's files, and the row disappears.

Removing a mod that is on is recorded in [Recent changes](#undo-recent-changes), where **Undo** brings it
back. Removing a mod that is already off deletes it for good: the message then says **This cannot be
undone.** To stop a mod from loading but keep it, disable it instead.

## Act on several mods

**Select** in the header turns each row into a check box. The header then shows how many mods are selected,
and buttons that act on all selected mods at once:

| Button | What it does |
|---|---|
| **Select all** / **Select none** | Selects every mod in the list, or none. |
| **Enable** | Turns on the selected mods that are off. |
| **Disable** | Turns off the selected mods that are on. |
| **Update** | Updates the selected mods that have a newer version. |
| **Move** | (macOS and Linux) Moves the selected mods to another instance. See [Move mods to another instance](#move-mods-to-another-instance). |
| **Remove** | Deletes the selected mods, after a confirmation. |
| **Done** | Leaves the selection. |

A button is available only when at least one selected mod can take that action.

### Example: Turn off three mods at once

1. In the **Installed** tab, click **Select**.
   Each row shows a check box, and the header says **0 selected**.
2. Click the rows of three mods.
   Each row is ticked, and the header says **3 selected**.
3. Click **Disable**.
   The three mods turn off, one after another.
4. Click **Done**.
   The rows show their switches again. The switches of the three mods show that they are off.

## Mods with errors

When mods reported errors during the last game session, a box at the top of the **Installed** tab lists
them, for example **2 mods reported errors during the last game session**. For each mod, the box shows the
error messages and a button such as **Disable Topaz**, which turns that mod off. The **Installed** tab
button shows the number of such mods in a red badge, and the **Home** tab shows a row with **Show**.

Turning a mod off is the quickest way to play again. Afterwards, check for an update of the mod, or send the
error to the mod's author. [Troubleshooting](troubleshooting.md#mod-reports-errors) has more steps.

## Queued changes

While the game runs, changes wait in a list under **Waiting for ADOFAI to close**, with one line per
change, such as **Update Topaz** or **Disable Topaz**. When the game is closed, **Apply now** next to the
list applies them at once. See [Change mods while the game runs](playing.md#change-mods-while-the-game-runs).

## Undo recent changes

**Recent changes**, at the bottom of the **Installed** tab, lists the changes that Celestine Client made
to your mods, newest first, with the time of each. Click **Recent changes** to open the list.

**Undo** on a change reverses that change and every change made after it. An undone change says
**undone**. Installing, updating, turning on, turning off and removing a mod that is on can be undone.
Deleting a mod that was already off cannot.

### Example: Undo an update

1. Open the **Installed** tab, and click **Recent changes** at the bottom.
   The list opens. The newest change is at the top, for example the update of a mod, marked **just now**.
2. Click **Undo** next to the update.
   Celestine Client puts the previous version of the mod back. The change now says **undone**.
3. Look at the mod's row in the list.
   It shows the previous version number again.

## Move mods to another instance

On macOS and Linux, you can move mods from one instance to another, for example to an older game version that you
added on the **Instances** tab. Both instances need a profile; see [Instances and profiles](instances.md).

1. In the **Installed** tab, click **Select**, and select the mods to move.
2. Click **Move**.
   A message asks where to move the selected mods, with a menu of your other instances.
3. Pick the instance in the menu, then click **Move**.
   The mods leave this instance and appear in the other one. The bottom of the window says **Mods moved.**
