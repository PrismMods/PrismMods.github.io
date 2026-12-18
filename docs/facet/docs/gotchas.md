# Gotchas

Runtime UI Toolkit is not the editor's UI Toolkit. These are the traps a mod meets when it builds next
to Facet, or reaches past it into UI Toolkit itself.

## Building

- **No USS or UXML at run time.** The importer is editor-only, so a mod cannot load a style sheet. Style
  goes through the [theme](theming.md) and inline C#.
- **Built-in controls have no look at run time.** UI Toolkit's `Slider`, `TextField` and `ScrollView`
  are drawn by the default theme style sheet, which a mod does not have. Use Facet's rows, and build every
  scroll view with `Ui.Scroll`: without the theme nothing clips, and scrolled rows draw over the title bar.
- **A scroll container's ancestors must be allowed to shrink.** A flex item's minimum size is its content,
  so a list taller than the window makes its container taller too, and the window just clips it: no
  scrollbar, no wheel, nothing in the log. Every scroll container and every ancestor up to the
  fixed-height window needs `minHeight = 0`, and `flexShrink = 1` where it should absorb slack (`Ui.Box`
  defaults to 0, so too-tall content scrolls instead of squashing).
- **Never add a child to a `Button` or a `Label`.** It loses its text measure and collapses to its padding.
  Wrap it in a `Ui.Box` and put the decoration in the box.
- **Never show or hide a panel with `SetActive`.** `UIDocument` rebuilds its tree in `OnEnable`, so the
  second show is an empty panel with no error. Use `Surface.Visible`.
- **A literal colour on a Facet element does not stick.** Facet re-applies the roles an element was
  painted with on hover, focus and re-theme. Call `Paint.Forget(e)` before writing your own colour.
- **Set sizes and looks before you build.** A part reads `Theme.Sizes` and `Theme.Looks` when it builds;
  colours re-theme open windows, sizes and looks show on the next build. `Theme.Dark` is shared and
  frozen, and each `Look` preset read is a fresh copy, so writing to either changes nothing.
- **Keep reads of `Theme.Looks` off per-frame paths.** Each read is a copy of every look.

## Input

- **Call the input hooks every frame.** A runtime panel does not reliably receive the wheel, and Escape
  and the undo chord must be answered once across every mod. See [Use it from a mod](quickstart.md).
- **The key that closed a window is still down for the rest of that frame.** Skip the game's keys while
  `Input.BlocksGameKeys` is true, or Escape closes the window and then pauses the game behind it.
- **Poll key capture yourself.** Tab, the arrows and Escape are worth binding and are eaten as navigation
  inside a panel, so a `Key` row asks your host to read the keyboard (`Input.ReadChord`).
- **A uGUI canvas sorted above the panel draws on top of Facet windows.** Facet's layers order its own
  panels only.

## Fonts and languages

- **Facet brings its own fonts**, loaded from the OS's font files. A `TMP_FontAsset`'s `sourceFontFile` is
  an editor-time reference and is null in a player build, so a game's TextMesh Pro font cannot be handed
  over as a `Font`.
- **Two CJK languages in one process share Han glyph forms.** The first language loaded wins: Chinese
  first draws Japanese kanji in Chinese shapes. One language per process is exact.

## Undo

- **Validity compares by reference.** `History.BoundTo` and `UndoDocument` must return the document object
  itself, never an id or a computed string. See the [undo contract](undo.md#undo-contract).
- **History keeps what your delegates capture.** A step lives for the session (500 steps), so keep the
  delegates you hand rows and canvases on the document, not on the page. See [Inspector](inspector.md).

## Performance

- **The first window of a session costs about 85 ms more than any after it.** Facet warms up once, half
  a second after the first surface is made, by drawing one throwaway window off screen,
  where the player never sees it.
