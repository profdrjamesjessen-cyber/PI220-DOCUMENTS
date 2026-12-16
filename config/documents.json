
/* =========================================================
   PI220-DOCUMENTS — DOCUMENT CATALOGUE LOADER
   BUILD 001.3

   Source of public records: config/documents.json

   Responsibilities:
   - Load the central JSON register.
   - Enforce the public display gate.
   - Render latest dated publications and archive records.
   - Filter the archive by category and search terms.
   - Provide category section counts.
   - Open Markdown documents in the integrated document reader.
   - Retain GitHub source links as external links.

   This file does not scan local folders, publish documents,
   edit the registry, or provide access control to GitHub files.

   The JSON register must contain only records approved for
   public release. Public links are publicly accessible.
   ========================================================= */

   (function () {
    "use strict";

    var registryUrl = "config/documents.json";
    var publicDocuments = [];
    var searchInput;
    var categoryFilter;
    var statusElement;
    var lastUpdatedElement;

    var categoryGroups = {
        projects: ["PROJECTS", "ENGINEERING", "RESEARCH", "TECHNICAL", "MARITIME"],
        finance: ["FINANCIAL"],
        governance: ["CORPORATE", "GOVERNANCE", "LEGAL", "COMMUNICATIONS", "HUMANITARIAN"],
        audit: ["AUDIT", "HISTORICAL"]
    };

    /* =========================================================
       01 — GENERAL HELPERS
       ========================================================= */

    function byId(id) {
        return document.getElementById(id);
    }

    function isNonEmptyString(value) {
        return typeof value === "string" &&
            value.replace(/^\s+|\s+$/g, "") !== "";
    }

    function isHttpsUrl(value) {
        return isNonEmptyString(value) &&
            /^https:\/\//i.test(value);
    }

    function createElement(tag, className, text) {
        var element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (typeof text === "string") {
            element.textContent = text;
        }

        return element;
    }

    function appendText(parent, tag, className, text) {
        var element = createElement(tag, className, text);
        parent.appendChild(element);
        return element;
    }

    function formatDate(value) {
        if (!isNonEmptyString(value)) {
            return "Publication date not recorded";
        }

        var date = new Date(value);

        if (isNaN(date.getTime())) {
            return "Publication date not recorded";
        }

        return date.toLocaleDateString();
    }

    /* =========================================================
       02 — PUBLIC REGISTRY DISPLAY GATE
       ========================================================= */

    function isPublicRecord(record) {
        if (!record || typeof record !== "object") {
            return false;
        }

        if (!isNonEmptyString(record.document_reference) ||
            !isNonEmptyString(record.title) ||
            !isNonEmptyString(record.document_category) ||
            !isNonEmptyString(record.workflow_status) ||
            !isNonEmptyString(record.publication_state) ||
            !isNonEmptyString(record.access_classification) ||
            !isNonEmptyString(record.storage_category) ||
            !isHttpsUrl(record.raw_url)) {
            return false;
        }

        if (record.publication_state !== "PUBLISHED" ||
            record.access_classification !== "PUBLIC" ||
            record.workflow_status !== "APPROVED" ||
            record.storage_category === "008") {
            return false;
        }

        return true;
    }

    /* =========================================================
       03 — INTEGRATED DOCUMENT READER CONNECTION
       ========================================================= */

    function openDocument(record, event) {
        if (event) {
            event.preventDefault();
        }

        /*
         * The reader engine is loaded by index.html.
         * Its API is checked at the moment the user opens
         * a document, after all scripts have loaded.
         */

        if (!window.PI220DocumentReader ||
            typeof window.PI220DocumentReader.open !== "function") {

            if (statusElement) {
                statusElement.textContent =
                    "The integrated document reader is unavailable. Please refresh the application.";

                statusElement.className = "registry-message error";
            }

            return false;
        }

        /*
         * Recheck the public record before passing it
         * to the document reader.
         */

        if (!isPublicRecord(record)) {
            if (statusElement) {
                statusElement.textContent =
                    "This record does not satisfy the public document requirements.";

                statusElement.className = "registry-message error";
            }

            return false;
        }

        var opened = window.PI220DocumentReader.open(record);

        if (!opened && statusElement) {
            statusElement.textContent =
                "The document reader could not open this record. Please verify the document source.";

            statusElement.className = "registry-message error";
        }

        return opened;
    }

    function makeReaderLink(record, className, label) {
        var link = createElement("a", className, label);

        /*
         * These links are reader controls, not raw document
         * destinations. No target="_blank" is assigned.
         */

        link.href = "#documentReader";
        link.setAttribute("role", "button");

        link.addEventListener("click", function (event) {
            openDocument(record, event);
        });

        return link;
    }

    /* =========================================================
       04 — DOCUMENT CARD
       ========================================================= */

    function makeDocumentCard(record, slotLabel) {
        var card = createElement("article", "document-card");

        card.setAttribute(
            "data-document-reference",
            record.document_reference
        );

        card.setAttribute(
            "data-document-category",
            record.document_category
        );

        var top = createElement("div", "document-top");

        appendText(
            top,
            "span",
            "document-number",
            slotLabel || record.document_reference
        );

        appendText(top, "span", "document-status", "PUBLISHED");

        card.appendChild(top);

        var heading = createElement("h3", "document-title");

        var titleLink = makeReaderLink(
            record,
            "document-title-link",
            record.title
        );

        heading.appendChild(titleLink);
        card.appendChild(heading);

        appendText(
            card,
            "p",
            "document-description",
            record.description || "No description supplied."
        );

        var details = createElement("div", "document-details");

        appendText(
            details,
            "span",
            "document-category",
            record.document_category
        );

        appendText(
            details,
            "span",
            "document-version",
            "Version " + (record.version || "not specified")
        );

        card.appendChild(details);

        var footer = createElement("div", "document-footer");

        appendText(
            footer,
            "span",
            "document-reference",
            record.document_reference
        );

        appendText(
            footer,
            "span",
            "document-date",
            formatDate(record.published_at)
        );

        card.appendChild(footer);

        var actions = createElement("div", "document-actions");

        var openLink = makeReaderLink(
            record,
            "panel-link document-open-link",
            "OPEN DOCUMENT"
        );

        actions.appendChild(openLink);

        /*
         * GitHub SOURCE remains an external link.
         * It does not open the integrated Markdown reader.
         */

        if (isHttpsUrl(record.source_url)) {
            var sourceLink = createElement(
                "a",
                "document-source-link",
                "GITHUB SOURCE"
            );

            sourceLink.href = record.source_url;
            sourceLink.target = "_blank";
            sourceLink.rel = "noopener noreferrer";

            actions.appendChild(sourceLink);
        }

        card.appendChild(actions);

        return card;
    }

    /* =========================================================
       05 — EMPTY DOCUMENT CARD
       ========================================================= */

    function makeEmptyCard(title, description, slot) {
        var card = createElement("article", "document-card empty");
        var top = createElement("div", "document-top");

        appendText(
            top,
            "span",
            "document-number",
            slot || "PUBLICATION"
        );

        appendText(
            top,
            "span",
            "document-status",
            "AWAITING DATED PUBLICATION"
        );

        card.appendChild(top);

        appendText(card, "h3", "document-title", title);
        appendText(card, "p", "document-description", description);

        return card;
    }

    /* =========================================================
       06 — LATEST PUBLICATIONS
       ========================================================= */

    function renderLatest() {
        var container = byId("latestDocuments");

        if (!container) {
            return;
        }

        container.textContent = "";

        var dated = [];
        var i;

        for (i = 0; i < publicDocuments.length; i++) {
            var value = publicDocuments[i].published_at;

            if (isNonEmptyString(value) &&
                !isNaN(new Date(value).getTime())) {
                dated.push(publicDocuments[i]);
            }
        }

        dated.sort(function (a, b) {
            return new Date(b.published_at).getTime() -
                new Date(a.published_at).getTime();
        });

        for (i = 0; i < 2; i++) {
            if (dated[i]) {
                container.appendChild(
                    makeDocumentCard(
                        dated[i],
                        "LATEST PUBLICATION 0" + (i + 1)
                    )
                );
            } else {
                container.appendChild(
                    makeEmptyCard(
                        i === 0 ?
                            "No dated public publication registered" :
                            "No second dated publication registered",
                        "A public record must have a verified publication date to qualify for the latest-publications list.",
                        "PUBLICATION SLOT 0" + (i + 1)
                    )
                );
            }
        }
    }

    /* =========================================================
       07 — PUBLIC ARCHIVE
       ========================================================= */

    function renderArchive() {
        var container = byId("archiveDocuments");

        if (!container) {
            return;
        }

        container.textContent = "";

        if (!publicDocuments.length) {
            container.appendChild(
                makeEmptyCard(
                    "No public documents registered",
                    "No records currently satisfy the public publication requirements.",
                    "PUBLIC ARCHIVE"
                )
            );

            return;
        }

        var i;

        for (i = 0; i < publicDocuments.length; i++) {
            container.appendChild(
                makeDocumentCard(
                    publicDocuments[i],
                    publicDocuments[i].document_reference
                )
            );
        }
    }

    /* =========================================================
       08 — CATEGORY COUNTS
       ========================================================= */

    function renderCategoryCounts() {
        var keys = [
            "projects",
            "finance",
            "governance",
            "audit"
        ];

        var i;

        for (i = 0; i < keys.length; i++) {
            var key = keys[i];
            var count = 0;
            var j;

            for (j = 0; j < publicDocuments.length; j++) {
                if (
                    categoryGroups[key].indexOf(
                        publicDocuments[j].document_category
                    ) !== -1
                ) {
                    count++;
                }
            }

            var countElement = byId(key + "Count");

            if (countElement) {
                countElement.textContent =
                    String(count) +
                    (count === 1 ?
                        " public record" :
                        " public records");
            }
        }
    }

    /* =========================================================
       09 — ARCHIVE FILTERS
       ========================================================= */

    function applyFilters() {
        var query = searchInput ?
            searchInput.value.toLowerCase().replace(/^\s+|\s+$/g, "") :
            "";

        var category = categoryFilter ?
            categoryFilter.value :
            "ALL";

        var cards = document.querySelectorAll(
            "#archiveDocuments .document-card:not(.empty)"
        );

        var visible = 0;
        var i;

        for (i = 0; i < cards.length; i++) {
            var card = cards[i];

            var cardCategory =
                card.getAttribute("data-document-category") || "";

            var text = (
                card.textContent ||
                card.innerText ||
                ""
            ).toLowerCase();

            var categoryMatch =
                category === "ALL" ||
                cardCategory === category;

            var searchMatch =
                query === "" ||
                text.indexOf(query) !== -1;

            card.style.display =
                categoryMatch && searchMatch ? "" : "none";

            if (categoryMatch && searchMatch) {
                visible++;
            }
        }

        var resultElement = byId("archiveResultCount");

        if (resultElement) {
            resultElement.textContent =
                String(visible) +
                (visible === 1 ?
                    " document displayed" :
                    " documents displayed");
        }
    }

    function initializeFilters() {
        searchInput = byId("archiveSearch");
        categoryFilter = byId("categoryFilter");

        if (searchInput) {
            searchInput.addEventListener("input", applyFilters);
        }

        if (categoryFilter) {
            categoryFilter.addEventListener("change", applyFilters);
        }
    }

    /* =========================================================
       10 — REGISTRY STATUS
       ========================================================= */

    function showStatus(message, isError) {
        if (!statusElement) {
            return;
        }

        statusElement.textContent = message;

        statusElement.className = isError ?
            "registry-message error" :
            "registry-message";
    }

    /* =========================================================
       11 — CENTRAL JSON REGISTRY
       ========================================================= */

    function loadRegistry() {
        showStatus("Loading public document register...", false);

        var request = new XMLHttpRequest();

        request.open(
            "GET",
            registryUrl + "?refresh=" + new Date().getTime(),
            true
        );

        request.onreadystatechange = function () {
            if (request.readyState !== 4) {
                return;
            }

            if (request.status < 200 || request.status >= 300) {
                publicDocuments = [];

                renderLatest();
                renderArchive();
                renderCategoryCounts();

                showStatus(
                    "The public register could not be loaded. Use the website through an HTTP or HTTPS address and try again.",
                    true
                );

                return;
            }

            var data;

            try {
                data = JSON.parse(request.responseText);
            } catch (error) {
                publicDocuments = [];

                renderLatest();
                renderArchive();
                renderCategoryCounts();

                showStatus(
                    "The document register contains invalid JSON. No records were displayed.",
                    true
                );

                return;
            }

            if (
                !data ||
                !data.registry ||
                !data.documents ||
                Object.prototype.toString.call(data.documents) !==
                    "[object Array]"
            ) {
                publicDocuments = [];

                renderLatest();
                renderArchive();
                renderCategoryCounts();

                showStatus(
                    "The document register has an invalid structure. No records were displayed.",
                    true
                );

                return;
            }

            publicDocuments = [];

            var rejected = 0;
            var i;

            for (i = 0; i < data.documents.length; i++) {
                if (isPublicRecord(data.documents[i])) {
                    publicDocuments.push(data.documents[i]);
                } else {
                    rejected++;
                }
            }

            renderLatest();
            renderArchive();
            renderCategoryCounts();
            applyFilters();

            if (lastUpdatedElement) {
                lastUpdatedElement.textContent =
                    "REGISTER UPDATED: " +
                    (data.registry.updated_at || "DATE NOT RECORDED");
            }

            showStatus(
                String(publicDocuments.length) +
                (publicDocuments.length === 1 ?
                    " public document loaded." :
                    " public documents loaded.") +
                (
                    rejected ?
                        " " + rejected +
                        " non-public or incomplete record(s) excluded." :
                        ""
                ),
                false
            );
        };

        request.onerror = function () {
            showStatus(
                "Network error while loading the public register. Please refresh and try again.",
                true
            );
        };

        request.send(null);
    }

    /* =========================================================
       12 — REGISTRY REFRESH
       ========================================================= */

    function initializeRefresh() {
        var button = byId("refreshRegistry");

        if (button) {
            button.addEventListener("click", loadRegistry);
        }
    }

    /* =========================================================
       13 — APPLICATION INITIALIZATION
       ========================================================= */

    function initialize() {
        statusElement = byId("registryStatus");
        lastUpdatedElement = byId("registryUpdated");

        initializeFilters();
        initializeRefresh();
        loadRegistry();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }

}());

/* END — PI220-DOCUMENTS DOCUMENT CATALOGUE LOADER BUILD 001.3 */
