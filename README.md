# NOOR STUDIO website

Static website for NOOR STUDIO / NOOR AI. No build step, no framework, no
external fonts or CDNs.

## Local preview

```powershell
cd WEBSITE
python -m http.server 8766 --bind 127.0.0.1
```

Open `http://127.0.0.1:8766/`.

`file://` will not load `data/library.json` in most browsers; use the local HTTP
server or any static host.

## Contents

```
index.html                 single-page site
site.css / site.js         styles and interactions
assets/                    approved logo + real panel screenshots
data/library.json          real 259-preset index (same file as the panel)
downloads/                 MSI, portable ZIP, SHA256SUMS.txt
docs/                      the Markdown documentation set
```

## Sections

Home, overview, features, library browser, gallery, live previews, installation,
download center, system requirements, tutorials, documentation, FAQ, support,
release notes, legal footer.

## Honesty rules used on this site

- Previews are labelled as procedural panel previews, not AE renders.
- Gallery screenshots are labelled as Chromium captures, not in-app captures.
- The QA status banner states that in-app After Effects verification is pending.
- Video tutorials are explicitly marked as not published.
- No public URL, download mirror or support email is invented.
- 8K and macOS are not claimed.

## Publishing

See [DEPLOY.md](DEPLOY.md). Publishing is the one remaining authorization step.
