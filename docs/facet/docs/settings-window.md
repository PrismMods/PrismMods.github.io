# Settings window

`SettingsWindow.Open(host, id, title, pages, o => …)` builds the whole window in one call:

- a Window-layer surface (shown), the `Window` on it (`id` keys its stored rect), raised when pressed (a
  `Window.Raised` handler of Facet's own; a consumer adds its own beside it);
- a `Nav` of `pages` in its body with the content inset applied (`Nav.InsetChanged += Window.SetContentInset`);
- with `Search` (default true) the title bar's search box filters through `Nav.Filter` (placeholder: the key
  `"Search"`, translated by the host, else Facet's own word);
- `Icon`, a `Background` at the start of the title bar; `CompactRail` starts the rail as its icon strip;
- `RailWidth`, the open rail's width (default 200), passed to the `Nav`: `Nav.Inset` is then `RailWidth + 7`.

**Where it opens.** An id with a stored rect (this session, or the host's `Read` of `window.<id>`) opens there
(`Window.HasStoredGeometry` is true). Otherwise the window is placed once, on the first layout of the surface while
it is visible: at a `Window.Rect` set before then (a rect carried over from another key), else at `Initial` when set,
else `InitialFraction` (default 0.8 × 0.8) of the panel, centred; each is clamped to the panel. Until then
the rect is stored nowhere: a surface hidden in the frame it opened writes nothing to `window.<id>` (nor to the
in-memory cache), so a window built ahead and never shown leaves no rect behind; its first show centres it and
stores that rect. `Tick()` (call it every frame while shown) runs `Nav.Tick`; `Dispose()` disposes the surface.
`Surface`, `Window` and `Nav` are public for everything else (`Surface.Visible`, `EscapeHandler`, `Hidden`,
`Nav.Go`, `Nav.AddSearchSource`, …); `Window` and `Nav` are null when the surface could not be created (its `Root` is
null), which the host's log reports. `Nav.Inset` is public: where the content pane starts (the open rail's width
and its 7 px handle, the handle alone with the rail shut, or the icon strip when compact).
