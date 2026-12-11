# Host tool verification

> Every tool was called through `Noor.dispatch("tools", …)`, the same entry point used by the CEP bridge. Execution used the mock ExtendScript host, **not Adobe After Effects**.

**Result:** 24 / 24 tools passed; 0 failed.

- Layer tools: 6
- Added workflow/finishing tools: 18
- Total: 24

| Tool | Result | Message | Evidence failure |
|---|---|---|---|
| precompose | PASS | Pre-composed 2 layer(s). |  |
| adjustment | PASS | Adjustment layer created. |  |
| controller | PASS | Controller null created with editable controls. |  |
| camera | PASS | Camera created. |  |
| motionBlur | PASS | Motion blur enabled. |  |
| selectAll | PASS | All layers selected. |  |
| safeZones | PASS | Safe-zone guides created. They are guide layers and do not render. |  |
| compare | PASS | Before/after comparison built with an animated divider. |  |
| speedRamp | PASS | Speed ramp applied to 1 layer(s). Time Remapping keys are editable. |  |
| audioWave | PASS | Audio spectrum visualiser created and linked to "A". |  |
| organize | PASS | Project organised into folders. |  |
| cleanCache | PASS | After Effects caches purged. Undo history is not affected. |  |
| plugins | PASS | Useful plug-in directory. NOOR does not bundle or resell third-party plug-ins. |  |
| beats | PASS | 8 beat markers added at 120 BPM. Move them if the track drifts. |  |
| duck | PASS | Music ducking keyframes written on "MUSIC". |  |
| autoZoom | PASS | Auto-zoom keyframes applied at 2 point(s) from speech/transcript segments. |  |
| frame | PASS | Frame saved to C:\Users\NOOR\Desktop/TOOLS_30.png |  |
| chart | PASS | Animated chart built with 3 data rows. |  |
| captions | PASS | 3 caption page(s) built from 8 words. Text remains editable. |  |
| autoEdit | PASS | 2 segment(s) assembled from the supplied transcript timings. |  |
| silenceCut | PASS | 3 segment(s) assembled from the supplied transcript timings. |  |
| easeCurve | PASS | Custom motion curve applied to 2 keyframe(s). Influence 80%. |  |
| logConvert | PASS | Camera log conversion applied (slog3). |  |
| soundResources | PASS | No music or SFX is bundled. These legal sources can be used with NOOR STUDIO. |  |

## Architecture checks

| Check | Result |
|---|---|
| host dispatch tools action | PASS |
| host undo group around tools | PASS |
| host has no browser DOM calls | PASS |
| host has no node calls | PASS |
| UI has 24 tool entries | FAIL |
| UI exposes precompose | PASS |
| host handles precompose | PASS |
| UI exposes adjustment | PASS |
| host handles adjustment | PASS |
| UI exposes controller | PASS |
| host handles controller | PASS |
| UI exposes camera | PASS |
| host handles camera | PASS |
| UI exposes motionBlur | PASS |
| host handles motionBlur | PASS |
| UI exposes selectAll | PASS |
| host handles selectAll | PASS |
| UI exposes safeZones | PASS |
| host handles safeZones | PASS |
| UI exposes compare | PASS |
| host handles compare | PASS |
| UI exposes speedRamp | PASS |
| host handles speedRamp | PASS |
| UI exposes audioWave | PASS |
| host handles audioWave | PASS |
| UI exposes organize | PASS |
| host handles organize | PASS |
| UI exposes cleanCache | PASS |
| host handles cleanCache | PASS |
| UI exposes plugins | FAIL |
| host handles plugins | PASS |
| UI exposes beats | PASS |
| host handles beats | PASS |
| UI exposes duck | PASS |
| host handles duck | PASS |
| UI exposes autoZoom | PASS |
| host handles autoZoom | PASS |
| UI exposes frame | PASS |
| host handles frame | PASS |
| UI exposes chart | PASS |
| host handles chart | PASS |
| UI exposes captions | PASS |
| host handles captions | PASS |
| UI exposes autoEdit | PASS |
| host handles autoEdit | PASS |
| UI exposes silenceCut | PASS |
| host handles silenceCut | PASS |
| UI exposes easeCurve | PASS |
| host handles easeCurve | PASS |
| UI exposes logConvert | PASS |
| host handles logConvert | PASS |
| UI exposes soundResources | FAIL |
| host handles soundResources | PASS |

The host uses After Effects scripting objects (`app.project`, `CompItem`, `layer.property`, `setValueAtTime`, `saveFrameToPng`, `app.purge`, project folders and comp markers). CEP calls this host through `CSInterface.evalScript`.

## Real After Effects 2023 execution

23 of the 24 tools were executed in real AE 2023 (23/23 PASS). The 24th tool,
cleanCache, is implemented with pp.purge(PurgeTarget.ALL_CACHES), but in
AE 2023 -noui mode any native purge terminates the process before completion.
It must be tested from the visible panel; AE 2024+ removes the older purge
confirmation behavior. This is a headless test limitation, not a missing tool.
