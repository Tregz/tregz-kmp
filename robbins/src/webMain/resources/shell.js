// Loading guard for the Compose canvas: reports a failed or stalled bundle instead of spinning
// forever, and removes the spinner once the app has drawn its canvas.
(function () {
  var spinner = document.querySelector('.spinner');
  if (!spinner) return;
  var done = false;
  var french = (document.documentElement.getAttribute('lang') || '').indexOf('fr') === 0;

  function fail() {
    if (done) return;
    done = true;
    clearInterval(poll);
    spinner.style.display = 'none';
    var box = document.createElement('p');
    box.className = 'load-error';
    box.setAttribute('role', 'alert');
    box.textContent = french
      ? 'Le chargement de la page a échoué. '
      : 'The page failed to load. ';
    var link = document.createElement('a');
    link.href = '';
    link.textContent = french ? 'Recharger' : 'Reload';
    link.addEventListener('click', function (event) {
      event.preventDefault();
      location.reload();
    });
    box.appendChild(link);
    document.body.appendChild(box);
  }

  // Resource errors do not bubble, so listen during the capture phase.
  window.addEventListener('error', function (event) {
    var target = event.target;
    if (target && target.tagName === 'SCRIPT' && /robbins\.js/.test(target.src || '')) fail();
  }, true);

  // Compose mounts its canvas in a closed shadow root and replaces the body content,
  // so a spinner that has left the document also means the app has drawn.
  var poll = setInterval(function () {
    if (document.querySelector('canvas') || !document.body.contains(spinner)) {
      done = true;
      clearInterval(poll);
      spinner.parentNode && spinner.parentNode.removeChild(spinner);
    }
  }, 250);

  setTimeout(fail, 30000);
})();
