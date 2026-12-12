# Number fields

## Arithmetic

You can type a calculation in any number field: `180*2`, `100/3`, `(1+2)*45`. It is worked out when you leave the field. `^`, `%`, `pi`, `tau` and `e` also work.

Division keeps the decimals, unlike in the game's own fields: `10/4` is `2.5`.

Fields also accept [level variables](variables.md), such as `$beat*2`. Text fields, such as image paths, are never calculated.

## Moving between fields

`Tab` goes to the next field in the window and `Shift+Tab` to the previous one. Both save the value.

## Dragging a label

Drag the label of a number left or right to change the value. This works in the event, level and decoration settings and in the tool windows.

- Hold `Shift` for small steps, or `Ctrl`/`Cmd` for large ones.
- The cursor wraps around at the edge of the window, so you can keep dragging.
- One drag is one undo step.
- Middle-click a label in the event, level or decoration settings to go back to the game's default.

Fields with a formula can't be dragged.

## Undo

`Ctrl+Z` and `Ctrl+Shift+Z` also work while you are typing in a Sapphire field. They leave the field and undo or redo in the editor.

## Tag suggestions

Tag fields, the bulk edit filter and the decoration search suggest tags as you type. `Tab` takes the first one, and `Tab` again goes to the next.

## Search

Search fields sort the best matches first. You don't have to type the whole name, only letters in the right order: `mvcam` finds *Move Camera*. This works for events, filters, settings and the manual.
