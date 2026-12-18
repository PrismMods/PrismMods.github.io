# Instances and profiles

An **instance** is one copy of *A Dance of Fire and Ice* (ADOFAI) with its own mod loader and mods. The
**Instances** tab lists your instances, opens one to manage its mods, and, on macOS and Linux, adds older game
versions as further instances. A **profile** is a saved set of a mod loader, mods and their settings for
one instance; you switch profiles to change your whole setup at once.

Your game saves are shared by every instance and profile.

## Instances tab

Each instance appears as a box with:

- Its name, for example **ADOFAI 3.4.0 r150**, and where it comes from: **Steam · public** for the game that
  Steam installed, or **Local release** for an older version that Celestine Client added.
- **Active** on the instance that the game folder holds now. **Play** starts the active instance.
- Its mod loader and number of mods, for example **Celestine · 4 mods installed**, and on macOS its active
  profile, for example **Profile · Default**.
- **Edit**, which opens the instance's **Loader**, **Installed** and **Browse** tabs.
- **Use**, on an instance that is not active, which makes it the active one.
- **Remove**, on an instance that Celestine Client added.

The picture at the top left of each box is the instance's icon. Click it, and pick another icon, to tell
your instances apart.

While you edit an instance, the menu next to the **Instances** button at the top of the window shows which
instance you are editing. Pick another instance there to edit that one instead.

## Older game versions

On macOS and Linux, Celestine Client can add an older public version of the game as an instance. This is
useful when a mod you want does not support the newest version yet. Steam downloads the older version with
your own Steam account, so you do not sign in to anything in Celestine Client.

On Linux, Celestine Client offers fewer versions than on macOS: 3.1.0 to 3.3.1, and 2.9.8. An older version
also starts in X11 mode, even when the launch options contain `-force-wayland`, because version 3.1.0
receives no keyboard input under Wayland.

The older version replaces the game files in Steam's game folder while it is active. Your mods, saves,
mod loader files and launch options stay where they are. Celestine Client keeps each downloaded version, so
switching back to it later needs no new download.

You need:

- Steam open on your computer, and signed in to the Steam account that owns ADOFAI.
- About 3 GB of free disk space.

### Example: Add game version 2.9.8

1. Click **Instances**.
   Your instances appear. Below them, the **Add instance** section has a menu and an **Add** button.
2. Click the menu and choose the version, for example **Release 2.9.8 r136**.
3. Click **Add**.
   The tab shows **Switch to ADOFAI 2.9.8 r136** and the steps that follow. A red line warns that some mods
   and loaders for version 3 may not work on version 2.
4. Click **Confirm**.
   Steam downloads the game version. The tab shows how far the download is; Steam's own **Downloads** page
   does not show it. Keep Steam and Celestine Client open.
5. Wait until the panel says **Finished**.
   The log in the panel ends with **Activated ADOFAI 2.9.8 r136 and its profile.**
6. Click **Done**.
   The new instance is marked **Active**.
7. Click **Edit** on the new instance, and install a mod loader and mods for it.
   See [Mod loaders](loaders.md) and [Find and install mods](browse.md).

To stop a download, click **Stop** while it runs. Nothing in the game folder changes.

### Return to the Steam version

1. Click **Use** on the instance marked **Steam**.
   A message asks **Switch to the Steam instance (3.4.0 r150)? Your other instances stay installed.**
2. Click **Back to 3.4.0 r150** (with your Steam version).
   The Steam instance is marked **Active** again.

A Steam update of the game can also replace an older version that is active. In that case the tab says
that Steam updated the game, and that your mods and saves are still there.

### Update or remove an instance

- When the Steam branch that an added instance follows has a newer build, the instance's box says **Update available: …** and has
  an **Update** button.
- **Remove** asks **Remove ADOFAI 2.9.8 r136 from this Mac?** Your saves, mods and profiles are kept, and you
  can download the version again later.
- On an instance that Celestine Client added, the **Game** section of the **Loader** tab has
  **Change version**, which replaces the game version of that instance and keeps its profiles and mods.

## Steam branches

A **branch** is a separate line of game builds that Steam offers, such as a beta. Steam switches branches
itself; Celestine Client shows you how. The **Change branch** button appears on the Steam instance when your
Steam account has more than one branch. Branches that need a code from 7th Beat Games, such as alpha or an
AWC branch, appear only when your Steam account already has them.

1. Click **Change branch** on the Steam instance.
   The tab shows **Switch to …** with a **Branch** menu and six steps.
2. Pick the branch in the **Branch** menu.
3. Click **Open Steam**.
   Steam opens the page of *A Dance of Fire and Ice*.
4. In Steam, click the gear button on the right, across from the **Play** button, then click
   **Properties…**.
5. In the window that opens, click **Betas** on the left.
6. Click the menu next to **Beta Participation**, and choose the branch. To return to the normal version,
   choose **None**.
7. Close the window, and wait until the button on the game's page says **Play** again.
8. In Celestine Client, click **Done**.
   The Steam instance shows the new version and branch.

A build of a private branch cannot be downloaded again once Steam moves on. On macOS and Linux, the Steam instance
then offers **Keep a copy**, which keeps that build as its own instance before you change branch.

## Profiles

On macOS and Linux, each instance has at least one profile, and the **Profiles** tab of the instance manages them.
Each profile keeps its own mod loader, mods, turned-off mods and settings. Switching profiles swaps all of
them at once.

| Control | What it does |
|---|---|
| **Profile** menu | Shows the active profile. Picking another profile asks **Switch to …?** and switches after **Use**. |
| **Rename** | Renames the active profile. |
| **Delete** | Deletes the active profile, with its mod loader, mods and settings, after a confirmation. Game saves are kept. The last profile of an instance cannot be deleted. |
| **Copy profile** | Saves a copy of the current mod loader, mods and settings under a new name, and switches to it. |
| **New profile** | Creates a profile without a mod loader or mods, and switches to it. |

Close the game, and apply or cancel queued changes, before you switch profiles. Setting up a mod loader in
a profile for the first time may restart Steam once.

### Example: Keep a second setup for testing

1. Click **Instances**, click **Edit** on your instance, then click **Profiles**.
   The **Profile** menu shows the active profile.
2. Click **Copy profile**.
   A field appears, with the hint **Copy the current loader, mods and settings. Game saves are shared.**
3. Type a name, for example `Testing`, and click **Save and use**.
   **Testing** becomes the active profile. It has the same mods as before.
4. Install or remove mods in **Installed** and **Browse** as you like.
   The original profile does not change.
5. To go back, open **Profiles**, pick the original profile in the **Profile** menu, and click **Use**.
   The original mods return.
