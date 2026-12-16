
/* =========================================================
   PI220 DOCUMENTS
   PUBLIC RECORDS & ACCOUNTABILITY ARCHIVE

   BUILD 001.3 — CONSOLIDATED APPLICATION STYLESHEET

   Authority:
   - Global design system
   - Application layout
   - Interface components
   - Responsive behavior
   - Accessibility
   - Document registry presentation
   - Integrated Markdown reader

   HTML contains structure only.
   JavaScript contains application behavior.
   ========================================================= */


/* =========================================================
   01 — DESIGN SYSTEM
   ========================================================= */

   :root {
    --color-background: #080e18;
    --color-background-deep: #060b12;

    --color-taskbar-top: #142437;
    --color-taskbar-bottom: #0b1421;

    --color-panel: #101d2b;
    --color-panel-raised: #17283a;

    --color-text: #e1eaf1;
    --color-muted: #8296a8;
    --color-subtle: #52677a;

    --color-accent: #55bce8;
    --color-accent-bright: #83d5f5;

    --color-gold: #b99a61;
    --color-terminal-green: #78d69a;

    --color-border: #263b50;
    --color-border-bright: #36536c;

    --sidebar-width: 230px;
    --header-height: 66px;
    --footer-height: 35px;

    --spacing-small: 8px;
    --spacing-medium: 16px;
    --spacing-large: 24px;

    --radius-small: 4px;
    --radius-medium: 5px;
}


/* =========================================================
   02 — RESET AND BASE
   ========================================================= */

* {
    box-sizing: border-box;

    scrollbar-width: thin;
    scrollbar-color: #36536c #080e18;
}

html,
body {
    width: 100%;
    height: 100%;
    margin: 0;
}

body {
    overflow: hidden;

    background: var(--color-background);
    color: var(--color-text);

    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 14px;
    line-height: 1.5;
}

button,
input,
select,
textarea {
    font: inherit;
}

button {
    cursor: pointer;
}


/* =========================================================
   03 — APPLICATION SHELL
   ========================================================= */

.app-shell {
    display: flex;
    flex-direction: column;

    width: 100%;
    height: 100vh;
    height: 100dvh;

    overflow: hidden;

    background:
        radial-gradient(
            ellipse at 75% 0%,
            rgba(35, 91, 125, 0.13),
            transparent 42%
        ),
        var(--color-background);
}


/* =========================================================
   04 — HEADER
   ========================================================= */

.topbar {
    min-height: var(--header-height);

    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 18px;
    padding: 0 25px;

    background: linear-gradient(
        180deg,
        var(--color-taskbar-top),
        var(--color-taskbar-bottom)
    );

    border-bottom: 1px solid var(--color-border-bright);
}

.brand {
    display: flex;
    align-items: center;

    gap: 13px;
    min-width: 0;
}

.brand-mark {
    width: 39px;
    height: 39px;

    display: grid;
    place-items: center;

    border: 1px solid var(--color-gold);
    border-radius: 50%;

    background: var(--color-panel);

    color: var(--color-accent-bright);

    font-weight: 700;
    letter-spacing: -1px;
}

.brand-title {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 2px;
}

.brand-subtitle {
    margin-top: 3px;

    color: var(--color-muted);

    font-size: 10px;
    letter-spacing: 1.5px;
}

.header-right {
    display: flex;
    align-items: center;

    gap: 18px;
}

.archive-indicator {
    color: var(--color-terminal-green);

    font-size: 11px;
    letter-spacing: 1px;
    white-space: nowrap;
}

.archive-indicator::before {
    content: "";

    display: inline-block;

    width: 7px;
    height: 7px;

    margin-right: 8px;

    border-radius: 50%;
    background: var(--color-terminal-green);
}


/* =========================================================
   05 — MAIN WORKSPACE
   ========================================================= */

.workspace {
    flex: 1;
    min-height: 0;

    display: grid;

    grid-template-columns:
        var(--sidebar-width)
        minmax(0, 1fr);
}


/* =========================================================
   06 — NAVIGATION
   ========================================================= */

.sidebar {
    min-height: 0;

    padding: 22px 13px;

    background: rgba(8, 15, 25, 0.88);

    border-right: 1px solid var(--color-border);
}

.nav-heading {
    padding: 0 12px;
    margin: 0 0 12px;

    color: var(--color-subtle);

    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.6px;
}

.nav-list {
    display: flex;
    flex-direction: column;

    gap: 5px;
}

.nav-item {
    width: 100%;
    min-height: 39px;

    display: flex;
    align-items: center;

    gap: 11px;
    padding: 0 12px;

    color: var(--color-muted);
    text-align: left;
    text-decoration: none;

    border: 1px solid transparent;
    border-radius: var(--radius-small);

    background: transparent;

    transition:
        background 0.15s ease,
        border-color 0.15s ease,
        color 0.15s ease;
}

.nav-item:hover,
.nav-item.active {
    color: var(--color-accent-bright);

    background: rgba(85, 188, 232, 0.08);

    border-color: rgba(85, 188, 232, 0.2);
}

.nav-icon {
    width: 19px;

    color: var(--color-gold);
    text-align: center;
}

.sidebar-note {
    margin: 30px 9px 0;
    padding-top: 16px;

    border-top: 1px solid var(--color-border);

    color: var(--color-subtle);

    font-size: 11px;
    line-height: 1.7;
}


/* =========================================================
   07 — MAIN CONTENT
   ========================================================= */

.main-content {
    min-width: 0;
    min-height: 0;

    overflow: auto;

    padding: 25px 28px;
}

.page-heading {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;

    gap: 20px;
    margin-bottom: 21px;
}

.eyebrow {
    color: var(--color-gold);

    font-size: 10px;
    font-weight: 700;
    letter-spacing: 2px;
}

h1 {
    margin: 7px 0 5px;

    font-size: clamp(22px, 2.2vw, 29px);
    font-weight: 500;
    letter-spacing: 0.3px;
}

.page-description {
    margin: 0;

    color: var(--color-muted);

    font-size: 13px;
    line-height: 1.5;
}

.search-box {
    width: min(290px, 35%);
    min-width: 180px;
    height: 39px;

    padding: 0 12px;

    color: var(--color-text);

    background: var(--color-panel);

    border: 1px solid var(--color-border-bright);
    border-radius: var(--radius-small);

    outline: none;
}

.search-box:focus {
    border-color: var(--color-accent);
}


/* =========================================================
   08 — LATEST PUBLICATIONS
   ========================================================= */

.section-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 12px;
    margin: 0 0 12px;
}

.section-heading h2 {
    margin: 0;

    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.7px;
}

.section-meta {
    color: var(--color-subtle);

    font-size: 10px;
    letter-spacing: 1px;
}

.latest-grid {
    display: grid;

    grid-template-columns:
        repeat(2, minmax(0, 1fr));

    gap: 13px;
}

.document-card {
    min-height: 155px;

    display: flex;
    flex-direction: column;
    justify-content: space-between;

    padding: 16px;

    background: linear-gradient(
        145deg,
        var(--color-panel-raised),
        var(--color-panel)
    );

    border: 1px solid var(--color-border);
    border-radius: var(--radius-medium);
}

.document-card.empty {
    border-style: dashed;

    background: rgba(16, 29, 43, 0.48);
}

.document-top {
    display: flex;
    justify-content: space-between;

    gap: 10px;
}

.document-number {
    color: var(--color-gold);

    font-size: 10px;
    letter-spacing: 1px;
}

.document-status {
    color: var(--color-muted);

    font-size: 9px;
    letter-spacing: 1px;
}

.document-title {
    margin: 13px 0 6px;

    font-size: 15px;
    font-weight: 600;
}

.document-description {
    margin: 0;

    color: var(--color-muted);

    font-size: 12px;
    line-height: 1.5;
}

.document-footer {
    display: flex;
    justify-content: space-between;

    gap: 10px;

    margin-top: 14px;
    padding-top: 10px;

    color: var(--color-subtle);

    font-size: 10px;

    border-top: 1px solid var(--color-border);
}


/* =========================================================
   09 — INFORMATION PANELS
   ========================================================= */

.lower-grid {
    display: grid;

    grid-template-columns:
        1.3fr 1fr 1fr;

    gap: 13px;
    margin-top: 20px;
}

.info-panel {
    min-height: 145px;

    padding: 16px;

    background: rgba(16, 29, 43, 0.85);

    border: 1px solid var(--color-border);
    border-radius: var(--radius-medium);
}

.info-panel h3 {
    margin: 0 0 12px;

    color: var(--color-accent-bright);

    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.8px;
}

.info-panel p {
    margin: 0;

    color: var(--color-muted);

    font-size: 12px;
    line-height: 1.65;
}

.panel-link {
    display: inline-block;

    margin-top: 12px;

    color: var(--color-gold);

    font-size: 11px;
    text-decoration: none;
}

.panel-link:hover {
    color: var(--color-accent-bright);
}


/* =========================================================
   10 — OPTIONAL PRINCIPLE COMPONENTS
   ========================================================= */

.principles {
    display: flex;
    flex-wrap: wrap;

    gap: 7px;
    margin-top: 11px;
}

.principle {
    padding: 5px 7px;

    color: var(--color-muted);

    background: #0b1623;

    border: 1px solid var(--color-border);
    border-radius: 3px;

    font-size: 9px;
    letter-spacing: 0.5px;
}


/* =========================================================
   11 — FOOTER
   ========================================================= */

.footer {
    min-height: var(--footer-height);

    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 12px;
    padding: 0 20px;

    color: var(--color-subtle);

    background: var(--color-background);

    border-top: 1px solid var(--color-border);

    font-size: 10px;
}


/* =========================================================
   12 — TABLET RESPONSIVE LAYOUT
   ========================================================= */

@media (max-width: 900px) {

    :root {
        --sidebar-width: 190px;
    }

    .main-content {
        padding: 20px;
    }

    .lower-grid {
        grid-template-columns:
            repeat(2, minmax(0, 1fr));
    }

    .info-panel:first-child {
        grid-column: 1 / -1;
    }
}


/* =========================================================
   13 — MOBILE RESPONSIVE LAYOUT
   ========================================================= */

@media (max-width: 650px) {

    html,
    body {
        overflow: auto;
        height: auto;
        min-height: 100%;
    }

    .app-shell {
        min-height: 100vh;
        min-height: 100dvh;

        height: auto;
        overflow: visible;
    }

    .topbar {
        min-height: 60px;
        padding: 0 14px;
    }

    .brand-title {
        font-size: 13px;
    }

    .brand-subtitle {
        font-size: 8px;
    }

    .archive-indicator {
        font-size: 9px;
    }

    .workspace {
        display: flex;
        flex-direction: column;
        overflow: visible;
    }

    .sidebar {
        padding: 9px 10px;

        border-right: 0;
        border-bottom: 1px solid var(--color-border);
    }

    .nav-heading,
    .sidebar-note {
        display: none;
    }

    .nav-list {
        flex-direction: row;
        overflow-x: auto;

        padding-bottom: 3px;
    }

    .nav-item {
        width: auto;
        min-height: 35px;

        flex: 0 0 auto;

        padding: 0 10px;

        font-size: 11px;
    }

    .nav-icon {
        display: none;
    }

    .main-content {
        overflow: visible;
        padding: 19px 14px;
    }

    .page-heading {
        flex-direction: column;
        margin-bottom: 18px;
    }

    .search-box {
        width: 100%;
    }

    .latest-grid,
    .lower-grid {
        grid-template-columns: 1fr;
    }

    .info-panel:first-child {
        grid-column: auto;
    }

    .document-card {
        min-height: 145px;
    }

    .footer {
        flex-wrap: wrap;

        padding: 10px 14px;

        line-height: 1.5;
    }
}


/* =========================================================
   14 — ACCESSIBILITY
   ========================================================= */

a:focus,
button:focus,
input:focus,
select:focus,
textarea:focus {
    outline-color: var(--color-accent-bright);
    outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {

    *,
    *::before,
    *::after {
        transition: none !important;
    }
}


/* =========================================================
   15 — THIN SCROLLBAR
   Firefox + Chromium / WebKit
   ========================================================= */

*::-webkit-scrollbar {
    width: 7px;
    height: 7px;
}

*::-webkit-scrollbar-track {
    background: #080e18;
}

*::-webkit-scrollbar-thumb {
    background: #36536c;

    border-radius: 10px;
    border: 1px solid #080e18;
}

*::-webkit-scrollbar-thumb:hover {
    background: #55bce8;
}

*::-webkit-scrollbar-corner {
    background: #080e18;
}


/* =========================================================
   16 — DOCUMENT REGISTRY SUPPORT — BUILD 001.2
   Additive styles; original qualified design is retained.
   ========================================================= */

.archive-panel {
    grid-column: 1 / -1;
    min-width: 0;
}

.archive-controls {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin: 18px 0 10px;
}

.filter-label {
    color: var(--color-muted);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1px;
}

.category-filter {
    min-width: 190px;
    min-height: 36px;
    padding: 7px 10px;
    border: 1px solid var(--color-border-bright);
    border-radius: var(--radius-small);
    background: var(--color-panel-raised);
    color: var(--color-text);
}

.refresh-button {
    min-height: 36px;
    padding: 7px 13px;
    border: 1px solid var(--color-accent);
    border-radius: var(--radius-small);
    background: transparent;
    color: var(--color-accent-bright);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1px;
}

.refresh-button:hover,
.refresh-button:focus {
    background: rgba(85, 188, 232, 0.12);
}

.archive-summary {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    margin: 10px 0 14px;
    color: var(--color-muted);
    font-size: 10px;
    letter-spacing: 0.5px;
}

.document-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
}

.document-details,
.document-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 14px;
    margin-top: 12px;
}

.document-details {
    color: var(--color-muted);
    font-size: 10px;
    letter-spacing: 0.6px;
}

.document-title-link {
    color: inherit;
    text-decoration: none;
}

.document-title-link:hover,
.document-title-link:focus {
    color: var(--color-accent-bright);
    text-decoration: underline;
}

.document-open-link {
    display: inline-block;
    margin-top: 0;
}

.document-source-link {
    color: var(--color-muted);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.7px;
    text-decoration: none;
}

.document-source-link:hover,
.document-source-link:focus {
    color: var(--color-accent-bright);
    text-decoration: underline;
}

.registry-message {
    margin: 14px 0 0;
    color: var(--color-terminal-green);
    font-size: 11px;
}

.registry-message.error {
    color: #e69b8e;
}

.category-count {
    color: var(--color-muted);
    font-size: 11px;
}

@media (max-width: 900px) {
    .document-list {
        grid-template-columns: minmax(0, 1fr);
    }
}

@media (max-width: 650px) {
    .archive-controls {
        align-items: stretch;
        flex-direction: column;
    }

    .category-filter,
    .refresh-button {
        width: 100%;
    }

    .archive-summary {
        flex-direction: column;
    }
}


/* =========================================================
   17 — INTEGRATED MARKDOWN DOCUMENT READER
   BUILD 001.3
   ========================================================= */

/* Hidden reader and archive states */

.document-reader[hidden],
#archiveWorkspace[hidden] {
    display: none !important;
}

.document-reader {
    min-width: 0;
    width: 100%;
}

.reader-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;

    gap: 12px;
    margin-bottom: 22px;
    padding-bottom: 12px;

    border-bottom: 1px solid var(--color-border);
}

.reader-back-button {
    min-height: 36px;

    padding: 7px 13px;

    color: var(--color-accent-bright);

    background: transparent;

    border: 1px solid var(--color-accent);
    border-radius: var(--radius-small);

    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.8px;
}

.reader-back-button:hover,
.reader-back-button:focus {
    background: rgba(85, 188, 232, 0.12);
}

.reader-source-link {
    color: var(--color-muted);

    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.7px;
    text-decoration: none;
}

.reader-source-link:hover,
.reader-source-link:focus {
    color: var(--color-accent-bright);
    text-decoration: underline;
}

.reader-header {
    margin-bottom: 20px;
    padding-bottom: 17px;

    border-bottom: 1px solid var(--color-border);
}

.reader-header h1 {
    max-width: 950px;
    overflow-wrap: anywhere;
}

.reader-metadata {
    display: flex;
    flex-wrap: wrap;

    gap: 8px 18px;
    margin-top: 15px;

    color: var(--color-subtle);

    font-size: 10px;
    letter-spacing: 0.6px;
}

.reader-status {
    margin: 12px 0;

    color: var(--color-muted);

    font-size: 11px;
}

.reader-status.error {
    color: #e69b8e;
}

.reader-content {
    width: 100%;
    max-width: 1050px;
    min-width: 0;

    margin: 0 auto;
    padding: 28px 32px;

    color: var(--color-text);

    background: rgba(16, 29, 43, 0.85);

    border: 1px solid var(--color-border);
    border-radius: var(--radius-medium);

    overflow-wrap: anywhere;
}

/* Markdown headings */

.reader-content h1,
.reader-content h2,
.reader-content h3,
.reader-content h4,
.reader-content h5,
.reader-content h6 {
    color: var(--color-accent-bright);

    line-height: 1.35;
    overflow-wrap: anywhere;
}

.reader-content h1 {
    margin: 0 0 22px;

    padding-bottom: 14px;

    font-size: clamp(22px, 2.4vw, 30px);
    font-weight: 600;

    border-bottom: 1px solid var(--color-border);
}

.reader-content h2 {
    margin: 28px 0 12px;

    font-size: 21px;
    font-weight: 600;
}

.reader-content h3 {
    margin: 23px 0 10px;

    font-size: 17px;
}

.reader-content h4,
.reader-content h5,
.reader-content h6 {
    margin: 18px 0 9px;

    font-size: 14px;
}

/* Paragraphs and inline formatting */

.reader-content p {
    margin: 0 0 15px;

    color: var(--color-text);

    font-size: 14px;
    line-height: 1.85;
}

.reader-content strong {
    color: var(--color-accent-bright);
    font-weight: 700;
}

.reader-content em {
    color: var(--color-text);
}

.reader-content del {
    color: var(--color-muted);
}

/* Lists */

.reader-content ul,
.reader-content ol {
    margin: 10px 0 18px;
    padding-left: 27px;

    color: var(--color-text);
}

.reader-content li {
    margin: 6px 0;
    padding-left: 3px;

    line-height: 1.7;
}

.reader-content li > ul,
.reader-content li > ol {
    margin-bottom: 5px;
}

/* Quotations */

.reader-content blockquote {
    margin: 18px 0;
    padding: 12px 17px;

    color: var(--color-muted);

    background: rgba(85, 188, 232, 0.05);

    border-left: 3px solid var(--color-gold);
}

.reader-content blockquote p {
    color: var(--color-muted);
}

/* Code */

.reader-content code {
    padding: 2px 5px;

    color: var(--color-accent-bright);

    background: #091421;

    border: 1px solid var(--color-border);
    border-radius: 3px;

    font-family: Consolas, "Courier New", monospace;
    font-size: 0.9em;

    overflow-wrap: anywhere;
}

.reader-content pre {
    max-width: 100%;

    margin: 16px 0;
    padding: 15px;

    overflow-x: auto;

    color: var(--color-text);

    background: #060d16;

    border: 1px solid var(--color-border);
    border-radius: var(--radius-small);
}

.reader-content pre code {
    display: block;

    padding: 0;

    color: inherit;

    background: transparent;

    border: 0;
    border-radius: 0;

    font-size: 12px;
    line-height: 1.65;

    white-space: pre;
    overflow-wrap: normal;
}

/* Tables */

.reader-content table {
    width: 100%;

    margin: 18px 0;

    border-collapse: collapse;

    font-size: 12px;
}

.reader-content th,
.reader-content td {
    padding: 10px 12px;

    text-align: left;
    vertical-align: top;

    border: 1px solid var(--color-border);
}

.reader-content th {
    color: var(--color-accent-bright);

    background: var(--color-panel-raised);

    font-weight: 700;
}

.reader-content td {
    color: var(--color-text);

    background: rgba(8, 15, 25, 0.45);
}

/* Links */

.reader-content a {
    color: var(--color-accent-bright);

    text-decoration: underline;
    text-decoration-color: rgba(131, 213, 245, 0.45);

    overflow-wrap: anywhere;
}

.reader-content a:hover {
    color: #ffffff;
    text-decoration-color: var(--color-accent);
}

/* Horizontal rules */

.reader-content hr {
    height: 1px;

    margin: 24px 0;

    background: var(--color-border);

    border: 0;
}

/* Images, if included in a Markdown document */

.reader-content img {
    display: block;

    max-width: 100%;
    height: auto;

    margin: 16px auto;

    border: 1px solid var(--color-border);
    border-radius: var(--radius-small);
}

/* Bottom reader controls */

.reader-bottom {
    display: flex;
    justify-content: flex-start;

    margin-top: 18px;
    padding-top: 14px;

    border-top: 1px solid var(--color-border);
}


/* =========================================================
   18 — MARKDOWN READER RESPONSIVE LAYOUT
   ========================================================= */

@media (max-width: 900px) {

    .reader-content {
        padding: 23px;
    }
}

@media (max-width: 650px) {

    .reader-toolbar {
        align-items: stretch;
        flex-direction: column;
    }

    .reader-back-button {
        width: 100%;
    }

    .reader-source-link {
        padding: 5px 0;
    }

    .reader-content {
        padding: 17px 14px;
    }

    .reader-content h1 {
        font-size: 22px;
    }

    .reader-content h2 {
        font-size: 19px;
    }

    .reader-content table {
        display: block;

        max-width: 100%;

        overflow-x: auto;
    }

    .reader-metadata {
        flex-direction: column;
        gap: 6px;
    }
}


/* =========================================================
   19 — PI220 DOCUMENTS
   BUILD 001.4 — COMPACT PUBLICATION / ARCHIVE LAYOUT
   ========================================================= */

/* COMPACT LATEST PUBLICATIONS */

.latest-grid {
    gap: 10px;
}

.latest-grid .document-card {
    min-height: 0;
    padding: 11px 13px;
    justify-content: flex-start;
}

.latest-grid .document-title {
    margin: 7px 0 4px;
    font-size: 13px;
    line-height: 1.35;
}

.latest-grid .document-description {
    font-size: 11px;
    line-height: 1.4;

    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
}

.latest-grid .document-footer {
    margin-top: 8px;
    padding-top: 7px;
}

.latest-grid .document-details,
.latest-grid .document-actions {
    margin-top: 7px;
}

/* MAIN APPLICATION — FIXED DESKTOP WORKSPACE */

@media (min-width: 651px) {

    .main-content {
        display: flex;
        flex-direction: column;

        min-height: 0;
        overflow: hidden;
    }

    /* Archive receives the remaining workspace height */

    .archive-panel {
        display: flex;
        flex: 1 1 auto;
        flex-direction: column;

        min-height: 0;
        overflow: hidden;
    }

    .archive-panel .document-list {
        flex: 1 1 auto;

        min-height: 0;
        max-height: none;

        overflow-y: auto;
        overflow-x: hidden;

        padding-right: 7px;
        align-content: start;
    }

    .archive-panel .archive-summary {
        flex: 0 0 auto;
    }
}

/* GRID / LIST PRESENTATION */

.document-list.view-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
}

.document-list.view-list {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.document-list.view-list .document-card {
    min-height: 0;

    display: grid;
    grid-template-columns: minmax(130px, 0.8fr) minmax(0, 2fr) auto;

    align-items: center;
    gap: 10px;

    padding: 8px 11px;
}

.document-list.view-list .document-top {
    grid-column: 1;
    grid-row: 1;
}

.document-list.view-list .document-title {
    grid-column: 2;
    grid-row: 1;

    margin: 0;
    font-size: 12px;
}

.document-list.view-list .document-description {
    grid-column: 2;
    grid-row: 2;

    font-size: 10px;
    line-height: 1.35;
}

.document-list.view-list .document-details {
    grid-column: 1;
    grid-row: 2;

    margin: 0;
    font-size: 9px;
}

.document-list.view-list .document-footer {
    grid-column: 3;
    grid-row: 1;

    flex-direction: column;
    gap: 3px;

    margin: 0;
    padding: 0;
    border: 0;
}

.document-list.view-list .document-actions {
    grid-column: 3;
    grid-row: 2;

    margin: 0;
    gap: 8px;
}

/* MOBILE — PRESERVE NATURAL PAGE SCROLLING */

@media (max-width: 650px) {

    .main-content {
        display: block;
        overflow: visible;
    }

    .archive-panel {
        display: block;
        overflow: visible;
    }

    .archive-panel .document-list {
        max-height: none;
        overflow: visible;
    }

    .document-list.view-list .document-card {
        display: flex;
        flex-direction: column;
        align-items: stretch;
    }

    .document-list.view-list .document-footer {
        flex-direction: row;
        justify-content: space-between;
    }

    .document-list.view-list .document-actions {
        margin-top: 8px;
    }
}

/* END — BUILD 001.4 COMPACT ARCHIVE LAYOUT */


