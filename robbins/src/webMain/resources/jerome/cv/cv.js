(function () {
    var root = document.documentElement;
    var btnBoth = document.getElementById("btn-both");
    var btnFr = document.getElementById("btn-fr");
    var btnEn = document.getElementById("btn-en");
    var btnPrint = document.getElementById("btn-print");

    if (btnPrint) {
        btnPrint.addEventListener("click", function () {
            window.print();
        });
    }

    // Standalone single-language pages (e.g. /jerome/resume) only need the Print button above.
    if (!btnBoth && !btnFr && !btnEn) return;

    var titles = {
        both: "Jerome Robbins – Curriculum vitæ / Résumé (FR & EN)",
        fr: "Jerome Robbins – Curriculum vitæ | Développeur mobile",
        en: "Jerome Robbins – Résumé | Mobile Application Developer"
    };

    var printLabels = {
        both: "Print / PDF (2 p.)",
        fr: "Imprimer / PDF (1 p.)",
        en: "Print / PDF (1 p.)"
    };

    function applyView(view, pushUrl) {
        var normalized = (view === "fr" || view === "en") ? view : "both";
        root.setAttribute("data-view", normalized);
        root.setAttribute("lang", normalized === "en" ? "en" : "fr");
        document.title = titles[normalized];

        if (btnBoth) btnBoth.setAttribute("aria-pressed", normalized === "both" ? "true" : "false");
        if (btnFr) btnFr.setAttribute("aria-pressed", normalized === "fr" ? "true" : "false");
        if (btnEn) btnEn.setAttribute("aria-pressed", normalized === "en" ? "true" : "false");
        if (btnPrint) btnPrint.textContent = printLabels[normalized];

        if (pushUrl && window.history && window.history.replaceState) {
            try {
                var url = new URL(window.location.href);
                if (normalized === "both") {
                    url.searchParams.delete("lang");
                } else {
                    url.searchParams.set("lang", normalized);
                }
                window.history.replaceState(null, "", url.pathname + url.search + url.hash);
            } catch (_) {}
        }
    }

    var initial = "both";
    try {
        var params = new URLSearchParams(window.location.search);
        var queryLang = params.get("lang");
        if (queryLang === "fr" || queryLang === "en") {
            initial = queryLang;
        }
    } catch (_) {}

    applyView(initial, false);

    if (btnBoth) {
        btnBoth.addEventListener("click", function () {
            applyView("both", true);
        });
    }

    if (btnFr) {
        btnFr.addEventListener("click", function () {
            applyView("fr", true);
        });
    }

    if (btnEn) {
        btnEn.addEventListener("click", function () {
            applyView("en", true);
        });
    }
})();
