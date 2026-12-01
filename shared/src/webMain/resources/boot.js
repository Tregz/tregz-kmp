// Loads the app bundle and replaces the endless spinner with a message if it fails or never draws.
// Kept as a file (not inline) so it keeps working under an enforced Content-Security-Policy.
(function () {
    var shown = false;

    // Compose mounts its canvas in a closed shadow root and replaces the body content,
    // so a spinner that has left the document means the app has drawn.
    function drawn() {
        var spinner = document.querySelector('.spinner');
        return !spinner || !document.body.contains(spinner);
    }

    function fail() {
        if (shown || drawn()) return;
        shown = true;
        document.querySelector('.spinner').style.display = 'none';
        var error = document.getElementById('load-error');
        if (error) error.removeAttribute('hidden');
    }

    var bundle = document.createElement('script');
    bundle.src = 'shared.js?v=20261125-2'; // keep in step with the preload in index.html
    bundle.async = false;
    bundle.onerror = fail;
    document.body.appendChild(bundle);

    window.setTimeout(fail, 30000);
})();
