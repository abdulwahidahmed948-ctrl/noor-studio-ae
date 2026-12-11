# Motion Graphics

174 presets across 30 categories. These build layered compositions in the active
comp at the playhead. Each one is a group of editable shape, text, solid and
effect layers.

## Categories

| Category | Presets |
|---|---|
| Motion Graphics | Equalizer Bars, Shape Ensemble, Card Stack |
| Animated Shapes | Orbit Ring, Shape Morph, Line Dance |
| HUD Animations | HUD Ring, HUD Grid, HUD Target |
| Logo Reveals | Light Logo Reveal, Glitch Logo Reveal, Ring Logo Reveal |
| Logo Animations | Logo Loop, Logo Shine |
| Light Streaks | Horizontal Streak, Diagonal Streak, Streak Burst |
| Particles | Dust Particles, Sparks, Bokeh Fields |
| Energy Effects | Energy Arc, Energy Core, Energy Wave |
| Cinematic Elements | Anamorphic Flare, Film Grain Plate, Letterbox Frame |
| Animated Backgrounds | Aurora, Grid, Liquid, Noise Gradient |
| Abstract Motion | Orbit Lines, Flow Field |
| Professional Overlays | Grain Overlay, Light Leak Overlay, Scan Overlay |
| Social Media Graphics | Social Frame, Social Ticker |
| Broadcast Graphics | Broadcast Bar, Channel Bug |
| Title Animations | Title Card, Intro Title |
| Intro and Outro Animations | Channel Intro, End Card |
| Countdowns and Data | Countdown, Stat Reveal |

## Logo use

Logo presets import `assets/noor-studio-logo.png` from the extension and scale it
to the composition. If the file is missing, the engine creates an editable text
mark and adds a warning to the result.

## Particles and optional effects

Particle presets use **CC Particle World**, which ships with most After Effects
installations through Cycore FX. If it is not present, the preset is skipped and
the panel reports it. Run **Tools → Diagnostics** to check availability before
relying on particle presets.

## Palettes

Each motion preset accepts a palette (NOOR, Ice, Gold, Violet, Ember, Mint,
Crimson, Mono) plus optional primary and secondary colours. Colours are set at
build time and can be changed afterwards on the generated shape fills.

## Generated backgrounds

Background presets add a full-frame solid and `moveToEnd()` it, so it sits behind
existing layers. They are designed to be used in their own composition or
pre-comp, not over an existing edit, unless you want the background.

## Editing

- Shape layers are complete vector shapes with editable paths, fills and trims.
- Keyframes are standard AE keyframes.
- Expressions used for loops and motion are visible and editable.
- The layer names are prefixed with `NOOR -` so they are easy to find.
