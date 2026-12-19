/* Lapland Lake skier comments, for laplandlake.com (or any page).
   Shows the guest comments Admin has approved in the guest app's review page, newest first.

   To use, put these two lines where the comments should appear:

     <div id="lapland-comments" data-limit="10"></div>
     <script src="https://laplandlake.github.io/lapland-lake-app/comments-widget.js" defer></script>

   data-limit = how many comments to show (default 10, at most 50).
   data-heading = optional heading shown above the comments, e.g. data-heading="Skier Comments".
   The whole box (heading included) stays hidden until there's at least one approved comment,
   and also if the comments can't load, so visitors never see an empty box or an error.
   Styling: everything has a "llc-" class name, so the website's own CSS can restyle it;
   the few built-in styles are light and inherit the page's fonts and colors.
   The raw data (for a custom design) is at FEED below, as JSON:
     { "comments": [ { "date": "2026-12-11", "name": "…", "hometown": "…", "comment": "…" } ] }
   Add &callback=yourFunction to the FEED address to get it as JSONP instead. */
(function () {
  var FEED = 'https://script.google.com/macros/s/AKfycbzuX-wCmbF9GcdLH42ac4WHLF7LtGk8skMvVVeD-VzdUuKTvmB_8E2wLnViOGlMOb2Cgw/exec?comments=1';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function niceDate(d) {
    var t = new Date(d + 'T12:00:00');
    return isNaN(t) ? '' : t.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }
  function addStyles() {
    if (document.getElementById('llc-styles')) return;
    var st = document.createElement('style');
    st.id = 'llc-styles';
    st.textContent =
      '.llc-list{list-style:none;margin:0;padding:0}' +
      '.llc-item{margin:0 0 1.2em;padding:0 0 1.2em;border-bottom:1px solid rgba(0,0,0,.12)}' +
      '.llc-item:last-child{border-bottom:0}' +
      '.llc-text{margin:0 0 .4em;white-space:pre-wrap}' +
      '.llc-who{margin:0;font-size:.92em;opacity:.8}';
    document.head.appendChild(st);
  }
  function render(box, list) {
    var limit = Math.min(Number(box.getAttribute('data-limit')) || 10, 50);
    if (!list.length) { box.hidden = true; box.style.display = 'none'; box.innerHTML = ''; return; }
    var heading = box.getAttribute('data-heading');
    box.hidden = false; box.style.display = '';
    box.innerHTML = (heading ? '<h2 class="llc-heading">' + esc(heading) + '</h2>' : '') + '<ul class="llc-list">' + list.slice(0, limit).map(function (c) {
      return '<li class="llc-item"><p class="llc-text">\u201c' + esc(c.comment) + '\u201d</p>' +
        '<p class="llc-who"><span class="llc-name">' + esc(c.name) + '</span>' +
        (c.hometown ? ', <span class="llc-town">' + esc(c.hometown) + '</span>' : '') +
        (c.date ? ' \u00b7 <span class="llc-date">' + esc(niceDate(c.date)) + '</span>' : '') + '</p></li>';
    }).join('') + '</ul>';
  }
  function start() {
    var box = document.getElementById('lapland-comments');
    if (!box) return;
    addStyles();
    box.hidden = true; box.style.display = 'none'; // shown only once there are comments
    fetch(FEED).then(function (r) { return r.json(); }).then(function (d) {
      render(box, (d && d.comments) || []);
    }).catch(function () {
      box.hidden = true; box.style.display = 'none'; // couldn't load: show nothing rather than an error
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
