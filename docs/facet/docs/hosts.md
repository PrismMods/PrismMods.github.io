# Hosts and Languages

A **host** is how Facet reaches your mod. Every element belongs to the host of the surface it sits on, which Facet
uses for logging, translation, window storage and the theme. Create one host per mod with `Host.Create`, as
[Use It from a Mod](quickstart.md#1-create-a-host) shows.

## Host Options

Set the options in the configure lambda of `Host.Create`:

| Option | Purpose |
|---|---|
| `Log` | Receives Facet's messages. Exceptions thrown by your delegates are caught and logged here. |
| `Translate` | Turns an English key into text to show, or returns null to keep the key. See [Translate Your Text](#translate-your-text). |
| `Language` | Returns the language code, which selects the fonts. See [Language Selection](#language-selection). |
| `Read`, `Write` | Storage for window positions (`window.<id>`), tab choices (`tab.<page>#<n>`) and folded sections (`fold.<page>/<title>`). See [Store Window Positions](#store-window-positions). |
| `Theme` | The host's theme. When it is not set, the host gets its own copy of `Theme.Dark`. See [Theming](theming.md). |
| `Cursor` | Sets the OS cursor for a `Cursors.Kind` and returns true if it did. Return false for unknown kinds. When unset, Facet uses its own OS cursors on macOS and Windows, and drawn cursors elsewhere. |
| `WheelSpeed` | Panel pixels per wheel notch. Unset, zero or a negative value means 60. Read on every scroll. |
| `RefreshMs` | How often bound rows read their getters, in milliseconds. Default 100. |
| `SansFonts`, `MonoFonts` | Your own font lists (`string[][]`). When unset, Facet uses its own. |
| `SearchAlias` | A second text that a row answers to in search, such as an English name for a key that is not a word. |
| `LabelIds` | A row built without an `Id` takes its label as its `Id`. See [Layout and Regions](layout.md#regions). |

## Store Window Positions

Facet cannot write files, so your mod supplies the storage through `Read` and `Write`. A window drag writes the
window's rect on every frame. Keep the values in memory, and write them to a file that is separate from your settings,
at most once a second:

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

Without `Read` and `Write`, a window still reopens where it was left during the same session, but not after the game
restarts.

## Translate Your Text

Facet asks the host of the element to translate its text, so each mod's translations stay with that mod. A translator
receives the English key and returns the text, or null when it has none. The following translator answers in Korean and
keeps English otherwise:

```csharp
static readonly Dictionary<string, string> Korean = new Dictionary<string, string>
{
    { "Enabled", "사용" },
    { "Opacity", "불투명도" },
};

o.Translate = english =>
    Settings.Language == "ko" && Korean.TryGetValue(english, out var text) ? text : null;
```

A null or empty answer, the key itself, or an exception shows the English key.

### Built-In Text

Some text belongs to Facet, such as **Mixed**, **Undo** and the search message **Nothing matches.** Facet translates
these with its own English and Korean table. A host can supply its own translation by answering the key
`"Facet:" + english`. If the host returns null, empty or the key itself, Facet uses its own table. The keys are the
English words in [`Facet/Core/Words.cs`](https://github.com/PrismMods/Facet/blob/main/Facet/Core/Words.cs).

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

A pattern with `{0}` is filled in after translation, so the translation decides where the inserted text goes.

## Language Selection

`Language` selects the fonts. Korean (`ko`), Chinese (`zh`) and Japanese (`ja`) draw through the operating system's CJK
font, which Facet loads on first use. A BCP-47 tag works too: Facet reads only its primary subtag, in lower case, so
`ko-KR` and `KO_kr` both mean `ko`.

Two CJK languages in one process share the forms of Han characters, and the language loaded first decides them. For
example, if Chinese loads first, Japanese kanji draw in Chinese shapes. One CJK language per process is drawn exactly.

### Switch Language at Run Time

Call `RelabelSurfaces` after the language changes. It translates every keyed text on every surface of the host, in place:

```csharp
static void SetLanguage(string language)
{
    Settings.Language = language;
    MyModUi.Host.RelabelSurfaces();
}
```

`DisposeSurfaces` disposes every surface of the host, for example when your mod unloads. The host remains, and
`Host.Named` still returns it.

## Host Names

`Host.Named(name)` returns the first host created under a name. A later `Host.Create` with the same name returns a
working host that is not registered under the name. The name `Facet` is reserved for `Host.Fallback`, which logs
through `UnityEngine.Debug.Log`.
