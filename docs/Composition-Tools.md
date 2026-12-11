# Composition Tools

All tools operate on the active composition and use a single undo group.

## Layer tools

| Tool | Result |
|---|---|
| Pre-compose selection | Wraps selected layers into a new composition, keeps attributes |
| Add adjustment layer | Full-frame adjustment layer above the stack |
| Add controller null | Null with Amount, Speed, Accent and Center controls |
| Add camera | 35 mm-style camera at the composition centre |
| Enable motion blur | Enables comp motion blur and layer motion blur |
| Select all layers | Selects every layer in the active comp |

## New composition

- Full HD 1920×1080, 30 fps, 10 s
- 2K DCI 2048×1080, 30 fps, 10 s
- UHD 4K 3840×2160, 30 fps, 10 s
- Vertical 1080×1920, 30 fps, 10 s

The composition opens in a viewer immediately.

## Full host-tool set

The Tools view also includes safe zones, before/after, speed ramp, auto zoom,
beat markers, music ducking, frame still, transcript captions, transcript auto
edit, silence cut, animated chart, camera-log conversion, motion curves, project
organiser, cache purge, plug-in directory and sound-resource directory. Inputs,
results and limitations are documented in
[Tools-Reference.md](Tools-Reference.md).

## Diagnostics

**Tools → Diagnostics** creates a temporary composition, tries to add every
native effect NOOR STUDIO uses, records availability, removes the temporary
composition and reports:

- After Effects version
- every effect checked
- missing effects

Use this before relying on CC Glass, CC Particle World, CC Light Rays or
CC Vignette.

## Composition scaling

Presets derive sizes from the composition width. The supported and tested-in-
logic range is 1080p, 2K and UHD 4K. Frame rate is read from the composition and
keyframes are written in seconds, so 23.976, 24, 25, 29.97, 30, 50, 59.94 and
60 fps comps are handled identically.

8K is **not** claimed as supported or tested.
