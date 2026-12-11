# Supported versions

| Host | Declared status |
|---|---|
| After Effects 2021 (18.0) | Manifest range starts at 18.0 — **not launch-tested** |
| After Effects 2022 (22.x) | Inside manifest range — **not launch-tested** |
| After Effects 2023 (23.x) | **Host engine executed in 23.6x62**; CEP panel not launch-tested |
| After Effects 2024 (24.x) | Inside manifest range — **not launch-tested** |
| After Effects 2025 (25.x) | Inside manifest range — **not launch-tested** |
| After Effects 2026 (26.x) | Inside manifest range — **not launch-tested** |
| Older than 2021 | Not supported by the manifest |

**No After Effects version has been launch-tested in this environment.** The
manifest range `[18.0,99.9]` is a declaration for CEP host selection, not proof
that every version loads the panel. The project uses long-standing scripting
APIs (properties, keyframes, shapes, text, effects, expressions) and no
version-specific C++ APIs.

## Actual verification status

The ExtendScript host engine was executed in **After Effects 2023 (23.6x62)**
for 639/639 presets and 23/23 executed tools. No CEP panel UI has been
launch-tested. The manifest range is the declared support, not a claim that every
version was launched and tested. See [Test-Report](Test-Report.md).

## CEP runtime

- CSXS 9.0 or newer
- CEP 9–13
- Chromium-based CEF panel
- Works in per-user CEP extensions folder

## Windows

- Windows 10 64-bit
- Windows 11 64-bit

The panel is optimized for Windows. macOS is not claimed as tested. The CEP
extension is platform-neutral in principle, but the installer is Windows-only.

## Resolution and frame rate

Presets scale from composition width and write keyframes in seconds.

- 1920×1080 — primary target
- 2048×1080 — 2K, supported by the scaling logic
- 3840×2160 — 4K, supported by the scaling logic
- 1080×1920 — vertical, supported

8K is not claimed. Frame rates from 23.976 to 60 fps are handled by the same
time-based keyframe code.

## CEP deprecation risk

Adobe is moving new extensibility work toward UXP. NOOR STUDIO 1.0.0 is a CEP panel because the reference workflow and the widest installed base are CEP. If a future After Effects release removes CEP panel loading, the extension will not appear and a UXP port would be required. No UXP build is included in 1.0.0.
