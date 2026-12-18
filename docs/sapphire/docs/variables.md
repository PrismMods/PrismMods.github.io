# Level variables

Level variables are named values that you can use in number fields. Use them for numbers that appear in many
places, such as the length of one beat, so that you can change them in one place. Open the table with
**Variables** in the [level settings](level-settings.md).

```text
bpm = 180
beat = 60/$bpm
```

**+ Variable** adds a row. Names use letters, digits and `_`, and each name must be unique. A variable can use
the variables above it.

## Use variables in number fields

Type a formula such as `$beat*2` in **any** number field: event settings, X and Y, or level settings. The
field keeps the formula and is tinted. Hover over the field to see its value. The event itself stores the
result.

- When you change a variable, every formula in the level is worked out again, as one undo step.
- When you rename a variable, the formulas that use it are updated.
- You cannot [drag the label](fields.md#drag-a-label-to-change-a-value) of a field that has a formula.

## Example: Drive every camera move from one value

This example makes every camera move last one bar of four beats, and then changes them all at once.

1. Open the level settings, and choose **Variables**. The variable table opens.
2. Press **+ Variable**. A new row appears.
3. Name the variable `bar`, and set its value to `4`.
4. Select a tile with a MoveCamera event, and open the event's settings.
5. Type `$bar` in its duration field, and press `Enter`. The field is tinted, and hovering over it shows `4`.
6. Repeat step 5 for the other MoveCamera events.
7. Go back to the variable table, and change `bar` to `2`. Every duration that uses `$bar` changes to `2` at
   once, as one undo step.

## Save variables with the level

The level file holds plain numbers, so the level plays without the mod. The formulas are saved in a separate
`sapphire` section that the game ignores.

!!! warning
    If you save the level in the editor without Sapphire, the numbers stay, but the formulas are lost.
