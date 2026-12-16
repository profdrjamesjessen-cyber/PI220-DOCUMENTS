
/* =========================================================
   PI220-DOCUMENTS — DOCUMENT CATALOGUE LOADER
   BUILD 001.5

   Source of public records: config/documents.json

   Responsibilities:
   - Load the central JSON register.
   - Enforce the public display gate.
   - Render two explicitly assigned publication slots.
   - Validate unique publication-slot assignments.
   - Render archive records.
   - Filter archive by category and search terms.
   - Provide category section counts.
   - Open Markdown documents in the integrated document reader.
   - Retain GitHub source links as external links.

   Publication slots:
   - registry.latest_publications[0] -> Publication Slot 01
   - registry.latest_publications[1] -> Publication Slot 02

   Slot assignments are explicit registry references.
   Their date basis is displayed without calling it a
   publication date unless published_at is verified.

   Publication dates are never invented or inferred.

   This file does not scan local folders, publish documents,
   edit the registry, or provide access control to GitHub files.

   ========================================================= */

(function () {
    "use strict";

    var registryUrl = "config/documents.json";
    var publicDocuments = [];
    var latestPublicationSlots = [];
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

        /*
         * Accept only an ISO calendar date or a valid
         * ISO date-time. Do not invent dates.
         */

        if (!/^\d{4}-\d{2}-\d{2}(T.*)?$/.test(value)) {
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

        /*
         * Public accessibility is independent from lifecycle.
         * WORKING, PUBLISHED and ARCHIVED records can all be
         * listed when explicitly classified PUBLIC. Their
         * workflow_status and publication_state are preserved
         * as metadata and are not rewritten by this gate.
         */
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

        return record.access_classification === "PUBLIC";
    }

    /* =========================================================
       03 — PUBLICATION SLOT VALIDATION
       ========================================================= */

    function getPinnedRecords(slotNumber) {
        var matches = [];
        var assignment = latestPublicationSlots[slotNumber - 1];
        var i;

        if (!assignment || !isNonEmptyString(assignment.document_reference)) {
            return matches;
        }

        for (i = 0; i < publicDocuments.length; i++) {
            if (publicDocuments[i].document_reference === assignment.document_reference) {
                matches.push(publicDocuments[i]);
            }
        }

        return matches;
    }

    function getPinnedRecord(slotNumber) {
        var matches = getPinnedRecords(slotNumber);

        /*
         * Fail closed when a slot has duplicate assignments.
         * Never select an arbitrary record from duplicates.
         */

        if (matches.length !== 1) {
            return null;
        }

        return matches[0];
    }

    /* =========================================================
       04 — INTEGRATED DOCUMENT READER CONNECTION
       ========================================================= */

    function openDocument(record, event) {
        if (event) {
            event.preventDefault();
        }

        if (!window.PI220DocumentReader ||
            typeof window.PI220DocumentReader.open !== "function") {

            if (statusElement) {
                statusElement.textContent =
                    "The integrated document reader is unavailable. Please refresh the application.";

                statusElement.className = "registry-message error";
            }

            return false;
        }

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

        link.href = "#documentReader";
        link.setAttribute("role", "button");

        link.addEventListener("click", function (event) {
            openDocument(record, event);
        });

        return link;
    }

    /* =========================================================
       05 — DOCUMENT CARD
       ========================================================= */

    function makeDocumentCard(record, slotLabel, slotMetadata) {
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

        appendText(
            top,
            "span",
            "document-status",
            record.storage_stage || record.publication_state || record.workflow_status
        );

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

        var dateText;

        if (slotMetadata && isNonEmptyString(slotMetadata.display_date)) {
            dateText = "Record date: " + formatDate(slotMetadata.display_date) +
                (isNonEmptyString(slotMetadata.date_basis) ?
                    " (" + slotMetadata.date_basis + ")" : "");
        } else if (isNonEmptyString(record.published_at)) {
            dateText = "Published: " + formatDate(record.published_at);
        } else if (isNonEmptyString(record.created_at)) {
            dateText = "Record date: " + formatDate(record.created_at);
        } else {
            dateText = "Publication date not recorded";
        }

        appendText(footer, "span", "document-date", dateText);

        card.appendChild(footer);

        var actions = createElement("div", "document-actions");

        var openLink = makeReaderLink(
            record,
            "panel-link document-open-link",
            "OPEN DOCUMENT"
        );

        actions.appendChild(openLink);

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
       06 — EMPTY PUBLICATION SLOT
       ========================================================= */

    function makeEmptyCard(title, description, slot, statusText) {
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
            statusText || "AWAITING PINNED PUBLICATION"
        );

        card.appendChild(top);

        appendText(card, "h3", "document-title", title);
        appendText(card, "p", "document-description", description);

        return card;
    }

    /* =========================================================
       07 — PINNED LATEST PUBLICATIONS
       ========================================================= */

    function renderLatest() {
        var container = byId("latestDocuments");

        if (!container) {
            return;
        }

        container.textContent = "";

        var slotNumber;

        for (slotNumber = 1; slotNumber <= 2; slotNumber++) {
            var matches = getPinnedRecords(slotNumber);
            var record = getPinnedRecord(slotNumber);

            if (matches.length > 1) {
                container.appendChild(
                    makeEmptyCard(
                        "Duplicate publication-slot assignment",
                        "More than one public record is assigned to this slot. Correct the registry so that only one record uses this publication slot.",
                        "PUBLICATION SLOT 0" + slotNumber,
                        "REGISTRY CONFLICT"
                    )
                );

                continue;
            }

            if (record) {
                container.appendChild(
                    makeDocumentCard(
                        record,
                        "PUBLICATION SLOT 0" + slotNumber,
                        latestPublicationSlots[slotNumber - 1]
                    )
                );

                continue;
            }

            container.appendChild(
                makeEmptyCard(
                    "No pinned public publication registered",
                    "Assign one existing public document_reference in registry.latest_publications for this slot. The record's lifecycle status remains unchanged.",
                    "PUBLICATION SLOT 0" + slotNumber,
                    "AWAITING PINNED PUBLICATION"
                )
            );
        }
    }

    /* =========================================================
       08 — PUBLIC ARCHIVE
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
                    "PUBLIC ARCHIVE",
                    "NO PUBLIC RECORDS"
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
       09 — CATEGORY COUNTS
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
       10 — ARCHIVE FILTERS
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
       11 — REGISTRY STATUS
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
       12 — CENTRAL JSON REGISTRY
       ========================================================= */

    function loadRegistry() {
        publicDocuments = [];
        latestPublicationSlots = [];
        renderLatest();
        renderArchive();
        renderCategoryCounts();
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
            latestPublicationSlots =
                Object.prototype.toString.call(data.registry.latest_publications) === "[object Array]" ?
                    data.registry.latest_publications.slice(0, 2) : [];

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

            var slotOne = getPinnedRecords(1);
            var slotTwo = getPinnedRecords(2);

            var slotWarnings = [];

            if (slotOne.length > 1) {
                slotWarnings.push("Slot 01 has duplicate assignments.");
            }

            if (slotTwo.length > 1) {
                slotWarnings.push("Slot 02 has duplicate assignments.");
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
                ) +
                (
                    slotWarnings.length ?
                        " " + slotWarnings.join(" ") :
                        ""
                ),
                slotWarnings.length > 0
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
       13 — REGISTRY REFRESH
       ========================================================= */

    function initializeRefresh() {
        var button = byId("refreshRegistry");

        if (button) {
            button.addEventListener("click", loadRegistry);
        }
    }

    /* =========================================================
       14 — APPLICATION INITIALIZATION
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

/* END — PI220-DOCUMENTS DOCUMENT CATALOGUE LOADER BUILD 001.5 */
