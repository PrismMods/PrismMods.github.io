# Input

Topaz can decide which key presses reach the game. The **key limiter** lets only chosen keys count, and
the **chatter blocker** ignores accidental double presses. These settings are on the **Input** page:
press `Alt+T` (on a Mac, `Option+T`), click **Settings**, then click **Input** in the list on the left.

## Key limiter

With the key limiter on, only the keys you allow count as input during a level; every other key is
ignored. The **Enable** switch in the **Key Limiter** section turns it on or off. It is on by default.

- **Use Key Viewer keys (active preset)** allows the keys of the hand and foot presets in use in the
  [key viewer](key-viewer.md). This is the default.
- Turn **Use Key Viewer keys (active preset)** off to choose your own keys instead. A row of buttons
  appears: **● Listen**, followed by one button for each allowed key.

The key limiter also keeps [ghost keys](key-viewer.md#ghost-keys) from hitting tiles. If the game's own
key limiter is also on, the Topaz key limiter is used.

### Example: Allow only your own keys

1. Open the **Input** page.
2. In the **Key Limiter** section, click the switch next to **Use Key Viewer keys (active preset)**.
   The switch turns off, and the **● Listen** button appears.
3. Click **● Listen**.
   The button changes to **■ Stop**.
4. Press each key you want to allow, for example `F`, `J`, `D` and `K`.
   A button appears for each key, such as **× F**. Pressing a key that is already in the list removes it.
5. Click **■ Stop**, or press `Escape`.
   Topaz stops listening. During a level, only the keys in the list count as input.

To remove one key later, click its button, for example **× F**.

## Chatter blocker

A worn key can send two presses when you press it once; this is called **chatter**. The chatter blocker
ignores a press that comes too soon after the last press of the same key. It is off by default.

**Threshold (ms)** sets how soon is too soon, from 1 to 200 milliseconds. The default is **50 ms**.

### Example: Ignore double presses from a worn key

1. Open the **Input** page.
2. In the **Chatter Blocker** section, click the switch next to **Enable**.
   The switch turns on. A second press of the same key within 50 ms no longer counts.
3. If the chatter blocker also ignores fast presses that you meant to make, lower **Threshold (ms)**,
   for example to `30`.
   If the key still sends double presses, raise it.

## Block input while the menu is open

**Block game inputs while menu is open**, in the **Menu** section, stops the game from reading the keyboard
while the Topaz menu is open, so that typing in the menu does not also play the level. It is on by
default. The key viewer still shows your presses.
