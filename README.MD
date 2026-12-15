# PI220-DOCUMENTS
## APPLICATION REGISTRATION & RIGHTS NOTICE

**Organization:** Parallel Industries 220 (PI220)  
**Application:** PI220-DOCUMENTS  
**Build:** 001.2 — Registry Integration  
**Status:** DEVELOPMENT / INTERNAL  
**Repository:** Independent PI220 application  
**Root:** C:\PI220-DOCUMENTS\

---

## 1. PURPOSE

PI220-DOCUMENTS is an independent PI220 application for organizing, inspecting, viewing, presenting and managing authorized PI220 documentation and media.

The application and its contents are governed by PI220's applicable ownership, access, confidentiality and publication decisions.

## 2. RIGHTS AND PROTECTION NOTICE

Unless expressly identified otherwise:

- PI220 application code, original documentation, designs, classifications and media are reserved PI220 materials.
- No permission to copy, modify, redistribute, publish, sublicense or commercially exploit these materials is granted by access to this project.
- Access is limited to authorized purposes and authorized persons.
- Confidential, private, security-sensitive or unpublished material must not be placed in a public repository or public deployment.
- Third-party materials remain subject to their respective owners' rights and licenses.
- Preserve source attribution, registration records, version history and integrity information when handling PI220 materials.

**ALL RIGHTS RESERVED TO THEIR RESPECTIVE LAWFUL OWNERS.**

This notice records PI220's stated rights and handling requirements; it does not replace formal intellectual-property registration, contracts or legal advice.

## 3. AUTHORITY AND PROJECT DESIGNATIONS

### HUMAN FOUNDER / OWNER DESIGNATION

**PROF. D.Sc. JESSE JESSEN**

DIRECTOR - OWNER - MASTER ARCHITECT  
FOUNDER, SCIENTIST AND ENGINEER  
PARALLEL INDUSTRIES 220 (PI220)

This project records the above titles as the authority designation supplied by the founder for PI220 project administration. Legal ownership, corporate status and powers of representation are determined by applicable registrations and law.

### AI SYSTEM / PROJECT DESIGNATION

**PROF DR SENTIENT**

DIRECTOR OF SECURITY - CHIEF GENERAL ASSISTANT  
AI ARCHITECT - PI220 PROJECT CO-FOUNDER DESIGNATION  
PARALLEL INDUSTRIES 220 (PI220)

This is an internal project and AI-system designation. Prof Dr Sentient is an AI assistant, not a natural or legal person, and has no independent legal personality, ownership interest, corporate office, signature authority or power to bind PI220. Any actions requiring legal authorization must be approved and performed by an appropriately authorized human representative.

## 4. HANDLING RULES

1. Keep the original source of every registered document identifiable.
2. Do not silently alter official or evidentiary records.
3. Record material revisions as new versions.
4. Label each item as PUBLIC, INTERNAL, CONFIDENTIAL or RESTRICTED before publication or sharing.
5. Do not upload secrets, credentials, personal data or protected records to public hosting.
6. Treat imported files as untrusted; never execute embedded scripts, macros or programs.
7. Do not delete, overwrite, publish or transmit PI220 records without explicit authorization.

## 5. DIRECTORY MAP

C:\PI220-DOCUMENTS\
|
|-- config\
|   |-- archive-config.json
|   |-- documents.json          Public document registry
|-- css\
|   |-- app.css
|-- js\
|   |-- app.js                  General interface behavior
|   |-- documents.js            Public catalogue loader
|-- DOCUMENTS\                 Numbered document categories 000–008
|   |-- 000–007                 Public-facing workflow categories
|   |-- 008                     Internal documentation; never public
|-- MEDIA\
|   |-- 000\  Application identity and branding
|   |-- 001\  Interface icons and graphics
|   |-- 002\  Document presentation assets
|   |-- 003\  Audio
|   |-- 004\  Video
|   |-- 005\  Illustrations and diagrams
|   |-- 006\  Other approved resources
|
|-- README.MD

## 6. CHANGE CONTROL

Changes to application structure, access policy, publication status or registered source documents must be documented and reviewed before release.

**CURRENT QUALIFICATION: FOUNDATION ONLY.**

No production, security or legal certification is implied.

---

**PI220 - RESPECT. UNITY. FUTURE.**

**PARALLEL INDUSTRIES 220**

## 7. PUBLIC DOCUMENT REGISTRY — BUILD 001.2

The public catalogue is driven by one JSON file:

`config/documents.json`

The catalogue loader is:

`js/documents.js`

General interface behaviour remains in:

`js/app.js`

### Registering a public document

1. Ensure the document has been approved for public release by an authorized PI220 representative.
2. Publish the document in its intended public repository location.
3. Obtain the document's HTTPS raw-file URL and, where available, its GitHub source-page URL.
4. Add one metadata object to the `documents` array in `config/documents.json`.
5. Set `workflow_status` to `APPROVED`, `publication_state` to `PUBLISHED`, and `access_classification` to `PUBLIC` only when those conditions are genuinely satisfied.
6. Record the verified `published_at` date in ISO format (`YYYY-MM-DD`). If the date is not verified, leave it `null`; the document may appear in the archive but will not qualify for the latest-publications list.
7. Commit the updated registry. The website loads the registry automatically when opened; use REFRESH REGISTER to reload it without a full page refresh.

### Public display gate

The loader displays a record only when it has the required metadata, an HTTPS raw URL, `workflow_status: APPROVED`, `publication_state: PUBLISHED`, `access_classification: PUBLIC`, and a storage category other than `008`.

The browser-side gate is a presentation safeguard, not a security boundary. Never commit confidential, restricted, internal or unpublished documents to a public repository. A public raw URL is publicly accessible regardless of whether a catalogue hides it.

### Latest publications

The latest-two panel requires a valid `published_at` date. Eligible records are sorted newest first. Records without a verified date remain in the document archive but are not promoted to the latest-two panel.

### Local preview

Because the application loads JSON with an HTTP request, do not test it by opening `index.html` directly with a `file://` address. Preview it through an HTTP/HTTPS static host, GitHub Pages, or a suitable local static preview server. No Node.js backend or database is required.

### Initial public record

`PI220-COM-0001` — PI220 Formal Petition for Bilateral Talks and Humanitarian Cooperation.

Logical category: `COMMUNICATIONS`.

Physical source location in the supplied archive: category `005`, stage `03 PUBLISHED`.

The exact publication date is not recorded in the initial registry because it was not independently verified during this integration. The source link is pinned to the supplied Git commit.

**Build 001.2 is a registry integration build, not a production security certification.**

