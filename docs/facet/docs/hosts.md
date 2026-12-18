# Hosts and languages

Everything that Facet builds belongs to a **host**. A host is how Facet reaches your mod: it logs through
the host, translates your text through it, stores window positions through it, and takes its colours
from it. This arrangement lets Facet work in any mod without naming a mod loader or a file. Each mod
creates one host with `Host.Create`, once, and every element finds its host through the surface it sits
on.

The following host sets every common option. In the examples on this page, `MyLog`, `Loc`, `Settings`,
`UiStore`, `SaveUiStore` and `Japanese` stand for your mod's own code. Each option is explained in the
table below:

```csharp
public static readonly Host Host = Host.Create("MyMod", o =>
{
    o.Log = message => MyLog.Info(message);       // Facet's warnings, and the exceptions it catches
    o.Translate = english => Loc.T(english);      // an English key in, the text to show out
    o.Language = () => Settings.Language;         // "en", "ko", "zh", "ja", or a BCP-47 tag such as "ko-KR"
    o.Read = key => UiStore.Get(key);             // window positions, chosen tabs, folded sections
    o.Write = (key, value) => UiStore.Set(key, value);
    o.WheelSpeed = () => Settings.ScrollSpeed;    // panel pixels per wheel notch
});
```

## Host options

| Option | What it does |
|---|---|
| `Log` | Receives Facet's messages. Every delegate that you hand to Facet runs under a guard, and an exception it throws is logged here instead of escaping into the game. |
| `Translate` | Turns an English key into the text to show. Labels, buttons, tooltips and notes are stored as their English keys and translated through the host of the element they sit in, so page code never translates. A null or empty answer, or an exception, shows the English key unchanged. |
| `Language` | Selects the fonts and the language of Facet's own words (see [Language selection](#language-selection)). |
| `Read`, `Write` | Facet's storage: a window's position under `window.<id>`, the chosen tab of a tab row under `tab.<page>#<n>`, and folded sections under `fold.<page>/<title>`. Facet cannot own a file, so your mod supplies the storage. |
| `Theme` | The host's theme. When it is not set, the host receives its own copy of `Theme.Dark`. See [Theming](theming.md). |
| `Cursor` | Sets the operating system's cursor for a `Cursors.Kind` and returns whether it did; false makes Facet draw its own cursor. Return false for any kind your hook does not recognise, because new kinds are appended within a minor version. When it is not set, Facet uses its own OS cursors on macOS and Windows and drawn cursors elsewhere. |
| `WheelSpeed` | The number of panel pixels that one wheel notch scrolls. Facet asks on every scroll, so a change to the setting applies at once. Unset, zero or a negative value means 60. |
| `RefreshMs` | How often bound rows read their getters again, in milliseconds (default 100). |
| `SansFonts`, `MonoFonts` | Your own font lists. When they are not set, Facet uses its own. |
| `LabelIds` | A row built without an `Id` takes its label as its `Id`. See [Rows and regions](rows.md#regions). |

## Store window positions

A window drag writes the window's rect on every frame. Keep these values in memory, write them to disk
at most once a second, and keep them in a file apart from your real settings, so that a crash during a
write cannot damage the settings. The following sketch does all three:

```csharp
static readonly Dictionary<string, string> UiStore = new Dictionary<string, string>();
static bool _uiDirty;
static float _nextFlush;

// In Host.Create:
o.Read = key => UiStore.TryGetValue(key, out var value) ? value : null;
o.Write = (key, value) => { UiStore[key] = value; _uiDirty = true; };

// In your per-frame update:
if (_uiDirty && Time.unscaledTime >= _nextFlush)
{
    SaveUiStore(UiStore);   // your own file, separate from the settings file
    _uiDirty = false;
    _nextFlush = Time.unscaledTime + 1f;
}
```

Without `Read` and `Write`, a window still reopens where it was left during the same session, but not
after the game restarts.

## Translate your text

A string is translated only by the table of the mod that wrote it. English keys carry no context: one
mod's "Undo" may mean "remove a patch", and must never appear in another mod's wording. Facet therefore
asks the host of the element, never a global table, and that is why each mod brings its own host.

A translator receives the English key and returns the translated text, or null when it has none. The
following translator answers in Korean from a dictionary and leaves every other language in English:

```csharp
static readonly Dictionary<string, string> Korean = new Dictionary<string, string>
{
    { "Enabled", "사용" },
    { "Opacity", "불투명도" },
};

o.Translate = english =>
    Settings.Language == "ko" && Korean.TryGetValue(english, out var text) ? text : null;
```

## Language selection

A host's `Language` selects the fonts. Korean (`ko`), Chinese (`zh`) and Japanese (`ja`) draw through the
operating system's CJK font, which Facet loads on first use. A BCP-47 tag also works: Facet reads only its
primary subtag, in lower case, so `ko-KR` and `KO_kr` both mean `ko`.

Two CJK languages in one process share the forms of Han characters, and the language loaded first
decides them. For example, if Chinese loads first, Japanese kanji draw in Chinese shapes. A single
language per process is always drawn correctly.

### Switch language at run time

After the language changes, call `RelabelSurfaces` on the host. It translates every keyed text on every
surface made for that host (its windows, and a `SettingsWindow`'s) in place, without a rebuild:

```csharp
static void SetLanguage(string language)
{
    Settings.Language = language;   // the value o.Language returns
    MyModUi.Host.RelabelSurfaces();
}
```

`DisposeSurfaces` disposes every surface made for the host, for example when your mod unloads. The host
itself remains, and `Host.Named` still returns it.

### Facet's own words

Some text belongs to Facet rather than to your mod: a multi-selection row's "Mixed", the header's "Undo"
and "Undo {0}", a canvas's "Move", a key row's "press a key…" and search's "Nothing matches.". Facet's
own table supplies these in English and Korean.

A host can supply them in other languages. Facet first asks the host's `Translate` for the key
`"Facet:" + english` (for example `Facet:Mixed` or `Facet:Undo {0}`). A null or empty answer, the key
itself, or an exception falls back to Facet's table. A host therefore answers only the keys it chooses to
define, and its own "Undo" never replaces Facet's. The following translator adds Japanese for three of
Facet's words:

```csharp
o.Translate = english =>
{
    if (Settings.Language != "ja") return null;
    switch (english)
    {
        case "Facet:Search": return "検索";
        case "Facet:Undo": return "元に戻す";
        case "Facet:Undo {0}": return "{0}を元に戻す";
        default: return Japanese.TryGetValue(english, out var text) ? text : null;
    }
};
```

A pattern with `{0}` is filled in after it is translated, so the translation decides where the inserted
text goes. The keys are Facet's English words exactly as
[`Facet/Core/Words.cs`](https://github.com/PrismMods/Facet/blob/main/Facet/Core/Words.cs) lists them (its
Korean table holds every one): `Nothing matches.`, `Search`, `Results for “{0}”`,
`{0}: this page failed to build — see the log.`, `Run`, `Undo`, `Redo`, `Undo {0}`, `Redo {0}`, `Sure?`,
`Active`, `Unbound`, `press a key…`, `Click the strip to add a stop.`, `Stop colour`, `Position`,
`Add stop`, `Remove stop`, `unavailable, see the log`, `Advanced`, `Collapse sidebar`, `Expand sidebar`,
`Move`, `Resize`, `Nudge`, `Delete`, `Bring forward`, `Send backward`, `Mixed`, `OK`, `Cancel`,
`Press a key`, `Press a key or chord`.

## Host names

`Host.Named(name)` returns the first host created under a name. A second `Host.Create` with the same name
still returns a working host, but that host is not registered under the name. The name `Facet` is
reserved for `Host.Fallback`, which logs through `UnityEngine.Debug.Log`.
