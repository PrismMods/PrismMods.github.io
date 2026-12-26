# Instances and Profiles

An **instance** is one copy of *A Dance of Fire and Ice* (ADOFAI) with its own mod loader and mods. You
always have one, the game that Steam installed. A **profile** is a saved set of a mod loader, mods and their
settings for one instance. Your game saves are shared by every instance and profile.

## Instances Tab

![The Instances tab of Celestine Client, with five numbered parts](assets/client-instances.webp)

1. **Active** marks the instance that **Play** starts.
2. The playtime of the instance.
3. **Change branch** changes the Steam branch.
4. **Edit** opens the mods, mod loader and profiles of the instance.
5. **Add instance** adds another game version.

**Play** starts the **Active** instance, and **Use** makes another instance active. Each instance shows how
long you played it and when you last did. Time from before this was recorded, or on another computer, is
shown separately at the top. Games started with [**Play without Steam**](celestine.md#play-without-steam) are not
counted. To change an instance's icon, click the icon. While you edit an instance, the
menu next to the back button switches to another one.

## Older Game Versions

You can add an older public version of the game as an instance, for example when a mod does not support the
newest one. Steam downloads it with your own Steam account. It replaces the files in Steam's game folder
while it is active; your mods, saves and launch options stay. Downloaded versions are kept.

On Linux, the versions are 2.9.8 and 3.1.0 to 3.3.1. An older version there starts in X11 mode, even when
the launch options contain `-force-wayland`.

You need:

- Steam open, and signed in to the account that owns ADOFAI.
- About 3 GB of free disk space.

To add a version:

1. Click **Instances**.
2. Under **Add instance**, choose the version, for example **Release 2.9.8 r136**, and click **Add**.
   The tab shows **Switch to ADOFAI 2.9.8 r136** and the steps. A red line warns that some mods for
   version 3 may not work on version 2.
3. Click **Confirm**.
   The tab shows the download progress; Steam's **Downloads** page does not. Keep Steam and Celestine Client
   open. To cancel, click **Stop**.
4. When the tab says **Finished**, click **Done**.
   The new instance is marked **Active**.
5. Click **Edit** on it, and install a mod loader and mods.

### Return to the Steam Version

1. Click **Use** on the instance marked **Steam**.
2. Click **Back to 3.4.0 r150** (with your Steam version).

A Steam update can also replace an active older version. The tab then says so.

### Update or Remove an Instance

- **Update** appears when the branch that an added instance follows has a newer build.
- **Remove** removes an added instance. Your saves, mods and profiles are kept.
- **Change version**, in the **Game** section of the **Loader** tab, replaces the game version of an added
  instance and keeps its profiles and mods.

## Steam Branches

A **branch** is a separate line of game builds in Steam, such as a beta. **Change branch** appears on the
Steam instance when your account has more than one. Branches that need a code from 7th Beat Games, such as
alpha or AWC, appear only when your account already has them.

1. Click **Change branch**, and pick the branch in the **Branch** menu.
2. Click **Open Steam**.
   Steam opens the page of *A Dance of Fire and Ice*.
3. On that page, click the gear button on the right, then click **Properties…**.
4. Click **Betas** on the left.
5. Click the menu next to **Beta Participation**, and choose the branch, or **None** for the normal version.
6. Close the window, and wait until the button on the game's page says **Play** again.
7. In Celestine Client, click **Done**.

A build of a private branch cannot be downloaded again after Steam moves on. **Keep a copy** on the Steam
instance keeps it as its own instance.

## Profiles

The **Profiles** tab of an instance manages its profiles. Each keeps its own mod loader, mods, disabled mods
and settings.

| Control | Purpose |
|---|---|
| **Profile** menu | Switches profiles, after you click **Use**. |
| **Rename** | Renames the active profile. |
| **Delete** | Deletes the active profile with its contents. The last profile cannot be deleted. |
| **Copy profile** | Copies the current setup under a new name, and switches to it. |
| **New profile** | Creates an empty profile, and switches to it. |

For **Copy profile** and **New profile**, type a name, and click **Save and use**. Close the game, and apply
or cancel queued changes, before you switch profiles. The first mod loader setup in a profile may restart
Steam.
