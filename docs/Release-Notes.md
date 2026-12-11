# Release notes — NOOR STUDIO 1.0.0

Build 2026.12. Free for every user. No activation, subscription, trial limit,
watermark or paid feature lock.

## Added

- **639 presets in 135 packs** across 7 engines.
- **96 transitions in 23 subcategories**, including glass, liquid, smooth,
  zoom, camera, 3D, blur, light, glow, film, glitch, distortion, wipe, shape,
  cinematic, RGB, chromatic, creative and modern social families.
- **210 text presets in 24 subcategories**, including kinetic typography,
  cinematic titles, captions, 3D text, text on a path, pixel, neon, documentary
  and social families.
- **89 glass presets in 18 subcategories**, including liquid, frosted, crystal,
  fluted, reflective, HUD, glass icons, glass 3D text and transparent panels.
- **174 motion graphics, 46 effects, 12 colour looks and 12 animation actions.**
- **18 added host tools** (24 total including 6 layer tools): safe zones, before/after, speed ramp, audio spectrum,
  project organiser, cache purge, plug-in directory, beat markers, music
  ducking, auto zoom, frame still, animated chart, transcript captions,
  transcript auto edit, silence cut and camera-log conversion.
- Custom motion-curve tool for selected keyframes.
- Camera log profiles (S-Log3, V-Log, C-Log3, LogC, D-Log) and optional `.cube`
  LUT input.
- Bilingual English/Arabic panel with RTL layout.
- Favorites, recents, per-preset parameters, import and export.
- Per-user MSI installer, portable PowerShell package and full documentation.

## KADER AE 2.14.0 parity

- 303 reference components inventoried in 36 categories.
- **300 implemented equivalents**, 1 partial, 2 documented audio alternatives,
  0 unimplemented components.
- 10,566 NOOR parameter instances across 639 presets and 59 shared parameter
  ids. The reference's 10,633 instances use 1,414 scene-specific slot ids; the
  difference is analysed in `Control-Depth-Analysis.md`.
- No KADER source, JSX, JSON, preset or artwork is redistributed.

## Remaining limitations

- **Not verified inside After Effects.** No AE panel launch test was performed.
  After Effects 2023 was present during final validation, but the panel was not
  opened or restarted. Panel load, panel icon in the AE tab, all 639 presets in
  AE, undo/save/reopen, 4K playback and AE-machine uninstall are **not performed**
  and are not claimed as passing. See `TESTS/AE-VERIFICATION.md`.
- `st_autozoom` is partial: transcript-segment, marker and interval auto zoom work; automatic speech
  detection requires an external speech service.
- Music/SFX are not bundled. Legal free sources are documented in
  `Sound-and-AI-Alternatives.md`.
- Speech-to-text and waveform silence detection are external optional workflows;
  the panel consumes transcripts and timing ranges.
- Previews in the panel are procedural previews, not After Effects renders.
