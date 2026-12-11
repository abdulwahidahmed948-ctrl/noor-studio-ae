# First launch

1. Launch After Effects.
2. Open or create a composition.
3. Open **Window → Extensions → NOOR STUDIO**.

If the menu entry is missing, see [Troubleshooting](Troubleshooting.md).

## The connection bar

- **Connected to After Effects** — the host engine answered and the active
  composition is known.
- **No active composition** — click into a composition timeline.
- **Not connected** — the panel is being viewed outside After Effects (for
  example in a browser) or the host script did not load.

The chip on the right shows the active composition name, resolution, frame rate
and the number of selected layers. It refreshes every three seconds.

## Your first transition

1. Put two footage layers in a composition, one above the other.
2. Select **both** layers (the top one is treated as the incoming shot).
3. Open **Transitions** and choose a preset.
4. Adjust Duration, Intensity, Easing and Direction.
5. Click **Apply to selection**.
6. Move the playhead over the animated range and scrub.

For a single layer, the preset creates an entrance and an exit around the
playhead instead of a two-shot transition.

## Your first glass lower third

1. Open **Glass** and choose a style.
2. Set the title and subtitle text, tint, accent, frost blur, opacity and width.
3. Click **Build in composition**.
4. In the timeline, select the null named `GLASS - MOVE` and drag it to position
   the whole group. Scale it with the normal AE scale property.
5. Edit `GLASS - TITLE` and `GLASS - SUBTITLE` as normal text layers.
6. Adjust `Glass Opacity`, `Frost Blur`, `Corner Radius`, `Animation Speed`,
   `Glass Tint`, `Text Color` and `Accent Color` in the Effect Controls panel.

The frost is a real blurred duplicate of the footage behind the panel, clipped
with a track matte. If there is no footage, the panel is built with a tinted
glass fallback and the panel reports a note.

## Preview in AE

**Preview in AE** builds the preset in a separate 6-second composition and opens
it. It never modifies your active composition. You can keep the preview comp or
delete it.

## Favorites and recents

Tap the star on a card or in the detail sheet. Favorites and recents are stored
locally in the panel, not in the cloud.

## Language

Use the **AR / EN** button in the header. The panel switches between English and
Arabic with a full right-to-left layout.
