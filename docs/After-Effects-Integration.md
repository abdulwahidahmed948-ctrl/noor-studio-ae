# After Effects integration

## Architecture

NOOR STUDIO is a standard CEP panel:

```
CEP panel (HTML/CSS/JS)
    |  evalScript("Noor.dispatch(...)")
    v
ExtendScript host (jsx/host.jsx)
    |
    |  app.project, CompItem, AVLayer, properties, effects
    v
Adobe After Effects
```

- `CSXS/manifest.xml` registers the panel for `AEFT` 18.0 and newer.
- `jsx/host.jsx` is loaded automatically through `<ScriptPath>`.
- The panel sends URL-encoded JSON to `Noor.dispatch(action, payload)`.
- The host returns JSON with `ok`, `message`, `warnings` and layer names.

## Supported actions

| Action | Purpose |
|---|---|
| `ping` | Connection and version check |
| `context` | Active comp, resolution, fps, playhead, selected layers |
| `apply` | Apply a preset (undo group) |
| `preview` | Build in a separate preview composition |
| `tools` | All 24 host tools: 6 layer tools and 18 workflow/finishing tools |
| `createComp` | Create a standard composition |
| `diagnostics` | Test native effect availability |

## Undo

`apply` wraps the entire build in `app.beginUndoGroup(...)` /
`app.endUndoGroup()`, so a single Ctrl+Z reverts the whole preset. Tools also run
inside the same undo mechanism. Preview builds are separate compositions.

## Selection handling

- Transition and effect presets require a selection and return a clear error if
  none exists.
- Text, glass and motion presets build at the playhead and do not require a
  selection. Glass selects the footage behind the panel automatically when one
  is available.
- When a preset finishes, the created layers are selected so the result is
  immediately visible in the timeline.

## Expressions

Glass animation, loops and a few motion graphics use expressions. They are kept
small and read only from named effect controls or `time`. No external files,
network calls or `eval` are used inside expressions.

## Tool coverage

The Tools view exposes 24 tools through the same `tools` action: precompose,
adjustment layer, controller null, camera, motion blur, select all, safe zones,
before/after, speed ramp, audio spectrum, project organiser, cache purge,
plug-in directory, beat markers, ducking, auto zoom, frame still, animated
chart, captions, transcript auto edit, silence cut, motion curves, camera-log
conversion and sound-resource directory. See `Tools-Reference.md`.

## Compatibility choices

- Match names (for example `ADBE Transform Group`, `ADBE Fast Box Blur`) are used
  instead of localized display names.
- Effect availability is checked with `try/catch`; missing optional effects
  produce a warning rather than a broken preset.
- Shapes are built from native vector groups, not imported artwork.
- Text is created with `addText`, so it stays editable.

## What is not used

- No C++ plugin, no AEGP, no external executable, no network service.
- No Adobe SDK code is redistributed; the CEP bridge is a minimal original
  implementation.
- No DRM, activation server or license check.
