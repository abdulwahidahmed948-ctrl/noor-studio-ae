# Control-depth analysis

**Reference:** KADER AE 2.14.0, 303 components, 36 categories.
**Measured:** 10,633 control instances and 1,414 unique control ids.
**NOOR STUDIO 1.0.0:** 639 presets, 135 packs, 10,566 parameter instances,
59 unique parameter ids.

## Why the unique-id counts differ

The reference declares a new control id for almost every visual slot. Common
examples include `accent`, `accent2`, `accent3`, `bar1`, `bar2`, `barColor`,
`barWidth`, `card1`, `card2`, `line1`, `line2`, `box1`, `box2`, `item1` …
`item12`. A component with ten cards repeats the same concepts ten times with a
different suffix. The 1,414 unique ids therefore describe **scene-specific slot
names**, not 1,414 independent behaviours.

NOOR uses one semantic control set shared by every preset. For example:

- `accent` is the accent colour for every family; `colorA`/`colorB` are the two
  graphic accents.
- `posX`/`posY`/`scalePct`/`rotation`/`opacity` transform the whole graphic.
- `title`/`subtitle`/`titleTracking`/`subtitleTracking` control glass text.
- `font`, `fontSize`, `tracking`, `leading`, `strokeWidth`, `strokeColor`,
  `shadow`, `glow`, `align` and `textCase` control text.
- `duration`, `easing`, `intensity`, `stagger`, `direction`, `blur`,
  `rotation`, `scalePct`, `flash`, `flashColor`, `letterbox` and `motionBlur`
  control transitions.

This is deliberate. Duplicating a control ten times to raise a count would not
add a capability, and the directive explicitly forbids that.

## What was added in this pass

The previous build had 5,833 parameter instances and 34 unique ids. This build
adds:

| Area | Added controls |
|---|---|
| Transitions | Motion blur amount, rotation, scale accent, light flash, flash colour, cinematic bars, layer motion-blur toggle |
| Text | Font family, stroke width/colour, shadow, line height, alignment, text case, glow |
| Glass | Text colour, border colour/width, top-highlight strength, text shadow, title/subtitle tracking, font family, light-sweep toggle, accent-bar toggle, refraction amount |
| Graphics | Subtitle, accent A/B, scale, position X/Y, rotation, opacity |
| Color | Exposure, contrast, temperature, tint, vibrance, camera log profile, optional `.cube` LUT |
| Tools | Safe zones, compare, speed ramp, audio spectrum, organiser, cache purge, plug-in directory, beat markers, ducking, auto zoom, frame still, chart, captions, transcript edit, silence cut, motion curves, log conversion |

The result is 10,566 parameter instances, close to the reference's
10,633, with fewer duplicated definitions.

## Controls that remain scene-specific by design

Some reference controls address one object inside one scene, for example the
fifth card's border colour or the third word's highlight. NOOR does not expose a
separate panel slider for every object. Instead:

1. The generated composition contains real, named, editable layers.
2. Every layer keeps its native After Effects transform, fill, stroke, effect
   and text properties.
3. Per-object changes are made directly in Effect Controls or the Timeline,
   which is the normal After Effects workflow.

This keeps the panel usable at 430 px and avoids 1,400 near-duplicate sliders.
The comparison matrix records the reference control count for every component so
the difference is visible, not hidden.

## Verification method

- `node SOURCE/tools/parity-report.js` recomputes the counts from
  `DOCUMENTATION/KADER-AE-2.14.0-Inventory.json` and `LIBRARY/library.json`.
- `node SOURCE/tools/audit.js` validates every parameter type, default and
  preset execution.
- `TESTS/logo-role-verification.json` is unrelated to control depth and is
  listed here only to avoid confusion with the separate logo audit.

No result in this document is an in-After Effects test. After Effects is not
installed on the build machine; see `TESTS/AE-VERIFICATION.md`.
