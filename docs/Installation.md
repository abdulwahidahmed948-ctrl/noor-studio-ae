# Installation

NOOR STUDIO installs as a **per-user Adobe CEP extension**. It does not require
administrator rights and it does not modify your KADER installation.

## Option 1 — Windows installer (recommended)

1. Close After Effects.
2. Double-click `RELEASE/NOOR-STUDIO-Setup-1.0.0.msi`.
3. Follow the wizard. No install directory choice is required: the extension is
   placed in the standard CEP extensions folder.
4. Restart After Effects.
5. Open **Window → Extensions → NOOR STUDIO**.

The installer:

- copies the extension to
  `%APPDATA%\Adobe\CEP\extensions\com.noorai.studio.panel`
- installs documentation to `%LOCALAPPDATA%\NOOR STUDIO`
- adds a Start Menu shortcut for the documentation
- enables CEP PlayerDebugMode for CSXS 9–13 so this unsigned extension can load
- registers a normal Windows uninstall entry

### Silent install

```bat
msiexec /i NOOR-STUDIO-Setup-1.0.0.msi /qn /norestart
```

### Silent uninstall

```bat
msiexec /x NOOR-STUDIO-Setup-1.0.0.msi /qn /norestart
```

Or use **Settings → Apps → NOOR STUDIO → Uninstall**.

## Option 2 — Portable package

1. Extract `RELEASE/NOOR-STUDIO-1.0.0-Portable.zip`.
2. Right-click `INSTALL-PORTABLE.ps1` → **Run with PowerShell**.
   Or run:

```powershell
powershell -ExecutionPolicy Bypass -File .\INSTALL-PORTABLE.ps1
```

Add `-NoShortcuts` to skip the Start Menu shortcut. The portable installer
detects installed After Effects versions, copies the extension, sets the CEP
debug flag and installs the documentation. Remove it with
`UNINSTALL-PORTABLE.ps1`.

## Option 3 — Manual copy

1. Copy `SOURCE/extension` (or the `com.noorai.studio.panel` folder from the
   portable ZIP) to:

```
%APPDATA%\Adobe\CEP\extensions\com.noorai.studio.panel
```

The final path must contain `CSXS\manifest.xml` directly:

```
%APPDATA%\Adobe\CEP\extensions\com.noorai.studio.panel\CSXS\manifest.xml
```

2. Enable unsigned CEP extensions. In PowerShell:

```powershell
foreach ($v in 9,10,11,12,13) {
  $k = "HKCU:\Software\Adobe\CSXS.$v"
  New-Item -Path $k -Force | Out-Null
  New-ItemProperty -Path $k -Name PlayerDebugMode -Value "1" -PropertyType String -Force | Out-Null
}
```

3. Restart After Effects and open the panel from **Window → Extensions**.

## Upgrading

Run the newer MSI over the old version. The Windows Installer performs a major
upgrade and removes the previous files. Favorites, recents and parameter values
are stored in the panel's local storage and are preserved.

## What the installer does not do

- It does not install, replace or modify Adobe After Effects.
- It does not read, modify or remove the KADER AE installation.
- It does not bundle Adobe SDK files, fonts, or commercial third-party assets.

## Verifying the download

```powershell
Get-FileHash .\NOOR-STUDIO-Setup-1.0.0.msi -Algorithm SHA256
```

Compare the value with `RELEASE/SHA256SUMS.txt` and with the value published on
the website Download Center.
