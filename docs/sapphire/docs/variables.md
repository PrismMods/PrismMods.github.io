# Level Variables

Level variables are named values for number fields, so that one change updates every field that uses them. Open
the table with **Variables** in the [level settings](level-settings.md).

```text
bpm = 180
beat = 60/$bpm
```

**+ Variable** adds a row. Names use letters, digits and `_` and must be unique. A variable can use those above
it.

## Use Variables in Number Fields

Type a formula such as `$beat*2` in any number field. The field keeps the formula and is tinted; hover over it to
see the value. Changing a variable recalculates every formula, and renaming one updates them.

## Save Variables with the Level

The level file holds plain numbers, so it plays without the mod. Formulas are saved in a `sapphire` section that
the game ignores.

!!! warning
    Saving the level without Sapphire keeps the numbers and loses the formulas.
