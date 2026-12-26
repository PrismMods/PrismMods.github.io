# Docs Agent

How to write and change the documentation on prismmods.github.io. Read this before editing any page under
`docs/`. Quartz's docs live in another repo (`PrismMods/QuartzWebsite`, see Quartz's `agents/docs.md`) and
follow the same voice and examples rules.

## Where the docs live

| Piece | Where | Built into |
|---|---|---|
| Docs home | `docs/index.html`, one `<li>` per docs set; its strings in `site.js` (EN and KO) | `/docs/` |
| Player docs | `docs/sapphire/`, `docs/topaz/`, `docs/celestine/` (Celestine Client and the Celestine loader) | `/<project>/docs/` |
| Developer docs | `docs/prismlib/`, `docs/facet/` | `/docs/<library>/` |

Each set is a Zensical project: `mkdocs.yml` (nav and config), `docs/*.md` (pages), `docs/assets/logo.svg`
and `docs/stylesheets/prism.css`, which differs between sets in `--gem` only. `build.sh` builds every set and
adds the Home and Docs pills to each page's header.

The source of truth for a developer set is the library's own repo: PrismLib (`../PrismLib`) and Facet
(`../Facet`). Their READMEs are short overviews that link here; the detail lives in these pages.

## Readers

- **Player docs (Topaz, Sapphire, Celestine Client).** The readers are beginners with games and computers. Install,
  update, file and log instructions give one action per step, say how to open each folder or file (for example,
  Steam > right-click the game > Manage > Browse local files), state what appears after the step, and cover one
  operating system at a time. Shortening a page never removes these steps.
- **Developer docs (PrismLib, Facet).** The readers are mod developers who know C# and Unity but not this library.
  State what a feature is for before how to call it.

## Reference style

The pages are reference documentation, not conversation. A reader arrives with one question, finds the section, and
leaves.

- **Precise.** Name the thing, its values, its default and its limits: "**Threshold** (1 to 200 ms, default 50 ms)",
  not "sets how soon is too soon".
- **Formal.** Complete sentences; no contractions, slang, idioms, jokes, rhetorical questions, analogies or
  exclamation marks. Address the reader as "you". Present tense, active voice, imperative for instructions.
- **Lead with the fact.** The first sentence of a page or section says what the thing is or does. No introductions
  such as "This page explains" or "In this section", and no sentence that only announces the next one.
- **Short.** One idea per sentence, one topic per paragraph, three sentences or fewer in most paragraphs. Cut filler
  ("simply", "just", "basically", "of course", "you can also").
- **A snapshot, not a history.** Describe the current behavior. No "now", "used to", "as of v1.2" or "new in".
- **Plain claims.** No marketing ("powerful", "seamless") and no hedging ("should probably").
- **Defined terms.** Define a term once, on the page that owns it, and use that same term everywhere.
- **Names.** *A Dance of Fire and Ice* in full on first mention per page, ADOFAI after. Settings, tabs and buttons
  exactly as the UI shows them, in **bold**. Menu paths as **Overlay → Display**. Code, files, keys and paths in
  backticks.
- **Spelling.** American English ("color", "center"), as the mods' menus use.

## One fact, one page

Each fact is stated in full on one page. Every other page that needs it links to that section in a few words.

| Fact | Its page |
|---|---|
| Supported game versions, loaders, how to open the game folder, installing, updating, uninstalling, file locations | the set's `install.md` |
| How to open the mod's menu, and how its windows and page paths work | Topaz `menu.md`, Sapphire `interface.md`, Celestine `index.md` |
| A symptom and its fix, logs, reporting a problem | the set's `troubleshooting.md` |
| A setting: what it does, range, default | the page of its feature |
| Celestine Client's own steps (installing a loader, instances) | the Celestine set; other sets link to `/celestine/docs/` |
| The **Prism · Settings** and **Prism · Debug** windows | PrismLib's docs for developers; one sentence and the shortcut in player docs |
| A Facet control's options | the Facet set; PrismLib pages link to it |

A README states what the project is, how to install it and where the docs are. The detail lives in the docs.

## What to leave out

- A step the reader has just done ("open the menu" at the start of every example): start the steps at the page or
  window, and name it.
- What the interface already says: a switch named **Hide in main menu** needs no sentence unless it has a default, a
  limit or a side effect worth stating.
- Reasons, unless the reader acts differently because of them. Implementation detail in player docs.
- A worked example that repeats the settings list above it.
- Text that repeats a table, a picture's callouts or the page's introduction.
- A summary at the end of a page, "see also" lists that repeat the navigation, and credits outside a credits page.

## Page shape

- One H1, the page's subject; H2 sections; H3 sparingly; nothing deeper.
- In this order where it applies: what the feature is, where to find it, a picture of its window, its settings, a
  worked example, limits and warnings.
- Settings in a table (setting, purpose, range or choices, default) when there are more than three; prose for the
  exceptions only.
- Every set has an overview (`index.md`), an install page and a common pitfalls (developer) or troubleshooting
  (player) page.
- A page the reader would scroll through more than about four screens is two pages, or has text to cut.

## Headings

A heading is read out of context: in the sidebar's table of contents, in search results and in a link. It must say
what the section covers on its own.

- **Three forms, chosen by what the section does.**
    - A task the reader performs: an imperative verb, as in "Register a Key Binding" or "Install with MelonLoader".
      Never a gerund ("Registering a Binding").
    - A thing the section describes: a noun phrase that names it, as in "Claim API" or "Stat Settings".
    - A worked example: `Example:` followed by the task in the imperative, as in "Example: Write a Complete Bridge
      Class". Every example and exercise heading uses this prefix.
- **Specific.** "Rules for Referencing PrismLib Types", not "The Two Rules". A one-word heading is acceptable only when
  that word is the UI's own name for the section (**Metronome**, **Rain**).
- **Title Case**, in headings and in the nav labels. Lowercase only articles, "and", "but", "or", and short prepositions
  such as "of", "in", "on", "to", "with", "from" and "into", unless first or last. "On", "Off" and "Up" are capitals when
  they belong to the verb ("Turn a Mod On or Off"). Code, commands and product names keep their own spelling. Table
  headers, bold text and callout titles stay in sentence case.
- **Formal and concise.** Two to six words. No idioms, no leading article, no final punctuation, no
  questions.
- **Never a sentence or a clause.** "Failed Updates", not "The update fails"; "Duplicate Installations", not "Topaz is
  installed twice"; "Initial Window Position", not "Where the window opens". In troubleshooting, the first sentence
  under the heading then says what the player sees, with the exact text of any message.
- **Table headers follow the same rule.** "Purpose", not "What it does"; "Location", not "Where it is"; "Solution", not
  "What to do".
- **Unique on the page**, because the heading becomes the link anchor. When a heading changes, update every link to its
  old anchor, in the docs, on the product pages and in the READMEs.
- **A removed or merged page keeps its address.** Add it to `redirects` under `plugins` in the set's `mkdocs.yml`, with
  the section that replaced it as the target.
- **H1 matches the nav label** in `mkdocs.yml`, except on `index.md`: its nav label is "Overview" and its H1 is the
  project's name.

## Examples

- **Developer docs:** every main API has at least one example, placed where the reader needs it. A sentence before the
  code block says what it does; a short paragraph after it covers only the lines that are not self-evident. 5 to 30
  lines; `// ...` stands for omitted code. Show a task a mod really has, never `foo`/`bar`. Placeholders such as
  `MyMod` or `Cfg.Enabled` stand for the reader's own code; say so the first time a page uses one. A pitfall shows the
  mistake and the fix, each marked in a comment.
- **Player docs:** a worked example is for a task that spans several windows or whose result is not obvious from the
  setting's name (binding a key, importing a preset, placing a run). Numbered steps, each with what appears after it. A
  single switch needs no example.

## Images

**When.** A picture is required for the main window of each mod, for a window or panel with more than about five parts
that the text names, and for anything the reader places, drags or draws. A picture is not used for one switch, for text
that can be quoted, or as decoration.

**What.** Interface pictures are rendered in Unity from the mod's own built DLL, not captured from the game. Capture from
the game only when planets, tiles or the game's HUD are part of the explanation. English interface, default settings, no
personal data (Steam name, home folder, webcam picture).

**How.** The sources are in `docs/images/`, which the site does not publish:

| File | What it is |
|---|---|
| `Bench.cs`, `Shots.<Mod>.cs` | the code that draws the windows in Unity's Play mode, and which windows |
| `render.sh <mod> <version>` | draws the clean pictures into `clean/<mod>/`, each with a `.json` of where every text stands |
| `client/render.sh [page]` | draws the pictures of Celestine Client from its own web interface with sample data, on macOS; `page`: those of the Celestine page |
| `loader/render.sh <version>` | draws the loading screen, menu and crash notice of Celestine for the Celestine page and the menu of its docs, in a small Unity player that opens for a few seconds |
| `game/shots.sh [run]` | takes the pictures that need the game, with copies of the mods and default settings; puts the player's files back and proves it |
| `callouts.json` | for each picture: the clean picture, the crop and the numbered callouts |
| `callouts.py [name…]` | adds the numbers and writes the WebP files into the sets' `docs/assets/`, and `page/…` without numbers into `celestine/app/` |
| `clean/` | the clean pictures, committed so that a callout can change without Unity |

After an interface change, run `render.sh` for the mod, then `callouts.py`. A callout names the text it stands beside, so
it moves with the interface; `callouts.py` fails when that text is gone.

The tour on the Celestine page marks fixed places in its pictures. After those pictures change, compare the frames, lines and
notes in `celestine/index.html` with them, in both languages.

**On the page.** The picture stands directly under the heading it belongs to, or under the page's introduction, with alt
text that says what it shows.
Callouts are numbered from 1 in reading order, and a numbered list directly under the picture explains each in one line.
A sentence must stand between that list and another list, such as the steps: Markdown joins two lists in a row into one.
At most nine callouts. WebP, at most 1600 px wide, text readable at page width.

## Accuracy

- **Check every API against the source.** Every type, member, signature, default and behavior in prose or in
  an example is read from the library's source at its published release (skill `outline`), never written
  from memory. An example must compile against that release. If a claim cannot be confirmed, leave it out.
- **Released only.** The site describes published releases. Text for a coming release is written on `main` and
  pushed after that release is out.
- **Public only.** Dev loops, test rigs, release scripts, maintainer landmines, agent instructions and
  `CONFLICTS.md` stay out. A landmine that affects a mod developer is rewritten as a gotcha with its fix.
- **Player-facing names** come from the mod's language file or code, never from guesswork.

## Markdown

- Links between pages of one set are relative `.md` paths (`[Keys](keys.md#reading-alt-chords-on-a-mac)`);
  links to another set use the site path (`/docs/facet/gotchas/`). Check an anchor exists before linking it.
- Fence code with its language (`csharp`, `json`, `xml`, `sh`, `text`).
- Inside a list item, a code block, a continuation paragraph or an admonition body is indented 4 spaces;
  2 spaces renders it outside the item. Leave a blank line before a list.
- Admonitions (`!!! note`, `!!! tip`, `!!! warning`) instead of bold capitals.
- Tables for enumerable facts (fields, keys, files), with the explanation in the surrounding prose.

## Adding a docs set

1. Copy `mkdocs.yml`, `docs/stylesheets/prism.css` and `docs/assets/logo.svg` from an existing set of the
   same audience, and change the names, URLs, nav and `--gem`.
2. Add the set's name to the matching loop in `build.sh` (mods build under their page, libraries under
   `/docs/`).
3. Add one `<li>` to `docs/index.html` in the right group, with its strings in `site.js` in both English and
   Korean.

## Verify

1. Each changed set: `(cd docs/<set> && ../../.venv/bin/zensical build -s)` must end `No issues found`;
   remove the `site/` folder it leaves.
2. The whole site: `node test-prism.mjs` and `sh build.sh` (through `quiet.sh`), then preview `pages/` and
   open every changed page and its links.
3. Commit per [`agents/commits.md`](commits.md); a docs-only change is `docs:`. A push to `main` deploys, so
   push only when the user asks.

## Don'ts

- Don't paste a README, CLAUDE.md or changelog into a page; rewrite it for the reader.
- Don't invent an API, setting name, default or measurement to complete an example.
- Don't document unreleased or experimental work.
- Don't leave a strict-mode warning or a broken anchor.
- Don't state a fact on a second page; link to its page.
- Don't change `prism.css`, the logos or `build.sh` in a content-only pass.
