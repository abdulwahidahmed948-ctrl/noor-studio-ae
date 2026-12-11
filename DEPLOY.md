# Deployment

**Status: deployed and verified.**
Public URL: https://abdulwahidahmed948-ctrl.github.io/noor-studio-ae/
Repository: https://github.com/abdulwahidahmed948-ctrl/noor-studio-ae

The site is published from the `main` branch root with GitHub Pages. The public
MSI and portable ZIP were downloaded after deployment and matched the SHA-256
values below. This document records how to repeat the deployment.

The rest of this file describes how to publish a future update.

## Option A — GitHub Pages

1. Create a repository (for example `noor-ai/noor-studio-site`).
2. Copy the contents of `WEBSITE/` to the repository root.
3. Commit and push the `main` branch.
4. In the repository settings, enable **Pages → Deploy from branch → main / root**.
5. Wait for the Pages build, then verify the published URL and every download.

```bash
cd WEBSITE
git init
git add .
git commit -m "NOOR STUDIO 1.0.0 website"
git branch -M main
git remote add origin https://github.com/<account>/<repository>.git
git push -u origin main
```

Do not use GitHub Pages for files larger than 100 MB; the MSI is about 2.1 MB.

## Option B — Netlify / Cloudflare Pages / Vercel

- Build command: none
- Output directory: `WEBSITE`
- No environment variables

After deployment, verify:

1. `/` loads and the library browser shows 259 presets.
2. `downloads/NOOR-STUDIO-Setup-1.0.0.msi` downloads and its SHA-256 matches
   `downloads/SHA256SUMS.txt`.
3. `downloads/NOOR-STUDIO-1.0.0-Portable.zip` downloads and matches.
4. `docs/Test-Report.md` is reachable.
5. Mobile layout at 390 px.

## Option C — Any static host

Upload the whole `WEBSITE/` directory. Required MIME types:

- `.msi` → `application/x-msi` (or `application/octet-stream`)
- `.zip` → `application/zip`
- `.md` → `text/markdown` (or `text/plain`)
- `.json` → `application/json`

## Authorization checklist

- [ ] Public domain or hosting subdomain approved
- [ ] Account with deploy permission
- [ ] Download URLs verified
- [ ] SHA-256 values re-checked against the uploaded files
- [ ] Support contact added (none is invented in this build)
- [ ] Optional: privacy policy and analytics decision
- [ ] Optional: video tutorials recorded on a machine with After Effects
- [ ] Optional: replace Chromium panel screenshots with in-app captures

## Rebuilding downloads after a version change

1. Rebuild the extension: `node SOURCE/tools/build.js`
2. Regenerate the library if presets changed: `node SOURCE/tools/generate-library.js`
3. Stage: `node SOURCE/tools/stage.js`
4. Compile the MSI with WiX `candle` + `light` (see `BUILD/installer/noor-studio.wxs`).
5. Recreate the portable ZIP from `BUILD/stage`.
6. Recompute `RELEASE/SHA256SUMS.txt`.
7. Copy the new files to `WEBSITE/downloads/` and update the hash text in
   `WEBSITE/index.html`.
