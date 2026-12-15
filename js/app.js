/* =========================================================
   PI220 DOCUMENTS — GENERAL APPLICATION ENGINE
   BUILD 001.2

   Responsibilities:
   - Local date display
   - Navigation active-state management
   - Direct-link and browser-history navigation

   Document loading, rendering and search are handled by
   js/documents.js. HTML contains structure; CSS presentation.
   ========================================================= */
(function () {
    "use strict";

    function initializeLocalDate() {
        var dateElement = document.getElementById("localDate");
        if (dateElement) {
            dateElement.textContent = new Date().toLocaleDateString();
        }
    }

    function updateNavigationState() {
        var navItems = document.querySelectorAll(".nav-item");
        var currentHash = window.location.hash || "#overview";
        var i;
        for (i = 0; i < navItems.length; i++) {
            if (navItems[i].getAttribute("href") === currentHash) {
                navItems[i].classList.add("active");
            } else {
                navItems[i].classList.remove("active");
            }
        }
    }

    function initializeNavigation() {
        if (!document.querySelectorAll(".nav-item").length) {
            return;
        }
        window.addEventListener("hashchange", updateNavigationState);
        updateNavigationState();
    }

    function initializeCategoryLinks() {
        var links = document.querySelectorAll(".category-jump");
        var i;
        for (i = 0; i < links.length; i++) {
            links[i].addEventListener("click", function () {
                var category = this.getAttribute("data-category");
                var filter = document.getElementById("categoryFilter");
                if (filter && category) {
                    filter.value = category;
                    var event;
                    if (typeof Event === "function") {
                        event = new Event("change", { bubbles: true });
                    } else {
                        event = document.createEvent("HTMLEvents");
                        event.initEvent("change", true, false);
                    }
                    filter.dispatchEvent(event);
                }
            });
        }
    }

    function initialize() {
        initializeLocalDate();
        initializeNavigation();
        initializeCategoryLinks();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }
}());

/* END — PI220 DOCUMENTS GENERAL APPLICATION ENGINE BUILD 001.2 */
