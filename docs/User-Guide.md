# NOOR STUDIO — User Guide

**Version 1.0.0 · Windows · Adobe After Effects 2021+**

NOOR STUDIO is a free CEP extension that applies transitions, animated text,
glass lower thirds, motion graphics, effects and color looks inside After
Effects. Every preset builds editable AE layers, effects, keyframes and
expressions.

![Panel home](../screenshots/panel-home.png)

## 1. Install

1. Close After Effects.
2. Run `NOOR-STUDIO-Setup-1.0.0.msi`.
3. Restart After Effects.
4. Open **Window → Extensions → NOOR STUDIO**.

No administrator rights are required. The installer places the extension in
`%APPDATA%\Adobe\CEP\extensions\com.noorai.studio.panel`, installs the
documentation in `%LOCALAPPDATA%\NOOR STUDIO` and enables CEP PlayerDebugMode for
CSXS 9–13 so this unsigned extension can load.

Portable alternative: extract the portable ZIP and run
`INSTALL-PORTABLE.ps1`. See `Installation.md` for manual installation and silent
install commands.

## 2. Panel anatomy

- **Header** — logo, language switch (EN/AR), About.
- **Connection bar** — After Effects connection, active composition, resolution,
  frame rate and selected-layer count.
- **Search** — press `/` to focus. Search names, descriptions, tags and
  categories.
- **Rail** — Home, Favorites, Recent, Transitions, Text, Glass, Motion, Effects,
  Color, Animate, Tools.
- **Chips** — subcategory filters with counts.
- **Cards** — procedural previews, favorite star, preset name and category.
- **Detail sheet** — description, parameters, Preview in AE, Apply/Favorite.
- **Toasts and warnings** — real result messages from the host engine. Warnings
  are never hidden.

## 3. What happens when you apply

The panel sends a URL-encoded JSON payload to `Noor.dispatch` in
`jsx/host.jsx`. The host:

1. validates the active composition and selection;
2. opens one undo group;
3. creates or modifies layers, shapes, text, effects, keyframes and expressions;
4. selects the generated layers;
5. returns a JSON result with layer names and warnings.

`Ctrl+Z` reverts the complete preset.

## 4. Transitions (68)

Select one layer for an entrance/exit, or two layers to transition between
shots. The top selected layer is the incoming shot.

Controls: duration, intensity, easing, direction, and blur where applicable.

All transitions produce native transform/effect keyframes:

- zoom, smooth, motion and camera use transform keyframes
- blur and whip use Directional Blur + Fast Box Blur
- glitch uses Turbulent Displace + Mosaic + opacity flicker
- light adds Glow and an additive flash solid
- cinematic adds animated letterbox solids
- distortion/liquid use native distortion effects
- wipe/shape use Linear/Radial Wipe
- 3D enables the 3D switch and animates Y rotation
- glass uses blur + scale + optional CC Glass

## 5. Text Motion (210)

Every text preset creates real text layers. Controls include text, font size,
colors, duration, stagger, easing, direction, tracking, blur, position X/Y,
scale, rotation and opacity.

The engine uses Text Animators with range selectors. The selector Start property
sweeps from 0 to 100 while the animator offsets opacity/position/scale/tracking/
blur, producing character or word reveals. Text remains editable with the Type
tool.

## 6. Glass Lower Thirds (89)

This is the most detailed engine.

1. Select the footage layer behind the panel (optional but recommended).
2. Choose a glass style.
3. Set title, subtitle, tint, accent, frost blur, opacity, corner radius, panel
   width, duration, speed and animation mode.
4. Click **Build in composition**.
5. Move/scale `GLASS - MOVE`; edit `GLASS - TITLE` and `GLASS - SUBTITLE`.

The build contains:

- a real duplicate of the footage, blurred and clipped with a track matte
  (genuine frosted glass)
- a tinted shape panel with editable fill opacity
- an edge stroke, specular highlight and accent bar
- a masked light sweep in Screen mode
- editable title/subtitle text layers
- `GLASS - MOVE` (position/scale) and `GLASS - ANIM` (animation)
- effect controls: Glass Opacity, Frost Blur, Corner Radius, Animation Speed,
  Glass Tint, Text Color, Accent Color

### Animation modes

- **Expressions** (default): entrance/exit read the Animation Speed slider and
  the layer in/out points. Retiming is instant.
- **Keyframes**: entrance/exit are baked as editable Bézier keyframes on
  `GLASS - ANIM`. Position, scale and duration can be edited in the timeline.

If no footage is behind the panel, the tint/highlight/sweep stack is still built
and the result reports that the frost fallback was used.

## 7. Motion Graphics (174)

Creates shape, text, solid and effect layers at the playhead: HUD rings and
grids, logo reveals, light streaks, particles, energy, backgrounds, overlays,
social and broadcast graphics, intros, outros, countdowns and stats.

Particle presets use CC Particle World when available; missing effects are
reported. Background presets place their backdrop at the bottom of the stack.

## 8. Effects (46) and Color (12)

Effects apply native effects to selected layers: cinematic blur, directional
blur, glow, light rays, lens flare, chromatic aberration, grain, VHS, glitch, RGB
split, distortion, sharpening, color correction, looks, vignette, noise,
particles, leaks and flares.

RGB split duplicates and tints layers. Vignette and light leak add sibling
layers in the correct stack position.

Color looks apply Tint + Hue/Saturation with shadow/highlight tint, strength and
saturation controls.

## 9. Animation Assistant (12)

Fade in/out, pop, rise, slide, scale, rotate, stagger, float loop, pulse loop,
Easy Ease keys and Expo Ease keys. Duration, easing, intensity and stagger are
adjustable. The two easing actions modify existing keyframes on the selected
layers.

## 10. Preset Manager

- search all presets
- filter by studio/subcategory
- favorite presets
- recent history (24)
- per-preset parameter memory
- import custom preset JSON
- export the current preset, favorites or custom presets
- reset local data

## 11. Composition Tools

Pre-compose, adjustment layer, controller null, camera, motion blur, select all,
Full HD/2K/UHD 4K/vertical comp creation, and native-effect diagnostics.

## 12. Preview in AE

Builds the preset in a separate 6-second preview composition and opens it. Your
active composition is not modified. Preview comps can be deleted normally.

## 13. Troubleshooting

- Panel missing: confirm the extension folder and PlayerDebugMode, then restart
  AE completely.
- Not connected: `jsx/host.jsx` failed to load; reinstall.
- No active comp: click into a composition timeline.
- Missing effect: run Tools → Diagnostics; Cycore effects are optional.
- Flat glass: select footage before building.
- New AE without CEP: no UXP build is included in 1.0.0.

Full details: `Troubleshooting.md`.

## 14. Free policy and legal

NOOR STUDIO is freeware: no subscription, activation, trial, watermark or paid
feature lock. Adobe and After Effects are trademarks of Adobe Inc. KADER AE is
not included; see `Legal-and-Provenance.md`.

## 15. Verification status

The extension engine was executed for all 639 presets at three composition
configurations against a mock AE DOM, the panel was tested in Chromium, and the
MSI and portable package were installed/uninstalled on Windows. After Effects was
not launch-tested in this environment, so real in-app rendering, undo, save/reopen
and timeline testing are still required. See `Test-Report.md`.
