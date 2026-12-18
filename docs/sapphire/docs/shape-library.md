# Shape library

The shape library holds runs of tiles that you can place again and again: built-in shapes from common
charting patterns, and shapes you save yourself. Open it from the toolbar. It can float as a window or sit in
a sidebar, and you can resize it from any edge.

## Place a shape

1. Select a tile.
2. Choose a category and a shape. The preview draws the path.
3. Choose a variant, if the shape exists with more than one number of keys.
4. Set the repeat count, and press **Insert**.

The run is added after the selected tile as one undo step.

- Each tile's angle is an editable field. When you change one, the others adjust so that the total stays the
  same. `t` marks tiles with a Twirl.
- **Rotate** mirrors the shape.
- On a tile that already spins the other way, the shape is mirrored for you, so that its angles and beats stay
  the same.

## Built-in categories

The categories start folded; click one to open it. Most of the shapes come from 이하늘's charting guide.

| Category | Shapes |
|----------|--------|
| **Curves** | Curves of 8, 12, 16 or 32 tiles per half turn |
| **Pseudo curves** | Curves in which every tile is a pseudo |
| **Pseudo polygons** | A triangle, a square, and circles of 24 or 32 pseudo pairs |
| **Triplet chords** | **Triplet ring**, **Triplet line** and **Triplet curve 15+45** |

The default repeat count makes half a turn, or closes the figure.

## Create your own shapes

Press **+ Shape** to open the **New shape** form, and fill in the **Name**, the **Category** and the
**Angles**. The angles use the same notation as the [angle pad](quick-chart.md#angle-syntax), for example
`30t 30t 180`. **From selection** fills in the angles and Twirls of the tiles you have selected. Your own
shapes start with a repeat count of 1.

**+ Category** adds a category. Deleting a category with `×` also deletes its shapes, after a confirmation.
Shapes and categories are kept after a restart.

The angle pad's **Add to Shape Library** button also saves runs here, in the **From Angle Pad** category.

### Example: Save a run you charted

The following steps save four tiles you have already charted, so that you can place them elsewhere:

1. Select the four tiles in the level, from the first to the last.
2. Open the shape library from the toolbar, and press **+ Shape**. The **New shape** form opens.
3. Type a name, such as `My stairs`, and choose a category.
4. Press **From selection**. The **Angles** field fills with the angles of the selected tiles, with `t` on each
   tile that has a Twirl.
5. Press **Create**. The shape appears in its category, with a preview.

To place it, select another tile, choose **My stairs** in the library, and press **Insert**.
