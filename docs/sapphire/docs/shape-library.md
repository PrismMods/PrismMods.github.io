# Shape library

The shape library holds runs of tiles you can place again and again. Open it from the toolbar. It can float or sit in a sidebar, and you can resize it from any edge.

## Placing a shape

1. Select a tile.
2. Pick a category and a shape. The preview draws the path.
3. Pick a variant if the shape has more than one key count.
4. Set the repeat count and press **Insert**.

The run is added after the selected tile as one undo step.

- Each tile's angle is a field. When you change one, the others adjust so that the total stays the same. `t` marks tiles with a Twirl.
- **Rotate** mirrors the shape.
- On a tile that already spins the other way, the shape is mirrored for you, so its angles and beats stay the same.

## Built-in categories

They start folded. Click one to open it. Most of the shapes come from 이하늘's charting guide.

| Category | Shapes |
|----------|--------|
| **Curves** | Curves of 8, 12, 16 or 32 tiles per half turn |
| **Pseudo curves** | Curves where every tile is a pseudo |
| **Pseudo polygons** | A triangle, a square and circles of 24 or 32 pseudo pairs |
| **Triplet chords** | **Triplet ring**, **Triplet line** and **Triplet curve 15+45** |

The default repeat count makes half a turn or closes the figure.

## Your own shapes

Press **+ Shape** and fill in the name, the category and the angles. The angles use the same notation as the [angle pad](quick-chart.md#syntax), for example `30t 30t 180`. **From selection** takes the angles and Twirls of the tiles you have selected. Your shapes start with a repeat count of 1.

**+ Category** adds a category. Deleting a category with `×` also deletes its shapes, after a confirmation. Shapes and categories stay after a restart.

The angle pad's **Add to Shape Library** button saves runs here too, in the **From Angle Pad** category.
