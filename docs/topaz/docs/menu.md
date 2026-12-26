# Menu and Profiles

## Open the Menu

Press `Alt+T` (on a Mac, `Option+T`). The **hub** appears:

![The Topaz hub, a small window with an Edit Positions button and a Settings button](assets/hub.webp){ width="430" }

- **Settings** opens the settings menu.
- **Edit Positions** opens the [position editor](game-ui.md#edit-positions), in which you place elements by
  dragging them on the screen.

Press the shortcut again to close the window.

## Settings Menu

![The settings menu, open on the Overlay page, with eight numbered parts](assets/menu.webp)

1. The pages of the menu.
2. **Search** finds a setting on any page, and in the shared Prism settings.
3. **Suggest** sends an idea to the developer. **Report** sends a problem; see
   [Report a Problem](troubleshooting.md#report-a-problem).
4. The tabs of the page. These docs write a page and its tab as **Overlay → Display**.
5. The switch of the whole feature, here the overlay.
6. The switch of one element.
7. The arrow opens the settings of that element.
8. **Mod enabled** turns all of Topaz off or on.

Next to **Close**, two arrows undo and redo your last change.

While **Mod enabled** is off, Topaz changes nothing in the game, and it stays off after a restart. The menu
still opens.

## Menu Settings

The **Appearance** page changes the menu itself:

| Setting | Purpose |
|---------|--------------|
| **Language** | English, 한국어 or the language of the game. |
| **UI scale** | The size of the menu, from 0.5 to 2. |
| **Hotkey** | The shortcut that opens the menu. Click it, then press a key together with `Ctrl`, `Alt` or `Cmd`, or one of `F1` to `F15`. |
| **Accent color** | The highlight color of the menu. |
| **Apply accent as theme color** | Uses the accent color for the rain of the key viewer too. On by default. |

The **Font** section of the page is described in [Fonts](fonts.md).

## Profiles

A **profile** is a saved copy of all Topaz settings. **Default** and **Azure** are built in. The **Profiles**
section of the **Appearance** page lists every profile, and marks the one in use as **Active**.

To save your settings as a profile:

1. Open the **Appearance** page.
2. Click the **New profile name** field and type a name.
3. Click **Save** next to **Save current settings as profile**.
   The profile appears in the list.

Click **Load** next to a profile to use it. Topaz reloads with the settings of that profile, so save your
current settings first if you want to keep them. **Delete** removes a profile that you saved.

Each profile is an `.xml` file that you can share. **Open folder** next to **Profiles folder** shows the files.
After you add a file to that folder, click **Rescan**.
