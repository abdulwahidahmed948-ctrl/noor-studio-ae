# Troubleshooting

## The panel is not in Window → Extensions

1. Confirm the extension folder exists:

```
%APPDATA%\Adobe\CEP\extensions\com.noorai.studio.panel\CSXS\manifest.xml
```

2. Confirm that the folder contains `index.html`, `jsx\host.jsx` and `data\library.json`.
3. Enable PlayerDebugMode for your CEP version:

```powershell
foreach ($v in 9,10,11,12,13) {
  $k = "HKCU:\Software\Adobe\CSXS.$v"
  New-Item -Path $k -Force | Out-Null
  New-ItemProperty -Path $k -Name PlayerDebugMode -Value "1" -PropertyType String -Force | Out-Null
}
```

4. Restart After Effects completely (quit, not just close the project).
5. Check `Window → Extensions` again. If the entry still does not appear, run
   After Effects with the CEP debug log enabled and inspect the CEP log.

## "Not connected" inside After Effects

The panel loaded but the ExtendScript host did not answer.

- Check that `jsx/host.jsx` exists.
- Open **Tools → Diagnostics**. If it also fails, the host script did not load.
- Reinstall the extension.
- Older AE versions may block unsigned CEP scripts; confirm PlayerDebugMode.

## "No active composition"

Click into a composition timeline. The panel cannot apply presets to the Project
panel selection.

## "Select at least one layer"

Transitions, effects, color and animation presets need selected layers. Text,
glass and motion presets do not.

## A preset reports a missing effect

Some presets optionally use Cycore effects. Run **Tools → Diagnostics** to see
which are available. If CC Particle World is missing, particle presets are
skipped with a warning. Native fallbacks are used for vignette and some glass
effects.

## Glass looks flat / no frost

The frost duplicate needs footage behind the panel. Select a footage layer
before building. If the composition is empty, the panel builds a tint-only
fallback and reports it.

## Text is not editable

All text presets create real text layers. If a text layer was converted to
shapes by another tool, it is no longer editable. NOOR STUDIO never converts
text to shapes.

## The panel is slow

- The panel loads a 639-preset index once; searching is local.
- Previews are procedural CSS previews, not renders.
- In 4K comps, reduce `Frost Blur` on glass panels and avoid stacking many
  particle effects.
- If the panel is embedded in a very small dock, widen it; the layout adapts
  down to 300 px.

## Applying a preset produced a warning

Warnings are shown in the detail sheet under "Notes from After Effects". They
describe a fallback (missing optional effect, no footage for frost, text mark
instead of logo). The preset still builds. Warnings are not hidden.

## The installer says the app is already installed

Use **Settings → Apps → NOOR STUDIO → Uninstall**, then reinstall. Or run:

```bat
msiexec /x NOOR-STUDIO-Setup-1.0.0.msi /qn
```

## Collecting diagnostics for support

Run the PowerShell script included in the documentation folder:

```powershell
powershell -ExecutionPolicy Bypass -File .\Detect-AfterEffects.ps1
```

Include the panel version, After Effects version and the exact preset id in your
report.

## The Extensions menu exists but NOOR STUDIO is absent on a very new AE build

Recent After Effects versions still load CEP panels, but Adobe is migrating toward UXP. If your build has removed CEP panel support, this CEP release cannot load. There is no UXP build in 1.0.0. Check the After Effects release notes for CEP support and use a CEP-capable version.
