# NOOR STUDIO 1.0.0

**Professional motion design inside Adobe After Effects.**

NOOR STUDIO is an original Adobe After Effects CEP extension with 639 presets covering the full KADER parity category set:
transitions, text motion, glass lower thirds, motion graphics, effects, color
looks and animation tools. Every preset builds real, editable AE layers,
effects, keyframes and expressions. There is no subscription, activation,
watermark or paid feature lock.

![NOOR STUDIO panel](ASSETS/screenshots/panel-home.png)

## Quick start

1. Run `RELEASE/NOOR-STUDIO-Setup-1.0.0.msi` (per-user install, no admin needed).
2. Restart After Effects.
3. Open **Window → Extensions → NOOR STUDIO**.
4. Select a layer or open a composition, then apply a preset.

Full instructions: [DOCUMENTATION/Installation.md](DOCUMENTATION/Installation.md).

## What is in the box

| Area | Presets | Examples |
|---|---:|---|
| Transitions | 96 | Punch Zoom, Whip Blur, RGB Glitch, Liquid Glass, Card Flip |
| Text Motion | 210 | Epic Title, Kinetic Word Pop, Neon Glow, Luxury Gold, Lower Thirds |
| Glass Lower Thirds | 89 | Frosted Panel, Liquid Flow, Crystal Clear, Luxury Gold Glass, HUD |
| Motion Graphics | 174 | Logo Reveal, HUD Ring, Equalizer Bars, Aurora Background, Intro |
| Effects | 46 | Cinematic Blur, Glow, VHS, RGB Split, Film Grain, Light Leaks |
| Color | 12 | Teal & Orange, Golden Hour, Noir, Neon Night |
| Animation Assistant | 12 | Fade In, Pop In, Stagger, Easy Ease, Float Loop |

## KADER parity

All 36 reference categories are represented. The 303 KADER AE 2.14.0 components
are mapped in [DOCUMENTATION/KADER-Feature-Comparison.md](DOCUMENTATION/KADER-Feature-Comparison.md):
300 implemented equivalents, 1 partial equivalent (speech-following auto zoom)
and 2 documented audio alternatives (music/SFX). All 17 reference utility/AI-edit components
have a host-side implementation or directory equivalent. No KADER code or assets
are redistributed.

## Important test notice

The build machine did **not** have Adobe After Effects installed. The engine was
executed for all 639 presets against a mock AE DOM, the panel was exercised in
Chromium, and the MSI installer was installed and uninstalled successfully.
Real in-app rendering, undo, save/reopen and 4K compositing **were not tested in
After Effects**. See [DOCUMENTATION/Test-Report.md](DOCUMENTATION/Test-Report.md)
for the exact, unedited status.

## Requirements

- Windows 10 or 11 (64-bit)
- Adobe After Effects 2021 (18.0) or newer
- No external plugins required; optional bundled CC effects are detected and
  reported by the built-in Diagnostics tool

## Documentation

- [Installation](DOCUMENTATION/Installation.md)
- [First launch](DOCUMENTATION/First-Launch.md)
- [Transitions](DOCUMENTATION/Transitions.md)
- [Text Motion](DOCUMENTATION/Text-Motion.md)
- [Glass Lower Thirds](DOCUMENTATION/Glass-Lower-Thirds.md)
- [Motion Graphics](DOCUMENTATION/Motion-Graphics.md)
- [Effects & Color](DOCUMENTATION/Effects-and-Color.md)
- [Preset Manager](DOCUMENTATION/Preset-Manager.md)
- [Animation Assistant](DOCUMENTATION/Animation-Assistant.md)
- [Composition Tools](DOCUMENTATION/Composition-Tools.md)
- [Tools reference](DOCUMENTATION/Tools-Reference.md)
- [Control-depth analysis](DOCUMENTATION/Control-Depth-Analysis.md)
- [Sound and AI alternatives](DOCUMENTATION/Sound-and-AI-Alternatives.md)
- [Troubleshooting](DOCUMENTATION/Troubleshooting.md)
- [Supported versions](DOCUMENTATION/Supported-Versions.md)
- [Legal & provenance](DOCUMENTATION/Legal-and-Provenance.md)

## Project layout

```
SOURCE/extension      CEP extension source (panel + host engine)
SOURCE/tools          build, library generator, mock-AE test suite
TRANSITIONS           transition preset packs
TEXT PRESETS          text motion packs
GLASS LOWER THIRDS    glass packs
MOTION GRAPHICS       motion graphic packs
EFFECTS               effect and color packs
LIBRARY               combined library index
BUILD                 staging, WiX installer source
RELEASE               MSI, portable ZIP, checksums
DOCUMENTATION         guides and test report
ASSETS                approved brand artwork and panel screenshots
ORIGINAL              untouched KADER AE 2.14.0 installer + reference extract
```

## Website

The official NOOR AI site is included in `WEBSITE` and deployed at:

**https://abdulwahidahmed948-ctrl.github.io/noor-studio-ae/**

Windows downloads and SHA-256 checksums are available there. The same files are
in `RELEASE`.

## Legal

NOOR STUDIO is an independent implementation by NOOR AI. The KADER AE 2.14.0
package was inspected as a functional reference; **no KADER source code, artwork
or preset files are included in this build**. See
[DOCUMENTATION/Legal-and-Provenance.md](DOCUMENTATION/Legal-and-Provenance.md).

Freeware licence: [LICENSE.txt](LICENSE.txt). Third-party notices:
[THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).
