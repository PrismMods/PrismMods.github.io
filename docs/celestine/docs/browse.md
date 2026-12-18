# Find and install mods

The **Browse** tab lists the mods that you can install, with a search field, categories and sorting. Use
it to find a new mod and install the version that fits your game. To open it, click **Instances**, click
**Edit** on your instance, then click **Browse**.

## Mod sources

Celestine Client combines three lists of mods into one:

- **mods.json**, the list that Celestine Client keeps itself.
- **modlist.org**, a public list of ADOFAI mods.
- **TUF**, the mod list of The Universal Forums (tuforums.com).

A mod that several lists contain appears once. Its card names every list that contains it under
**Listed on**. Celestine Client loads the lists when it starts; the bottom-left corner of the window says
when, for example **Catalog updated 5 minutes ago**. If no list can be loaded, the tab says **Could not
load the mod list.** and offers **Retry**.

Mods that the list of Celestine Client marks as made only for another major game version (for example, for game version 2
while you have game version 3) do not appear.

## Browse list

Each row shows a mod's name and newest version, its author, its number of downloads, and the mods it
requires. A tick after the version means that Celestine Client checked the mod against your game version
and found that it works. A red line under the row means that the newest version does not fit your game;
see [Game version checks](#game-version-checks).

The controls above the list narrow it down:

| Control | What it does |
|---|---|
| **Search mods** | Shows only the mods whose name, author or summary contains the text you type. |
| Sort menu | Sorts by **Most downloaded**, **Recently updated** or **Name**. The arrow button next to it reverses the order. |
| Compatibility menu | Shows **All** mods, or only the **Compatible**, **Incompatible** or **Unchecked** ones. |
| Category buttons | Show only one category, such as **Gameplay**, **Utility**, **Visuals** or **Editor**. **All** shows every category. |

The right end of each row shows what you can do with the mod:

| Shown | Meaning |
|---|---|
| **Install** | The mod is not installed. The button opens the mod's card, which installs it. |
| **Update** | The mod is installed, and a newer version exists. The button updates it at once. |
| **Installed** | The mod is installed and up to date. |
| **Disabled** | The mod is installed and turned off. Turn it on in the **Installed** tab. |
| **Requires MelonLoader**, or **Requires Celestine or NeoUMM** | The mod does not run on your mod loader, and no switch is available. See [Mods for another mod loader](#mods-for-another-mod-loader). |

## Mod card

Clicking a row opens the mod's **card**, a window with everything that the lists say about the mod.
Pressing `Escape`, clicking **Close**, or clicking outside the card closes it.

The left side of the card shows the mod's summary and these details: **Author**, **Downloads**,
**Categories**, **Requires** and **Listed on**. Below them, the card shows the result of the game version
check, and buttons such as **Project page** or **TUF page**, which open the mod's page in your browser.

The right side shows the mod's **Description**, or the **Changelog** of the version picked in the version
menu. The two buttons at the top of that side switch between them.

### Example: Install a mod

This example installs Topaz, a mod that shows your stats and key presses while you play.

1. Click **Instances**, click **Edit** on your instance, then click **Browse**.
   The list of mods appears.
2. Click **Search mods** and type `topaz`.
   The list shows only Topaz.
3. Click the **Topaz** row.
   The card of Topaz opens. The right side shows the changelog of the newest version.
4. Click **Install** at the bottom of the card.
   The button shows the progress of the download. When it ends, the card shows **Installed**.
5. Click **Close**.
   The Topaz row in the list now says **Installed**. The **Installed** tab lists Topaz too.

When a mod requires other mods, Celestine Client installs those too, unless they are installed already.
Celestine Client picks the download made for your game version, and the one made for your mod loader
when the mod offers separate downloads.

## Versions and branches

By default, **Install** installs the version that the lists offer for your game version. The card can
install another one:

- The **version menu** lists the mod's published versions, when its lists provide them. A beta version is marked **(beta)**.
  Picking a version shows its changelog, and **Install** installs that version.
- **Updates from** appears for a mod that has more than one modlist.org **branch**, a separate line of
  versions such as a beta line. **Stable** is the default branch. Picking another branch makes
  **Install** install that branch's newest version, and later updates come from that branch.

### Example: Install a beta version

1. In the **Browse** tab, click the row of a mod that publishes beta versions.
   The card opens.
2. Click the version menu on the right side of the card.
   The list of versions opens. Beta versions are marked **(beta)**.
3. Click the beta version you want.
   The right side shows the changelog of that version.
4. Click **Install**.
   Celestine Client installs the version you picked. The **Installed** tab shows its version number.

To go back to a stable version later, open the mod's card in the **Installed** tab and pick another
version there. See [Manage installed mods](installed.md#change-a-mods-version).

## Game version checks

Each game update can rename or remove parts of the game's code that mods use. Celestine Client checks each
published version of a mod against the code of every public game build, and tells you whether it fits the
game version you have. A mod's card can say, for example, **47 references to game code were checked; 2
could not be checked.**

| Message | Meaning and what to do |
|---|---|
| **Checked: works with your game version** (shown as a tick) | The mod fits your game. |
| **Recommended game: 3.4.0 r150** | The game build that this version of the mod fits best. |
| **Not compatible with your game version, …. Update the game to … in Steam.** | Update the game in Steam. |
| **Not compatible with your game version, …. Switch the game to the … branch.** | The mod fits a Steam branch of the game. See [Steam branches](instances.md#steam-branches). |
| **Made for …. Wait for an update to this mod.** | The mod fits an older game build only. Wait for a new version of the mod. |
| **Made for …. You can switch the game to … in the Instances tab, or wait for an update to this mod.** | On macOS and Linux, the button **Switch the game to …** adds that older game version as an instance. See [Instances and profiles](instances.md). |
| **Made for a newer game version, ….** | Update the game in Steam. |
| **Made for another game version. It may not work in yours.** | The mod may fail to load. Try it, or choose another version of the mod. |
| **Game version not checked** | Celestine Client has no result for this version of the mod. |

## Mods for another mod loader

Some mods run only on certain mod loaders. When you install such a mod, Celestine Client asks to switch
the mod loader first. The message names the mod and both mod loaders, for example **X requires Celestine.
Switch from Unity Mod Manager to Celestine and install X?**, where X is the mod's name. Celestine Client offers
Celestine when it is available, because Celestine loads every mod that MelonLoader loads; otherwise it
offers MelonLoader.

1. Click **Switch and install**.
   The **Loader** tab opens and lists the steps of the switch.
2. Click **Confirm**.
   Celestine Client switches the mod loader. When the switch succeeds, it installs the mod.

Mods built on the JALib library, such as JipperResourcePack, PACL and BetterCalibration, work with
Celestine and MelonLoader on macOS. See [Mod loaders](loaders.md) for what each mod loader loads.
