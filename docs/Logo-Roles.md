# Official logo roles

Two updated official files are supplied in `LOGO`. They are visually distinct and
must never be swapped.

| Source file | Role | Use |
|---|---|---|
| `LOGO/هذا يساخدم في موقع الويب.png` | Website logo | Website header, homepage, footer, download cards, favicon and NOOR AI website identity only |
| `LOGO/هذا يستخدم ايقونة الاضافة.png` | Extension icon | After Effects panel header, boot screen, About dialog, extension icon, installer icon, logo-reveal asset only |

Source SHA-256:

```
website    ED29F833F61C63FCEDB360EC67F4165C2C6B494259C898D1188F5A26560D302A
extension  BAA9DC74C9CC695AB7470D46C60786A2100FACFDB26893AAE9119BEFB1F8BD7C
```

## Derivative mapping

- `ASSETS/brand/noor-studio-website-logo.png` and `website-logo-*.png` are
  resized copies of the website logo.
- `ASSETS/brand/noor-studio-extension-icon.png` and `extension-icon-*.png` are
  resized copies of the extension icon.
- `ASSETS/icons/noor-studio.ico` is generated from the extension icon.
- `SOURCE/extension/assets/noor-studio-logo*.png`, `noor-studio-icon.png` and
  `noor-studio.ico` are extension-icon copies.
- `WEBSITE/assets/logo*.png` are website-logo copies.
- Installer banner/dialog art is generated from the extension icon.

No artwork was redrawn, recoloured or modified. Only resizing and ICO
construction were performed. Originals remain untouched in `LOGO`.

## Verification

`TESTS/logo-role-verification.json` compares every target against both source
logos. All 13 checked targets matched their intended role and were measurably
closer to that role than to the opposite logo.

Panel evidence: the extension screenshots in `ASSETS/screenshots/` show the flat
extension icon. Website evidence: the website header shows the metallic website
lockup.

## In-app note

The extension icon was verified in the panel rendered in Chromium. It has **not**
been verified inside Adobe After Effects. No AE panel launch test was performed.
