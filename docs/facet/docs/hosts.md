# Hosts and languages

Everything Facet builds belongs to a **host**: one per mod, made once with `Host.Create`. The host is how
Facet reaches your mod (its log, its translations, its language, where it keeps window positions, its
theme) without naming a loader or a file. Every element finds its host through the surface it sits on.

```csharp
static readonly Host Host = Host.Create("MyMod", o =>
{
    o.Log = MyLog.Info;                       // Facet's warnings, and the exceptions it catches
    o.Translate = english => Loc.T(english);  // an English key in, the shown text out
    o.Language = () => Settings.Language;     // "en", "ko", "zh", "ja", or a BCP-47 tag
    o.Read = key => UiStore.Get(key);         // window rects, picked tabs, folded sections
    o.Write = (key, value) => UiStore.Set(key, value);
});
```

## Host options

| Option | What it does |
|---|---|
| `Log` | Where Facet logs. Every delegate you hand Facet runs under a guard, and a throw is logged here instead of escaping. |
| `Translate` | Turns an English key into the text shown. Labels, buttons, tooltips and notes are stored as their English keys and translated through the host of the element they sit in, so page code never translates. |
| `Language` | Picks the fonts and the language of Facet's own words (below). |
| `Read`, `Write` | Facet's store: a window's rect under `window.<id>`, the picked tab, folded sections. Facet cannot own a file, so you supply one. |
| `Theme` | The host's theme. Unset, the host gets its own copy of `Theme.Dark`. See [Theming](theming.md). |
| `Cursor` | Sets the OS cursor for a `Cursors.Kind` and says whether it did; false falls back to Facet's drawn cursor. Return false for a kind you do not know: kinds are appended within a minor. Unset, Facet uses its own OS cursors on macOS and Windows and drawn ones elsewhere. |
| `WheelSpeed` | Panel pixels one wheel notch scrolls, asked on every scroll, so a setting applies at once. Unset, or 0 and below, is 60. |
| `RefreshMs` | How often bound rows re-read their getters (default 100 ms). |
| `SansFonts`, `MonoFonts` | Your own font lists; unset keeps Facet's. |
| `LabelIds` | A row built with no `Id` takes its label as its `Id`. See [Rows and regions](rows.md#regions). |

- **Store window positions apart from your settings.** A window drag writes its rect every frame: flush
  your store at most once a second, and keep it out of your real settings file, so a crash mid-write
  cannot corrupt settings.
- **`Host.Named(name)`** returns the first host made under a name; a second `Host.Create` with the same
  name works but is not registered. `Facet` is reserved for `Host.Fallback`, which logs through
  `UnityEngine.Debug.Log`.
- **A string is translated only by the table of whoever wrote it.** English keys carry no context, so
  one mod's "Undo" must never come out in another mod's words. Facet asks the host of the element, never
  a global table, which is why each mod brings its own host.

## Languages

A host's `Language` picks the fonts: Korean (`ko`), Chinese (`zh`) and Japanese (`ja`) draw through the
OS's CJK font, loaded on first use. Two CJK languages in one process share Han glyph forms: the first one
loaded wins. A BCP-47 tag works too: `Host.Language` reads only its primary subtag, lower-cased (`ko-KR` and
`KO_kr` are `ko`).

After a language change, `host.RelabelSurfaces()` relabels every surface made for that host (its windows and a
`SettingsWindow`'s) in place; `host.DisposeSurfaces()` disposes them all, and the host stays (`Host.Named` still
returns it).

**Facet's own words** (a Many row's "Mixed", the header's "Undo" and "Undo {0}", a canvas's "Move", a key row's "press a
key…", search's "Nothing matches.") come from Facet's table, which has English and Korean. A host may answer them
for other languages: Facet first asks the host's `Translate` for `"Facet:" + english` (`Facet:Mixed`,
`Facet:Undo {0}`). A null or empty answer, the key itself, or a throw falls back to Facet's table, so a host
answers only the keys it chose to define and its own "Undo" never reaches Facet's. The keys are Facet's English
words exactly as [`Facet/Core/Words.cs`](https://github.com/PrismMods/Facet/blob/main/Facet/Core/Words.cs) lists them (its Korean table holds every one): `Nothing matches.`,
`Search`, `Results for “{0}”`, `{0}: this page failed to build — see the log.`, `Run`, `Undo`, `Redo`,
`Undo {0}`, `Redo {0}`, `Sure?`, `Active`, `unbound`, `press a key…`, `Click the strip to add a stop.`,
`Stop colour`, `Position`, `Add stop`, `Remove stop`, `unavailable, see the log`, `Advanced`,
`Collapse sidebar`, `Expand sidebar`, `Move`, `Resize`, `Nudge`, `Delete`, `Bring forward`, `Send backward`,
`Mixed`, `OK`, `Cancel`. A pattern with `{0}` is filled after it is translated.

