# Theming

A host's `Theme` carries the whole look: a colour per `Role`, `Theme.Sizes` (radius, lines, padding, row
heights, type, control sizes) and `Theme.Looks` (one `Look`, a per-state recipe of roles, per part element).
Each host has its own, a copy of `Theme.Dark` unless it passes one (`o.Theme`); change it before you build.
Colours re-theme open windows: set roles and call `Notify()`, or `Recolour(accent)`. `SetAccent(colour)` changes
only the accent: `Accent` and `Focus` take the colour, `AccentText` the text colour `FromAccent` would give it, and
every other role, the sizes and the looks stay (a skin keeps its panel colours and radius). Sizes and looks apply
when a part builds, so a change shows on the next build. `Theme.Dark` is shared by every mod and frozen:
its `Sizes` and `Looks` hand back a fresh copy on each read, so writing to them changes nothing.
`Looks.Card` is the window shell and popups, `Looks.Group` a card of rows on a page, `Looks.Stage` a
preview's stage. Dark keeps 0.1's look, so `Looks.Rule` is invisible by default; a skin gives it a colour, and
every rule takes it: a card's header and rows, the nav's groups, a tab row.
