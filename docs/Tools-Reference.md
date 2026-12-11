# Composition tools reference

All tools run inside the active After Effects composition and create editable
layers, markers, keyframes or project items. They are exercised by
`SOURCE/tools/audit.js` against the mock AE host; the 33 action tests are
reported there. None of these results is an in-app After Effects test.

## Layer tools

| Tool | Action | Result |
|---|---|---|
| Pre-compose selection | Wraps selected layers | New pre-composition |
| Add adjustment layer | Adds a full-frame adjustment layer | Editable adjustment layer |
| Add controller null | Null with Amount, Speed, Accent and Center | Parent controller |
| Add camera | Adds a camera | Camera layer |
| Enable motion blur | Comp and selected layers | Motion blur enabled |
| Select all layers | Selects every layer | Selection |

## Guides and finishing

| Tool | Inputs | Result |
|---|---|---|
| Safe zones | Action margin, title margin, colour | Non-rendering guide layers for action/title safe, thirds and centre |
| Before / after | Duration, feather, divider width, colour, animate | Duplicated before layer, desaturated, animated linear wipe and divider |
| Speed ramp | Ramp length, slow strength | Time Remapping keys with Bezier easing |
| Auto zoom | Amount, interval, optional speech segments | Scale punch keyframes from `start,end` speech segments, comp markers, or intervals |
| Beat markers | BPM, offset, beat count | Comp markers at each beat |
| Music ducking | Duck dB, attack, release | Audio-level keyframes around selected voice layers |
| Save current frame | Optional time | PNG through `comp.saveFrameToPng` |

## Captions and transcript editing

| Tool | Inputs | Result |
|---|---|---|
| Build captions | Transcript, words per page, style, position, size, colours, box, stroke, shadow | Timed caption text layers |
| Auto edit from transcript | Kept segment timings | Duplicated and retimed layer segments |
| Cut the silences | Silence ranges | Kept segments assembled on the timeline |
| Animated chart | CSV rows, title, colours, duration | Editable animated bar chart |

Caption, edit and silence tools use a transcript or timing ranges. Speech-to-text
and silence detection are **external** optional steps; see
`Sound-and-AI-Alternatives.md`.

## Colour and motion curves

| Tool | Inputs | Result |
|---|---|---|
| Camera log conversion | S-Log3, V-Log, C-Log3, LogC or D-Log; trims; optional `.cube` LUT | Corrective grade stack on selected layers |
| Motion curve | Influence, speed | Native temporal ease applied to every selected keyframe |

After Effects exposes keyframe speed and influence, not arbitrary Bezier
handles. The motion-curve tool edits the native temporal ease that After
Effects itself uses.

## Project and resources

| Tool | Action | Result |
|---|---|---|
| Organise project | Groups project items | Composition, footage, audio, solid and other folders |
| Clean the cache | Purges media/image caches | Cache purge |
| Useful plug-ins | Directory only | Native, bundled Cycore and optional third-party tools; nothing bundled or resold |
| Music and SFX sources | Directory only | Legal free audio sources; no audio assets bundled |

## Native-effect diagnostics

Diagnostics tests 25 native and Cycore effects in the current build and reports
missing optional effects. The extension uses native fallbacks where it can.

## Out-of-scope external workflows

- Speech recognition / transcript generation.
- Waveform silence detection.
- Music/SFX asset distribution.
- Automatic speech detection for auto zoom. Transcript timings can be pasted into the Auto zoom tool.

These are documented in `Sound-and-AI-Alternatives.md` with legal alternatives
and optional integrations. They are not claimed as in-app features.
