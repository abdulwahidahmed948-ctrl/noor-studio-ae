# Preset Manager

The Preset Manager is built into the panel. It is designed so that thousands of
presets can be filtered without blocking the UI.

## Search

Type in the search field or press `/`. Search matches:

- preset name
- description
- category and subcategory
- tags
- preset id

Multiple words are combined with AND. Results are sorted alphabetically.

## Category filtering

Select a studio in the left rail, then use the chips to filter by subcategory.
The chips show counts, so empty categories are visible at a glance.

## Favorites

Click the star on a card or in the detail sheet. Favorites are stored in the
panel's local storage, survive restarts and are not tied to an Adobe account.

## Recently used

Every successful apply adds the preset to **Recent** (maximum 24 entries).
Failed applications are not added.

## Parameters

Each preset remembers its own parameter values. Editing a value stores it
immediately. **Reset defaults** restores the preset defaults.

## Import

**Tools → Import preset** accepts a JSON file with one preset or a
`{ "presets": [...] }` pack. Imported presets:

- appear in their category with a `Custom Presets` subcategory
- get a unique `custom-…` id
- are validated for engine type and required fields
- are marked with the `custom` tag

## Export

- **Export** in the detail sheet downloads the current preset with the current
  parameter values.
- **Tools → Export favorites** downloads all starred presets.
- **Tools → Export custom presets** downloads imported presets.

## Library integrity

The shipped library is generated from 135 pack files in the top-level folders
(`TRANSITIONS`, `TEXT PRESETS`, `GLASS LOWER THIRDS`, `MOTION GRAPHICS`,
`EFFECTS`, `LIBRARY`). `LIBRARY/library.json` is the merged index used by the
panel.

To rebuild after editing packs:

```bash
node SOURCE/tools/generate-library.js
node SOURCE/tools/build.js
node SOURCE/tools/test-engine.js
```

The engine test suite executes every preset against a mock AE DOM and fails on
missing handlers, invalid expressions or non-finite values.
