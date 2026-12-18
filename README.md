# PrismMods.github.io

Home page for [PrismMods](https://github.com/PrismMods) — mods for
*A Dance of Fire and Ice* — with a page per mod, docs for Celestine Client,
Sapphire, Topaz and the libraries (PrismLib, Facet), and a docs home that lists them.
Quartz's docs live at [quartzz.xyz](https://quartzz.xyz/docs/).

## Layout

- `index.html` — home page: the prism hero and the mod list.
- `quartz/`, `topaz/`, `sapphire/`, `amethyst/` — one page per mod, and
  `celestine/` for Celestine Client, the mod manager. Each sets its own
  `--gem` colour on `<body>`.
- `styles.css` — every page's styles, including the scroll-driven motion.
- `site.js` — theme and language toggles, every page's English and Korean
  strings, the step switch for the pinned scenes, and the WebGL crystals in
  each mod page's hero.
- `footer.js` — the footer every page shows: its markup and its English and
  Korean strings. Edit it here once; each page loads it before `site.js`.
- `docs/sapphire/`, `docs/topaz/`, `docs/celestine/` — Zensical docs, the same
  setup as Quartz's. They build into `/sapphire/docs/`, `/topaz/docs/` and
  `/celestine/docs/`.
- `docs/index.html` — the docs home at `/docs/`: one row per project. A new
  set of docs is one more `<li>` there and one more name in `build.sh`.
- `docs/prismlib/`, `docs/facet/` — the libraries' Zensical docs, built into
  `/docs/prismlib/` and `/docs/facet/`. Facet's README links here for detail.

- `logos/` — one 1000 px tile per mod, cut from its WebGL crystal by
  `logos/render.mjs`, and `prismmods.png` for the organisation. `-light.png` is the same logo for light
  backgrounds. The pages show the `-tile.webp` copies: light over dark in one
  160×336 file with a 16 px gap, and the theme picks the half. `render.mjs --crystals <folder>`
  draws the crystals alone, without a tile. `cards/` holds the
  1200×630 pictures links unfurl to.

## Brand

- The name is **PrismMods**, one word, everywhere. The app is **Celestine
  Client**, never just Celestine.
- The mark is a prism whose one lit edge carries the five mods' colours:
  `#e8a3b4` `#f0703c` `#78aeda` `#3a6ff0` `#8b5cf6`. It lives in each page's
  header and in `favicon.svg`. The rule under the hero runs the same colours,
  so a new mod changes all three. Quartz's own page uses the red of its
  logo, `#e5484d`; the mark keeps the softer pink.
- A mod is shown by its crystal: turning on its own page, as its tile anywhere
  smaller. Its colour is for fills; small text in it uses `--gem-ink`.
- A tile's background is near black with a hint of the mod's colour, so the
  crystal is the brightest thing on it: Topaz `#2a1e18`, Sapphire `#1b2130`, Amethyst `#221d30`, Celestine Client
  `#1a252d`. The light logos turn that round: a deeper crystal on a pale tint,
  `#f6e3dd` `#e0e8f7` `#e8e5f6` `#dceaf6`. Quartz has a third,
  its main one, `quartz.png`: a pale crystal on red, `#e5484d` with `#c93b41`.
  The pages show the other two: `quartz-dark.png`, on `#2b191b`, and
  `quartz-light.png`, on `#f9e1e1`.
- A mod's kind is a small crystal bead and a plain word, never a filled badge.
- Mono type is for chemical formulae, and for code in the mock screens.

## Checks

```sh
node test-prism.mjs
```

Checks the prism projection, boots the home page script, and checks that every
`data-i18n` key on every page has an English and a Korean string.

## Local preview

The docs need Zensical. Install it once into a local virtualenv (Homebrew's
Python refuses a global `pip install`):

```sh
python3 -m venv .venv && .venv/bin/pip install zensical
```

Then build the whole site exactly as it deploys, and serve it:

```sh
sh build.sh && python3 -m http.server 8000 -d pages
```

For the pages alone, with no docs, `python3 -m http.server 8000` from the repo
root is enough. To edit docs with live reload, on a port of its own (it binds
`localhost` specifically, so on 8000 it would shadow the site server):

```sh
cd docs/sapphire && ../../.venv/bin/zensical serve -a localhost:8001
```

The scroll animations are off when the system asks for reduced motion
(macOS: System Settings → Accessibility → Display → Reduce motion).

## Notes

- **Unofficial.** PrismMods isn't made by or affiliated with 7th Beat Games.
- **Major AI use.** AI tools wrote much of this project's code, text and graphics. People direct, review and test the work.

## Deploy

`.github/workflows/pages.yml` runs the checks and `build.sh`, then deploys
`pages/` to GitHub Pages on every push to `main`. The repository's Pages
source must be set to **GitHub Actions** (Settings → Pages).
