# Transitions

96 presets in 23 categories. Every transition writes keyframes (and, where
useful, native effects) directly to the selected layers. Nothing is baked and
nothing requires a third-party plugin.

## Categories

| Category | Presets | Behaviour |
|---|---|---|
| Zoom Transitions | Punch Zoom, Snap Zoom, Slow Push, Zoom Blur | scale + opacity, optional directional blur |
| Smooth Transitions | Soft Fade, Glide, Cross Dissolve, Calm Drift | opacity and subtle scale |
| Camera Transitions | Dolly In, Rack Focus, Handheld Push, Crane Up | camera-style scale/position with blur |
| Blur Transitions | Whip Blur, Focus Pull, Bokeh Fade, Radial Blur | Directional Blur + Fast Box Blur |
| Motion Transitions | Slide Left, Rise Up, Push Through, Skew Shift | position keyframes |
| Glitch Transitions | RGB Glitch, Digital Tear, Signal Loss, Pixel Shift | Turbulent Displace + Mosaic + opacity flicker |
| Light Transitions | Light Leak, Flash Burn, Lens Flare Cut, Leak Sweep | Glow + additive flash solid |
| Cinematic Transitions | Letterbox Cut, Film Fade, Anamorphic, Trailer Cut | animated letterbox bars, scale, fade |
| Distortion Transitions | Ripple, Warp, Heat Haze, Shockwave | Turbulent Displace + Wave Warp |
| Liquid Transitions | Liquid Glass, Water Ripple, Melt, Fluid Wipe | CC Glass (when available) + distortion |
| Shape Transitions | Circle Iris, Blind Wipe, Line Wipe, Polygon Wipe | Linear Wipe / Radial Wipe |
| 3D-style Transitions | Card Flip, Swing, Cube Turn, Depth Push | 3D layer + Y rotation |
| Glass Transitions | Frost Wipe, Shatter, Glass Slide, Prism | blur, scale and glass distortion |

## How selection is interpreted

- **Two or more layers selected** — the top selected layer is the *incoming*
  shot, the next selected layer is the *outgoing* shot. Both are animated over
  the same duration at the playhead.
- **One layer selected** — an entrance is created at the playhead, followed by a
  held section and an exit. This is useful for titles and cutaways.

Layer in/out points are extended when required so the animation is not cut off.
The engine reports every change in the result toast.

## Editable result

All values remain native:

- transform keyframes with Bézier easing
- native effects with animatable parameters
- 3D switches and motion-blur flags

Select the layer and open the Graph Editor or Effect Controls to refine.

## Tips

- Slow down `Duration` for cinematic cuts; 0.3–0.5 s suits beat edits.
- `Intensity` scales the distance, scale and blur strength.
- `Direction` changes slide/wipe direction. It has no effect on zoom or fade.
- Motion blur is enabled on the layer; turn on the composition motion-blur
  switch to see it.
- For a transition between footage, both layers should overlap in time.
