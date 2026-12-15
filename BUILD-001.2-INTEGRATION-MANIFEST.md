# PI220-DOCUMENTS — BUILD 001.2 INTEGRATION MANIFEST

Status: INTEGRATION PACKAGE — READY FOR LOCAL PREVIEW AND PI220 LIVE QUALIFICATION

## Architecture
- `config/documents.json`: single public document registry.
- `js/documents.js`: JSON loader, public display gate, latest-publication selection, archive rendering, category filter, search, refresh control.
- `js/app.js`: local date, navigation and category-jump behaviour.
- `index.html`: presentation structure and external script references only.
- `css/app.css`: original stylesheet retained with additive registry support styles.

## Initial record
- Reference: PI220-COM-0001
- Logical category: COMMUNICATIONS
- Physical source: DOCUMENTS/005.../03 PUBLISHED
- Public state: PUBLISHED / PUBLIC / APPROVED
- Raw URL: pinned to commit `3e2d1cb7c0fb381d558ce5beee04ff50a351b2b0`
- `published_at`: null because the exact date was not verified. Consequently it is displayed in the archive, not the latest-two panel.

## Deliberate exclusions
- HSNIP HEARTBEAT SIGNATURE is not registered in the public JSON. Its source file identifies itself as internal; its presence in a folder named `03 PUBLISHED` does not override its internal classification.
- Category 008 is excluded by the public display gate.
- Working and draft copies are not registered as public records.

## Validation performed
- JSON parsed successfully.
- Registry has one document entry and required public fields.
- `js/app.js` and `js/documents.js` pass Node syntax checks.
- HTML parsed; unique IDs verified; external CSS/JS references checked.
- CSS braces balanced; original stylesheet retained and appended with scoped registry styles.
- ZIP includes original document directories and backup file.
- Dynamic browser rendering was not completed in this build environment; local browser qualification remains required after extraction.

## Known limitation
The browser loads the registry from `config/documents.json` but cannot edit or commit it to GitHub. Registry updates are made by editing and committing the JSON file. The refresh button reloads the published JSON; it does not register documents itself.
