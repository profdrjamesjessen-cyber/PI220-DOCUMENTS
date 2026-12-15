
/*
 * PI220 / DOCUMENTS
 * INTEGRATED MARKDOWN DOCUMENT READER
 * BUILD 001.3 — FILE 03
 *
 * File:
 *   js/document-reader.js
 *
 * Purpose:
 *   Safely load and display approved public Markdown documents
 *   inside the PI220-DOCUMENTS application.
 *
 * Security:
 *   - Rechecks public registry eligibility.
 *   - Requires an HTTPS document URL.
 *   - Does not inject raw HTML.
 *   - Uses DOM creation and textContent for document content.
 *   - Restricts clickable links to HTTP and HTTPS.
 *   - Ignores embedded HTML as executable markup.
 *
 * Supported Markdown:
 *   - Headings
 *   - Paragraphs
 *   - Bold and italic text
 *   - Inline code
 *   - Links
 *   - Ordered and unordered lists
 *   - Blockquotes
 *   - Fenced code blocks
 *   - Horizontal rules
 *   - Basic tables
 *
 * No external libraries or dependencies.
 */

(function (window, document) {
    "use strict";

    var reader = {
        requestNumber: 0,
        currentRecord: null,
        initialized: false
    };

    /* =========================================================
       01 — ELEMENT ACCESS
       ========================================================= */

    function getElement(id) {
        return document.getElementById(id);
    }

    function setText(id, value) {
        var element = getElement(id);

        if (element) {
            element.textContent = value === null ||
                typeof value === "undefined" ? "" : String(value);
        }
    }

    function showElement(element) {
        if (element) {
            element.hidden = false;
        }
    }

    function hideElement(element) {
        if (element) {
            element.hidden = true;
        }
    }

    function clearContent() {
        var content = getElement("readerContent");

        if (content) {
            while (content.firstChild) {
                content.removeChild(content.firstChild);
            }
        }
    }

    /* =========================================================
       02 — PUBLIC DOCUMENT ELIGIBILITY
       ========================================================= */

    function isPublicDocument(record) {
        if (!record || typeof record !== "object") {
            return false;
        }

        if (!record.document_reference ||
            !record.title ||
            !record.document_category ||
            !record.workflow_status ||
            !record.publication_state ||
            !record.access_classification ||
            !record.storage_category ||
            !record.raw_url) {
            return false;
        }

        if (record.publication_state !== "PUBLISHED") {
            return false;
        }

        if (record.access_classification !== "PUBLIC") {
            return false;
        }

        if (record.workflow_status !== "APPROVED") {
            return false;
        }

        if (String(record.storage_category) === "008") {
            return false;
        }

        return true;
    }

    /* =========================================================
       03 — URL VALIDATION
       ========================================================= */

    function getSafeDocumentURL(value) {
        if (typeof value !== "string") {
            return null;
        }

        var trimmed = value.replace(/^\s+|\s+$/g, "");

        if (!trimmed) {
            return null;
        }

        /*
         * Document source URLs must use HTTPS.
         * Relative URLs and other protocols are rejected.
         */

        if (!/^https:\/\//i.test(trimmed)) {
            return null;
        }

        var anchor = document.createElement("a");
        anchor.href = trimmed;

        if (anchor.protocol !== "https:") {
            return null;
        }

        return anchor.href;
    }

    function getSafeLinkURL(value) {
        if (typeof value !== "string") {
            return null;
        }

        var trimmed = value.replace(/^\s+|\s+$/g, "");

        if (!trimmed) {
            return null;
        }

        /*
         * Only absolute HTTP and HTTPS links are accepted.
         * This blocks javascript:, data:, file: and other
         * potentially unsafe protocols.
         */

        if (!/^https?:\/\//i.test(trimmed)) {
            return null;
        }

        var anchor = document.createElement("a");
        anchor.href = trimmed;

        if (anchor.protocol !== "https:" &&
            anchor.protocol !== "http:") {
            return null;
        }

        return anchor.href;
    }

    /* =========================================================
       04 — READER DISPLAY
       ========================================================= */

    function openReaderView() {
        var archive = getElement("archiveWorkspace");
        var documentReader = getElement("documentReader");

        if (!archive || !documentReader) {
            return false;
        }

        hideElement(archive);
        showElement(documentReader);

        archive.setAttribute("aria-hidden", "true");
        documentReader.setAttribute("aria-hidden", "false");

        window.scrollTo(0, 0);

        return true;
    }

    function closeReaderView() {
        var archive = getElement("archiveWorkspace");
        var documentReader = getElement("documentReader");

        /*
         * Invalidate any outstanding request.
         */

        reader.requestNumber += 1;
        reader.currentRecord = null;

        if (documentReader) {
            hideElement(documentReader);
            documentReader.setAttribute("aria-hidden", "true");
        }

        if (archive) {
            showElement(archive);
            archive.setAttribute("aria-hidden", "false");
        }

        clearContent();

        setText("readerStatus", "");
        setText("readerTitle", "");
        setText("readerDescription", "");
        setText("readerReference", "");
        setText("readerCategory", "");
        setText("readerVersion", "");
        setText("readerDate", "");

        var sourceLink = getElement("readerSourceLink");

        if (sourceLink) {
            sourceLink.removeAttribute("href");
            hideElement(sourceLink);
        }

        window.scrollTo(0, 0);
    }

    /* =========================================================
       05 — READER METADATA
       ========================================================= */

    function displayMetadata(record) {
        setText("readerTitle", record.title);
        setText("readerDescription", record.description || "");

        setText(
            "readerReference",
            record.document_reference || ""
        );

        setText(
            "readerCategory",
            record.document_category || ""
        );

        setText(
            "readerVersion",
            record.version || record.document_version || ""
        );

        setText(
            "readerDate",
            record.published_at || ""
        );

        var sourceLink = getElement("readerSourceLink");
        var safeURL = getSafeDocumentURL(record.raw_url);

        if (sourceLink && safeURL) {
            sourceLink.href = safeURL;
            sourceLink.target = "_blank";
            sourceLink.rel = "noopener noreferrer";
            showElement(sourceLink);
        } else if (sourceLink) {
            sourceLink.removeAttribute("href");
            hideElement(sourceLink);
        }
    }

    /* =========================================================
       06 — DOM ELEMENT HELPERS
       ========================================================= */

    function createElement(tagName, className) {
        var element = document.createElement(tagName);

        if (className) {
            element.className = className;
        }

        return element;
    }

    function appendText(parent, value) {
        parent.appendChild(document.createTextNode(value));
    }

    function isSafeInlineURL(value) {
        return getSafeLinkURL(value) !== null;
    }

    /* =========================================================
       07 — INLINE MARKDOWN RENDERER
       ========================================================= */

    function renderInline(parent, source) {
        var pattern =
            /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*]+)\*|_([^_]+)_|`([^`]+)`/g;

        var position = 0;
        var match;

        while ((match = pattern.exec(source)) !== null) {
            if (match.index > position) {
                appendText(
                    parent,
                    source.substring(position, match.index)
                );
            }

            if (match[1] !== undefined) {
                var linkText = match[1];
                var linkURL = getSafeLinkURL(match[2]);

                if (linkURL) {
                    var link = createElement("a");

                    link.href = linkURL;
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";

                    appendText(link, linkText);
                    parent.appendChild(link);
                } else {
                    appendText(parent, linkText);
                }
            } else if (
                match[3] !== undefined ||
                match[4] !== undefined
            ) {
                var strong = createElement("strong");

                appendText(
                    strong,
                    match[3] !== undefined ? match[3] : match[4]
                );

                parent.appendChild(strong);
            } else if (
                match[5] !== undefined ||
                match[6] !== undefined
            ) {
                var emphasis = createElement("em");

                appendText(
                    emphasis,
                    match[5] !== undefined ? match[5] : match[6]
                );

                parent.appendChild(emphasis);
            } else if (match[7] !== undefined) {
                var inlineCode = createElement("code");

                appendText(inlineCode, match[7]);
                parent.appendChild(inlineCode);
            }

            position = pattern.lastIndex;
        }

        if (position < source.length) {
            appendText(parent, source.substring(position));
        }
    }

    /* =========================================================
       08 — MARKDOWN BLOCK HELPERS
       ========================================================= */

    function isBlank(line) {
        return /^\s*$/.test(line);
    }

    function isHeading(line) {
        return /^#{1,6}\s+/.test(line);
    }

    function isFence(line) {
        return /^\s*```/.test(line);
    }

    function isHorizontalRule(line) {
        return /^\s*(---+|\*\*\*+|___+)\s*$/.test(line);
    }

    function isUnorderedList(line) {
        return /^\s*[-*+]\s+/.test(line);
    }

    function isOrderedList(line) {
        return /^\s*\d+\.\s+/.test(line);
    }

    function isBlockquote(line) {
        return /^\s*>\s?/.test(line);
    }

    function isTableRow(line) {
        return /^\s*\|.*\|\s*$/.test(line);
    }

    function isTableSeparator(line) {
        return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
    }

    function isBlockStart(lines, index) {
        var line = lines[index];

        if (typeof line === "undefined") {
            return true;
        }

        return isBlank(line) ||
            isHeading(line) ||
            isFence(line) ||
            isHorizontalRule(line) ||
            isUnorderedList(line) ||
            isOrderedList(line) ||
            isBlockquote(line) ||
            (
                index + 1 < lines.length &&
                isTableRow(line) &&
                isTableSeparator(lines[index + 1])
            );
    }

    function parseTableCells(line) {
        var trimmed = line.replace(/^\s*\|/, "").replace(/\|\s*$/, "");

        return trimmed.split("|").map(function (cell) {
            return cell.replace(/^\s+|\s+$/g, "");
        });
    }

    /* =========================================================
       09 — BLOCK RENDERING
       ========================================================= */

    function renderMarkdown(markdown, container) {
        clearContent();

        var normalized = String(markdown)
            .replace(/\r\n/g, "\n")
            .replace(/\r/g, "\n");

        var lines = normalized.split("\n");
        var index = 0;

        while (index < lines.length) {
            var line = lines[index];

            if (isBlank(line)) {
                index += 1;
                continue;
            }

            /* Headings */

            if (isHeading(line)) {
                var headingMatch = line.match(/^(#{1,6})\s+(.*)$/);

                if (headingMatch) {
                    var headingLevel = headingMatch[1].length;
                    var heading = createElement("h" + headingLevel);

                    renderInline(heading, headingMatch[2]);
                    container.appendChild(heading);
                }

                index += 1;
                continue;
            }

            /* Fenced code blocks */

            if (isFence(line)) {
                index += 1;

                var codeLines = [];

                while (
                    index < lines.length &&
                    !isFence(lines[index])
                ) {
                    codeLines.push(lines[index]);
                    index += 1;
                }

                if (index < lines.length) {
                    index += 1;
                }

                var pre = createElement("pre");
                var code = createElement("code");

                appendText(code, codeLines.join("\n"));
                pre.appendChild(code);
                container.appendChild(pre);

                continue;
            }

            /* Horizontal rules */

            if (isHorizontalRule(line)) {
                container.appendChild(createElement("hr"));

                index += 1;
                continue;
            }

            /* Blockquotes */

            if (isBlockquote(line)) {
                var quote = createElement("blockquote");

                while (
                    index < lines.length &&
                    isBlockquote(lines[index])
                ) {
                    var quoteText = lines[index]
                        .replace(/^\s*>\s?/, "");

                    var quoteParagraph = createElement("p");

                    renderInline(quoteParagraph, quoteText);
                    quote.appendChild(quoteParagraph);

                    index += 1;
                }

                container.appendChild(quote);
                continue;
            }

            /* Unordered lists */

            if (isUnorderedList(line)) {
                var unordered = createElement("ul");

                while (
                    index < lines.length &&
                    isUnorderedList(lines[index])
                ) {
                    var unorderedText = lines[index]
                        .replace(/^\s*[-*+]\s+/, "");

                    var unorderedItem = createElement("li");

                    renderInline(unorderedItem, unorderedText);
                    unordered.appendChild(unorderedItem);

                    index += 1;
                }

                container.appendChild(unordered);
                continue;
            }

            /* Ordered lists */

            if (isOrderedList(line)) {
                var ordered = createElement("ol");

                while (
                    index < lines.length &&
                    isOrderedList(lines[index])
                ) {
                    var orderedText = lines[index]
                        .replace(/^\s*\d+\.\s+/, "");

                    var orderedItem = createElement("li");

                    renderInline(orderedItem, orderedText);
                    ordered.appendChild(orderedItem);

                    index += 1;
                }

                container.appendChild(ordered);
                continue;
            }

            /* Basic tables */

            if (
                index + 1 < lines.length &&
                isTableRow(line) &&
                isTableSeparator(lines[index + 1])
            ) {
                var table = createElement("table");
                var thead = createElement("thead");
                var tbody = createElement("tbody");

                var headerCells = parseTableCells(line);
                var headerRow = createElement("tr");

                headerCells.forEach(function (cellText) {
                    var th = createElement("th");

                    renderInline(th, cellText);
                    headerRow.appendChild(th);
                });

                thead.appendChild(headerRow);

                index += 2;

                while (
                    index < lines.length &&
                    isTableRow(lines[index])
                ) {
                    var rowCells = parseTableCells(lines[index]);
                    var row = createElement("tr");

                    rowCells.forEach(function (cellText) {
                        var td = createElement("td");

                        renderInline(td, cellText);
                        row.appendChild(td);
                    });

                    tbody.appendChild(row);
                    index += 1;
                }

                table.appendChild(thead);
                table.appendChild(tbody);
                container.appendChild(table);

                continue;
            }

            /* Paragraphs */

            var paragraphLines = [];

            while (
                index < lines.length &&
                !isBlockStart(lines, index)
            ) {
                paragraphLines.push(lines[index]);
                index += 1;
            }

            /*
             * A line that begins a block is handled by the next
             * loop iteration. This fallback prevents a stalled
             * parser if an unsupported line is encountered.
             */

            if (paragraphLines.length === 0) {
                paragraphLines.push(lines[index]);
                index += 1;
            }

            var paragraph = createElement("p");

            renderInline(
                paragraph,
                paragraphLines.join(" ")
            );

            container.appendChild(paragraph);
        }
    }

    /* =========================================================
       10 — DOCUMENT DOWNLOAD
       ========================================================= */

    function loadDocument(record, requestNumber) {
        var url = getSafeDocumentURL(record.raw_url);

        if (!url) {
            setText(
                "readerStatus",
                "ERROR: The document source URL is invalid or not HTTPS."
            );

            return;
        }

        setText("readerStatus", "Loading document...");
        clearContent();

        var xhr = new XMLHttpRequest();

        xhr.open("GET", url, true);
        xhr.timeout = 20000;

        xhr.onreadystatechange = function () {
            if (xhr.readyState !== 4) {
                return;
            }

            /*
             * Ignore responses belonging to an older request.
             */

            if (requestNumber !== reader.requestNumber) {
                return;
            }

            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    renderMarkdown(xhr.responseText, getElement("readerContent"));

                    setText("readerStatus", "Document loaded.");
                } catch (error) {
                    clearContent();

                    setText(
                        "readerStatus",
                        "ERROR: The document could not be rendered."
                    );
                }
            } else {
                clearContent();

                setText(
                    "readerStatus",
                    "ERROR: The document could not be retrieved. HTTP " +
                    xhr.status + "."
                );
            }
        };

        xhr.onerror = function () {
            if (requestNumber !== reader.requestNumber) {
                return;
            }

            clearContent();

            setText(
                "readerStatus",
                "ERROR: A network error prevented the document from loading."
            );
        };

        xhr.ontimeout = function () {
            if (requestNumber !== reader.requestNumber) {
                return;
            }

            clearContent();

            setText(
                "readerStatus",
                "ERROR: The document request timed out."
            );
        };

        try {
            xhr.send();
        } catch (error) {
            if (requestNumber === reader.requestNumber) {
                clearContent();

                setText(
                    "readerStatus",
                    "ERROR: The document request could not be started."
                );
            }
        }
    }

    /* =========================================================
       11 — OPEN DOCUMENT
       ========================================================= */

    function open(record) {
        if (!isPublicDocument(record)) {
            return false;
        }

        if (!getSafeDocumentURL(record.raw_url)) {
            return false;
        }

        var content = getElement("readerContent");

        if (!content ||
            !getElement("documentReader") ||
            !getElement("archiveWorkspace")) {
            return false;
        }

        reader.currentRecord = record;
        reader.requestNumber += 1;

        var requestNumber = reader.requestNumber;

        if (!openReaderView()) {
            return false;
        }

        displayMetadata(record);

        loadDocument(record, requestNumber);

        return true;
    }

    /* =========================================================
       12 — READER NAVIGATION
       ========================================================= */

    function initialize() {
        if (reader.initialized) {
            return;
        }

        var backButton = getElement("readerBack");
        var backBottomButton = getElement("readerBackBottom");

        if (backButton) {
            backButton.addEventListener("click", function (event) {
                event.preventDefault();
                closeReaderView();
            });
        }

        if (backBottomButton) {
            backBottomButton.addEventListener("click", function (event) {
                event.preventDefault();
                closeReaderView();
            });
        }

        reader.initialized = true;
    }

    /* =========================================================
       13 — PUBLIC API
       ========================================================= */

    window.PI220DocumentReader = {
        open: open,
        close: closeReaderView,
        initialize: initialize
    };

    /* =========================================================
       14 — INITIALIZATION
       ========================================================= */

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }

}(window, document));

/*
 * END — PI220 DOCUMENTS BUILD 001.3
 * FILE 03 — document-reader.js
 */
