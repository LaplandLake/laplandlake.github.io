// Test page script. No outside connections of any kind.
(function () {
  var first = localStorage.getItem('firstOpened');
  if (!first) { first = new Date().toISOString(); localStorage.setItem('firstOpened', first); }
  document.getElementById('saved').textContent = first;
  fetch('content/data.json').then(function (r) { return r.json(); })
    .then(function (d) { document.getElementById('data').textContent = d.spot + ' / ' + d.build; })
    .catch(function () { document.getElementById('data').textContent = 'could not load'; });
  if ('serviceWorker' in navigator) {
    if (navigator.serviceWorker.controller) {
      navigator.serviceWorker.addEventListener('controllerchange', function () { location.reload(); }, { once: true });
    }
    navigator.serviceWorker.register('sw.js').then(function () {
      document.getElementById('sw').textContent = navigator.serviceWorker.controller ? 'in charge' : 'installed';
    }).catch(function () { document.getElementById('sw').textContent = 'failed'; });
  }
})();
