# Final release comparison

**Product:** NOOR STUDIO 1.0.0 · **Identity:** NOOR AI · **Host:** Adobe After Effects 2021+ · **Date:** 2026-12-11

> Independent equivalents only. No KADER source, JSX, JSON, preset or artwork is redistributed. Real After Effects 2023 host execution is recorded in TESTS/REAL-AE-2023-REPORT.md. The AE 2025 CEP panel was not launch-tested in this environment.

## 1. Summary

| Metric | Result |
|---|---:|
| Presets | 639 |
| Packs | 135 |
| Preset implementation audit | 639/639 passed |
| KADER reference components | 303 |
| Implemented equivalents | 300 |
| Partial | 1 |
| Documented legal audio alternatives | 2 |
| Unimplemented | 0 |
| Added host tools | 18 |
| Total host tools (with layer tools) | 24 |
| Tool verification | 24/24 passed |
| CEP/package audit | 55/55 checks passed |
| Parameter instances | 10566 |
| Unique shared parameter ids | 59 |

## 2. Preset inventory by category

| Category | Presets | Subcategories |
|---|---:|---:|
| transitions | 96 | 23 |
| text | 210 | 24 |
| glass | 89 | 18 |
| motion | 174 | 30 |
| effects | 46 | 21 |
| color | 12 | 1 |
| animation | 12 | 1 |
| **Total** | **639** | **118** |

### transitions

- 3D-style Transitions: 4
- Blur Transitions: 4
- Camera Motion: 5
- Camera Transitions: 4
- Chromatic Transitions: 4
- Cinematic Transitions: 4
- Creative Transitions: 4
- Distortion Transitions: 4
- Film Transitions: 4
- Glass Transitions: 4
- Glitch Transitions: 4
- Glow Transitions: 4
- Light Transitions: 4
- Liquid Transitions: 4
- Modern Social Transitions: 4
- Motion Transitions: 4
- RGB Transitions: 4
- Shape Transitions: 4
- Smooth Transitions: 4
- Transitions: 3
- Trend Transitions: 8
- Wipe Transitions: 4
- Zoom Transitions: 4

### text

- 3D Text: 14
- 3D Text Animations: 5
- Animated Lower Third Titles: 5
- Animated Text: 31
- Captions: 9
- Cinematic Titles: 5
- Documentary Red: 5
- Explainer Style: 10
- Glitch Text: 5
- Kinetic Typography: 5
- Lines & Corners - Text: 3
- Luxury Titles: 5
- Modern Text Animations: 5
- Neon Talk: 6
- Neon Text: 5
- Pixel Style: 15
- Professional Typography: 5
- Purple Style: 23
- Smooth Text Reveals: 5
- Social Media Titles: 5
- Text: 5
- Text on a Path: 12
- Trend Style: 17
- Typographic Transitions: 5

### glass

- Animated Glass Labels: 3
- Cinematic Glass Nameplates: 3
- Crystal Glass Titles: 3
- Fluted Glass: 6
- Frosted Glass: 9
- Frosted Glass Lower Thirds: 3
- Glass: 2
- Glass 3D Text: 13
- Glass HUD Elements: 3
- Glass Icons: 10
- Glass Information Panels: 3
- Glass Social Media Titles: 3
- Liquid Glass: 13
- Liquid Glass Lower Thirds: 3
- Luxury Glass Titles: 3
- Modern News Lower Thirds: 3
- Reflective Glass Titles: 3
- Transparent Glass Panels: 3

### motion

- 3D Icons: 10
- Abstract Motion: 2
- Animated Backgrounds: 4
- Animated Shapes: 3
- Broadcast Graphics: 2
- Callouts: 2
- Cards: 17
- Carousel: 22
- Cinematic Elements: 3
- Countdowns and Data: 2
- CTA: 2
- Cursor: 1
- Energy Effects: 3
- Faceless 3D: 21
- Faceless Scenes: 31
- Hooks & Retention: 4
- HUD Animations: 3
- Intro and Outro Animations: 2
- Light Streaks: 3
- Lines & Corners - Images: 3
- Logo Animations: 2
- Logo Reveals: 3
- Motion Graphics: 3
- Particles: 3
- Pills: 1
- Professional Overlays: 3
- Raw Motion: 12
- Social Media Graphics: 2
- Stacks: 3
- Title Animations: 2

### effects

- Advanced Glow: 2
- Chromatic Aberration: 2
- Cinematic Blur: 2
- Cinematic Color Looks: 4
- Color Correction: 2
- Directional Blur: 2
- Distortion: 2
- Film Grain: 2
- Glitch Effects: 2
- Glow: 2
- Kader Effects: 4
- Lens Effects: 2
- Lens Flares: 2
- Light Leaks: 2
- Light Rays: 2
- Noise: 2
- Particles: 2
- RGB Split: 2
- Sharpening: 2
- VHS Effects: 2
- Vignette: 2

### color

- Cinematic Looks: 12

### animation

- Animation Assistant: 12

## 3. All 639 presets

Every row has a real engine build, parameters, preview metadata and an execution record. Full row evidence is in `TESTS/preset-implementation-audit.csv`.

| # | Preset | Category | Subcategory | Engine | Params | Audit | Layers | Keys | Effects | Expressions |
|---:|---|---|---|---|---:|---|---:|---:|---:|---:|
| 1 | Punch Zoom | transitions | Zoom Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 2 | Snap Zoom | transitions | Zoom Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 3 | Slow Push | transitions | Zoom Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 4 | Zoom Blur | transitions | Zoom Transitions | transition | 11 | PASS | 0 | 12 | 2 | 0 |
| 5 | Soft Fade | transitions | Smooth Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 6 | Glide | transitions | Smooth Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 7 | Cross Dissolve | transitions | Smooth Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 8 | Calm Drift | transitions | Smooth Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 9 | Dolly In | transitions | Camera Transitions | transition | 11 | PASS | 0 | 12 | 0 | 0 |
| 10 | Rack Focus | transitions | Camera Transitions | transition | 11 | PASS | 0 | 16 | 2 | 0 |
| 11 | Handheld Push | transitions | Camera Transitions | transition | 11 | PASS | 0 | 12 | 0 | 0 |
| 12 | Crane Up | transitions | Camera Transitions | transition | 11 | PASS | 0 | 12 | 0 | 0 |
| 13 | Whip Blur | transitions | Blur Transitions | transition | 11 | PASS | 0 | 14 | 4 | 0 |
| 14 | Focus Pull | transitions | Blur Transitions | transition | 11 | PASS | 0 | 14 | 4 | 0 |
| 15 | Bokeh Fade | transitions | Blur Transitions | transition | 11 | PASS | 0 | 14 | 4 | 0 |
| 16 | Radial Blur | transitions | Blur Transitions | transition | 11 | PASS | 0 | 14 | 4 | 0 |
| 17 | Slide Left | transitions | Motion Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 18 | Rise Up | transitions | Motion Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 19 | Push Through | transitions | Motion Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 20 | Skew Shift | transitions | Motion Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 21 | RGB Glitch | transitions | Glitch Transitions | transition | 11 | PASS | 0 | 26 | 4 | 0 |
| 22 | Digital Tear | transitions | Glitch Transitions | transition | 11 | PASS | 0 | 26 | 4 | 0 |
| 23 | Signal Loss | transitions | Glitch Transitions | transition | 11 | PASS | 0 | 26 | 4 | 0 |
| 24 | Pixel Shift | transitions | Glitch Transitions | transition | 11 | PASS | 0 | 26 | 4 | 0 |
| 25 | Light Leak | transitions | Light Transitions | transition | 11 | PASS | 1 | 11 | 2 | 0 |
| 26 | Flash Burn | transitions | Light Transitions | transition | 11 | PASS | 1 | 11 | 2 | 0 |
| 27 | Lens Flare Cut | transitions | Light Transitions | transition | 11 | PASS | 1 | 11 | 2 | 0 |
| 28 | Leak Sweep | transitions | Light Transitions | transition | 11 | PASS | 1 | 11 | 2 | 0 |
| 29 | Letterbox Cut | transitions | Cinematic Transitions | transition | 11 | PASS | 2 | 16 | 0 | 0 |
| 30 | Film Fade | transitions | Cinematic Transitions | transition | 11 | PASS | 2 | 16 | 0 | 0 |
| 31 | Anamorphic | transitions | Cinematic Transitions | transition | 11 | PASS | 2 | 16 | 0 | 0 |
| 32 | Trailer Cut | transitions | Cinematic Transitions | transition | 11 | PASS | 2 | 16 | 0 | 0 |
| 33 | Ripple | transitions | Distortion Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 34 | Warp | transitions | Distortion Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 35 | Heat Haze | transitions | Distortion Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 36 | Shockwave | transitions | Distortion Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 37 | Liquid Glass | transitions | Liquid Transitions | transition | 11 | PASS | 0 | 8 | 4 | 0 |
| 38 | Water Ripple | transitions | Liquid Transitions | transition | 11 | PASS | 0 | 8 | 4 | 0 |
| 39 | Melt | transitions | Liquid Transitions | transition | 11 | PASS | 0 | 8 | 4 | 0 |
| 40 | Fluid Wipe | transitions | Liquid Transitions | transition | 11 | PASS | 0 | 8 | 4 | 0 |
| 41 | Circle Iris | transitions | Shape Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 42 | Blind Wipe | transitions | Shape Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 43 | Line Wipe | transitions | Shape Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 44 | Polygon Wipe | transitions | Shape Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 45 | Card Flip | transitions | 3D-style Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 46 | Swing | transitions | 3D-style Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 47 | Cube Turn | transitions | 3D-style Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 48 | Depth Push | transitions | 3D-style Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 49 | Frost Wipe | transitions | Glass Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 50 | Shatter | transitions | Glass Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 51 | Glass Slide | transitions | Glass Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 52 | Prism | transitions | Glass Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 53 | Epic Title | text | Cinematic Titles | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 54 | Slow Cinema | text | Cinematic Titles | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 55 | Teaser | text | Cinematic Titles | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 56 | Credit Line | text | Cinematic Titles | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 57 | Scope Title | text | Cinematic Titles | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 58 | Editorial | text | Professional Typography | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 59 | Rule Line | text | Professional Typography | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 60 | Type Stack | text | Professional Typography | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 61 | Grid Caption | text | Professional Typography | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 62 | Kicker + Headline | text | Professional Typography | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 63 | 3D Flip In | text | 3D Text Animations | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 64 | Cube Spin | text | 3D Text Animations | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 65 | Depth Stack | text | 3D Text Animations | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 66 | Swing Tense | text | 3D Text Animations | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 67 | Orbit Text | text | 3D Text Animations | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 68 | Word Pop | text | Kinetic Typography | text | 23 | PASS | 3 | 21 | 0 | 0 |
| 69 | Slam | text | Kinetic Typography | text | 23 | PASS | 1 | 7 | 0 | 0 |
| 70 | Marquee | text | Kinetic Typography | text | 23 | PASS | 1 | 7 | 0 | 0 |
| 71 | Beat Sync | text | Kinetic Typography | text | 23 | PASS | 3 | 21 | 0 | 0 |
| 72 | Word Swap | text | Kinetic Typography | text | 23 | PASS | 3 | 21 | 0 | 0 |
| 73 | Mask Reveal | text | Smooth Text Reveals | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 74 | Rise Reveal | text | Smooth Text Reveals | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 75 | Blur In | text | Smooth Text Reveals | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 76 | Fade Letters | text | Smooth Text Reveals | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 77 | Soft Wipe | text | Smooth Text Reveals | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 78 | Glass Type | text | Modern Text Animations | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 79 | Neon Outline | text | Modern Text Animations | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 80 | Pill Label | text | Modern Text Animations | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 81 | Minimal Fade | text | Modern Text Animations | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 82 | Split Lines | text | Modern Text Animations | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 83 | Type Slide | text | Typographic Transitions | text | 23 | PASS | 1 | 8 | 0 | 0 |
| 84 | Type Scale Cut | text | Typographic Transitions | text | 23 | PASS | 1 | 8 | 0 | 0 |
| 85 | Type Wipe | text | Typographic Transitions | text | 23 | PASS | 1 | 8 | 0 | 0 |
| 86 | Type Roll | text | Typographic Transitions | text | 23 | PASS | 1 | 8 | 0 | 0 |
| 87 | Type Glitch Cut | text | Typographic Transitions | text | 23 | PASS | 1 | 8 | 0 | 0 |
| 88 | RGB Split Text | text | Glitch Text | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 89 | Tear Text | text | Glitch Text | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 90 | Scanline Text | text | Glitch Text | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 91 | Corrupt | text | Glitch Text | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 92 | Flicker | text | Glitch Text | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 93 | Neon Glow | text | Neon Text | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 94 | Neon Tube | text | Neon Text | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 95 | Neon Flicker | text | Neon Text | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 96 | Sign Board | text | Neon Text | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 97 | Pulse | text | Neon Text | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 98 | Gold Standard | text | Luxury Titles | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 99 | Serif Elegance | text | Luxury Titles | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 100 | Line & Type | text | Luxury Titles | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 101 | Monogram | text | Luxury Titles | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 102 | Invitation | text | Luxury Titles | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 103 | Hook Title | text | Social Media Titles | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 104 | Caption Bar | text | Social Media Titles | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 105 | Vertical Story | text | Social Media Titles | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 106 | Subscribe | text | Social Media Titles | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 107 | Follow | text | Social Media Titles | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 108 | Name Lower Third | text | Animated Lower Third Titles | text | 23 | PASS | 2 | 6 | 0 | 0 |
| 109 | News Lower Third | text | Animated Lower Third Titles | text | 23 | PASS | 2 | 6 | 0 | 0 |
| 110 | Minimal Lower Third | text | Animated Lower Third Titles | text | 23 | PASS | 2 | 6 | 0 | 0 |
| 111 | Accent Lower Third | text | Animated Lower Third Titles | text | 23 | PASS | 2 | 6 | 0 | 0 |
| 112 | Social Handle | text | Animated Lower Third Titles | text | 23 | PASS | 2 | 6 | 0 | 0 |
| 113 | Frosted Panel | glass | Frosted Glass Lower Thirds | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 114 | Frosted Bar | glass | Frosted Glass Lower Thirds | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 115 | Frosted Card | glass | Frosted Glass Lower Thirds | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 116 | Liquid Flow | glass | Liquid Glass Lower Thirds | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 117 | Liquid Ripple | glass | Liquid Glass Lower Thirds | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 118 | Liquid Blob | glass | Liquid Glass Lower Thirds | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 119 | Crystal Clear | glass | Crystal Glass Titles | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 120 | Crystal Cut | glass | Crystal Glass Titles | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 121 | Crystal Facet | glass | Crystal Glass Titles | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 122 | Outline Panel | glass | Transparent Glass Panels | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 123 | Ghost Panel | glass | Transparent Glass Panels | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 124 | Grid Panel | glass | Transparent Glass Panels | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 125 | Edge Reflection | glass | Reflective Glass Titles | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 126 | Flare Reflection | glass | Reflective Glass Titles | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 127 | Mirror Strip | glass | Reflective Glass Titles | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 128 | Scope Nameplate | glass | Cinematic Glass Nameplates | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 129 | Gold Nameplate | glass | Cinematic Glass Nameplates | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 130 | Documentary Plate | glass | Cinematic Glass Nameplates | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 131 | Luxury Gold Glass | glass | Luxury Glass Titles | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 132 | Smoked Glass | glass | Luxury Glass Titles | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 133 | Pearl Glass | glass | Luxury Glass Titles | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 134 | Breaking News | glass | Modern News Lower Thirds | glass | 25 | PASS | 12 | 0 | 16 | 12 |
| 135 | Ticker | glass | Modern News Lower Thirds | glass | 25 | PASS | 12 | 0 | 16 | 12 |
| 136 | Update | glass | Modern News Lower Thirds | glass | 25 | PASS | 12 | 0 | 16 | 12 |
| 137 | Handle Card | glass | Glass Social Media Titles | glass | 25 | PASS | 12 | 0 | 17 | 14 |
| 138 | Story Tag | glass | Glass Social Media Titles | glass | 25 | PASS | 12 | 0 | 17 | 14 |
| 139 | CTA Glass | glass | Glass Social Media Titles | glass | 25 | PASS | 12 | 0 | 17 | 14 |
| 140 | Stats Panel | glass | Glass Information Panels | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 141 | Quote Panel | glass | Glass Information Panels | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 142 | List Panel | glass | Glass Information Panels | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 143 | Glass Tag | glass | Animated Glass Labels | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 144 | Glass Chip | glass | Animated Glass Labels | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 145 | Glass Badge | glass | Animated Glass Labels | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 146 | HUD Panel | glass | Glass HUD Elements | glass | 25 | PASS | 13 | 0 | 16 | 12 |
| 147 | HUD Crosshair | glass | Glass HUD Elements | glass | 25 | PASS | 13 | 0 | 16 | 12 |
| 148 | HUD Readout | glass | Glass HUD Elements | glass | 25 | PASS | 13 | 0 | 16 | 12 |
| 149 | Equalizer Bars | motion | Motion Graphics | graphic | 12 | PASS | 18 | 54 | 18 | 0 |
| 150 | Shape Ensemble | motion | Motion Graphics | graphic | 12 | PASS | 5 | 35 | 0 | 0 |
| 151 | Card Stack | motion | Motion Graphics | graphic | 12 | PASS | 3 | 12 | 3 | 0 |
| 152 | Orbit Ring | motion | Animated Shapes | graphic | 12 | PASS | 2 | 6 | 1 | 1 |
| 153 | Shape Morph | motion | Animated Shapes | graphic | 12 | PASS | 1 | 6 | 2 | 0 |
| 154 | Line Dance | motion | Animated Shapes | graphic | 12 | PASS | 8 | 16 | 0 | 0 |
| 155 | HUD Ring | motion | HUD Animations | graphic | 12 | PASS | 4 | 14 | 3 | 0 |
| 156 | HUD Grid | motion | HUD Animations | graphic | 12 | PASS | 11 | 0 | 1 | 1 |
| 157 | HUD Target | motion | HUD Animations | graphic | 12 | PASS | 4 | 10 | 1 | 0 |
| 158 | Light Logo Reveal | motion | Logo Reveals | graphic | 12 | PASS | 1 | 5 | 1 | 1 |
| 159 | Glitch Logo Reveal | motion | Logo Reveals | graphic | 12 | PASS | 1 | 2 | 3 | 0 |
| 160 | Ring Logo Reveal | motion | Logo Reveals | graphic | 12 | PASS | 2 | 11 | 0 | 0 |
| 161 | Logo Loop | motion | Logo Animations | graphic | 12 | PASS | 1 | 2 | 0 | 2 |
| 162 | Logo Shine | motion | Logo Animations | graphic | 12 | PASS | 2 | 2 | 1 | 1 |
| 163 | Horizontal Streak | motion | Light Streaks | graphic | 12 | PASS | 3 | 6 | 3 | 0 |
| 164 | Diagonal Streak | motion | Light Streaks | graphic | 12 | PASS | 3 | 6 | 3 | 0 |
| 165 | Streak Burst | motion | Light Streaks | graphic | 12 | PASS | 12 | 24 | 12 | 0 |
| 166 | Dust Particles | motion | Particles | graphic | 12 | PASS | 1 | 4 | 2 | 0 |
| 167 | Sparks | motion | Particles | graphic | 12 | PASS | 1 | 4 | 2 | 0 |
| 168 | Bokeh Fields | motion | Particles | graphic | 12 | PASS | 1 | 4 | 2 | 0 |
| 169 | Energy Arc | motion | Energy Effects | graphic | 12 | PASS | 2 | 3 | 4 | 1 |
| 170 | Energy Core | motion | Energy Effects | graphic | 12 | PASS | 2 | 3 | 4 | 1 |
| 171 | Energy Wave | motion | Energy Effects | graphic | 12 | PASS | 2 | 3 | 4 | 1 |
| 172 | Anamorphic Flare | motion | Cinematic Elements | graphic | 12 | PASS | 1 | 0 | 2 | 1 |
| 173 | Film Grain Plate | motion | Cinematic Elements | graphic | 12 | PASS | 1 | 0 | 1 | 1 |
| 174 | Letterbox Frame | motion | Cinematic Elements | graphic | 12 | PASS | 2 | 4 | 0 | 0 |
| 175 | Aurora Background | motion | Animated Backgrounds | graphic | 12 | PASS | 4 | 0 | 3 | 3 |
| 176 | Grid Background | motion | Animated Backgrounds | graphic | 12 | PASS | 33 | 0 | 0 | 2 |
| 177 | Liquid Background | motion | Animated Backgrounds | graphic | 12 | PASS | 1 | 0 | 4 | 1 |
| 178 | Noise Gradient | motion | Animated Backgrounds | graphic | 12 | PASS | 1 | 0 | 2 | 1 |
| 179 | Orbit Lines | motion | Abstract Motion | graphic | 12 | PASS | 4 | 16 | 0 | 4 |
| 180 | Flow Field | motion | Abstract Motion | graphic | 12 | PASS | 18 | 48 | 6 | 12 |
| 181 | Grain Overlay | motion | Professional Overlays | graphic | 12 | PASS | 1 | 0 | 1 | 1 |
| 182 | Light Leak Overlay | motion | Professional Overlays | graphic | 12 | PASS | 1 | 0 | 1 | 1 |
| 183 | Scan Overlay | motion | Professional Overlays | graphic | 12 | PASS | 5 | 0 | 0 | 1 |
| 184 | Social Frame | motion | Social Media Graphics | graphic | 12 | PASS | 2 | 4 | 0 | 0 |
| 185 | Social Ticker | motion | Social Media Graphics | graphic | 12 | PASS | 1 | 0 | 0 | 1 |
| 186 | Broadcast Bar | motion | Broadcast Graphics | graphic | 12 | PASS | 3 | 8 | 0 | 0 |
| 187 | Channel Bug | motion | Broadcast Graphics | graphic | 12 | PASS | 2 | 7 | 0 | 0 |
| 188 | Title Card | motion | Title Animations | graphic | 12 | PASS | 3 | 6 | 0 | 0 |
| 189 | Intro Title | motion | Title Animations | graphic | 12 | PASS | 3 | 6 | 0 | 0 |
| 190 | Channel Intro | motion | Intro and Outro Animations | graphic | 12 | PASS | 3 | 9 | 1 | 0 |
| 191 | End Card | motion | Intro and Outro Animations | graphic | 12 | PASS | 3 | 6 | 1 | 0 |
| 192 | Countdown | motion | Countdowns and Data | graphic | 12 | PASS | 2 | 0 | 1 | 1 |
| 193 | Stat Reveal | motion | Countdowns and Data | graphic | 12 | PASS | 2 | 2 | 0 | 1 |
| 194 | Cinematic Soft Blur | effects | Cinematic Blur | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 195 | Pro Mist | effects | Cinematic Blur | effect | 1 | PASS | 0 | 0 | 2 | 0 |
| 196 | Directional Blur | effects | Directional Blur | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 197 | Speed Blur | effects | Directional Blur | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 198 | Soft Glow | effects | Glow | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 199 | Dream Glow | effects | Glow | effect | 1 | PASS | 0 | 0 | 2 | 0 |
| 200 | Light Bleed | effects | Advanced Glow | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 201 | Chromatic Glow | effects | Advanced Glow | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 202 | Light Rays | effects | Light Rays | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 203 | Ray Burst | effects | Light Rays | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 204 | Lens Flare | effects | Lens Effects | effect | 1 | PASS | 0 | 0 | 2 | 0 |
| 205 | Lens Distortion | effects | Lens Effects | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 206 | Chromatic Aberration | effects | Chromatic Aberration | effect | 1 | PASS | 2 | 0 | 2 | 0 |
| 207 | Edge Fringing | effects | Chromatic Aberration | effect | 1 | PASS | 2 | 0 | 2 | 0 |
| 208 | 35mm Grain | effects | Film Grain | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 209 | 16mm Grain | effects | Film Grain | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 210 | VHS Tape | effects | VHS Effects | effect | 1 | PASS | 0 | 8 | 4 | 0 |
| 211 | Worn VHS | effects | VHS Effects | effect | 1 | PASS | 0 | 8 | 4 | 0 |
| 212 | Digital Glitch | effects | Glitch Effects | effect | 1 | PASS | 0 | 8 | 3 | 0 |
| 213 | Block Glitch | effects | Glitch Effects | effect | 1 | PASS | 0 | 8 | 3 | 0 |
| 214 | RGB Split | effects | RGB Split | effect | 1 | PASS | 2 | 0 | 2 | 0 |
| 215 | Soft Split | effects | RGB Split | effect | 1 | PASS | 2 | 0 | 2 | 0 |
| 216 | Turbulent Warp | effects | Distortion | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 217 | Wave Warp | effects | Distortion | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 218 | Crisp Sharpen | effects | Sharpening | effect | 1 | PASS | 0 | 0 | 2 | 0 |
| 219 | Micro Contrast | effects | Sharpening | effect | 1 | PASS | 0 | 0 | 2 | 0 |
| 220 | Balance | effects | Color Correction | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 221 | Contrast Fix | effects | Color Correction | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 222 | Teal & Orange | effects | Cinematic Color Looks | effect | 1 | PASS | 0 | 0 | 3 | 0 |
| 223 | Bleach Bypass | effects | Cinematic Color Looks | effect | 1 | PASS | 0 | 0 | 3 | 0 |
| 224 | Warm Cinema | effects | Cinematic Color Looks | effect | 1 | PASS | 0 | 0 | 3 | 0 |
| 225 | Noir | effects | Cinematic Color Looks | effect | 1 | PASS | 0 | 0 | 3 | 0 |
| 226 | Soft Vignette | effects | Vignette | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 227 | Hard Vignette | effects | Vignette | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 228 | Fine Noise | effects | Noise | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 229 | Chromatic Noise | effects | Noise | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 230 | Particle Field | effects | Particles | effect | 1 | PASS | 1 | 0 | 1 | 0 |
| 231 | Dust Overlay | effects | Particles | effect | 1 | PASS | 1 | 0 | 1 | 0 |
| 232 | Light Leak | effects | Light Leaks | effect | 1 | PASS | 1 | 0 | 1 | 2 |
| 233 | Warm Leak | effects | Light Leaks | effect | 1 | PASS | 1 | 0 | 1 | 2 |
| 234 | Anamorphic Flare | effects | Lens Flares | effect | 1 | PASS | 1 | 0 | 3 | 1 |
| 235 | Soft Flare | effects | Lens Flares | effect | 1 | PASS | 0 | 0 | 2 | 0 |
| 236 | Text Select | text | Animated Text | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 237 | Typewriter | text | Animated Text | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 238 | Neon Flicker | text | Animated Text | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 239 | Shine | text | Animated Text | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 240 | Word Pop | text | Animated Text | text | 23 | PASS | 1 | 7 | 0 | 0 |
| 241 | Soft Rise | text | Animated Text | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 242 | Kashida | text | Animated Text | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 243 | Underline | text | Animated Text | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 244 | Box Reveal | text | Animated Text | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 245 | Glow Pill | text | Animated Text | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 246 | Cinematic | text | Animated Text | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 247 | Slices | text | Animated Text | text | 23 | PASS | 1 | 7 | 0 | 0 |
| 248 | Focus Brackets | text | Animated Text | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 249 | Wave | text | Animated Text | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 250 | Glitch | text | Animated Text | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 251 | Marker | text | Animated Text | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 252 | Hand Circle | text | Animated Text | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 253 | Echo Trail | text | Animated Text | text | 23 | PASS | 1 | 7 | 0 | 0 |
| 254 | News Bar | text | Animated Text | text | 23 | PASS | 2 | 6 | 0 | 0 |
| 255 | Speech Bubble | text | Animated Text | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 256 | Flow Gradient | text | Animated Text | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 257 | Word Drop | text | Animated Text | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 258 | Letter Glow | text | Animated Text | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 259 | Swipe | text | Animated Text | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 260 | Rough Neon | text | Animated Text | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 261 | Burn Reveal | text | Animated Text | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 262 | Colour Flash | text | Animated Text | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 263 | Flame Trail | text | Animated Text | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 264 | Glowing Title + Subtitle | text | Animated Text | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 265 | Kashida Reveal | text | Animated Text | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 266 | Long Kashida | text | Animated Text | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 267 | Natural | text | Captions | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 268 | Karaoke | text | Captions | text | 23 | PASS | 1 | 7 | 0 | 0 |
| 269 | Pop | text | Captions | text | 23 | PASS | 1 | 7 | 0 | 0 |
| 270 | Pill | text | Captions | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 271 | Typewriter | text | Captions | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 272 | Dynamic | text | Captions | text | 23 | PASS | 1 | 7 | 0 | 0 |
| 273 | Block | text | Captions | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 274 | Smooth Rise | text | Captions | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 275 | Smooth Drop | text | Captions | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 276 | Arc Title | text | Text on a Path | text | 24 | PASS | 11 | 24 | 0 | 0 |
| 277 | Circle Title | text | Text on a Path | text | 24 | PASS | 19 | 40 | 0 | 0 |
| 278 | Wave Path | text | Text on a Path | text | 24 | PASS | 19 | 40 | 0 | 0 |
| 279 | Ribbon Text | text | Text on a Path | text | 24 | PASS | 7 | 16 | 0 | 0 |
| 280 | Orbit Words | text | Text on a Path | text | 24 | PASS | 18 | 38 | 0 | 0 |
| 281 | Curve Credit | text | Text on a Path | text | 24 | PASS | 17 | 36 | 0 | 0 |
| 282 | Glow Reveal | text | Trend Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 283 | Outline + Kashida Word | text | Trend Style | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 284 | Two-tone Lines | text | Trend Style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 285 | Kashida-justified Stack | text | Trend Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 286 | Glowing Kashida Trail | text | Trend Style | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 287 | Glowing Name | text | Trend Style | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 288 | Glass Number | text | Trend Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 289 | Spotlight Stat | text | Trend Style | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 290 | Neon Word | text | Neon Talk | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 291 | Neon Pill | text | Neon Talk | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 292 | Photo Banner | text | Neon Talk | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 293 | Giant Numeral | text | Neon Talk | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 294 | Side Circle | text | Neon Talk | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 295 | Circle Counter | text | Documentary Red | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 296 | Circle Words | text | Documentary Red | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 297 | Glow Text Box | text | Documentary Red | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 298 | Light Title | text | Documentary Red | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 299 | Light Sweep | text | Documentary Red | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 300 | Purple Title | text | Purple Style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 301 | Purple Card | text | Purple Style | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 302 | Purple Gradient | text | Purple Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 303 | Purple Lines | text | Purple Style | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 304 | Purple Quote | text | Purple Style | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 305 | Purple CTA | text | Purple Style | text | 23 | PASS | 2 | 9 | 0 | 0 |
| 306 | Explainer Title | text | Explainer Style | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 307 | Bullet List | text | Explainer Style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 308 | Numbered Steps | text | Explainer Style | text | 23 | PASS | 3 | 21 | 0 | 0 |
| 309 | Definition | text | Explainer Style | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 310 | Recap | text | Explainer Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 311 | 3D Extrude | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 312 | 3D Orbit | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 313 | Cube Words | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 314 | Depth Stack | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 315 | Perspective | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 316 | Glass 3D Word | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 317 | 3D Ribbon | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 318 | Pixel Title | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 319 | Pixel Grid | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 320 | Pixel Glitch | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 321 | Pixel Scan | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 322 | Pixel Blocks | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 323 | Pixel Slice | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 324 | Lines & Corners Phrases | text | Lines & Corners - Text | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 325 | Lines & Corners Title | text | Lines & Corners - Text | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 326 | Short-lines Note | text | Lines & Corners - Text | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 327 | Frosted Panel | glass | Frosted Glass | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 328 | Frosted Pill | glass | Frosted Glass | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 329 | Frosted Title | glass | Frosted Glass | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 330 | Frosted Arch | glass | Frosted Glass | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 331 | Frosted Pill + Picture | glass | Frosted Glass | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 332 | Frosted Panel + Side Picture | glass | Frosted Glass | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 333 | Frosted Card + Picture | glass | Frosted Glass | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 334 | Frosted Arch + Picture | glass | Frosted Glass | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 335 | Frosted Picture Bubble | glass | Frosted Glass | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 336 | Liquid Pill | glass | Liquid Glass | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 337 | Frosted Liquid | glass | Liquid Glass | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 338 | Dark Liquid | glass | Liquid Glass | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 339 | Liquid Title | glass | Liquid Glass | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 340 | Liquid Arch | glass | Liquid Glass | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 341 | Liquid Lens | glass | Liquid Glass | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 342 | Glass Orbit Steps | glass | Liquid Glass | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 343 | Liquid Pill + Picture | glass | Liquid Glass | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 344 | Liquid Panel + Side Picture | glass | Liquid Glass | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 345 | Liquid Card + Picture | glass | Liquid Glass | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 346 | Liquid Card + Picture Below | glass | Liquid Glass | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 347 | Liquid Arch + Picture | glass | Liquid Glass | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 348 | Liquid Picture Bubble | glass | Liquid Glass | glass | 25 | PASS | 11 | 0 | 17 | 12 |
| 349 | Idea Icon | glass | Glass Icons | glass | 25 | PASS | 13 | 0 | 19 | 15 |
| 350 | Book Icon | glass | Glass Icons | glass | 25 | PASS | 13 | 0 | 19 | 15 |
| 351 | Clock Icon | glass | Glass Icons | glass | 25 | PASS | 13 | 0 | 19 | 15 |
| 352 | Target Icon | glass | Glass Icons | glass | 25 | PASS | 13 | 0 | 19 | 15 |
| 353 | Warning Icon | glass | Glass Icons | glass | 25 | PASS | 13 | 0 | 19 | 15 |
| 354 | Correct Icon | glass | Glass Icons | glass | 25 | PASS | 13 | 0 | 19 | 15 |
| 355 | Wrong Icon | glass | Glass Icons | glass | 25 | PASS | 13 | 0 | 19 | 15 |
| 356 | Question Icon | glass | Glass Icons | glass | 25 | PASS | 13 | 0 | 19 | 15 |
| 357 | Chart Icon | glass | Glass Icons | glass | 25 | PASS | 13 | 0 | 19 | 15 |
| 358 | Lock Icon | glass | Glass Icons | glass | 25 | PASS | 13 | 0 | 19 | 15 |
| 359 | Fluted Glass Panel | glass | Fluted Glass | glass | 25 | PASS | 20 | 0 | 16 | 12 |
| 360 | Fluted Glass Title | glass | Fluted Glass | glass | 25 | PASS | 20 | 0 | 16 | 12 |
| 361 | Fluted Glass Pill | glass | Fluted Glass | glass | 25 | PASS | 20 | 0 | 16 | 12 |
| 362 | Fluted Glass Arch | glass | Fluted Glass | glass | 25 | PASS | 20 | 0 | 16 | 12 |
| 363 | Glass 3D Title | glass | Glass 3D Text | glass | 25 | PASS | 11 | 2 | 17 | 12 |
| 364 | Glass 3D Luxury | glass | Glass 3D Text | glass | 25 | PASS | 11 | 2 | 17 | 12 |
| 365 | Glass 3D Crystal | glass | Glass 3D Text | glass | 25 | PASS | 11 | 2 | 17 | 12 |
| 366 | Glass 3D Dark | glass | Glass 3D Text | glass | 25 | PASS | 11 | 2 | 17 | 12 |
| 367 | Glass 3D Pill | glass | Glass 3D Text | glass | 25 | PASS | 11 | 2 | 17 | 12 |
| 368 | Glass 3D Arch | glass | Glass 3D Text | glass | 25 | PASS | 11 | 2 | 17 | 12 |
| 369 | Glass 3D Cinematic | glass | Glass 3D Text | glass | 25 | PASS | 11 | 2 | 17 | 12 |
| 370 | Info Card | motion | Cards | graphic | 13 | PASS | 5 | 17 | 1 | 0 |
| 371 | Statistics Card | motion | Cards | graphic | 13 | PASS | 5 | 11 | 1 | 0 |
| 372 | Calendar Widget | motion | Cards | graphic | 13 | PASS | 31 | 63 | 1 | 0 |
| 373 | Post with Picture | motion | Cards | graphic | 13 | PASS | 8 | 24 | 1 | 0 |
| 374 | Post with Tall Picture | motion | Cards | graphic | 13 | PASS | 8 | 24 | 1 | 0 |
| 375 | Text Post | motion | Cards | graphic | 13 | PASS | 8 | 24 | 1 | 0 |
| 376 | Post & Reply | motion | Cards | graphic | 13 | PASS | 8 | 24 | 1 | 0 |
| 377 | Quote Post | motion | Cards | graphic | 13 | PASS | 8 | 24 | 1 | 0 |
| 378 | Profile Card | motion | Cards | graphic | 13 | PASS | 6 | 21 | 0 | 0 |
| 379 | Follow Pill | motion | Cards | graphic | 13 | PASS | 6 | 21 | 0 | 0 |
| 380 | Notification Icon | motion | Cards | graphic | 13 | PASS | 6 | 18 | 0 | 1 |
| 381 | Media Card | motion | Cards | graphic | 13 | PASS | 8 | 24 | 1 | 0 |
| 382 | Click - Dot Wave | motion | Cards | graphic | 13 | PASS | 3 | 7 | 0 | 1 |
| 383 | Click - Pixel Glitch | motion | Cards | graphic | 13 | PASS | 3 | 7 | 0 | 1 |
| 384 | Smart Stack | motion | Stacks | graphic | 13 | PASS | 9 | 24 | 0 | 0 |
| 385 | Horizontal Stack | motion | Stacks | graphic | 13 | PASS | 6 | 16 | 0 | 0 |
| 386 | Two-Column Grid | motion | Stacks | graphic | 13 | PASS | 6 | 16 | 0 | 0 |
| 387 | Smart Pill | motion | Pills | graphic | 13 | PASS | 2 | 7 | 0 | 0 |
| 388 | Feature Callout | motion | Callouts | graphic | 13 | PASS | 3 | 9 | 0 | 0 |
| 389 | Orbit Callouts | motion | Callouts | graphic | 13 | PASS | 3 | 9 | 0 | 0 |
| 390 | CTA Button | motion | CTA | graphic | 13 | PASS | 4 | 7 | 0 | 2 |
| 391 | End Card | motion | CTA | graphic | 13 | PASS | 6 | 13 | 0 | 2 |
| 392 | Smart Cursor Sequence | motion | Cursor | graphic | 13 | PASS | 3 | 7 | 0 | 1 |
| 393 | 3D Carousel | motion | Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 394 | Coverflow | motion | Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 395 | Ring Carousel | motion | Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 396 | Stacked Carousel | motion | Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 397 | Gallery Carousel | motion | Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 398 | Showcase | motion | Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 399 | Neon Modern | motion | Faceless Scenes | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 400 | Realistic Product | motion | Faceless Scenes | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 401 | Hero Object | motion | Faceless Scenes | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 402 | Paper Collage | motion | Faceless Scenes | graphic | 13 | PASS | 5 | 11 | 0 | 0 |
| 403 | Pinned Note | motion | Faceless Scenes | graphic | 13 | PASS | 5 | 11 | 0 | 0 |
| 404 | Kinetic Words | motion | Faceless Scenes | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 405 | Title & Archive Photo | motion | Faceless Scenes | graphic | 13 | PASS | 5 | 11 | 0 | 0 |
| 406 | Evidence Board | motion | Faceless Scenes | graphic | 13 | PASS | 5 | 11 | 0 | 0 |
| 407 | Scrapbook | motion | Faceless Scenes | graphic | 13 | PASS | 5 | 11 | 0 | 0 |
| 408 | Notebook Page | motion | Faceless Scenes | graphic | 13 | PASS | 5 | 11 | 0 | 0 |
| 409 | Disc Behind the Speaker | motion | Hooks & Retention | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 410 | Dropping Words + Name | motion | Hooks & Retention | graphic | 13 | PASS | 8 | 24 | 1 | 0 |
| 411 | Time - Hourglass | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 412 | Money - Gold | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 413 | Tiles - Motion | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 414 | Rain - Particles | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 415 | Asterisk 3D | motion | 3D Icons | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 416 | Chevrons 3D | motion | 3D Icons | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 417 | Flame 3D | motion | 3D Icons | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 418 | Sparkle 3D | motion | 3D Icons | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 419 | Stars 3D | motion | 3D Icons | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 420 | Lines & Corners Gallery | motion | Lines & Corners - Images | graphic | 13 | PASS | 6 | 14 | 0 | 0 |
| 421 | Lines & Corners Photo | motion | Lines & Corners - Images | graphic | 13 | PASS | 6 | 14 | 0 | 0 |
| 422 | Glowing Image Card | motion | Lines & Corners - Images | graphic | 13 | PASS | 6 | 14 | 0 | 0 |
| 423 | Punch In | motion | Raw Motion | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 424 | Slow Push | motion | Raw Motion | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 425 | Handheld | motion | Raw Motion | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 426 | Spin | motion | Raw Motion | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 427 | Zoom Pulse | motion | Raw Motion | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 428 | Impact | motion | Raw Motion | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 429 | Dolly In | transitions | Camera Motion | transition | 11 | PASS | 0 | 12 | 0 | 0 |
| 430 | Slow Push | transitions | Camera Motion | transition | 11 | PASS | 0 | 12 | 0 | 0 |
| 431 | Handheld Push | transitions | Camera Motion | transition | 11 | PASS | 0 | 12 | 0 | 0 |
| 432 | Impact Shake | transitions | Camera Motion | transition | 11 | PASS | 0 | 12 | 0 | 0 |
| 433 | Pixel Burn Transition | transitions | Trend Transitions | transition | 11 | PASS | 0 | 26 | 4 | 0 |
| 434 | Grid Mask | transitions | Trend Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 435 | Fire Ring Lens | transitions | Trend Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 436 | Glass Slab Pass | transitions | Trend Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 437 | Punch + Light Streak | transitions | Trend Transitions | transition | 11 | PASS | 1 | 11 | 2 | 0 |
| 438 | Lens Defocus | transitions | Trend Transitions | transition | 11 | PASS | 0 | 14 | 4 | 0 |
| 439 | Shake + Blur Cut | transitions | Trend Transitions | transition | 11 | PASS | 0 | 12 | 0 | 0 |
| 440 | Pixel Burn | transitions | Trend Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 441 | Kader Glow | effects | Kader Effects | effect | 1 | PASS | 0 | 0 | 2 | 0 |
| 442 | Pixel Burn Reveal | effects | Kader Effects | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 443 | Skin Smoothing | effects | Kader Effects | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 444 | Kader Shadow | effects | Kader Effects | effect | 1 | PASS | 0 | 0 | 1 | 0 |
| 445 | Glow Pulse | transitions | Glow Transitions | transition | 11 | PASS | 1 | 11 | 2 | 0 |
| 446 | Bloom Wipe | transitions | Glow Transitions | transition | 11 | PASS | 1 | 11 | 2 | 0 |
| 447 | Neon Sweep | transitions | Glow Transitions | transition | 11 | PASS | 1 | 11 | 2 | 0 |
| 448 | Soft Flare | transitions | Glow Transitions | transition | 11 | PASS | 1 | 11 | 2 | 0 |
| 449 | Film Burn | transitions | Film Transitions | transition | 11 | PASS | 2 | 16 | 0 | 0 |
| 450 | Gate Weave | transitions | Film Transitions | transition | 11 | PASS | 2 | 16 | 0 | 0 |
| 451 | Film Fade | transitions | Film Transitions | transition | 11 | PASS | 2 | 16 | 0 | 0 |
| 452 | Film Light Leak | transitions | Film Transitions | transition | 11 | PASS | 2 | 16 | 0 | 0 |
| 453 | Linear Wipe | transitions | Wipe Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 454 | Diagonal Wipe | transitions | Wipe Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 455 | Barn Door | transitions | Wipe Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 456 | Push Wipe | transitions | Wipe Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 457 | RGB Split | transitions | RGB Transitions | transition | 11 | PASS | 0 | 26 | 4 | 0 |
| 458 | Channel Slide | transitions | RGB Transitions | transition | 11 | PASS | 0 | 26 | 4 | 0 |
| 459 | RGB Echo | transitions | RGB Transitions | transition | 11 | PASS | 0 | 26 | 4 | 0 |
| 460 | Prism Split | transitions | RGB Transitions | transition | 11 | PASS | 0 | 26 | 4 | 0 |
| 461 | Chromatic Aberration | transitions | Chromatic Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 462 | Spectral Shift | transitions | Chromatic Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 463 | Color Fringe | transitions | Chromatic Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 464 | Lens Dispersion | transitions | Chromatic Transitions | transition | 11 | PASS | 0 | 12 | 4 | 0 |
| 465 | Split Blocks | transitions | Creative Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 466 | Stagger Blocks | transitions | Creative Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 467 | Frame Push | transitions | Creative Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 468 | Spin Cut | transitions | Creative Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 469 | Quick Cut | transitions | Modern Social Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 470 | Swipe Up | transitions | Modern Social Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 471 | Whip Social | transitions | Modern Social Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 472 | Beat Flash | transitions | Modern Social Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 473 | Smart Title | text | Text | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 474 | Hero Text Bar | text | Text | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 475 | Keyword Highlight | text | Text | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 476 | Lower Third | text | Text | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 477 | Big Number | text | Text | text | 23 | PASS | 1 | 6 | 2 | 0 |
| 478 | Smart Glass | glass | Glass | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 479 | Glass Card | glass | Glass | glass | 25 | PASS | 11 | 0 | 16 | 12 |
| 480 | Social Transitions | transitions | Transitions | transition | 11 | PASS | 0 | 8 | 0 | 0 |
| 481 | Shape Transitions | transitions | Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 482 | Click transition | transitions | Transitions | transition | 11 | PASS | 0 | 4 | 2 | 0 |
| 483 | Camera Motion | transitions | Camera Motion | transition | 11 | PASS | 0 | 12 | 0 | 0 |
| 484 | Red circle wipe | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 485 | Dark circle wipe | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 486 | Paper circle wipe | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 487 | Paragraph & Cut-out | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 488 | Portrait & Text Bars | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 489 | Question & CTA | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 490 | Paper Tear Reveal | motion | Faceless | graphic | 13 | PASS | 5 | 11 | 0 | 0 |
| 491 | Cursor Select | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 492 | Capsule on a Grid | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 493 | Frame & Title | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 494 | Tablet Flip | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 495 | Capsule Pass & Word Swap | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 496 | Crown & Boxed Word | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 497 | Coloured Page & Character | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 498 | Hanging Cards | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 499 | Hourglass & Word | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 500 | Flash Words | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 501 | Thorns & Red Word | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 502 | Rising Character | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 503 | Full Story (7 shots) | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 504 | Full Story (5 shots) | motion | Faceless | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 505 | Green Flash | text | Neon Talk | text | 23 | PASS | 1 | 4 | 2 | 0 |
| 506 | Glass Number or Words | text | Trend Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 507 | Speaker Card + Glass Background | text | Trend Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 508 | Negative + X-ray | text | Trend Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 509 | LED Pixel Block | text | Trend Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 510 | Punch Zoom + Light Streak | text | Trend Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 511 | Sliding Words + Comet | text | Trend Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 512 | Bouncing Words + Sweep | text | Trend Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 513 | Building Line + Spark | text | Trend Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 514 | Dotted Halo + Label | text | Trend Style | text | 23 | PASS | 2 | 8 | 2 | 0 |
| 515 | Quote Text Post | motion | Cards | graphic | 13 | PASS | 8 | 24 | 1 | 0 |
| 516 | Click · dot wave | motion | Cards | graphic | 13 | PASS | 3 | 7 | 0 | 1 |
| 517 | Click · pixel glitch | motion | Cards | graphic | 13 | PASS | 3 | 7 | 0 | 1 |
| 518 | Time · Hourglass · Light sky | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 519 | Time · Hourglass · Kader dark | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 520 | Time · Hourglass · Bold mint | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 521 | Time · Hourglass · Luxury gold | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 522 | Money · Dollar on a hook · Light sky | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 523 | Money · Dollar on a hook · Kader dark | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 524 | Money · Dollar on a hook · Bold mint | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 525 | Money · Dollar on a hook · Luxury gold | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 526 | Money rain · Light sky | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 527 | Money rain · Kader dark | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 528 | Money rain · Bold mint | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 529 | Money rain · Luxury gold | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 530 | 3D icon tiles · Light sky | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 531 | 3D icon tiles · Kader dark | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 532 | 3D icon tiles · Bold mint | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 533 | 3D icon tiles · Luxury gold | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 534 | Trips folder → map | motion | Faceless 3D | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 535 | Glass sparkle | motion | 3D icons | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 536 | Glass flame | motion | 3D icons | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 537 | Frosted asterisk | motion | 3D icons | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 538 | Up chevrons | motion | 3D icons | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 539 | Three gold stars | motion | 3D icons | graphic | 13 | PASS | 4 | 26 | 0 | 0 |
| 540 | Text on an Arch | text | Text on a Path | text | 24 | PASS | 13 | 28 | 0 | 0 |
| 541 | 3D Ring Around the Person | text | Text on a Path | text | 24 | PASS | 22 | 46 | 0 | 0 |
| 542 | Text on a Wave | text | Text on a Path | text | 24 | PASS | 12 | 26 | 0 | 0 |
| 543 | Text Around a Circle | text | Text on a Path | text | 24 | PASS | 18 | 38 | 0 | 0 |
| 544 | Text on a Slanted Line | text | Text on a Path | text | 24 | PASS | 19 | 40 | 0 | 0 |
| 545 | Text on an S Curve | text | Text on a Path | text | 24 | PASS | 15 | 32 | 0 | 0 |
| 546 | Card + Stacking Words | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 547 | Stacking Words | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 548 | Stacking Purple Pills | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 549 | Chat Messages | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 550 | Styled Lines | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 551 | Purple Box & White Box | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 552 | Title on Black & White | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 553 | Ink & Pixel Transition | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 554 | Photo in a Frame | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 555 | Floating 3D Card | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 556 | Floating 3D Card · Swaying Camera | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 557 | Neon Words | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 558 | Glowing Word over Light | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 559 | Cinema Band + Lines | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 560 | Slam Pill | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 561 | Word in a Wipe Box | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 562 | Animated Backdrop | text | Purple style | text | 23 | PASS | 1 | 4 | 0 | 0 |
| 563 | Fluted Glass + Picture | glass | Fluted Glass | glass | 25 | PASS | 20 | 0 | 16 | 12 |
| 564 | Fluted Pill + Picture | glass | Fluted Glass | glass | 25 | PASS | 20 | 0 | 16 | 12 |
| 565 | Picture Card | text | Explainer Style | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 566 | Note Card + Bar | text | Explainer Style | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 567 | Title + Glass Box List | text | Explainer Style | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 568 | Title + Light Streak | text | Explainer Style | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 569 | Glitch Cut | text | Explainer Style | text | 23 | PASS | 2 | 8 | 1 | 0 |
| 570 | Gold 3D Title | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 571 | 3D Slide Bounce | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 572 | 3D Pop | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 573 | 3D Drop | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 574 | 3D Rise | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 575 | 3D Zoom | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 576 | 3D Swing | text | 3D Text | text | 23 | PASS | 1 | 8 | 2 | 0 |
| 577 | Glass 3D Slide | glass | Glass 3D Text | glass | 25 | PASS | 11 | 2 | 17 | 12 |
| 578 | Glass 3D Pop | glass | Glass 3D Text | glass | 25 | PASS | 11 | 2 | 17 | 12 |
| 579 | Glass 3D Drop | glass | Glass 3D Text | glass | 25 | PASS | 11 | 2 | 17 | 12 |
| 580 | Glass 3D Rise | glass | Glass 3D Text | glass | 25 | PASS | 11 | 2 | 17 | 12 |
| 581 | Glass 3D Zoom | glass | Glass 3D Text | glass | 25 | PASS | 11 | 2 | 17 | 12 |
| 582 | Glass 3D Swing | glass | Glass 3D Text | glass | 25 | PASS | 11 | 2 | 17 | 12 |
| 583 | Pixel Style · Full | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 584 | Soft-edge Video Cards | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 585 | Moving Pixels | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 586 | Fast Zoom from the Face | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 587 | Title Rising from Behind the Speaker | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 588 | Small Line + Big Word | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 589 | Glowing Pixel Blocks | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 590 | Mark Behind the Speaker + Headline (X / ✓ / ?) | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 591 | Colour Plate + Picture + Focus Corners | text | Pixel Style | text | 23 | PASS | 1 | 9 | 3 | 0 |
| 592 | Disc Behind the Speaker + Headline | motion | Hooks | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 593 | Dropping Words + Name on the Eyes | motion | Hooks | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 594 | Glowing Line with a Star | motion | Kader Motion | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 595 | Logo from a Star | motion | Kader Motion | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 596 | 3D Picture Wall | motion | Kader Motion | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 597 | Glowing Folder | motion | Kader Motion | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 598 | Glass Folder | motion | Kader Motion | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 599 | Swapping Cards | motion | Kader Motion | graphic | 13 | PASS | 4 | 11 | 1 | 0 |
| 600 | Carousel · Ticker | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 601 | Carousel · Curve | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 602 | Carousel · Tunnel | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 603 | Carousel · Cover | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 604 | Carousel · Spotlight | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 605 | Carousel · Screens | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 606 | Carousel · Ring | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 607 | Carousel · Column | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 608 | Carousel · Arc | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 609 | Carousel · Drum | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 610 | Carousel · Cascade | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 611 | Carousel · Deck | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 612 | Carousel · Gallery | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 613 | Carousel · Carpet | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 614 | Carousel · Orbit | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 615 | Carousel · Wall | motion | 3D Carousel | graphic | 13 | PASS | 3 | 12 | 0 | 0 |
| 616 | Teal & Orange | color | Cinematic Looks | color | 11 | PASS | 0 | 0 | 1 | 0 |
| 617 | Golden Hour | color | Cinematic Looks | color | 11 | PASS | 0 | 0 | 1 | 0 |
| 618 | Ice Blue | color | Cinematic Looks | color | 11 | PASS | 0 | 0 | 1 | 0 |
| 619 | Crimson Film | color | Cinematic Looks | color | 11 | PASS | 0 | 0 | 1 | 0 |
| 620 | Mint Fresh | color | Cinematic Looks | color | 11 | PASS | 0 | 0 | 1 | 0 |
| 621 | Violet Dream | color | Cinematic Looks | color | 11 | PASS | 0 | 0 | 1 | 0 |
| 622 | Monochrome | color | Cinematic Looks | color | 11 | PASS | 0 | 0 | 1 | 0 |
| 623 | Vintage Sepia | color | Cinematic Looks | color | 11 | PASS | 0 | 0 | 1 | 0 |
| 624 | Neon Night | color | Cinematic Looks | color | 11 | PASS | 0 | 0 | 1 | 0 |
| 625 | Desert Sand | color | Cinematic Looks | color | 11 | PASS | 0 | 0 | 1 | 0 |
| 626 | Forest Green | color | Cinematic Looks | color | 11 | PASS | 0 | 0 | 1 | 0 |
| 627 | Noir Contrast | color | Cinematic Looks | color | 11 | PASS | 0 | 0 | 1 | 0 |
| 628 | Fade In | animation | Animation Assistant | animation | 4 | PASS | 0 | 2 | 0 | 0 |
| 629 | Fade Out | animation | Animation Assistant | animation | 4 | PASS | 0 | 2 | 0 | 0 |
| 630 | Pop In | animation | Animation Assistant | animation | 4 | PASS | 0 | 5 | 0 | 0 |
| 631 | Rise In | animation | Animation Assistant | animation | 4 | PASS | 0 | 4 | 0 | 0 |
| 632 | Slide In | animation | Animation Assistant | animation | 4 | PASS | 0 | 4 | 0 | 0 |
| 633 | Scale In | animation | Animation Assistant | animation | 4 | PASS | 0 | 4 | 0 | 0 |
| 634 | Rotate In | animation | Animation Assistant | animation | 4 | PASS | 0 | 4 | 0 | 0 |
| 635 | Stagger In | animation | Animation Assistant | animation | 4 | PASS | 0 | 4 | 0 | 0 |
| 636 | Float Loop | animation | Animation Assistant | animation | 4 | PASS | 0 | 0 | 0 | 1 |
| 637 | Pulse Loop | animation | Animation Assistant | animation | 4 | PASS | 0 | 0 | 0 | 2 |
| 638 | Easy Ease Keys | animation | Animation Assistant | animation | 4 | PASS | 0 | 1 | 0 | 0 |
| 639 | Expo Ease Keys | animation | Animation Assistant | animation | 4 | PASS | 0 | 1 | 0 | 0 |

## 4. All 303 KADER components

| Component | Category | Reference controls | NOOR controls | NOOR implementation | Status |
|---|---|---:|---:|---|---|
| Auto Edit (`auto_edit`) | Captions | 0 | 0 | — | equivalent |
| Smart Pill (`smart_pill`) | Pills | 55 | 13 | `kd-smart-pill` | curated-equivalent |
| Auto Captions (`auto_captions`) | Captions | 20 | 0 | — | equivalent |
| Smart Stack (`smart_stack`) | Stacks | 75 | 13 | `kd-smart-stack` | curated-equivalent |
| Horizontal Stack (`horizontal_stack`) | Stacks | 0 | 13 | `kd-horizontal-stack` | curated-equivalent |
| Two-Column Grid (`two_column_grid`) | Stacks | 0 | 13 | `kd-two-column-grid` | curated-equivalent |
| Smart Title (`smart_title`) | Text | 66 | 23 | `kd-ref-smart_title` | generated-equivalent |
| Hero Text Bar (`hero_text_bar`) | Text | 66 | 23 | `kd-ref-hero_text_bar` | generated-equivalent |
| Keyword Highlight (`keyword_highlight`) | Text | 66 | 23 | `kd-ref-keyword_highlight` | generated-equivalent |
| Lower Third (`lower_third`) | Text | 66 | 23 | `kd-ref-lower_third` | generated-equivalent |
| Info Card (`info_card`) | Cards | 66 | 13 | `kd-info-card` | curated-equivalent |
| Statistics Card (`stats_card`) | Cards | 63 | 13 | `kd-stats-card` | curated-equivalent |
| Big Number (`big_number`) | Text | 63 | 23 | `kd-ref-big_number` | generated-equivalent |
| CTA Button (`cta_button`) | CTA | 61 | 13 | `kd-cta-button` | curated-equivalent |
| End Card (`end_card`) | CTA | 66 | 13 | `kd-end-card` | curated-equivalent |
| Calendar Widget (`calendar_widget`) | Cards | 46 | 13 | `kd-calendar-widget` | curated-equivalent |
| Feature Callout (`feature_callout`) | Callouts | 63 | 13 | `kd-feature-callout` | curated-equivalent |
| Orbit Callouts (`orbit_callouts`) | Callouts | 86 | 13 | `kd-orbit-callouts` | curated-equivalent |
| Smart Glass (`smart_glass`) | Glass | 59 | 25 | `kd-ref-smart_glass` | generated-equivalent |
| Glass Card (`glass_card`) | Glass | 70 | 25 | `kd-ref-glass_card` | generated-equivalent |
| Smart Cursor Sequence (`smart_cursor`) | Cursor | 0 | 13 | `kd-smart-cursor` | curated-equivalent |
| Social Transitions (`transitions_pack`) | Transitions | 11 | 11 | `kd-ref-transitions_pack` | generated-equivalent |
| Shape Transitions (`shape_transitions`) | Transitions | 8 | 11 | `kd-ref-shape_transitions` | generated-equivalent |
| Camera Motion (`camera_motion`) | Camera Motion | 12 | 11 | `kd-ref-camera_motion` | generated-equivalent |
| Reels Music (`music_library`) | SFX | 0 | 0 | — | documented-alternative |
| SFX Library (`sfx_library`) | SFX | 0 | 0 | — | documented-alternative |
| Natural (`cap_natural`) | Captions | 0 | 23 | `kd-cap-natural` | curated-equivalent |
| Karaoke (`cap_karaoke`) | Captions | 0 | 23 | `kd-cap-karaoke` | curated-equivalent |
| Pop (`cap_pop`) | Captions | 0 | 23 | `kd-cap-pop` | curated-equivalent |
| Pill (`cap_pill`) | Captions | 0 | 23 | `kd-cap-pill` | curated-equivalent |
| Typewriter (`cap_typewriter`) | Captions | 0 | 23 | `kd-typewriter` | curated-equivalent |
| Dynamic (`cap_dynamic`) | Captions | 0 | 23 | `kd-cap-dynamic` | curated-equivalent |
| Block (`cap_block`) | Captions | 0 | 23 | `kd-cap-block` | curated-equivalent |
| Smooth Rise (`cap_rise`) | Captions | 0 | 23 | `kd-cap-rise` | curated-equivalent |
| Smooth Drop (`cap_fall`) | Captions | 0 | 23 | `kd-cap-fall` | curated-equivalent |
| Neon Modern (`faceless_neon`) | Faceless | 53 | 13 | `kd-faceless-neon` | curated-equivalent |
| Realistic Product (`faceless_product`) | Faceless | 63 | 13 | `kd-faceless-product` | curated-equivalent |
| Hero Object (`faceless_hero`) | Faceless | 43 | 13 | `kd-faceless-hero` | curated-equivalent |
| Paper Collage (`faceless_collage`) | Faceless | 48 | 13 | `kd-faceless-collage` | curated-equivalent |
| Pinned Note (`faceless_note`) | Faceless | 48 | 13 | `kd-faceless-note` | curated-equivalent |
| Kinetic Words (`faceless_kinetic`) | Faceless | 43 | 13 | `kd-faceless-kinetic` | curated-equivalent |
| Red circle wipe (`wipe_circle_red`) | Faceless | 0 | 13 | `kd-ref-wipe_circle_red` | generated-equivalent |
| Dark circle wipe (`wipe_circle_dark`) | Faceless | 0 | 13 | `kd-ref-wipe_circle_dark` | generated-equivalent |
| Paper circle wipe (`wipe_circle_paper`) | Faceless | 0 | 13 | `kd-ref-wipe_circle_paper` | generated-equivalent |
| Neon Word (`neon_word`) | Neon Talk | 28 | 23 | `kd-neon-word` | curated-equivalent |
| Neon Pill (`neon_pill`) | Neon Talk | 28 | 23 | `kd-neon-pill` | curated-equivalent |
| Photo Banner (`neon_banner`) | Neon Talk | 47 | 23 | `kd-neon-banner` | curated-equivalent |
| Giant Numeral (`neon_number`) | Neon Talk | 45 | 23 | `kd-neon-number` | curated-equivalent |
| Side Circle (`neon_side`) | Neon Talk | 29 | 23 | `kd-neon-side` | curated-equivalent |
| Green Flash (`neon_flash`) | Neon Talk | 0 | 23 | `kd-ref-neon_flash` | generated-equivalent |
| Punch Zoom (`neon_punch`) | Neon Talk | 0 | 11 | `tr-zoom-punch` | core-equivalent |
| Circle Counter (`docu_count`) | Documentary Red | 36 | 23 | `kd-docu-count` | curated-equivalent |
| Circle Words (`docu_circle`) | Documentary Red | 33 | 23 | `kd-docu-circle` | curated-equivalent |
| Glow Text Box (`docu_box`) | Documentary Red | 29 | 23 | `kd-docu-box` | curated-equivalent |
| Light Title (`docu_title`) | Documentary Red | 30 | 23 | `kd-docu-title` | curated-equivalent |
| Light Sweep (`docu_sweep`) | Documentary Red | 22 | 23 | `kd-docu-sweep` | curated-equivalent |
| Title & Archive Photo (`heritage_title`) | Faceless | 53 | 13 | `kd-heritage-title` | curated-equivalent |
| Paragraph & Cut-out (`heritage_cutout`) | Faceless | 38 | 13 | `kd-ref-heritage_cutout` | generated-equivalent |
| Portrait & Text Bars (`heritage_portrait`) | Faceless | 44 | 13 | `kd-ref-heritage_portrait` | generated-equivalent |
| Question & CTA (`heritage_cta`) | Faceless | 44 | 13 | `kd-ref-heritage_cta` | generated-equivalent |
| Text Select (`tx_select`) | Animated text | 18 | 23 | `kd-text-select` | curated-equivalent |
| Typewriter (`tx_type`) | Animated text | 16 | 23 | `kd-typewriter` | curated-equivalent |
| Neon Flicker (`tx_neon`) | Animated text | 16 | 23 | `kd-neon-flicker` | curated-equivalent |
| Shine (`tx_shine`) | Animated text | 16 | 23 | `kd-shine` | curated-equivalent |
| Word Pop (`tx_pop`) | Animated text | 17 | 23 | `kd-word-pop` | curated-equivalent |
| Soft Rise (`tx_rise`) | Animated text | 16 | 23 | `kd-soft-rise` | curated-equivalent |
| Kashida (`tx_kashida`) | Animated text | 16 | 23 | `kd-kashida` | curated-equivalent |
| Underline (`tx_underline`) | Animated text | 16 | 23 | `kd-underline` | curated-equivalent |
| Box Reveal (`tx_box`) | Animated text | 16 | 23 | `kd-box-reveal` | curated-equivalent |
| Glow Pill (`tx_pill`) | Animated text | 19 | 23 | `kd-glow-pill` | curated-equivalent |
| Cinematic (`tx_cine`) | Animated text | 17 | 23 | `kd-cinematic` | curated-equivalent |
| Slices (`tx_slice`) | Animated text | 16 | 23 | `kd-slices` | curated-equivalent |
| Focus Brackets (`tx_brackets`) | Animated text | 16 | 23 | `kd-focus-brackets` | curated-equivalent |
| Wave (`tx_wave`) | Animated text | 16 | 23 | `kd-wave` | curated-equivalent |
| Glitch (`tx_glitch`) | Animated text | 16 | 23 | `kd-glitch` | curated-equivalent |
| Marker (`tx_marker`) | Animated text | 17 | 23 | `kd-marker` | curated-equivalent |
| Hand Circle (`tx_circle`) | Animated text | 17 | 23 | `kd-hand-circle` | curated-equivalent |
| Echo Trail (`tx_echo`) | Animated text | 16 | 23 | `kd-echo-trail` | curated-equivalent |
| News Bar (`tx_news`) | Animated text | 23 | 23 | `kd-news-bar` | curated-equivalent |
| Speech Bubble (`tx_bubble`) | Animated text | 18 | 23 | `kd-speech-bubble` | curated-equivalent |
| Flow Gradient (`tx_gradient`) | Animated text | 17 | 23 | `kd-flow-gradient` | curated-equivalent |
| Word Drop (`tx_drop`) | Animated text | 17 | 23 | `kd-word-drop` | curated-equivalent |
| Letter Glow (`tx_glowchar`) | Animated text | 16 | 23 | `kd-letter-glow` | curated-equivalent |
| Swipe (`tx_swipe`) | Animated text | 17 | 23 | `kd-swipe` | curated-equivalent |
| Lines & Corners Phrases (`grid_phrases`) | Lines & Corners · Text | 42 | 23 | `kd-grid-phrases` | curated-equivalent |
| Lines & Corners Title (`grid_title`) | Lines & Corners · Text | 42 | 23 | `kd-grid-title` | curated-equivalent |
| Short-lines Note (`grid_note`) | Lines & Corners · Text | 42 | 23 | `kd-grid-note` | curated-equivalent |
| Lines & Corners Gallery (`grid_gallery`) | Lines & Corners · Images | 48 | 13 | `kd-grid-gallery` | curated-equivalent |
| Lines & Corners Photo (`grid_photo`) | Lines & Corners · Images | 48 | 13 | `kd-grid-photo` | curated-equivalent |
| Glowing Image Card (`grid_card`) | Lines & Corners · Images | 48 | 13 | `kd-grid-card` | curated-equivalent |
| Liquid Pill (`liquid_pill`) | Liquid Glass | 69 | 25 | `kd-liquid-pill` | curated-equivalent |
| Frosted Liquid (`liquid_frost`) | Liquid Glass | 69 | 25 | `kd-liquid-frost` | curated-equivalent |
| Dark Liquid (`liquid_dark`) | Liquid Glass | 69 | 25 | `kd-liquid-dark` | curated-equivalent |
| Liquid Title (`liquid_title`) | Liquid Glass | 69 | 25 | `kd-liquid-title` | curated-equivalent |
| Liquid Arch (`liquid_arch`) | Liquid Glass | 100 | 25 | `kd-liquid-arch` | curated-equivalent |
| Liquid Lens (`liquid_lens`) | Liquid Glass | 69 | 25 | `kd-liquid-lens` | curated-equivalent |
| Glass Orbit Steps (`orbit_glass`) | Liquid Glass | 110 | 25 | `kd-liquid-orbit` | curated-equivalent |
| Liquid Pill + Picture (`liquid_img_pill`) | Liquid Glass | 79 | 25 | `kd-liquid-img-pill` | curated-equivalent |
| Liquid Panel + Side Picture (`liquid_img_side`) | Liquid Glass | 79 | 25 | `kd-liquid-img-side` | curated-equivalent |
| Liquid Card + Picture (`liquid_img_card`) | Liquid Glass | 79 | 25 | `kd-liquid-img-card` | curated-equivalent |
| Liquid Card + Picture Below (`liquid_img_bottom`) | Liquid Glass | 79 | 25 | `kd-liquid-img-bottom` | curated-equivalent |
| Liquid Arch + Picture (`liquid_img_arch`) | Liquid Glass | 110 | 25 | `kd-liquid-img-arch` | curated-equivalent |
| Liquid Picture Bubble (`liquid_img_bubble`) | Liquid Glass | 79 | 25 | `kd-liquid-img-bubble` | curated-equivalent |
| Frosted Panel (`frost_panel`) | Frosted Glass | 71 | 25 | `kd-frost-panel` | curated-equivalent |
| Frosted Pill (`frost_pill`) | Frosted Glass | 71 | 25 | `kd-frost-pill` | curated-equivalent |
| Frosted Title (`frost_title`) | Frosted Glass | 71 | 25 | `kd-frost-title` | curated-equivalent |
| Frosted Arch (`frost_arch`) | Frosted Glass | 102 | 25 | `kd-frost-arch` | curated-equivalent |
| Frosted Pill + Picture (`frost_img_pill`) | Frosted Glass | 81 | 25 | `kd-frost-img-pill` | curated-equivalent |
| Frosted Panel + Side Picture (`frost_img_side`) | Frosted Glass | 81 | 25 | `kd-frost-img-side` | curated-equivalent |
| Frosted Card + Picture (`frost_img_card`) | Frosted Glass | 81 | 25 | `kd-frost-img-card` | curated-equivalent |
| Frosted Arch + Picture (`frost_img_arch`) | Frosted Glass | 112 | 25 | `kd-frost-img-arch` | curated-equivalent |
| Frosted Picture Bubble (`frost_img_bubble`) | Frosted Glass | 81 | 25 | `kd-frost-img-bubble` | curated-equivalent |
| Idea icon (`gicon_idea`) | Glass icons | 71 | 25 | `kd-gicon-idea` | curated-equivalent |
| Book icon (`gicon_book`) | Glass icons | 71 | 25 | `kd-gicon-book` | curated-equivalent |
| Clock icon (`gicon_clock`) | Glass icons | 71 | 25 | `kd-gicon-clock` | curated-equivalent |
| Target icon (`gicon_target`) | Glass icons | 71 | 25 | `kd-gicon-target` | curated-equivalent |
| Warning icon (`gicon_warning`) | Glass icons | 71 | 25 | `kd-gicon-warning` | curated-equivalent |
| Correct icon (`gicon_check`) | Glass icons | 71 | 25 | `kd-gicon-check` | curated-equivalent |
| Wrong icon (`gicon_wrong`) | Glass icons | 71 | 25 | `kd-gicon-wrong` | curated-equivalent |
| Question icon (`gicon_question`) | Glass icons | 71 | 25 | `kd-gicon-question` | curated-equivalent |
| Chart icon (`gicon_chart`) | Glass icons | 71 | 25 | `kd-gicon-chart` | curated-equivalent |
| Lock icon (`gicon_lock`) | Glass icons | 71 | 25 | `kd-gicon-lock` | curated-equivalent |
| Kader Glow (`rawi_glow`) | Effects | 19 | 1 | `kd-glow` | curated-equivalent |
| Motion Curves (`rawi_ease`) | Motion tools | 0 | 0 | — | equivalent |
| Colour Grading (`kader_color`) | Motion tools | 0 | 0 | — | equivalent |
| Glow Reveal (`pod_reveal`) | Trend Style | 23 | 23 | `kd-pod-glow` | curated-equivalent |
| Outline + Kashida Word (`pod_split`) | Trend Style | 23 | 23 | `kd-pod-split` | curated-equivalent |
| Two-tone Lines (`pod_twotone`) | Trend Style | 32 | 23 | `kd-pod-twotone` | curated-equivalent |
| Kashida-justified Stack (`pod_stack`) | Trend Style | 22 | 23 | `kd-pod-stack` | curated-equivalent |
| Glowing Kashida Trail (`pod_trail`) | Trend Style | 19 | 23 | `kd-pod-trail` | curated-equivalent |
| Glowing Name (`pod_name`) | Trend Style | 23 | 23 | `kd-pod-name` | curated-equivalent |
| Glass Number or Words (`pod_number`) | Trend Style | 30 | 23 | `kd-ref-pod_number` | generated-equivalent |
| Spotlight Stat (`pod_spot`) | Trend Style | 18 | 23 | `kd-pod-spotlight` | curated-equivalent |
| Speaker Card + Glass Background (`pod_frame`) | Trend Style | 19 | 23 | `kd-ref-pod_frame` | generated-equivalent |
| Negative + X-ray (`pod_xray`) | Trend Style | 10 | 23 | `kd-ref-pod_xray` | generated-equivalent |
| LED Pixel Block (`pod_pixel`) | Trend Style | 13 | 23 | `kd-ref-pod_pixel` | generated-equivalent |
| Grid Mask (`pod_gridmask`) | Trend Style | 10 | 11 | `kd-pod-grid` | curated-equivalent |
| Fire Ring Lens (`pod_iris`) | Trend Style | 11 | 11 | `kd-pod-iris` | curated-equivalent |
| Glass Slab Pass (`pod_glass`) | Trend Style | 11 | 11 | `kd-pod-glass` | curated-equivalent |
| Punch Zoom + Light Streak (`pod_streak`) | Trend Style | 10 | 23 | `kd-ref-pod_streak` | generated-equivalent |
| Lens Defocus (`pod_defocus`) | Trend Style | 8 | 11 | `kd-pod-defocus` | curated-equivalent |
| Evidence Board (`collage_board`) | Faceless | 45 | 13 | `kd-evidence-board` | curated-equivalent |
| Scrapbook (`collage_scrap`) | Faceless | 42 | 13 | `kd-scrapbook` | curated-equivalent |
| Paper Tear Reveal (`collage_tear`) | Faceless | 32 | 13 | `kd-ref-collage_tear` | generated-equivalent |
| Notebook Page (`collage_notebook`) | Faceless | 39 | 13 | `kd-notebook-page` | curated-equivalent |
| Cursor Select (`capsule_select`) | Faceless | 23 | 13 | `kd-ref-capsule_select` | generated-equivalent |
| Capsule on a Grid (`capsule_grid`) | Faceless | 37 | 13 | `kd-ref-capsule_grid` | generated-equivalent |
| Frame & Title (`capsule_frame`) | Faceless | 39 | 13 | `kd-ref-capsule_frame` | generated-equivalent |
| Tablet Flip (`capsule_flip`) | Faceless | 38 | 13 | `kd-ref-capsule_flip` | generated-equivalent |
| Capsule Pass & Word Swap (`capsule_swap`) | Faceless | 38 | 13 | `kd-ref-capsule_swap` | generated-equivalent |
| Crown & Boxed Word (`ret_crown`) | Faceless | 35 | 13 | `kd-ref-ret_crown` | generated-equivalent |
| Coloured Page & Character (`ret_mood`) | Faceless | 30 | 13 | `kd-ref-ret_mood` | generated-equivalent |
| Hanging Cards (`ret_cards`) | Faceless | 46 | 13 | `kd-ref-ret_cards` | generated-equivalent |
| Hourglass & Word (`ret_hourglass`) | Faceless | 32 | 13 | `kd-ref-ret_hourglass` | generated-equivalent |
| Flash Words (`ret_words`) | Faceless | 37 | 13 | `kd-ref-ret_words` | generated-equivalent |
| Thorns & Red Word (`ret_thorns`) | Faceless | 27 | 13 | `kd-ref-ret_thorns` | generated-equivalent |
| Rising Character (`ret_rise`) | Faceless | 31 | 13 | `kd-ref-ret_rise` | generated-equivalent |
| Post with Picture (`soc_post`) | Cards | 43 | 13 | `kd-soc-post` | curated-equivalent |
| Post with Tall Picture (`soc_tall`) | Cards | 43 | 13 | `kd-soc-tall` | curated-equivalent |
| Text Post (`soc_text`) | Cards | 41 | 13 | `kd-soc-text` | curated-equivalent |
| Post & Reply (`soc_reply`) | Cards | 47 | 13 | `kd-soc-reply` | curated-equivalent |
| Quote Post (`soc_quote`) | Cards | 45 | 13 | `kd-soc-quote` | curated-equivalent |
| Quote Text Post (`soc_quote_text`) | Cards | 44 | 13 | `kd-ref-soc_quote_text` | generated-equivalent |
| Profile Card (`soc_profile`) | Cards | 36 | 13 | `kd-soc-profile` | curated-equivalent |
| Follow Pill (`soc_follow`) | Cards | 34 | 13 | `kd-soc-follow` | curated-equivalent |
| Notification Icon (`soc_notify`) | Cards | 23 | 13 | `kd-soc-notify` | curated-equivalent |
| Media Card (`soc_media`) | Cards | 33 | 13 | `kd-soc-media` | curated-equivalent |
| Full Story (7 shots) (`ret_story`) | Faceless | 123 | 13 | `kd-ref-ret_story` | generated-equivalent |
| Full Story (5 shots) (`capsule_story`) | Faceless | 105 | 13 | `kd-ref-capsule_story` | generated-equivalent |
| Time · Hourglass · Light sky (`f3d_time_sky`) | Faceless 3D | 48 | 13 | `kd-ref-f3d_time_sky` | generated-equivalent |
| Time · Hourglass · Kader dark (`f3d_time_dark`) | Faceless 3D | 48 | 13 | `kd-ref-f3d_time_dark` | generated-equivalent |
| Time · Hourglass · Bold mint (`f3d_time_mint`) | Faceless 3D | 48 | 13 | `kd-ref-f3d_time_mint` | generated-equivalent |
| Time · Hourglass · Luxury gold (`f3d_time_gold`) | Faceless 3D | 48 | 13 | `kd-ref-f3d_time_gold` | generated-equivalent |
| Money · Dollar on a hook · Light sky (`f3d_money_sky`) | Faceless 3D | 67 | 13 | `kd-ref-f3d_money_sky` | generated-equivalent |
| Money · Dollar on a hook · Kader dark (`f3d_money_dark`) | Faceless 3D | 67 | 13 | `kd-ref-f3d_money_dark` | generated-equivalent |
| Money · Dollar on a hook · Bold mint (`f3d_money_mint`) | Faceless 3D | 67 | 13 | `kd-ref-f3d_money_mint` | generated-equivalent |
| Money · Dollar on a hook · Luxury gold (`f3d_money_gold`) | Faceless 3D | 67 | 13 | `kd-ref-f3d_money_gold` | generated-equivalent |
| Money rain · Light sky (`f3d_rain_sky`) | Faceless 3D | 62 | 13 | `kd-ref-f3d_rain_sky` | generated-equivalent |
| Money rain · Kader dark (`f3d_rain_dark`) | Faceless 3D | 62 | 13 | `kd-ref-f3d_rain_dark` | generated-equivalent |
| Money rain · Bold mint (`f3d_rain_mint`) | Faceless 3D | 62 | 13 | `kd-ref-f3d_rain_mint` | generated-equivalent |
| Money rain · Luxury gold (`f3d_rain_gold`) | Faceless 3D | 62 | 13 | `kd-ref-f3d_rain_gold` | generated-equivalent |
| 3D icon tiles · Light sky (`f3d_tiles_sky`) | Faceless 3D | 66 | 13 | `kd-ref-f3d_tiles_sky` | generated-equivalent |
| 3D icon tiles · Kader dark (`f3d_tiles_dark`) | Faceless 3D | 66 | 13 | `kd-ref-f3d_tiles_dark` | generated-equivalent |
| 3D icon tiles · Bold mint (`f3d_tiles_mint`) | Faceless 3D | 66 | 13 | `kd-ref-f3d_tiles_mint` | generated-equivalent |
| 3D icon tiles · Luxury gold (`f3d_tiles_gold`) | Faceless 3D | 66 | 13 | `kd-ref-f3d_tiles_gold` | generated-equivalent |
| Trips folder → map (`faceless_trips`) | Faceless 3D | 34 | 13 | `kd-ref-faceless_trips` | generated-equivalent |
| Long Kashida (`tx_kashline`) | Animated text | 17 | 23 | `kd-long-kashida` | curated-equivalent |
| Rough Neon (`tx_rough`) | Animated text | 16 | 23 | `kd-rough-neon` | curated-equivalent |
| Burn Reveal (`tx_burn`) | Animated text | 19 | 23 | `kd-burn-reveal` | curated-equivalent |
| Colour Flash (`tx_flash`) | Animated text | 16 | 23 | `kd-colour-flash` | curated-equivalent |
| Flame Trail (`tx_flame`) | Animated text | 23 | 23 | `kd-flame-trail` | curated-equivalent |
| Glass sparkle (`icon3d_sparkle`) | 3D icons | 19 | 13 | `kd-ref-icon3d_sparkle` | generated-equivalent |
| Glass flame (`icon3d_flame`) | 3D icons | 19 | 13 | `kd-ref-icon3d_flame` | generated-equivalent |
| Frosted asterisk (`icon3d_asterisk`) | 3D icons | 19 | 13 | `kd-ref-icon3d_asterisk` | generated-equivalent |
| Up chevrons (`icon3d_chevrons`) | 3D icons | 19 | 13 | `kd-ref-icon3d_chevrons` | generated-equivalent |
| Three gold stars (`icon3d_stars`) | 3D icons | 19 | 13 | `kd-ref-icon3d_stars` | generated-equivalent |
| Sliding Words + Comet (`pod_words`) | Trend Style | 23 | 23 | `kd-ref-pod_words` | generated-equivalent |
| Bouncing Words + Sweep (`pod_bounce`) | Trend Style | 24 | 23 | `kd-ref-pod_bounce` | generated-equivalent |
| Building Line + Spark (`pod_buildup`) | Trend Style | 22 | 23 | `kd-ref-pod_buildup` | generated-equivalent |
| Click · dot wave (`click_dots`) | Cards | 26 | 13 | `kd-ref-click_dots` | generated-equivalent |
| Click · pixel glitch (`click_pixels`) | Cards | 26 | 13 | `kd-ref-click_pixels` | generated-equivalent |
| Click transition (`click_reveal`) | Transitions | 22 | 11 | `kd-ref-click_reveal` | generated-equivalent |
| Glowing Title + Subtitle (`tx_glowtitle`) | Animated text | 24 | 23 | `kd-glowing-title` | curated-equivalent |
| Text on an Arch (`tp_arch`) | Text on a Path | 32 | 24 | `kd-ref-tp_arch` | generated-equivalent |
| 3D Ring Around the Person (`tp_ring`) | Text on a Path | 32 | 24 | `kd-ref-tp_ring` | generated-equivalent |
| Text on a Wave (`tp_wave`) | Text on a Path | 32 | 24 | `kd-ref-tp_wave` | generated-equivalent |
| Text Around a Circle (`tp_circle`) | Text on a Path | 32 | 24 | `kd-ref-tp_circle` | generated-equivalent |
| Text on a Slanted Line (`tp_line`) | Text on a Path | 32 | 24 | `kd-ref-tp_line` | generated-equivalent |
| Text on an S Curve (`tp_s`) | Text on a Path | 32 | 24 | `kd-ref-tp_s` | generated-equivalent |
| Card + Stacking Words (`pv_cardwords`) | Purple style | 34 | 23 | `kd-ref-pv_cardwords` | generated-equivalent |
| Stacking Words (`pv_wordstack`) | Purple style | 28 | 23 | `kd-ref-pv_wordstack` | generated-equivalent |
| Stacking Purple Pills (`pv_pills`) | Purple style | 30 | 23 | `kd-ref-pv_pills` | generated-equivalent |
| Chat Messages (`pv_chat`) | Purple style | 32 | 23 | `kd-ref-pv_chat` | generated-equivalent |
| Styled Lines (`pv_lines`) | Purple style | 34 | 23 | `kd-ref-pv_lines` | generated-equivalent |
| Purple Box & White Box (`pv_boxes`) | Purple style | 34 | 23 | `kd-ref-pv_boxes` | generated-equivalent |
| Title on Black & White (`pv_bwtitle`) | Purple style | 28 | 23 | `kd-ref-pv_bwtitle` | generated-equivalent |
| Ink & Pixel Transition (`pv_ink`) | Purple style | 10 | 23 | `kd-ref-pv_ink` | generated-equivalent |
| Photo in a Frame (`pv_frame`) | Purple style | 31 | 23 | `kd-ref-pv_frame` | generated-equivalent |
| Fluted Glass Title (`flute_card`) | Fluted Glass | 71 | 25 | `kd-flute-title` | curated-equivalent |
| Fluted Glass Pill (`flute_pill`) | Fluted Glass | 71 | 25 | `kd-flute-pill` | curated-equivalent |
| Fluted Glass + Picture (`flute_img_card`) | Fluted Glass | 81 | 25 | `kd-ref-flute_img_card` | generated-equivalent |
| Fluted Pill + Picture (`flute_img_pill`) | Fluted Glass | 81 | 25 | `kd-ref-flute_img_pill` | generated-equivalent |
| Picture Card (`ex_card`) | Explainer Style | 99 | 23 | `kd-ref-ex_card` | generated-equivalent |
| Note Card + Bar (`ex_note`) | Explainer Style | 99 | 23 | `kd-ref-ex_note` | generated-equivalent |
| Title + Glass Box List (`ex_list`) | Explainer Style | 41 | 23 | `kd-ref-ex_list` | generated-equivalent |
| Title + Light Streak (`ex_title`) | Explainer Style | 39 | 23 | `kd-ref-ex_title` | generated-equivalent |
| Glitch Cut (`ex_glitch`) | Explainer Style | 13 | 23 | `kd-ref-ex_glitch` | generated-equivalent |
| Pixel Burn Reveal (`pod_burnfx`) | Effects | 22 | 1 | `kd-pixel-burn` | curated-equivalent |
| Pixel Burn Transition (`pod_burn`) | Trend Style | 13 | 11 | `kd-pod-pixel` | curated-equivalent |
| Gold 3D Title (`t3_reveal`) | 3D Text | 34 | 23 | `kd-ref-t3_reveal` | generated-equivalent |
| 3D Slide Bounce (`t3_slide`) | 3D Text | 42 | 23 | `kd-ref-t3_slide` | generated-equivalent |
| 3D Pop (`t3_pop`) | 3D Text | 42 | 23 | `kd-ref-t3_pop` | generated-equivalent |
| 3D Drop (`t3_drop`) | 3D Text | 42 | 23 | `kd-ref-t3_drop` | generated-equivalent |
| 3D Rise (`t3_rise`) | 3D Text | 42 | 23 | `kd-ref-t3_rise` | generated-equivalent |
| 3D Zoom (`t3_zoom`) | 3D Text | 42 | 23 | `kd-ref-t3_zoom` | generated-equivalent |
| 3D Swing (`t3_swing`) | 3D Text | 42 | 23 | `kd-ref-t3_swing` | generated-equivalent |
| Glass 3D Title (`g3_reveal`) | Glass 3D Text | 44 | 25 | `kd-glass3d-title` | curated-equivalent |
| Glass 3D Slide (`g3_slide`) | Glass 3D Text | 52 | 25 | `kd-ref-g3_slide` | generated-equivalent |
| Glass 3D Pop (`g3_pop`) | Glass 3D Text | 52 | 25 | `kd-ref-g3_pop` | generated-equivalent |
| Glass 3D Drop (`g3_drop`) | Glass 3D Text | 52 | 25 | `kd-ref-g3_drop` | generated-equivalent |
| Glass 3D Rise (`g3_rise`) | Glass 3D Text | 52 | 25 | `kd-ref-g3_rise` | generated-equivalent |
| Glass 3D Zoom (`g3_zoom`) | Glass 3D Text | 52 | 25 | `kd-ref-g3_zoom` | generated-equivalent |
| Glass 3D Swing (`g3_swing`) | Glass 3D Text | 52 | 25 | `kd-ref-g3_swing` | generated-equivalent |
| Floating 3D Card (`pv_card3d`) | Purple style | 41 | 23 | `kd-ref-pv_card3d` | generated-equivalent |
| Floating 3D Card · Swaying Camera (`pv_card3dcam`) | Purple style | 45 | 23 | `kd-ref-pv_card3dcam` | generated-equivalent |
| Neon Words (`pv_neon`) | Purple style | 32 | 23 | `kd-ref-pv_neon` | generated-equivalent |
| Glowing Word over Light (`pv_glowtitle`) | Purple style | 30 | 23 | `kd-ref-pv_glowtitle` | generated-equivalent |
| Cinema Band + Lines (`pv_rise`) | Purple style | 33 | 23 | `kd-ref-pv_rise` | generated-equivalent |
| Slam Pill (`pv_slam`) | Purple style | 23 | 23 | `kd-ref-pv_slam` | generated-equivalent |
| Word in a Wipe Box (`pv_wipebox`) | Purple style | 32 | 23 | `kd-ref-pv_wipebox` | generated-equivalent |
| Animated Backdrop (`pv_bg`) | Purple style | 13 | 23 | `kd-ref-pv_bg` | generated-equivalent |
| Pixel Style · Full (`px_full`) | Pixel Style | 57 | 23 | `kd-ref-px_full` | generated-equivalent |
| Pixel Title (`px_title`) | Pixel Style | 42 | 23 | `kd-pixel-title` | curated-equivalent |
| Soft-edge Video Cards (`px_cards`) | Pixel Style | 26 | 23 | `kd-ref-px_cards` | generated-equivalent |
| Moving Pixels (`px_pixels`) | Pixel Style | 19 | 23 | `kd-ref-px_pixels` | generated-equivalent |
| Fast Zoom from the Face (`px_zoom`) | Pixel Style | 19 | 23 | `kd-ref-px_zoom` | generated-equivalent |
| Title Rising from Behind the Speaker (`px_rise`) | Pixel Style | 62 | 23 | `kd-ref-px_rise` | generated-equivalent |
| Small Line + Big Word (`px_stack`) | Pixel Style | 37 | 23 | `kd-ref-px_stack` | generated-equivalent |
| Glowing Pixel Blocks (`px_blocks`) | Pixel Style | 22 | 23 | `kd-ref-px_blocks` | generated-equivalent |
| Mark Behind the Speaker + Headline (X / ✓ / ?) (`px_x`) | Pixel Style | 63 | 23 | `kd-ref-px_x` | generated-equivalent |
| Colour Plate + Picture + Focus Corners (`px_focus`) | Pixel Style | 49 | 23 | `kd-ref-px_focus` | generated-equivalent |
| Disc Behind the Speaker + Headline (`hook_circle`) | Hooks | 36 | 13 | `kd-ref-hook_circle` | generated-equivalent |
| Dotted Halo + Label (`pod_halo`) | Trend Style | 18 | 23 | `kd-ref-pod_halo` | generated-equivalent |
| Shake + Blur Cut (`pod_shake`) | Trend Style | 4 | 11 | `kd-pod-shake` | curated-equivalent |
| Dropping Words + Name on the Eyes (`hook_stack`) | Hooks | 41 | 13 | `kd-ref-hook_stack` | generated-equivalent |
| Glowing Line with a Star (`rm_glow`) | Kader Motion | 26 | 13 | `kd-ref-rm_glow` | generated-equivalent |
| Logo from a Star (`rm_logo`) | Kader Motion | 25 | 13 | `kd-ref-rm_logo` | generated-equivalent |
| 3D Picture Wall (`rm_wall`) | Kader Motion | 38 | 13 | `kd-ref-rm_wall` | generated-equivalent |
| Glowing Folder (`rm_folder`) | Kader Motion | 57 | 13 | `kd-ref-rm_folder` | generated-equivalent |
| Glass Folder (`rm_glass`) | Kader Motion | 28 | 13 | `kd-ref-rm_glass` | generated-equivalent |
| Swapping Cards (`rm_swap`) | Kader Motion | 40 | 13 | `kd-ref-rm_swap` | generated-equivalent |
| Carousel · Ticker (`car_ticker`) | 3D Carousel | 0 | 13 | `kd-ref-car_ticker` | generated-equivalent |
| Carousel · Curve (`car_curve`) | 3D Carousel | 0 | 13 | `kd-ref-car_curve` | generated-equivalent |
| Carousel · Tunnel (`car_tunnel`) | 3D Carousel | 0 | 13 | `kd-ref-car_tunnel` | generated-equivalent |
| Carousel · Cover (`car_cover`) | 3D Carousel | 0 | 13 | `kd-ref-car_cover` | generated-equivalent |
| Carousel · Spotlight (`car_spotlight`) | 3D Carousel | 0 | 13 | `kd-ref-car_spotlight` | generated-equivalent |
| Carousel · Screens (`car_phones`) | 3D Carousel | 0 | 13 | `kd-ref-car_phones` | generated-equivalent |
| Carousel · Ring (`car_ring`) | 3D Carousel | 0 | 13 | `kd-ref-car_ring` | generated-equivalent |
| Carousel · Column (`car_column`) | 3D Carousel | 0 | 13 | `kd-ref-car_column` | generated-equivalent |
| Carousel · Arc (`car_arc`) | 3D Carousel | 0 | 13 | `kd-ref-car_arc` | generated-equivalent |
| Carousel · Drum (`car_drum`) | 3D Carousel | 0 | 13 | `kd-ref-car_drum` | generated-equivalent |
| Carousel · Cascade (`car_cascade`) | 3D Carousel | 0 | 13 | `kd-ref-car_cascade` | generated-equivalent |
| Carousel · Deck (`car_deck`) | 3D Carousel | 0 | 13 | `kd-ref-car_deck` | generated-equivalent |
| Carousel · Gallery (`car_gallery`) | 3D Carousel | 0 | 13 | `kd-ref-car_gallery` | generated-equivalent |
| Carousel · Carpet (`car_carpet`) | 3D Carousel | 0 | 13 | `kd-ref-car_carpet` | generated-equivalent |
| Carousel · Orbit (`car_orbit`) | 3D Carousel | 0 | 13 | `kd-ref-car_orbit` | generated-equivalent |
| Carousel · Wall (`car_wall`) | 3D Carousel | 0 | 13 | `kd-ref-car_wall` | generated-equivalent |
| Kashida Reveal (`rawi_kashida`) | Animated text | 12 | 23 | `kd-kashida-reveal` | curated-equivalent |
| Cut the Silences (`silence_cut`) | Captions | 0 | 0 | — | equivalent |
| Skin Smoothing (`rawi_skin`) | Effects | 2 | 1 | `kd-skin` | curated-equivalent |
| Kader Shadow (`st_shadow`) | Effects | 0 | 1 | `kd-shadow` | curated-equivalent |
| Safe zones (`st_safezone`) | Motion tools | 0 | 0 | — | equivalent |
| Before / After (`st_compare`) | Motion tools | 0 | 0 | — | equivalent |
| Speed ramp (`st_ramp`) | Motion tools | 0 | 0 | — | equivalent |
| Audio wave (`st_audioviz`) | Motion tools | 0 | 0 | — | equivalent |
| Organize the project (`st_organize`) | Motion tools | 0 | 0 | — | equivalent |
| Clean the cache (`st_cache`) | Motion tools | 0 | 0 | — | equivalent |
| Useful plug-ins (`st_plugins`) | Motion tools | 0 | 0 | — | equivalent |
| Beat markers (`st_beats`) | Motion tools | 0 | 0 | — | equivalent |
| Music ducking (`st_duck`) | Motion tools | 0 | 0 | — | equivalent |
| Auto zoom on speech (`st_autozoom`) | Motion tools | 0 | 0 | — | partial |
| Frame still (`st_frame`) | Motion tools | 0 | 0 | — | equivalent |
| Animated charts (`st_chart`) | Motion tools | 0 | 0 | — | equivalent |

Detailed notes and control-model explanation: `KADER-Feature-Comparison.md` and `Control-Depth-Analysis.md`.

## 5. Host tools

| Tool | Result | Message |
|---|---|---|
| precompose | PASS | Pre-composed 2 layer(s). |
| adjustment | PASS | Adjustment layer created. |
| controller | PASS | Controller null created with editable controls. |
| camera | PASS | Camera created. |
| motionBlur | PASS | Motion blur enabled. |
| selectAll | PASS | All layers selected. |
| safeZones | PASS | Safe-zone guides created. They are guide layers and do not render. |
| compare | PASS | Before/after comparison built with an animated divider. |
| speedRamp | PASS | Speed ramp applied to 1 layer(s). Time Remapping keys are editable. |
| audioWave | PASS | Audio spectrum visualiser created and linked to "A". |
| organize | PASS | Project organised into folders. |
| cleanCache | PASS | After Effects caches purged. Undo history is not affected. |
| plugins | PASS | Useful plug-in directory. NOOR does not bundle or resell third-party plug-ins. |
| beats | PASS | 8 beat markers added at 120 BPM. Move them if the track drifts. |
| duck | PASS | Music ducking keyframes written on "MUSIC". |
| autoZoom | PASS | Auto-zoom keyframes applied at 2 point(s) from speech/transcript segments. |
| frame | PASS | Frame saved to C:\Users\NOOR\Desktop/TOOLS_30.png |
| chart | PASS | Animated chart built with 3 data rows. |
| captions | PASS | 3 caption page(s) built from 8 words. Text remains editable. |
| autoEdit | PASS | 2 segment(s) assembled from the supplied transcript timings. |
| silenceCut | PASS | 3 segment(s) assembled from the supplied transcript timings. |
| easeCurve | PASS | Custom motion curve applied to 2 keyframe(s). Influence 80%. |
| logConvert | PASS | Camera log conversion applied (slog3). |
| soundResources | PASS | No music or SFX is bundled. These legal sources can be used with NOOR STUDIO. |

Tools use the After Effects scripting interface (`app.project`, layers, properties, keyframes, markers, project folders, `saveFrameToPng` and `app.purge`). Execution evidence here is against the mock ExtendScript host, not AE.

## 6. CEP and package verification

| Check | Result |
|---|---|
| manifest exists | PASS |
| manifest v7 | PASS |
| bundle id | PASS |
| bundle name | PASS |
| AEFT host range | PASS |
| CSXS runtime 9+ | PASS |
| main path index.html | PASS |
| script path host.jsx | PASS |
| panel type | PASS |
| menu name | PASS |
| manifest icon exists: ./assets/noor-studio-logo-48.png | PASS |
| manifest icon exists: ./assets/noor-studio-logo-48.png | PASS |
| manifest icon exists: ./assets/noor-studio-logo-48.png | PASS |
| manifest icon exists: ./assets/noor-studio-logo-48.png | PASS |
| panel loads CSInterface | PASS |
| panel loads bridge | PASS |
| panel loads app | PASS |
| panel loads host data | PASS |
| no remote script tags | PASS |
| no node integration marker | PASS |
| bridge uses CEP evalScript | PASS |
| bridge uses __adobe_cep__ | PASS |
| bridge calls Noor.dispatch | PASS |
| bridge has timeout/error handling | PASS |
| CEP interface evalScript | PASS |
| CEP interface host environment | PASS |
| host targets aftereffects | PASS |
| host is ASCII-safe | PASS |
| host has no ES6 syntax | PASS |
| host uses app.project | PASS |
| host uses CompItem | PASS |
| host creates layers | PASS |
| host sets properties | PASS |
| host writes keyframes | PASS |
| host writes expressions | PASS |
| host has tools dispatch | PASS |
| host has apply dispatch | PASS |
| host has undo group | PASS |
| extension/stage contain no executable or standalone editor | PASS |
| staged extension exists | PASS |
| staged manifest | PASS |
| staged host script | PASS |
| staged library | PASS |
| staged icon | PASS |
| staged docs | PASS |
| staged installer script | PASS |
| WiX source exists | PASS |
| per-user MSI | PASS |
| CEP folder target | PASS |
| extensions folder target | PASS |
| extension bundle folder | PASS |
| manifest component installed | PASS |
| host component installed | PASS |
| docs installed | PASS |
| no standalone editor component | PASS |

## 7. Tested vs NOT TESTED

**Executed in this environment:** preset engine suite, 1,917-run matrix audit, per-preset implementation audit, 24-tool dispatch suite, static CEP/package audit, MSI install/uninstall, portable ZIP, website link/hash checks, real AE 2023 639-preset run, real AE 2023 23-tool run, 4K preset build, save/reopen and real render.

**NOT TESTED:** AE 2025 CEP panel launch, panel icon, undo/redo, native cache purge and uninstall from the AE 2025 laptop. Real AE 2023 host execution covers presets, tools, 4K build, save/reopen and render. See `TESTS/AE-VERIFICATION.md`.

## 8. Logos, website and downloads

- Website: metallic full NOOR STUDIO lockup only.
- Extension/panel/installer: flat white/gold extension icon only.
- Role verification: 13/13 asset targets matched their intended source.
- Public site: https://abdulwahidahmed948-ctrl.github.io/noor-studio-ae/
- The MSI and portable ZIP are the public downloads; SHA-256 is listed in `RELEASE/SHA256SUMS.txt` and on the Download Center.
