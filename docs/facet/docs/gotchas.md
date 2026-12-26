# Common Pitfalls

This page lists pitfalls that are not covered on the page of the feature they affect. For the input hooks, closing
keys, surfaces, theming, key capture, languages and undo validity, see [Use It from a Mod](quickstart.md),
[Theming](theming.md), [Rows](rows.md#key-capture), [Hosts and Languages](hosts.md) and [Undo History](undo.md).

In the examples, `Cfg`, `OpenEditor` and `Pause` are your mod's own code.

## Style Sheets and Built-In Controls

UI Toolkit loads USS and UXML through an importer that exists only in the Unity editor. A mod cannot load a style
sheet at run time, so a built-in control such as `Slider`, `TextField` or `ScrollView` has no look in a game. Use
Facet's rows, and create every scroll view with `Ui.Scroll`. A bare `ScrollView` does not clip its content, so its rows
draw over the title bar.

```csharp
// Wrong: unstyled, and its rows draw over the title bar.
var list = new ScrollView();

// Right: styled, clipped and filling its space.
var list = Ui.Scroll(page);
```

## Scroll Views and Ancestor Height

A flex item is at least as tall as its content. A list taller than its window makes its container taller, and the
window clips it: there is no scroll bar, the wheel does nothing and nothing is logged. Every scroll container, and
every ancestor up to the window, needs `minHeight = 0`, and `flexShrink = 1` where it should give up space.

```csharp
// Wrong: the side grows to the height of the list.
var side = Ui.Box(columns);
var list = Ui.Scroll(side);

// Right: the side may be shorter than its content.
var side = Ui.Box(columns);
side.style.minHeight = 0f;
side.style.flexShrink = 1f;
var list = Ui.Scroll(side);
```

`Ui.Scroll` sets `minHeight` to 0 on the scroll view. `Ui.Box` sets `flexShrink` to 0, against the flexbox default, so
content that is too tall scrolls instead of being squashed.

## Children of Buttons and Labels

A `Button` or `Label` with a child element loses its text measurement and collapses to its padding. Place the button
and its decoration side by side in a row.

```csharp
// Wrong: the button collapses.
var open = Ui.Btn(row, "Open", OpenEditor);
open.Add(icon);

// Right: the icon sits beside the button.
var group = Ui.Row(row);
group.Add(icon);
Ui.Btn(group, "Open", OpenEditor);
```

## Other Canvases Above Facet

A uGUI canvas sorted above Facet's panels draws on top of Facet windows. Facet's layers order only Facet's own panels.

## Fonts from TextMesh Pro

A TextMesh Pro font asset's `sourceFontFile` exists only in the editor and is null in a built game. A game's TextMesh
Pro font therefore cannot be passed to Facet as a `Font`. Facet loads the operating system's font files itself.

## Undo History Contents

The history keeps the last 500 steps for the session. Keep the delegates that rows and canvases use on the document,
not on the page. See [Inspector](inspector.md).

## First Window of a Session

The first window of a session costs about 85 ms more than any later one. Facet pays this warm-up once, 500 ms after the
first surface is made, by drawing one window off screen where the player never sees it.
