# Gotchas

A mod that runs inside a game uses UI Toolkit's run-time version, which differs from the editor's in
several ways. This page lists the problems a mod meets when it builds next to Facet, or reaches past
Facet into UI Toolkit itself, and gives the fix for each. Where a mistake is easy to make in code, the
wrong and the right version are shown side by side. Names such as `Cfg`, `OpenEditor` and `Pause` stand
for your mod's own code.

## Building

### Style sheets and built-in controls

UI Toolkit loads USS and UXML through an importer that exists only in the Unity editor, so a mod cannot
load a style sheet at run time. Style goes through the [theme](theming.md) and inline C#.

For the same reason, UI Toolkit's built-in controls, such as `Slider`, `TextField` and `ScrollView`, have
no look at run time: the default theme style sheet that draws them is absent. Use Facet's rows instead,
and create every scroll view with `Ui.Scroll`. Without that style sheet a bare `ScrollView` does not clip
its content, so scrolled rows draw over the title bar.

```csharp
// Wrong: unstyled, and its rows draw over the title bar.
var list = new ScrollView();
page.Add(list);

// Right: styled, clipped, and filling the space it is given.
var list = Ui.Scroll(page);
```

### Scroll views and the height of their ancestors

A flex item's minimum size is its content. A list taller than its window therefore makes its container
taller too, and the window clips it: there is no scroll bar, the wheel does nothing, and nothing is
logged. Every scroll container, and every ancestor up to the window, needs `minHeight = 0`, and
`flexShrink = 1` where it should give up space.

```csharp
// Wrong: side grows to the list's full height.
var side = Ui.Box(columns);
var list = Ui.Scroll(side);

// Right: side may be shorter than its content, and gives up the space the window lacks.
var side = Ui.Box(columns);
side.style.minHeight = 0f;
side.style.flexShrink = 1f;
var list = Ui.Scroll(side);
```

`Ui.Scroll` sets `minHeight = 0` on the scroll view itself. `Ui.Box` sets `flexShrink` to 0, against the
flexbox default, so content that is too tall scrolls instead of being squashed.

### Buttons and labels take no children

A `Button` or `Label` with a child element loses its text measurement and collapses to its padding. Put
the button and its decoration side by side in a row:

```csharp
// Wrong: the button collapses.
var open = Ui.Btn(row, "Open", OpenEditor);
open.Add(icon);

// Right: the icon sits beside the button.
var group = Ui.Row(row);
group.Add(icon);
Ui.Btn(group, "Open", OpenEditor);
```

### Showing and hiding a surface

Never show or hide a UI Toolkit panel by deactivating its game object. `UIDocument` rebuilds its tree in
`OnEnable`, so the second time the panel is shown it is empty, with no error. Show and hide a Facet
surface with `Surface.Visible`:

```csharp
document.gameObject.SetActive(false);   // Wrong: the next show is an empty panel.
surface.Visible = false;                // Right.
```

### Colours on Facet elements

Facet paints its elements with theme roles, and paints them again on hover, on focus and on every change
of theme, so a literal colour written on a Facet element is overwritten. Call `Paint.Forget(e)` before
writing your own colour:

```csharp
// Wrong: the colour is replaced on the next hover.
var swatch = Ui.Btn(row, "Preview", ShowPreview);
swatch.style.backgroundColor = Cfg.Tint;

// Right: Facet no longer repaints this element.
var swatch = Ui.Btn(row, "Preview", ShowPreview);
Paint.Forget(swatch);
swatch.style.backgroundColor = Cfg.Tint;
```

### Sizes and looks are read when a part is built

A part reads `Theme.Sizes` and `Theme.Looks` when it is built. A change of colour re-themes open windows;
a change of size or look shows only on the next build. Set sizes and looks before you build your window.

`Theme.Dark` is shared and frozen: writing to it throws an `InvalidOperationException`. Each read of a
`Look` preset, such as `Look.Button`, returns a fresh copy, so writing to that copy changes nothing.
Change the theme that your host owns instead (see [Theming](theming.md)).

Keep reads of `Theme.Looks` out of code that runs every frame, because each read copies every look.

## Input

### Call the input hooks every frame

A run-time panel does not reliably receive the mouse wheel, and Escape and the undo chord must be
answered once across every mod. Call `Input.HandleEscape`, `Input.HandleUndo` and `Input.TickWheel` from
your mod's per-frame update, as [Use it from a mod](quickstart.md) shows.

### The key that closed a window is still down

The key that closed a window is still down for the rest of that frame. Skip the game's keys while
`Input.BlocksGameKeys` is true, or Escape closes the window and then pauses the game behind it:

```csharp
// Wrong: also runs on the Escape that closed the window.
if (UnityEngine.Input.GetKeyDown(KeyCode.Escape)) Pause();

// Right.
if (!Facet.Input.BlocksGameKeys && UnityEngine.Input.GetKeyDown(KeyCode.Escape)) Pause();
```

### Key capture is read by your mod

Tab, the arrow keys and Escape are worth binding, but a panel consumes them for navigation. A `Key` row
therefore asks your mod to read the keyboard, through `KeyOptions.Capture` and `Input.ReadChord`. See
[Key capture](rows.md#key-capture).

### Other canvases

A uGUI canvas sorted above Facet's panels draws on top of Facet windows. Facet's layers order its own
panels only.

## Fonts and languages

- **Facet brings its own fonts**, loaded from the operating system's font files. A TextMesh Pro font
  asset's `sourceFontFile` is a reference that exists only in the editor and is null in a built game, so
  a game's TextMesh Pro font cannot be passed to Facet as a `Font`.
- **Two CJK languages in one process share Han glyph forms.** The first language loaded wins: if Chinese
  loads first, Japanese kanji are drawn in Chinese shapes. One CJK language per process is drawn exactly.

## Undo

- **Validity compares by reference.** `History.BoundTo` and `UndoDocument` must return the document object
  itself, never an id or a computed string. See the [undo contract](undo.md#undo-contract).

    ```csharp
    o.UndoDocument = () => Doc.Id;   // Wrong: a boxed number is a new object, so every step is stale.
    o.UndoDocument = () => Doc;      // Right.
    ```

- **The history keeps what your delegates capture.** A step lives for the session (up to 500 steps), so
  keep the delegates you give rows and canvases on the document, not on the page. See
  [Inspector](inspector.md).

## Performance

The first window of a session costs about 85 ms more than any later one. Facet pays this warm-up once,
half a second after the first surface is made, by drawing one window off screen, where the player never
sees it.
