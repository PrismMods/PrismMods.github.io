# Input

The **Input** page decides which key presses reach the game.

## Key Limiter

With the **Key Limiter** on, only the keys you allow count during a level. It is on by default, and takes priority over the
game's own key limiter.

**Use Key Viewer keys (active preset)** allows the keys of the [key viewer](key-viewer.md) presets in use. It is on by
default. To choose the keys yourself:

1. Turn off **Use Key Viewer keys (active preset)**.
   The **● Listen** button appears.
2. Click **● Listen**.
   The button changes to **■ Stop**.
3. Press each key that you want to allow.
   A button appears for each key, such as **× F**. Pressing a key a second time removes it.
4. Click **■ Stop**, or press `Escape`.

To remove a key later, click its button.

## Chatter Blocker

A worn key can send two presses when you press it once, which is called **chatter**. The **Chatter Blocker** ignores a
second press of the same key within the **Threshold** (1 to 200 ms, default 50 ms). It is off by default.

If it ignores fast presses that you intended, lower the threshold. If double presses still occur, raise it.

## Input Blocking

**Block game inputs while menu is open** keeps the keyboard from the game while the Topaz menu or the position editor is
open. It is on by default. The key viewer still shows your presses.
