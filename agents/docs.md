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

- **Player docs (Sapphire, Topaz, Celestine Client).** The readers are beginners with games and computers. Give one action per
  step, say how to open each folder or file (for example, Steam > right-click the game > Manage > Browse
  local files), say what the player should see after the step, and write the steps for one operating system
  at a time.
- **Developer docs (PrismLib, Facet).** The readers are mod developers who know C# and Unity but not this
  library. Explain what a feature is for before how to call it.

## Voice and tone

- **Formal.** Complete sentences; no contractions ("does not", never "doesn't"), slang, jokes, asides or
  exclamation marks. Address the reader as "you". Use the present tense, the active voice, and the
  imperative for instructions ("Call `Tick()` every frame").
- **Concise.** Formal is not wordy. One idea per paragraph; cut filler ("simply", "just", "basically").
- **A snapshot, not a history.** Describe current behaviour. No "now", "used to", "as of v1.2" or
  "new in"; a change rewrites the sentence it changes.
- **Defined terms.** Define a term the first time a page uses it, then use that same term for that thing
  everywhere (not "window" in one paragraph and "panel" in the next for the same object).
- **Names.** *A Dance of Fire and Ice* in full on first mention per page, ADOFAI after. Settings, tabs and
  buttons exactly as the UI shows them, in **bold**. Code, files, keys and paths in backticks.
- **Plain claims.** State what is true and stop. No marketing ("powerful", "seamless"), no hedging ("should
  probably"); when a behaviour is unverified, leave it out instead.

## Page shape

- One H1, the page's subject. H2 sections in sentence case; H3 sparingly; nothing deeper.
- Every page also follows the heading rules below.

## Headings

A heading is read out of context: in the sidebar's table of contents, in search results and in a link. It
must say what the section covers on its own.

- **Three forms, chosen by what the section does.**
  - A task the reader performs: an imperative verb, as in "Register a key binding" or "Install with
    MelonLoader". Never a gerund ("Registering a binding").
  - A thing the section describes: a noun phrase that names it, as in "Claim API" or "Stat settings".
  - A worked example: `Example:` followed by the task in the imperative, as in "Example: Write a complete
    bridge class". Every example and exercise heading uses this prefix.
- **Specific.** Name the subject: "Rules for referencing PrismLib types", not "The two rules";
  "Compatibility with other mods", not "Other mods". A one-word heading is acceptable only when that word
  is the UI's own name for the section (**Metronome**, **Rain**).
- **Formal.** No idioms, jokes or asides ("Gotchas", "Good to know", "different, mostly"). Use "Common
  pitfalls", "Additional notes" and plain statements instead.
- **Concise.** Usually two to six words. No leading "The", "A" or "An"; no final punctuation; no
  questions.
- **Symptoms in troubleshooting.** Troubleshooting headings state what the player sees, as in "The update
  fails" or "Topaz is installed twice".
- **Unique on the page**, because the heading becomes the section's link anchor. When a heading changes,
  update every link to its old anchor, in the docs and on the product pages.
- **H1 matches the nav label** in `mkdocs.yml`, except on `index.md`: its nav label is "Overview" and its
  H1 is the project's name.
- Open with one or two sentences: what the feature is and when the reader uses it.
- Then, in this order where it applies: the idea, a minimal example, an explanation of that example, a fuller
  example, a reference list or table, and the caveats.
- Every set has an overview (`index.md`), an install page and a common pitfalls (developer) or
  troubleshooting (player) page.

## Examples

- **Every main API or feature gets at least one example**, placed where the reader needs it rather than
  collected at the end. A page that explains a feature without one is unfinished.
- **Realistic.** Show a task a mod actually has (a settings page with a few rows, a claim around one write, a
  toast through an update's stages), never `foo`/`bar`.
- **Framed.** A sentence before each code block says what it does; a short paragraph after it explains the
  lines that matter.
- **Short.** Roughly 5 to 30 lines, showing only what the point needs; `// ...` stands for omitted code.
  Comments in examples explain why, in the same formal voice.
- **Reader's code named plainly.** Placeholders such as `MyMod`, `MyLog.Info` or `Cfg.Enabled` stand for the
  reader's own code; say so the first time a page uses one.
- **Wrong and right.** A gotcha shows the mistake and the fix side by side, each marked in a comment.
- **Player docs** use numbered steps with the expected result after each, and a screenshot where words are
  not enough (PNG in `docs/assets/`, with alt text).

## Accuracy

- **Check every API against the source.** Every type, member, signature, default and behaviour in prose or in
  an example is read from the library's source at its published release (skill `outline`), never written
  from memory. An example must compile against that release. If a claim cannot be confirmed, leave it out.
- **Released only.** Public members added after the last release (on `main`, unreleased) are documented
  when they ship.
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
- Don't change `prism.css`, the logos or `build.sh` in a content-only pass.
