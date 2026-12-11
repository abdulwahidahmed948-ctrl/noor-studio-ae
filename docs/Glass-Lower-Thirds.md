# Glass Lower Thirds

89 glass presets in 18 categories, plus a fully editable controller-driven
build.

![Glass preset detail](../screenshots/panel-glass.png)

## Categories

1. Frosted Glass Lower Thirds
2. Liquid Glass Lower Thirds
3. Crystal Glass Titles
4. Transparent Glass Panels
5. Reflective Glass Titles
6. Cinematic Glass Nameplates
7. Luxury Glass Titles
8. Modern News Lower Thirds
9. Glass Social Media Titles
10. Glass Information Panels
11. Animated Glass Labels
12. Glass HUD Elements

## What is actually built

- A **frost layer** — a real duplicate of the footage behind the panel, blurred
  with Fast Box Blur and clipped by an animated rounded-rectangle track matte.
  This is genuine frosted glass, not a flat image.
- A **tinted glass panel** — shape layer with an editable fill opacity and
  corner radius.
- **Edge and highlight layers** — 1.6 px edge stroke and a specular top line.
- **Light sweep** — a masked gradient solid in Screen mode that travels across
  the panel with an expression.
- **Title and subtitle** — real text layers.
- **Accent bar** — shape with a glow, tied to the accent colour.
- **Two nulls** — `GLASS - MOVE` for position/scale and `GLASS - ANIM` for the
  entrance/exit animation (expressions or keyframes).

## Editable controls

Select `GLASS - MOVE` and open **Effect Controls**:

| Control | Effect |
|---|---|
| Glass Opacity | tint strength / panel transparency |
| Frost Blur | blur radius of the real footage behind the panel |
| Corner Radius | rounded-corner radius |
| Animation Speed | entrance/exit speed percentage (build-time in keyframe mode) |
| Glass Tint | colour applied to the panel |
| Text Color | title and subtitle colour |
| Accent Color | accent bar, HUD ticks, news flag and sweep tint |

Directly editable:

- `GLASS - TITLE` and `GLASS - SUBTITLE` text layers
- the null's Position and Scale properties (move and scale the whole group)
- layer in/out points for duration
- every effect and shape property added by the build

## Animation

Choose the animation mode when building:

- **Expressions** (default) — the entrance/exit read the `Animation Speed`
  control and the group's in/out points. Trimming or retiming the `GLASS - MOVE`
  layer changes the animation immediately, without editing expressions.
- **Keyframes** — the entrance/exit are baked as editable Bézier keyframes on
  `GLASS - ANIM` (opacity and position). Animation Speed is used at build time;
  after building, edit the keys directly. This mode is useful when you need
  traditional keyframes for a template or a handoff.

Both modes use the same visual stack and remain fully editable.

## Alignment and sizing

The build parameters include alignment (left / centre / right) and panel width
as a percentage of the composition. All values scale with the composition width
(1080p, 2K and 4K use proportional sizes).

## If there is no footage behind the panel

The panel is still built with the tint/highlight/sweep stack, and the result
toast explains that the frost fallback was used. Select a footage layer before
building to get the real blurred backdrop.

## Performance note

The frost duplicate carries a Fast Box Blur. On 4K compositions, reduce
`Frost Blur` or set the blur iterations to 2 if playback is slow. The rest of the
block is shape and text geometry.
