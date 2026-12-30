# PrismMods.github.io

This repository contains the website of [PrismMods](https://github.com/PrismMods), which makes mods for
*A Dance of Fire and Ice*. The site has a home page, a page for each mod, and the documentation for Celestine
Client, Sapphire, Topaz and the two libraries, PrismLib and Facet. Quartz has its own documentation at
[quartzz.xyz](https://quartzz.xyz/docs/).

## Layout

- `index.html`: the home page, with the prism hero and the mod list.
- `quartz/`, `topaz/`, `sapphire/`, `amethyst/`: one page per mod. `celestine/` is the page for Celestine
  Client, the mod manager. Each page sets its own `--gem` color on `<body>`.
- `styles.css`: the styles of every page, including the scroll-driven motion.
- `site.js`: the theme and language switches, the English and Korean text of every page, the step switch for
  the pinned scenes, and the WebGL crystals in the hero of each mod page.
- `footer.js`: the markup and the English and Korean text of the footer that every page shows. Each page
  loads it before `site.js`, so an edit here changes the footer everywhere.
- `docs/index.html`: the documentation home at `/docs/`, with one row per project. To add a set of docs, add
  one `<li>` there and one name in `build.sh`.
- `docs/sapphire/`, `docs/topaz/`, `docs/celestine/`: the documentation for players, built with Zensical into
  `/sapphire/docs/`, `/topaz/docs/` and `/celestine/docs/`. The setup is the same as for Quartz.
- `docs/prismlib/`, `docs/facet/`: the documentation for the libraries, also built with Zensical, into
  `/docs/prismlib/` and `/docs/facet/`. The README of Facet links here for details.
- `logos/`: one 1000 px tile per mod, which `logos/render.mjs` cuts from its WebGL crystal, and `prismmods.png`
  for the organization.
  - `-light.png` is the same logo for light backgrounds.
  - The pages show the `-tile.webp` copies. Each is one 160×336 file with the light logo above the dark one and a
    16 px gap between them; the theme selects the half.
  - `render.mjs --crystals <folder>` draws the crystals alone, without a tile.
  - `cards/` holds the 1200×630 pictures for link previews.

## Brand

- The name is **PrismMods**, always as one word. The app is **Celestine Client**, never only "Celestine".
- The mark is a prism whose one lit edge carries the colors of the five mods: `#e8a3b4` `#f0703c` `#78aeda`
  `#3a6ff0` `#8b5cf6`. It appears in the header of each page and in `favicon.svg`, and the rule under the hero
  uses the same colors, so a new mod changes all three. The page for Quartz uses the red of its logo,
  `#e5484d`; the mark keeps the softer pink.
- A crystal represents each mod: it turns on the mod's own page, and appears as a tile at smaller sizes. The
  mod's color is for fills, and small text in that color uses `--gem-ink`.
- The background of a tile is near black with a hint of the mod's color, so that the crystal is its brightest
  part: Topaz `#2a1e18`, Sapphire `#1b2130`, Amethyst `#221d30`, Celestine Client `#1a252d`. The light logos
  reverse this, with a deeper crystal on a pale tint: `#f6e3dd` `#e0e8f7` `#e8e5f6` `#dceaf6`.
- Quartz has a third logo, `quartz.png`, which is its main one: a pale crystal on red, `#e5484d` with `#c93b41`.
  The pages show the other two, `quartz-dark.png` on `#2b191b` and `quartz-light.png` on `#f9e1e1`.
- A small crystal bead and a plain word show the kind of a mod, never a filled badge.
- The monospaced font is for chemical formulae and for code in the mock screens.

## Checks

```sh
node test-prism.mjs
```

This command checks the prism projection, runs the home page script, and verifies that every `data-i18n` key on
every page has an English and a Korean string.

## Local Preview

The documentation needs Zensical. Install it once into a local virtual environment, because the Python from
Homebrew refuses a global `pip install`:

```sh
python3 -m venv .venv && .venv/bin/pip install zensical
```

Then build the whole site as it deploys, and serve it:

```sh
sh build.sh && python3 -m http.server 8000 -d pages
```

To preview only the pages, without the documentation, run `python3 -m http.server 8000` in the repository root.

To edit the documentation with live reload, use a separate port. This server binds to `localhost` specifically,
so on port 8000 it would shadow the site server:

```sh
cd docs/sapphire && ../../.venv/bin/zensical serve -a localhost:8001
```

The scroll animations are off when the system requests reduced motion (on macOS: **System Settings →
Accessibility → Display → Reduce motion**).

## Notes

- **Unofficial.** PrismMods is not made by or affiliated with 7th Beat Games.
- **Major AI use.** AI tools wrote much of this project's code, text and graphics. People direct, review and test the work.

## Deploy

`.github/workflows/pages.yml` runs the checks and `build.sh`, then deploys
`pages/` to GitHub Pages on every push to `main`. In the repository settings, the source under
**Settings → Pages** must be **GitHub Actions**.
