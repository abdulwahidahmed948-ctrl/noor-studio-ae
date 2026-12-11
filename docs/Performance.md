# Performance

## Panel

- Single library index (`data/library.json`, ~280 KB for 639 presets).
- Cards render once per view; filtering is in-memory.
- Previews are CSS gradients and transforms. Only the hovered card animates.
- No background polling except a 3-second context refresh when connected.
- No network requests at runtime.

## Host

- Presets create only the layers they need.
- Transitions reuse the selected layers, adding effects and keyframes.
- Glass builds one frost duplicate per panel, five to eight shape layers, two
  text layers and two nulls.
- All presets run inside one undo group.
- Diagnostics creates and removes a temporary composition; it does not touch the
  active comp.

## Resolution scaling

Panel sizes, text sizes, blur radii, accent widths and animation offsets are
multiplied by `comp.width / 1920`. A 4K glass panel is proportionally larger, not
a tiny 1080p block in the corner.

## Known performance considerations

- 4K frost blur is the heaviest part of a glass lower third. Reduce iterations
  or blur radius if the machine struggles.
- Particle presets depend on CC Particle World and can be expensive; they are
  generated only when the effect is available.
- The engine writes keyframes in seconds, so high frame rates do not multiply
  the number of keys.

## Measurements

No in-After Effects performance measurement was performed because the CEP panel
was not launch-tested. After Effects 2023 was present during final validation. The panel itself was exercised in Chromium at
430×900 and 320×720 with no console errors. Do not treat this as an AE
performance benchmark.
