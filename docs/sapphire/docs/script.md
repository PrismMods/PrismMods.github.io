# Script

A script adds logic to a level: react to keys, count hits, and run events when a condition is true. It compiles into ordinary events, so the level plays without the mod.

Open the editor with **Script** in the [level settings](level-settings.md). It marks errors while you type.

- **Compile** writes the events into the level and replaces the ones from last time.
- **Remove** deletes the compiled events and turns the templates back on.
- **Help** shows the language reference.

## Example

```
flag lights                    # off / on
counter hits 0..3 wrap         # stops at the ends without wrap
on key Up nohit:               # Up Down Left Right Action1 Action2 Confirm Any · release · nohit
    toggle lights
    hits += 1
    if hits == 3:
        run flash              # copies every event tagged "flash"
when lights:                   # runs each time the condition becomes true
    run grey
on miss at 40:                 # hit judgements work per tile and can only run
    run shake
```

## Language

| Part | Syntax |
|------|--------|
| On/off value | `flag name` |
| Number | `counter name lo..hi`. Add `wrap` to go back to the start at the end. |
| Named states | `state mode = calm, wild` |
| Conditions | `== != < > <= >=` with `and`, `or`, `not` |
| Key press | `on key Up:`. Keys are `Up`, `Down`, `Left`, `Right`, `Action1`, `Action2`, `Confirm` and `Any`. Add `release` to react when the key is let go. |
| Condition | `when …:` runs each time the condition becomes true |
| Hit judgement | `on miss at 40:` works on one tile and can only use `run` |

A key press also counts as a hit. Add `nohit` to stop that.

## Templates

`run flash` plays the events that have the tag `flash`. Those events are templates: **Compile** puts working copies on the host tile and turns the originals off. The host is tile 0. Write `host N` to use another one.

## How it works

The game can change which events a key runs while the level plays. The compiler uses this as memory: it makes one group of events for each state and key.

## Limits

- Events that change the path or timing, such as SetSpeed, Twirl and Pause, can't be used with `run`. They are skipped.
- All variables together can have at most **256** combinations.
- Test from the start of the level.
