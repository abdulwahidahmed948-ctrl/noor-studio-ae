# Library reference

NOOR STUDIO 1.0.0 ships **639 presets** in **135 pack files**.

| Category | Presets | Subcategories |
|---|---:|---:|
| Transitions | 96 | 23 |
| Text Motion | 210 | 24 |
| Glass Lower Thirds | 89 | 18 |
| Motion Graphics | 174 | 30 |
| Effects | 46 | 21 |
| Color Looks | 12 | 1 |
| Animation Assistant | 12 | 1 |
| **Total** | **639** | **118** |

## Pack locations

| Folder | Contents |
|---|---|
| `TRANSITIONS/*.pack.json` | 24 transition packs |
| `TEXT PRESETS/*.pack.json` | 31 text packs |
| `GLASS LOWER THIRDS/*.pack.json` | 20 glass packs |
| `MOTION GRAPHICS/*.pack.json` | 37 motion packs |
| `EFFECTS/*.pack.json` | 22 effect/color packs |
| `LIBRARY/assistant.pack.json` | animation assistant pack |
| `LIBRARY/library.json` | merged index with metadata and parameters |

## Preset schema

```json
{
  "id": "tr-zoom-punch",
  "name": "Punch Zoom",
  "category": "transitions",
  "subcategory": "Zoom Transitions",
  "engine": "transition",
  "kind": "zoom",
  "description": "Fast scale punch with a soft settle.",
  "tags": ["zoom", "transitions", "transition"],
  "preview": { "style": "zoom", "colors": ["#2fa8ff", "#f2c14e"] },
  "defaults": { "duration": 0.8, "intensity": 1.35, "easing": "back", "direction": "left" },
  "params": [
    { "id": "duration", "type": "number", "label": "Duration (s)", "default": 0.8, "min": 0.15, "max": 4, "step": 0.05 }
  ],
  "requires": { "selection": true, "minLayers": 1 }
}
```

### Parameter types

- `number` — range + numeric input
- `color` — colour picker + hex input
- `select` — dropdown
- `text` / `textarea` — free text

### Engines

| Engine | Builder |
|---|---|
| `transition` | `Noor.transition.build` |
| `text` | `Noor.text.build` |
| `glass` | `Noor.glass.build` |
| `graphic` | `Noor.graphic.build` |
| `effect` | `Noor.effect.build` |
| `color` | `Noor.color.build` |
| `animation` | `Noor.animation.build` |

## Rebuilding

```bash
node SOURCE/tools/generate-library.js   # writes pack files + LIBRARY/library.json
node SOURCE/tools/build.js              # bundles host.jsx and copies library into the panel
node SOURCE/tools/test-engine.js        # runs all 639 presets against the mock AE DOM
node SOURCE/tools/stage.js              # stages the extension and generates the WiX source
```
