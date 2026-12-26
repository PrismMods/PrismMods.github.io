# Find and Install Mods

The **Browse** tab lists the mods that you can install. To open it, click **Mods**, then **Browse**.

## Mod Sources

Celestine Client combines three lists: its own list, modlist.org, and TUF (The Universal Forums,
tuforums.com). A mod appears once. The bottom-left corner of the window says when the lists were loaded, for
example **Mod list updated 5 minutes ago**. Mods that the Celestine Client list marks as made only for
another major game version do not appear.

## Browse List

![The Browse tab of Celestine Client, with seven numbered parts](assets/client-browse.webp)

1. The search box. It searches names, authors and summaries.
2. The sort menu. The arrow next to it reverses the order.
3. The compatibility filter.
4. The categories.
5. A warning that the mod may not work with your game version.
6. A tick: the mod works with your game version.
7. **Install…** opens the mod's card.

Each row shows a mod's name, newest version, author, downloads and required mods. For the tick and the warnings, see
[Game Version Checks](#game-version-checks). The sort menu offers **Most downloaded**, **Recently updated** and
**Name**. The compatibility menu offers **Compatible**, **Incompatible** and **Unchecked**.

The right end of each row shows what you can do with the mod:

| Label | Meaning |
|---|---|
| **Install…** | Not installed. Opens the mod's card. |
| **Update** | A newer version exists. Updates the mod at once. |
| **Installed**, or **1.2.0 installed** | The mod is installed. |
| **Disabled** | Installed and turned off. Turn it on in the **Installed** tab. |
| **Requires MelonLoader**, or **Requires Celestine or NeoUMM** | The mod does not run on your mod loader, and no switch is available. |

## Install a Mod

1. In the **Browse** tab, click a mod's row, or its **Install…** button.
   The mod's **card** opens, with its details and its **Description** or **Changelog**.
2. Click **Install**.
   When the download ends, the card shows **Installed**.
3. Click **Close**.

Celestine Client also installs the mods that the mod requires, and picks the download for your game version
and mod loader. If the mod may not work with your game version, the button asks before it installs.

## Versions and Branches

The card can install another version than the default one:

- The **Version** menu lists the published versions, with beta versions marked **(beta)**. Pick one, then
  click **Install**.
- **Updates from** appears for a mod with more than one modlist.org **branch**, such as a beta line.
  **Stable** is the default. With another branch picked, **Install** installs its newest version, and later
  updates come from it.

To change the version of an installed mod, see
[Change a Mod's Version](installed.md#change-a-mods-version).

## Game Version Checks

A game update can change the code that mods use. Celestine Client checks each published mod version against
every public game build. A card can show these messages:

| Message | Solution |
|---|---|
| **Recommended game: 3.4.0 r150** | This is the game build that the mod version fits best. |
| **Not compatible with your game version … Update the game to … in Steam.** | Update the game in Steam. |
| **Not compatible with your game version … Switch the game to the … branch.** | Switch the [Steam branch](instances.md#steam-branches). |
| **Not compatible with your game version. Update to … to fix it.** | Update the mod. |
| **Made for …. Wait for an update to this mod.** | Wait for a new version of the mod. |
| **Made for …. You can switch the game to … in the Instances tab, or wait for an update to this mod.** | Click **Switch the game to …** to add that [older version](instances.md#older-game-versions). |
| **Made for a newer game version, ….** | Update the game in Steam. |
| **Made for another game version. It may not work in yours.** | Try it, or pick another version. |
| **Game version not checked** | No result exists for this version. |

## Mods for Another Mod Loader

When you install a mod that your mod loader cannot run, Celestine Client asks, for example, **X requires
Celestine. Switch from Unity Mod Manager to Celestine and install X?** It offers Celestine when it is
available, and MelonLoader otherwise.

1. Click **Switch and install**.
   The **Loader** tab lists the steps of the switch.
2. Click **Switch to Celestine** (with the mod loader's name).
   Celestine Client switches the mod loader, then installs the mod.
