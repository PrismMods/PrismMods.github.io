# Level variables

Level variables are named values you can use in number fields. Open the table with **Variables** in the [level settings](level-settings.md).

```
bpm = 180
beat = 60/$bpm
```

**+ Variable** adds a row. Names use letters, digits and `_`. A variable can use the ones above it.

## Using them

Type a formula such as `$beat*2` in **any** number field: event settings, X and Y, or level settings. The field keeps the formula and is tinted. Hover it to see the value. The event itself stores the result.

- When you change a variable, every formula in the level is worked out again, as one undo step.
- When you rename a variable, the formulas that use it are updated.
- You can't [drag the label](fields.md#dragging-a-label) of a field that has a formula.

## Saving

The level file holds plain numbers, so the level plays without the mod. The formulas are saved in a separate `sapphire` section that the game ignores.

!!! warning
    If you save the level in the editor without Sapphire, the numbers stay but the formulas are lost.
