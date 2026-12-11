# Uninstall

## Windows installer

**Settings → Apps → Installed apps → NOOR STUDIO → Uninstall**

or:

```bat
msiexec /x NOOR-STUDIO-Setup-1.0.0.msi /qn /norestart
```

The uninstaller removes:

- `%APPDATA%\Adobe\CEP\extensions\com.noorai.studio.panel`
- `%LOCALAPPDATA%\NOOR STUDIO` (documentation and screenshots)
- the Start Menu documentation shortcut
- the Windows Installer registration

It intentionally leaves the CEP `PlayerDebugMode` values in place. Those values
are shared by other unsigned CEP extensions; deleting them during an uninstall
could break other tools.

## Portable install

```powershell
powershell -ExecutionPolicy Bypass -File .\UNINSTALL-PORTABLE.ps1
```

Options:

```powershell
# custom target
.\UNINSTALL-PORTABLE.ps1 -TargetDir "D:\CEP\com.noorai.studio.panel"
```

## Manual removal

1. Delete the `com.noorai.studio.panel` folder from
   `%APPDATA%\Adobe\CEP\extensions`.
2. Delete `%LOCALAPPDATA%\NOOR STUDIO` if present.
3. Optionally remove the Start Menu folder `NOOR STUDIO`.

## Your projects

Presets are written into your After Effects project as normal layers, effects
and keyframes. Uninstalling the extension does **not** remove or break anything
already applied in a saved project. You only lose the ability to apply new
presets until you reinstall.

Favorites, recents and parameter values live in the panel's local storage; they
are removed only if the browser storage is cleared or the panel data is reset.
