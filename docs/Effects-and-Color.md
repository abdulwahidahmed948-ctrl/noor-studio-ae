# Effects & Color

## Effects library — 46 presets, 21 categories

| Category | Presets | Native effects used |
|---|---|---|
| Cinematic Blur | Cinematic Soft Blur, Pro Mist | Fast Box Blur, Glow |
| Directional Blur | Directional Blur, Speed Blur | Directional Blur |
| Glow | Soft Glow, Dream Glow | Glow, Fast Box Blur |
| Advanced Glow | Light Bleed, Chromatic Glow | Glow |
| Light Rays | Light Rays, Ray Burst | CC Light Rays (optional) |
| Lens Effects | Lens Flare, Lens Distortion | Lens Flare, Optics Compensation |
| Chromatic Aberration | Chromatic Aberration, Edge Fringing | duplicated layers + Tint |
| Film Grain | 35mm Grain, 16mm Grain | Noise |
| VHS Effects | VHS Tape, Worn VHS | Noise, Wave Warp, Mosaic |
| Glitch Effects | Digital Glitch, Block Glitch | Turbulent Displace, Mosaic |
| RGB Split | RGB Split, Soft Split | duplicated tinted layers |
| Distortion | Turbulent Warp, Wave Warp | Turbulent Displace, Wave Warp |
| Sharpening | Crisp Sharpen, Micro Contrast | Unsharp Mask |
| Color Correction | Balance, Contrast Fix | Color Balance, Brightness & Contrast |
| Cinematic Color Looks | Teal & Orange, Bleach Bypass, Warm Cinema, Noir | Tint, Hue/Saturation, Color Balance |
| Vignette | Soft Vignette, Hard Vignette | CC Vignette or masked solid fallback |
| Noise | Fine Noise, Chromatic Noise | Noise |
| Particles | Particle Field, Dust Overlay | CC Particle World (optional) |
| Light Leaks | Light Leak, Warm Leak | gradient solid in Screen mode |
| Lens Flares | Anamorphic Flare, Soft Flare | Lens Flare, Glow, streak solid |

Every effect preset is applied to the selected layer(s). RGB split duplicates
the layer, tints the copies red and cyan, offsets them and sets Screen blending.
Vignette and light-leak presets add sibling layers and place them correctly in the
stack.

## Color Studio — 12 looks

Teal & Orange, Golden Hour, Ice Blue, Crimson Film, Mint Fresh, Violet Dream,
Monochrome, Vintage Sepia, Neon Night, Desert Sand, Forest Green, Noir Contrast.

Each look exposes:

- shadow tint
- highlight tint
- strength (0–100%)
- saturation (0–160%)

The engine applies Tint (shadow → highlight) and Hue/Saturation. These are
native, non-destructive effects that stay on the layer.

## Plugin policy

NOOR STUDIO does not require a commercial plugin. Some presets opportunistically
use Cycore effects (CC Glass, CC Particle World, CC Light Rays, CC Vignette),
which are bundled with After Effects in most configurations. The panel never
silently assumes they exist:

- when an effect cannot be added, the preset reports a warning
- **Tools → Diagnostics** lists every effect it checks and whether it is present

## Adjustment layers

To grade a whole composition, create an adjustment layer with **Tools → Add
adjustment layer**, select it, then apply a color look. This keeps the look
separate from the footage.
