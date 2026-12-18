# Number fields

Sapphire changes how number fields work in the editor: they accept calculations, their labels can be dragged
to change the value, and search fields find names from a few letters. This page describes each of these.

## Arithmetic in number fields

You can type a calculation in any number field, for example `180*2`, `100/3` or `(1+2)*45`. It is worked out
when you leave the field. `^`, `%`, `pi`, `tau` and `e` also work.

Division keeps the decimals, unlike in the game's own fields: `10/4` is `2.5`.

Fields also accept [level variables](variables.md), such as `$beat*2`. Text fields, such as image paths, are
never calculated.

### Example: Enter an angle of one third of a circle

1. Select a tile, and open a number field in its event settings, such as the rotation of a MoveCamera event.
2. Type `360/3`.
3. Press `Tab` to leave the field. The field shows `120`, and the next field is selected.

## Move between fields

`Tab` goes to the next field in the window, and `Shift+Tab` to the previous one. Both save the value.

## Drag a label to change a value

Drag the label of a number left or right to change its value. This works in the event, level and decoration
settings, and in the tool windows.

- Hold `Shift` for small steps, or `Ctrl` (`Cmd` on a Mac) for large ones.
- The pointer wraps around at the edge of the window, so you can keep dragging.
- One drag is one undo step.
- Middle-click a label in the event, level or decoration settings to return to the game's default value.

Fields with a formula cannot be dragged.

## Undo while typing

`Ctrl+Z` and `Ctrl+Shift+Z` also work while you are typing in a Sapphire field. They leave the field, and undo
or redo in the editor.

## Tag suggestions

Tag fields, the bulk edit filter and the decoration search suggest tags as you type. `Tab` takes the first
suggestion, and `Tab` again goes to the next one.

## Search fields

Search fields sort the best matches first. You do not have to type the whole name, only some of its letters in
the right order: `mvcam` finds *Move Camera*. This works for events, filters, settings and the manual.
