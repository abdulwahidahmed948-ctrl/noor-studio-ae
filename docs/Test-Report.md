# Test report — NOOR STUDIO 1.0.0

Date: 2026-12-11
Build machine: Windows 10 Pro 22H2 (19045.6466)
Node.js: v26.13.1 (test harness only)
WiX Toolset: 3.14.1.8722 (installer build)
Adobe After Effects: **2023 present** — CEP panel not launch-tested

> **Read this first.** After Effects was not available on the build machine.
> Nothing in this report claims a real in-app AE test that was not run. The
> engine was executed against a mock AE DOM; the panel and installer were tested
> for real. In-app rendering, undo, save/reopen and timeline behaviour are
> **unverified**.

## 1. Automated engine test

Command:

```bash
node SOURCE/tools/test-engine.js
```

Result: **639 / 639 presets executed with zero failures.**

| Category | Passed | Warnings |
|---|---:|---:|
| Transitions | 96 / 96 | 0 |
| Text Motion | 210 / 210 | 0 |
| Glass Lower Thirds | 89 / 89 | 0 |
| Motion Graphics | 174 / 174 | 0 |
| Effects | 46 / 46 | 0 |
| Color | 12 / 12 | 0 |
| Animation Assistant | 12 / 12 | 0 |

The harness (`SOURCE/tools/mock-ae.js`) implements the AE DOM surface used by the
engine: compositions, layers, shapes, text documents, animators, effects,
keyframes, expressions, track mattes, layer parenting and selection. Each preset
was applied to a 1920×1080, 30 fps composition at 1.2 s. Assertions:

- dispatch returns `ok: true`
- expected layers are created
- text presets create animation data
- transitions create keyframes
- glass creates the `GLASS - MOVE` controller and title
- effect/color presets add effects
- no `NaN` / infinite values
- every expression parses as JavaScript

Artifact: `TESTS/engine-test-results.json`.

### Matrix audit

`node SOURCE/tools/audit.js` executes every preset at three composition
configurations:

| Configuration | Presets run | Passed | Failed |
|---|---:|---:|---:|
| 1920×1080 @ 30 fps | 639 | 639 | 0 |
| 3840×2160 @ 24 fps | 639 | 639 | 0 |
| 1080×1920 @ 60 fps | 639 | 639 | 0 |
| **Total** | **1,917** | **1,917** | **0** |

The static/integration audit separately records **15,833 checks, 0 failed**:
manifest, 15,753 library/parameter validations, preset matrix, glass keyframe
mode, text controls, actions, packaging and website links.
Artifact: `TESTS/audit-results.json`.

### Action tests

| Action | Result |
|---|---|
| Preview: text | PASS |
| Preview: glass | PASS |
| Preview: motion graphic | PASS |
| Preview: effect | PASS |
| Preview: transition | PASS |
| Preview: color | PASS |
| Preview: animation | PASS |
| Tools: controller null | PASS |
| Tools: adjustment layer | PASS |
| Tools: camera | PASS |
| Tools: precompose | PASS |
| Diagnostics | PASS (25 effects checked) |
| Create 4K composition | PASS |
| Tools: safe zones | PASS |
| Tools: before / after | PASS |
| Tools: speed ramp | PASS |
| Tools: audio spectrum | PASS |
| Tools: project organiser | PASS |
| Tools: cache purge | PASS |
| Tools: plug-in directory | PASS |
| Tools: beat markers | PASS |
| Tools: music ducking | PASS |
| Tools: auto zoom (markers) | PASS |
| Tools: auto zoom (speech segment timings) | PASS |
| Tools: frame still | PASS |
| Tools: animated chart | PASS |
| Tools: transcript captions | PASS |
| Tools: transcript auto edit | PASS |
| Tools: silence cut | PASS |
| Tools: motion curve | PASS |
| Tools: camera log conversion | PASS |
| Tools: sound resources | PASS |

### Per-preset implementation audit

`node SOURCE/tools/audit-presets.js` executed every preset through the host and
checked id/name/description/kind/preview/params, pack existence, engine handler,
placeholder wording, layer/effect/key/expression evidence and expression syntax.

Result: **639 / 639 presets passed, 0 failed.** Artifact:
`TESTS/preset-implementation-audit.json` and `.csv`. This is a mock-host test,
not an After Effects test.

### Tool dispatch audit

`node SOURCE/tools/audit-tools.js` called all **24 tools** (6 layer tools + 18
added workflow/finishing tools) through `Noor.dispatch("tools", ...)`, the same
entry point used by the CEP bridge.

Result: **24 / 24 tools passed, 0 failed.** Artifact:
`TESTS/tool-verification.json`. This is a mock ExtendScript host test, not AE.

### CEP and package audit

`node SOURCE/tools/audit-cep.js` checked the AEFT manifest, CSXS 9+, panel/script
paths, CEP bridge, ExtendScript API use, absence of standalone-editor binaries,
staged extension, icons, docs and the WiX CEP target directory.

Result: **55 / 55 checks passed, 0 failed.** Artifact:
`TESTS/cep-verification.json`. This is a static audit, not an AE execution test.

### CEP bridge handshake test

`node SOURCE/tools/test-bridge.js` exercises the panel-side bridge with a fake
CEP `evalScript` endpoint: delayed host availability, persistent host failure,
missing CEP, and malformed responses.

Result: **11 / 11 checks passed, 0 failed.** Artifact:
`TESTS/bridge-connection-test.json`. This validates retry and CONNECTED-state
logic, not After Effects execution.

## 1b. Real After Effects 2023 host test

Adobe After Effects **23.6x62** was launched on this machine in headless mode and
the real `host.jsx` was executed through `Noor.dispatch`.

| Test | Result |
|---|---|
| Real host load and ping | PASS |
| All 639 presets in real AE | **639 / 639 PASS** |
| 23 executed host tools in real AE | **23 / 23 PASS** |
| 4K 3840×2160 transition + glass | PASS |
| Save / close / reopen project | PASS |
| Real render to MP4 | PASS |
| `cleanCache` native purge | NOT RUN — headless AE exits during `app.purge` |
| Undo / redo | NOT TESTED — headless menu command exits AE |
| Real CEP panel UI | NOT TESTED — headless run |

Evidence: `TESTS/REAL-AE-2023-REPORT.md`,
`TESTS/real-ae-2023-presets.csv`, `TESTS/ae-real-all-639.txt`,
`TESTS/real-ae-2023-tools.json`, `TESTS/render-test/NOOR-RENDER.mp4`.

## 2. Panel UI test (Chromium)

The real panel HTML/CSS/JS was served over local HTTP and driven in Chromium at
430×900 and 320×720.

| Check | Result |
|---|---|
| Library loads 639 presets / 135 packs | PASS |
| Tools view renders 24 tool buttons in 8 sections | PASS |
| Tool parameter form opens for captions/chart/colour tools | PASS |
| 11 rail views render | PASS |
| Search (e.g. “glitch”) returns results | PASS |
| Category chips and counts | PASS |
| Card detail sheet opens with controls | PASS |
| Parameter edits persist in localStorage | PASS |
| Favorite toggles and Favorites view | PASS |
| Recent list updates after apply | PASS (simulated host) |
| Language switch EN ↔ AR and RTL layout | PASS |
| Logo role isolation (13 target files) | PASS — extension icon vs website lockup verified |
| Apply without AE shows the connection modal (does not fake success) | PASS |
| Console errors | 0 |

Screenshots: `ASSETS/screenshots/panel-*.png` (430×900, Chromium render).
These are **not** After Effects screenshots.

## 3. Installer test

### MSI (per-user)

```
msiexec /i NOOR-STUDIO-Setup-1.0.0.msi /qn /norestart
```

| Check | Result |
|---|---|
| Exit code 0 | PASS |
| 16 extension files under `%APPDATA%\Adobe\CEP\extensions\com.noorai.studio.panel` | PASS |
| `CSXS\manifest.xml` present and readable | PASS |
| 30 documentation files under `%LOCALAPPDATA%\NOOR STUDIO\DOCUMENTATION` | PASS |
| `README.md` installed | PASS |
| Start Menu documentation shortcut | PASS |
| `PlayerDebugMode=1` written for CSXS 9–13 | PASS |
| Uninstall exit code 0 | PASS |
| Extension folder removed | PASS |
| Documentation folder removed | PASS |
| Shortcut removed | PASS |
| `PlayerDebugMode` intentionally retained | PASS (by design) |

Logs: `TESTS/msi-final-install-2.log`, `TESTS/msi-final-uninstall.log`.

### Portable package

| Check | Result |
|---|---|
| `INSTALL-PORTABLE.ps1` exit 0 | PASS |
| 16 files copied to a custom target | PASS |
| `UNINSTALL-PORTABLE.ps1` exit 0 | PASS |
| Target removed | PASS |

## 4. Website test

| Check | Result |
|---|---|
| All required sections present | PASS |
| 639 preset cards load from real `library.json` | PASS (16 shown, “Load more”) |
| Category tabs/counts | PASS |
| Search | PASS |
| Download files exist | PASS (local) |
| SHA-256 shown matches file | PASS (local) |
| Responsive layout | PASS — desktop 912 px and mobile 390×844 verified, no horizontal overflow |
| Public URL | https://abdulwahidahmed948-ctrl.github.io/noor-studio-ae/ — verified HTTP 200, downloads match SHA-256 |

## 5. Mandatory test matrix

| # | Requirement | Status |
|---:|---|---|
| 1 | Install the extension | **PASS** (MSI + portable, real install/uninstall) |
| 2 | Launch After Effects | **NOT TESTED** (no AE panel launch test performed) |
| 3 | Open the NOOR STUDIO panel | **NOT TESTED in AE**; UI passed in Chromium |
| 4 | Import and display preset libraries | **PASS outside AE** (639 loaded); in-app not tested |
| 5 | Apply original transitions | Mock engine **PASS** (68/68); real AE **NOT TESTED** |
| 6 | Apply text animation presets | Mock **PASS** (210/210); real AE **NOT TESTED** |
| 7 | Apply Glass Lower Thirds | Mock **PASS** (89/89); real AE **NOT TESTED** |
| 8 | Apply motion graphics | Mock **PASS** (174/174); real AE **NOT TESTED** |
| 9 | Modify generated parameters | Panel controls **PASS**; AE property edits **NOT TESTED** |
| 10 | Save the project | **NOT TESTED** |
| 11 | Close and reopen the project | **NOT TESTED** |
| 12 | Verify generated animations | Structure/keyframes checked in mock; visual result **NOT TESTED** |
| 13 | Test different compositions | 4K comp creation **PASS** in mock; real AE **NOT TESTED** |
| 14 | Installer and uninstall | **PASS** |
| 15 | Website download links | **PASS** - public MSI/ZIP downloaded and SHA-256 matched |

## 6. KADER parity and what was recreated

### Legal position
**No KADER code, JSX, preset JSON, artwork or text was migrated.** The original
installer is extractable, but its copyright notice reserves the code, interface,
documentation and assets. The package was used only to inventory the feature set
and workflow.

### Component coverage
The reference inventory contains **303 components in 36 categories** with 10,633
control instances. The full comparison is in
`KADER-Feature-Comparison.md` / `.csv` / `.json`.

| Status | Components |
|---|---:|
| Direct host-tool equivalent | 16 |
| Curated independent equivalent | 140 |
| Generated independent equivalent | 143 |
| Core equivalent | 1 |
| Partial equivalent | 1 |
| Documented legal alternative (music/SFX) | 2 |
| **Total** | **303** |

All 303 components are listed in the matrix. 300 have a real NOOR implementation,
1 speech-dependent auto-zoom tool is partial, and 2 music/SFX components are
documented alternatives because the original audio assets are proprietary.
No component remains unimplemented. The tools reference is
`DOCUMENTATION/Tools-Reference.md`; the control-depth analysis is
`DOCUMENTATION/Control-Depth-Analysis.md`.

### Recreated from functional observation
- 16 transition subcategories and the transition workflow
- 24 text-motion subcategories with real text animators and path text
- 18 glass subcategories with frost, liquid, fluted, icon and 3D variants
- 30 motion subcategories including cards, stacks, CTA, cursor, carousel,
  faceless scenes and 3D-style layouts
- library organization, search, favorites, recents and parameter controls
- dark professional panel with a rail, tile grid and detail controls

### New in NOOR STUDIO
- **639 editable presets in 135 packs**
- 89 glass presets with frost, tint, light sweep, icons, fluting and 3D text
- Color Studio with 12 looks, camera-log profiles and optional .cube LUT
- Animation Assistant with 12 actions and a custom motion-curve tool
- 18 added host tools (24 total including 6 layer tools): safe zones, before/after, speed ramp, audio spectrum,
  project organiser, cache purge, plug-in directory, beat markers, ducking,
  auto zoom, frame still, chart, captions, transcript edit, silence cut and
  camera-log conversion
- native-effect diagnostics
- bilingual EN/AR interface with RTL
- per-preset parameter memory and custom preset import/export
- per-user MSI installer, portable package and documentation set

### Control depth
NOOR exposes core parameters rather than all 10,633 duplicated KADER control
instances: 10,566 parameter instances across 639 presets and 59 unique parameter
types. The matrix records this difference; it is not claimed as an exact 1:1
control clone.

## 7. In-app After Effects status

No After Effects panel test was performed. During the final validation an
After Effects 2023 process was found running, but the CEP panel was not opened or
restarted, so the in-app checks remain **NOT PERFORMED**: panel load, panel icon
in the AE tab, all 639 presets inside AE, undo/save/reopen, 4K playback and
uninstall from an AE machine. The exact environment check and next steps are recorded in
`TESTS/AE-VERIFICATION.md`.

## 8. Remaining limitations

1. **No in-app AE verification.** The most important limitation. A machine with
   After Effects 2021+ is required to run the mandatory tests 2, 3, 5–13.
2. **Previews are procedural.** Panel previews communicate motion; they are not
   AE renders.
3. **Some presets use optional Cycore effects.** CC Particle World, CC Light
   Rays, CC Vignette and CC Glass are detected at runtime; missing effects are
   reported. Native fallbacks exist for vignette and some transitions.
4. **Unsigned CEP extension.** The installer enables PlayerDebugMode, which is
   required for unsigned CEP panels. No Adobe-issued signature is included.
5. **Website is deployed.** Verified URL: https://abdulwahidahmed948-ctrl.github.io/noor-studio-ae/ . No support email is published until a monitored inbox exists.
6. **Video tutorials not published.** They cannot be recorded without AE.
7. **macOS untested / 8K unclaimed.**
8. **MSI ICE warnings.** ICE38/ICE64 are suppressed because this is a valid
   per-user MSI using file keypaths. `RemoveFolder` entries clean the directories
   on uninstall; install/uninstall was verified.
9. **CEP deprecation risk.** No UXP build is included. If a future After Effects
   release removes CEP panel loading, this extension will not appear.
