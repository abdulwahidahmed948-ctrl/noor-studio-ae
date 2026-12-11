# Animation Assistant

12 one-click animation actions for selected layers. They work on footage,
pre-comps, text, shapes and nulls.

| Action | What it does |
|---|---|
| Fade In | opacity 0 → current value |
| Fade Out | opacity current → 0 |
| Pop In | scale 0 → overshoot → 100 with fade |
| Rise In | position rises from below with fade |
| Slide In | slide from the side with fade |
| Scale In | scale 0 → 100 with fade |
| Rotate In | rotation offset → current value |
| Stagger In | per-layer offset plus rise |
| Float Loop | expression-driven sine float |
| Pulse Loop | expression-driven opacity/scale pulse |
| Easy Ease Keys | Bézier + 33% influence on every key |
| Expo Ease Keys | Bézier + 88% influence on every key |

## Duration and easing

- Duration is the length of the animation in seconds.
- Easing applies Bézier influence to the generated keys.
- Intensity scales distance, rotation and overshoot.
- Stagger offsets each selected layer by the given number of seconds.

## Notes

- The animation starts at the playhead, not at each layer's in point.
- Existing keyframes are preserved; new keys are added at the playhead.
- Easy Ease Keys walks every animatable property of the selected layers,
  including effects and text properties, and applies interpolation to every key.
- Loop actions use expressions, so they continue for the whole layer duration.
