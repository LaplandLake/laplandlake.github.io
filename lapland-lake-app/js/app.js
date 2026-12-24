/* Lapland Lake guest app.
   Each screen is a function below. Screens are listed in SCREENS, which
   drives both the home screen buttons and navigation, so adding a future
   feature (nature guide, mini-game) is one new entry plus one new function. */

const ICONS = {
  ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
  snow:   '<path stroke-width="1.6" d="M12 12L12 2M12 7.4L10.01 5.73M12 7.4L13.99 5.73M12 4.4L10.7 3.31M12 4.4L13.3 3.31M12 12L3.34 7M8.02 9.7L5.57 10.59M8.02 9.7L7.56 7.14M5.42 8.2L3.82 8.78M5.42 8.2L5.12 6.53M12 12L3.34 17M8.02 14.3L7.56 16.86M8.02 14.3L5.57 13.41M5.42 15.8L5.12 17.47M5.42 15.8L3.82 15.22M12 12L12 22M12 16.6L13.99 18.27M12 16.6L10.01 18.27M12 19.6L13.3 20.69M12 19.6L10.7 20.69M12 12L20.66 17M15.98 14.3L18.43 13.41M15.98 14.3L16.44 16.86M18.58 15.8L20.18 15.22M18.58 15.8L18.88 17.47M12 12L20.66 7M15.98 9.7L16.44 7.14M15.98 9.7L18.43 10.59M18.58 8.2L18.88 6.53M18.58 8.2L20.18 8.78"/>',
  map:    '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  soup:   '<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c0-1.5 1-1.5 1-3M12 7c0-1.5 1-1.5 1-3M16 7c0-1.5 1-1.5 1-3"/>',
  lodge:  '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  chev:   '<path d="M9 5l7 7-7 7"/>',
  ext:    '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  pine:   '<path d="M12 3l5 7h-3l4 6H6l4-6H7z"/><path d="M12 16v5"/>',
  plus:   '<path d="M12 5v14M5 12h14"/>',
  tube:   '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/>',
  alert:  '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
  arrow:  '<path d="M12 20V5M6 11l6-6 6 6"/>',
  close:  '<path d="M6 6l12 12M18 6L6 18"/>',
  skier:  '<circle cx="14" cy="4" r="2"/><path d="M8 21l3-7 3 2 1 5M11 14l1-5 4 3 3-1M12 9l-4 1-2 3M3 21l18-3"/>',
  flip:   '<path d="M4 9a8 8 0 0 1 14.5-3.5L20 7M20 3v4h-4M20 15a8 8 0 0 1-14.5 3.5L4 17M4 21v-4h4"/>',
  photos: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  camera: '<path d="M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/>',
  addapp: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10 18.5h4M12 7v6M9 10h6"/>',
  qr:     '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4"/>',
  bed:    '<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>',
};
const svg = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

const SCREENS = [
  { path: 'trails',  title: 'Trail Conditions',  sub: 'Grooming report, km open & more',                   icon: 'snow',   render: renderConditions },
  { path: 'tickets', title: 'Trail Passes & Rentals', sub: 'Trail passes, equipment rentals, lessons, season passes', icon: 'ticket', render: renderTickets },
  { path: 'lessons', title: 'Lessons',           sub: 'Book a lesson with our certified instructors', icon: 'skier',  render: renderLessons },
  { path: 'map',     title: 'Trail Maps',        sub: 'Trail map & open trails',                              icon: 'map',    render: renderTrailMap },
  { path: 'menu',    title: 'Upstairs Café',     sub: "Today's soup, food & drinks menu",                     icon: 'soup',   render: renderMenu },
  { path: 'stay',    title: 'Lodge With Us',     sub: 'Our cabins, studios & farmhouse',                       icon: 'bed',    render: renderLodging },
  { path: 'photos',  title: 'Guest Photos',      sub: 'Share your Lapland Lake adventures',                 icon: 'camera', render: renderPhotos },
];

// Pages reached by a link, not a Home button
const PAGES = [
  { path: 'privacy', title: 'Privacy', render: renderPrivacy },
];

/* ---------- Helpers ---------- */

// Loads one of the editable files in /content. Always asks for a fresh copy;
// if the phone is offline, the saved copy from the last visit is used instead.
async function loadContent(file) {
  try {
    const res = await fetch(`content/${file}`, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`Could not load ${file}`);
    const data = await res.json();
    freshData[file] = { data, at: Date.now() };
    return data;
  } catch (err) {
    // Server error or a broken file: use the last good copy saved on the phone, if there is one
    const saved = await caches.match(`content/${file}`, { ignoreSearch: true }).catch(() => null);
    if (saved) return saved.json();
    throw err;
  }
}
const freshData = {};

// For content that rarely changes (prices, lodging, photos, settings): show the copy saved
// on the phone right away, and quietly fetch a fresh one for next time. No "Loading…" wait.
// If the fresh copy turns out to be different, the screen quietly redraws with it.
async function loadSaved(file) {
  const recent = freshData[file];
  if (recent && Date.now() - recent.at < 10 * 60000) return recent.data; // fetched in the last 10 minutes
  try {
    const hit = await caches.match(`content/${file}`, { ignoreSearch: true });
    if (hit) {
      const saved = await hit.json();
      const screenNow = currentHash;
      loadContent(file).then((fresh) => {
        if (JSON.stringify(fresh) !== JSON.stringify(saved) && location.hash === screenNow) refreshScreen();
      }).catch(() => {});
      return saved;
    }
  } catch {}
  return loadContent(file);
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function formatDate(value) {
  const d = new Date(value.length === 10 ? value + 'T12:00:00' : value);
  if (isNaN(d)) return esc(value);
  return d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
}

function formatDateTime(value) {
  const d = new Date(value);
  if (isNaN(d)) return esc(value);
  return d.toLocaleString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

const loading = '<p class="meta">Loading…</p>';
const errorCard = (what) => `<div class="notice">Sorry, we couldn't load ${what} right now. Please check your connection and try again.</div>`;

/* ---------- Screens ---------- */

function renderHome(view) {
  view.innerHTML = `
    <section class="welcome">
      <h1>Welcome to Lapland Lake</h1>
      <p>Cross-Country Ski Area &amp; Lodging</p>
    </section>
    <nav class="tiles" aria-label="Main menu">
      ${SCREENS.map((s) => `
        <a class="tile${s.primary ? ' primary' : ''}" href="#/${s.path}">
          <span class="icon">${svg(s.icon)}</span>
          <span>${esc(s.title)}<small>${esc(s.sub)}</small></span>
          ${svg('chev', 'chev')}
        </a>`).join('')}
    </nav>
    <footer class="home-footer">
      <div class="footer-row">
        <a href="https://laplandlake.com/" target="_blank" rel="noopener">laplandlake.com</a>
        <span aria-hidden="true">·</span>
        <a href="tel:+15188634974">518-863-4974</a>
      </div>
      <div class="footer-row">
        <a href="mailto:vacation@laplandlake.com">vacation@laplandlake.com</a>
      </div>
      <div class="footer-row">
        <a href="https://www.google.com/maps/search/?api=1&amp;query=Lapland+Lake+Nordic+Vacation+Center,+139+Lapland+Lake+Road,+Northville,+NY+12134" target="_blank" rel="noopener" class="footer-address">139 Lapland Lake Road<br>Northville, NY 12134</a>
      </div>
      <div class="footer-row">
        <a href="https://www.facebook.com/laplandlake" target="_blank" rel="noopener">Facebook</a>
        <span aria-hidden="true">·</span>
        <a href="https://www.instagram.com/laplandlake" target="_blank" rel="noopener">Instagram</a>
        <span aria-hidden="true">·</span>
        <a href="#/privacy">Privacy</a>
      </div>
    </footer>
    ${installButton()}
    <button type="button" class="install-btn share-app-btn">${svg('qr')} Share this app</button>
    ${samsungTip()}`;
  view.querySelector('.tip-close')?.addEventListener('click', (e) => {
    try { localStorage.setItem('hideSamsungTip', '1'); } catch {}
    e.target.closest('.tip').remove();
  });
  setUpInstall(view);
  view.querySelector('.share-app-btn').addEventListener('click', showShareCode);
}

// Overlays (photo viewer, share dialog) register their close function here, so leaving
// the screen any way (Back, Home, Escape, Close) always cleans them up completely.
const openOverlays = new Set();
function trapFocus(box, e) {
  if (e.key !== 'Tab') return;
  const stops = [...box.querySelectorAll('button, a[href]')].filter((el) => el.offsetParent !== null);
  if (!stops.length) return;
  const at = stops.indexOf(document.activeElement);
  e.preventDefault();
  stops[(at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length].focus();
}

// "Share this app": a big QR code someone nearby can scan with their camera,
// plus a button to text or email the link.
const APP_URL = 'https://laplandlake.github.io/lapland-lake-app/';
function showShareCode() {
  const box = document.createElement('div');
  box.className = 'lightbox share-box';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Share this app');
  box.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="Close">${svg('close')}</button>
    <div class="share-card">
      <h2>Share this app</h2>
      <p>Point your phone's camera here.</p>
      <img src="images/share-qr.svg" alt="QR code for the Lapland Lake app" width="260" height="260">
      ${navigator.share ? '<button type="button" class="btn send-link">Send the link</button>' : `<p class="meta">${APP_URL}</p>`}
    </div>`;
  const opener = document.activeElement;
  const close = ({ restoreFocus = true } = {}) => {
    box.remove(); document.removeEventListener('keydown', onKey); openOverlays.delete(close);
    if (restoreFocus && opener?.isConnected) opener.focus();
  };
  const onKey = (e) => { if (e.key === 'Escape') close(); else trapFocus(box, e); };
  document.addEventListener('keydown', onKey);
  openOverlays.add(close);
  box.addEventListener('click', (e) => {
    if (e.target.closest('.send-link')) {
      navigator.share({ title: 'Lapland Lake', text: 'The Lapland Lake app', url: APP_URL + '?from=share' }).catch(() => {});
      return;
    }
    if (e.target === box || e.target.closest('.lightbox-close')) close();
  });
  document.body.append(box);
  box.querySelector('.lightbox-close').focus();
}

/* ---------- "Add this app to your phone" ---------- */

// Chrome on Android can install the app with one tap; it hands us the install prompt here.
let installPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installPrompt = e; });

const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

// Only on phones and tablets, and only until the app is on the home screen.
function installButton() {
  if (isInstalled() || !matchMedia('(pointer: coarse)').matches) return '';
  return `
    <button type="button" class="install-btn">${svg('addapp')} Add this app to your phone</button>
    <div class="card install-help" hidden></div>`;
}

function installSteps() {
  const ua = navigator.userAgent;
  const iPad = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  const apple = /iPhone|iPad|iPod/.test(ua) || iPad;
  // Opened inside Facebook, Instagram, the Google app, etc.: their built-in browsers can't add apps
  // On iPhone, real Safari (and Chrome/Firefox/Edge) say "Safari/" in their name; built-in
  // browsers inside other apps, such as Gmail's, leave it out.
  const appleInApp = apple && !/Safari\//.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
  if (appleInApp || /FBAN|FBAV|FB_IAB|Instagram|GSA\/|Line\/|Snapchat|LinkedInApp|Pinterest|Twitter|GmailiOS/.test(ua)) {
    return `<p><b>Open this page in ${apple ? 'Safari' : 'Chrome'} first.</b> You're viewing it inside another app, which can't add apps to your home screen.</p>
      <p>Tap the <b>⋯</b> or <b>⋮</b> menu in the corner and choose <b>Open in ${apple ? 'Safari' : 'Chrome'}</b> (or <b>Open in browser</b>), then tap <b>Add this app to your phone</b> again.</p>`;
  }
  if (/iPhone|iPad|iPod/.test(ua) || iPad) {
    if (/CriOS|FxiOS|EdgiOS/.test(ua)) {
      return `<p>On iPhone, apps are added from <b>Safari</b>. Copy this page's address, open it in Safari, then follow the steps there.</p>`;
    }
    // Small drawings of the buttons to look for (same shapes as Safari's, drawn simply)
    const pic = (path) => `<span class="key key-pic"><svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg></span>`;
    const share = pic('<path d="M12 3v12M8 7l4-4 4 4"/><path d="M7 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-1"/>');
    const menu = pic('<path d="M5 7h14M7 12h10M9 17h6"/>');
    const more = pic('<circle cx="12" cy="12" r="9"/><path d="M8 10.5l4 4 4-4"/>');
    const add = pic('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8.5v7M8.5 12h7"/>');
    return `<ol>
      <li>In Safari, tap the <b>Share</b> <span class="nowrap">button ${share}.</span> On newer iPhones, first tap the <span class="nowrap">${menu} icon</span> at the left of the address bar, then tap <b>Share</b>.</li>
      <li>Tap <span class="nowrap"><b>View More</b> ${more}</span> if you see it, then tap <span class="nowrap"><b>Add to Home Screen</b> ${add}.</span></li>
      <li>Tap <b>Add</b>.</li></ol>`;
  }
  if (/SamsungBrowser/.test(ua)) {
    return `<p>On Samsung phones, please add the app from the <b>Chrome</b> browser. Samsung Internet can show a false security warning.</p>
      <ol><li>Open this page in <b>Chrome</b>.</li>
      <li>Tap the <b>⋮</b> menu at the top right.</li>
      <li>Tap <b>Add to home screen</b>, then <b>Install</b>.</li></ol>`;
  }
  return `<ol>
    <li>Tap the <b>⋮</b> menu at the top right.</li>
    <li>Tap <b>Add to home screen</b> or <b>Install app</b>.</li>
    <li>Tap <b>Install</b>.</li></ol>`;
}

function setUpInstall(view) {
  const button = view.querySelector('.install-btn:not(.share-app-btn)');
  const help = view.querySelector('.install-help');
  if (!button) return;
  button.addEventListener('click', async () => {
    if (installPrompt) {
      installPrompt.prompt();
      const { outcome } = await installPrompt.userChoice;
      installPrompt = null;
      if (outcome === 'accepted') { button.remove(); help.remove(); return; }
    }
    help.innerHTML = `<strong>Add Lapland Lake to your home screen</strong>${installSteps()}
      <p class="meta">Then open it from the Lapland Lake icon, just like any other app.</p>`;
    help.hidden = !help.hidden;
    if (!help.hidden) help.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

// Samsung Internet packages home-screen apps in a way Google Play Protect flags as unsafe,
// so Samsung Internet users get a tip to add the app from Chrome instead.
function samsungTip() {
  const isSamsungBrowser = /SamsungBrowser/i.test(navigator.userAgent);
  const isInstalled = matchMedia('(display-mode: standalone)').matches;
  let hidden = false;
  try { hidden = localStorage.getItem('hideSamsungTip') === '1'; } catch {}
  if (!isSamsungBrowser || isInstalled || hidden) return '';
  const here = location.href.split('#')[0].replace(/^https?:\/\//, '');
  const openInChrome = `intent://${here}#Intent;scheme=https;package=com.android.chrome;end`;
  return `
    <aside class="tip card">
      <button type="button" class="tip-close" aria-label="Hide this tip">${svg('close')}</button>
      <strong>Adding this app to your home screen?</strong>
      <p>On Samsung phones, please add it from the Chrome browser. Samsung Internet can show a false security warning.</p>
      <a class="btn btn-secondary" href="${esc(openInChrome)}">Open in Chrome</a>
      <p class="meta">Then tap the ⋮ menu and choose <b>Add to home screen</b>.</p>
    </aside>`;
}

// A price list card (same look as the café menu).
// When an item has several prices with matching labels ("$28 · $22 · $18" and
// "Adult · Youth · Junior"), each label sits right under its own price.
// A price, or two prices with a dot between ("Cup $5.50 · Bowl $7.00"). Two prices also get a
// one-per-line copy, shown instead (never both) only when very big text won't fit (see styles.css).
const priceHtml = (price) => {
  const parts = String(price).split(' · ');
  if (parts.length < 2) return `<div class="price">${esc(price)}</div>`;
  return `<div class="price multi"><span class="one-line">${esc(price)}</span><span class="stacked">${parts.map((pt) => `<span>${esc(pt)}</span>`).join('')}</span></div>`;
};

const priceCard = (items) => `
  <div class="card">
    ${items.map((it) => {
      const prices = String(it.price || '').split(' · ');
      const labels = String(it.note || '').split(' · ');
      const paired = prices.length > 1 && prices.length === labels.length;
      return `
      <div class="menu-item">
        <div>
          <div class="name">${esc(it.name)}</div>
          ${it.note && !paired ? `<div class="desc">${esc(it.note)}</div>` : ''}
        </div>
        ${paired
          ? `<div class="price-grid">${prices.map((pr, i) => `<div><div class="price">${esc(pr)}</div><div class="desc">${esc(labels[i])}</div></div>`).join('')}</div>`
          : priceHtml(it.price)}
      </div>`;
    }).join('')}
  </div>`;

// Ticket and lesson prices live in content/prices.json (copied from the website each season)
const loadPrices = () => loadSaved('prices.json').catch(() => null);

async function renderTickets(view) {
  view.innerHTML = `<h1>Trail Passes &amp; Rentals</h1>${loading}`;
  try {
    const [settings, prices] = await Promise.all([loadSaved('settings.json'), loadPrices()]);
    view.innerHTML = `
      <h1>Trail Passes &amp; Rentals</h1>
      <p>Buy trail passes, equipment rentals, lessons, and season passes online. You'll go to our secure booking page.</p>
      <a class="btn" href="${esc(settings.fareharborUrl)}" target="_blank" rel="noopener">
        Buy Now ${svg('ext')}
      </a>
      <p class="meta" style="margin-top:12px">Booking and payment are handled by FareHarbor.</p>
      ${prices?.trailHours ? `<p class="hours-line"><strong>Trail hours:</strong> ${esc(prices.trailHours)}</p>
      <p class="hours-check">Always check the <a href="#/trails">Trail Conditions</a> report for hours and to see if we're open.</p>` : ''}
      ${prices ? `
        <section class="menu-section">
          <h2>Trail Passes <span class="section-note">${esc(prices.season)} · full day</span></h2>
          ${priceCard(prices.dayPasses)}
        </section>
        ${prices.seasonPassNote ? `<p class="price-note">${esc(prices.seasonPassNote)}</p>` : ''}
        <section class="menu-section">
          <h2>Day Rentals <span class="section-note">price per day</span></h2>
          ${prices.rentalIntro ? `<p class="rental-intro">${esc(prices.rentalIntro)}</p>` : ''}
          ${prices.rentalAges ? `<p class="meta rental-ages">${esc(prices.rentalAges)}</p>` : ''}
          ${priceCard(prices.rentals)}
        </section>
        ${prices.rentalSwitchNote ? `<p class="price-note">${esc(prices.rentalSwitchNote)}</p>` : ''}
        ${prices.rentalNote ? `<p class="meta">${esc(prices.rentalNote)}</p>` : ''}
        ${prices.goodToKnow ? `<p class="meta good-to-know">* <strong>Good to know:</strong> ${esc(prices.goodToKnow)}</p>` : ''}` : ''}`;
  } catch {
    view.innerHTML = `<h1>Trail Passes &amp; Rentals</h1>${errorCard('the booking link')}`;
  }
}

// A note from the website, with its links (e.g. "Download form here") turned back into links.
function noteHtml(note) {
  let html = esc(note.text);
  for (const link of note.links || []) {
    const word = esc(link.text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    html = html.replace(new RegExp(`\\b${word}\\b`),
      `<a href="${esc(link.href)}" target="_blank" rel="noopener">${esc(link.text)}</a>`);
  }
  return html;
}

function renderPrivacy(view) {
  view.innerHTML = `
    <h1>Privacy</h1>
    <div class="card privacy">
      <h2>What we collect</h2>
      <p>You can use the Lapland Lake app without creating an account. We don't ask for your email address or track your location.</p>
      <h3>Guest Photos</h3>
      <p>If you choose to share a photo, we receive the photo and any name or social media handle you choose to provide.</p>
      <h3>Skier Comments</h3>
      <p>If you choose to leave a comment, we receive your comment, name and optional hometown. Once approved, these appear in the app and may also appear on our website.</p>
      <h3>App Usage</h3>
      <p>We use a randomly generated number to help us understand how people use the app and improve it.</p>
      <h2>What we do with it</h2>
      <p>Photos go to a private Lapland Lake folder. Our staff look at every photo. Approved photos may appear in the app, on our website, in our emails, and on our Instagram, Facebook and Threads, with your credit if you gave one. Photos we don't use are deleted.</p>
      <h2>On your phone</h2>
      <p>The app saves its pages on your phone so it works without cell service. It also remembers your credit name so you don't have to type it again. These stay on your phone.</p>
      <h2>Other websites</h2>
      <p>Trail passes and lessons are booked through FareHarbor, lodging through RezStream, and the live trail map comes from Trailforks. Each has its own privacy policy.</p>
      <h2>Questions or removal</h2>
      <p>To have a photo taken down, call <a href="tel:+15188634974">518-863-4974</a> or email <a href="mailto:todd@laplandlake.com">todd@laplandlake.com</a>.</p>
    </div>`;
}

// A program with a "lastDay" (like "2027-01-09") in prices.json shows through the end of that day,
// Lapland (Eastern) time, and then drops off on its own. Without one it always shows.
const programShows = (pr) => !pr.lastDay
  || new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date()) <= pr.lastDay;

async function renderLessons(view) {
  view.innerHTML = `<h1>Lessons</h1>${loading}`;
  try {
    const [settings, prices] = await Promise.all([loadSaved('settings.json'), loadPrices()]);
    view.innerHTML = `
      <h1>Lessons</h1>
      <p><strong>Lessons don’t include a trail pass or rental equipment.</strong> To take a lesson, you’ll need a trail pass for the day. Season pass holders and lodging guests are already covered. If you don’t have one, <a href="#/tickets">buy a trail pass</a> too.</p>
      <a class="btn" href="${esc(settings.lessonsUrl || settings.fareharborUrl)}" target="_blank" rel="noopener">
        Book a Lesson ${svg('ext')}
      </a>
      <p class="book-ahead">See open times and book online. Lessons often fill up, especially on weekends.</p>
      <p class="meta">Booking and payment are handled by FareHarbor.</p>
      ${prices?.lessons ? `
        <section class="menu-section">
          <h2>Lesson Prices <span class="section-note">${esc(prices.season)}</span></h2>
          ${priceCard([
            { name: 'First person', price: prices.lessons.first },
            { name: 'Each additional person', note: 'Same lesson, up to 6', price: prices.lessons.additional },
          ])}
          <p class="meta">${esc(prices.lessons.text)}</p>
        </section>` : ''}
      ${prices?.programs?.some(programShows) ? `
        <section class="menu-section">
          <h2>Kids &amp; Clinics</h2>
          ${prices.programs.filter(programShows).map((pr) => `
            <div class="card program">
              <div class="menu-item">
                <div class="name">${esc(pr.name)}</div>
                <div class="price">${esc(pr.price)}</div>
              </div>
              <ul class="program-facts">${pr.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
              <a class="btn btn-secondary program-btn" href="${esc(pr.url)}" target="_blank" rel="noopener">${esc(pr.button || 'Book')} ${svg('ext')}</a>
            </div>`).join('')}
        </section>` : ''}`;
  } catch {
    view.innerHTML = `<h1>Lessons</h1>${errorCard('the booking link')}`;
  }
}

async function renderLodging(view) {
  view.innerHTML = `<h1>Lodge With Us</h1>${loading}`;
  try {
    const [settings, lodging] = await Promise.all([loadSaved('settings.json'), loadSaved('lodging.json').catch(() => null)]);
    view.innerHTML = `
      <h1>Lodge With Us</h1>
      <p>Stay with us in winter, summer or fall.</p>
      <a class="btn" href="${esc(settings.lodgingUrl)}" target="_blank" rel="noopener">
        Book Lodging ${svg('ext')}
      </a>
      <p class="tip-line"><strong>Tip:</strong> The booking calendar is much easier to see on a computer screen.</p>
      <p class="meta">Reservations are handled by RezStream.</p>
      <p class="hours-line"><strong>Check-out time:</strong> 11am</p>
      ${lodging ? `
        ${lodging.included?.length ? `
          <h2 class="lodging-title">What comes with a stay</h2>
          ${lodging.included.map((g) => `
            <section class="menu-section">
              <h2>${esc(g.title)}</h2>
              <div class="card"><ul class="included-list">${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>
            </section>`).join('')}` : ''}
        ${lodging.photos?.length ? `
          <div class="lodging-photos">${lodging.photos.map((ph) => `
            <figure><img src="${esc(ph.src)}" alt="${esc(ph.caption || 'Lapland Lake lodging')}" loading="lazy">${ph.caption ? `<figcaption>${esc(ph.caption)}</figcaption>` : ''}</figure>`).join('')}
          </div>` : ''}
        <h2 class="lodging-title">Our Lodging</h2>
        ${lodging.groups.map((g) => `
          <section class="menu-section">
            <h2>${esc(g.title)}${g.note ? ` <span class="section-note">${esc(g.note)}</span>` : ''}</h2>
            ${priceCard(g.units.map((u) => ({ name: u.name, note: u.note, price: '' })))}
          </section>`).join('')}` : ''}`;
  } catch {
    view.innerHTML = `<h1>Lodge With Us</h1>${errorCard('the booking link')}`;
  }
}

// The next few events (content/events.json). Past events drop off on their own.
// "2027-01-01 17:00" as Lapland (Eastern) time, turned into an exact moment, so a deadline
// is the same everywhere whatever time zone the guest's phone is set to (winter and summer time).
function easternTime(text) {
  const m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{1,2}):(\d{2})$/.exec(String(text || '').trim());
  if (!m) return NaN;
  const [y, mo, d, h, mi] = m.slice(1).map(Number);
  const wall = Date.UTC(y, mo - 1, d, h, mi);
  const offset = (t) => { // how far Eastern clocks are from UTC at moment t
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hourCycle: 'h23',
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
      .formatToParts(new Date(t)).map((x) => [x.type, x.value]));
    return Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute) - t;
  };
  let t = wall - offset(wall);
  t = wall - offset(t); // second pass gets the change-over days right
  return t;
}
// A Sign up link shows until its optional "signUpUntil" (Eastern time); without one it always shows.
const signUpOpen = (e) => Boolean(e.signUpUrl) && (!e.signUpUntil || Date.now() < easternTime(e.signUpUntil));

function upcomingHtml(data) {
  const today = todayString();
  const next = (data?.events || []).filter((e) => (e.end || e.start) >= today).slice(0, data?.show || 3);
  if (!next.length) return '';
  const day = (v, opts) => new Date(v + 'T12:00:00').toLocaleDateString('en-US', opts);
  const when = (e) => {
    const year = day(e.start, { year: 'numeric' });
    if (!e.end || e.end === e.start) return `${day(e.start, { weekday: 'short', month: 'short', day: 'numeric' })}, ${year}`;
    return `${day(e.start, { weekday: 'short' })}–${day(e.end, { weekday: 'short' })}, ${day(e.start, { month: 'short', day: 'numeric' })}–${day(e.end, { day: 'numeric' })}, ${year}`;
  };
  return `
    <section class="menu-section">
      <h2>Coming up</h2>
      <div class="card">${next.map((e) => `
        <div class="menu-item">
          <div>
            <div class="name">${esc(e.name)}</div>
            <div class="desc">${esc(when(e))}</div>
            ${e.note ? `<div class="desc event-note">${esc(e.note)}</div>` : ''}
          </div>
          ${signUpOpen(e) ? `<a class="event-link" href="${esc(e.signUpUrl)}" target="_blank" rel="noopener">Sign up ${svg('ext')}</a>` : ''}
        </div>`).join('')}
      </div>
      ${data.moreUrl ? `<p class="more-link"><a href="${esc(data.moreUrl)}" target="_blank" rel="noopener">More Events ${svg('ext')}</a></p>` : ''}
    </section>`;
}

async function renderConditions(view) {
  view.innerHTML = `<h1>Trail Conditions</h1>${loading}`;
  try {
    const [report, settings, events] = await Promise.all([loadContent('trail-report.json'), loadContent('settings.json'), loadSaved('events.json').catch(() => null)]);
    // "Last updated" is when the report last changed on the website (the page's own change time,
    // saved by the robot as sourceChanged). Older reports without it fall back to when the robot noticed the change.
    // Never the "Current Date" typed into the report, which doesn't always get changed.
    // Out of date if the last copy from the website failed, or the report hasn't changed in a while.
    const ageHours = (Date.now() - new Date(report.updated)) / 36e5;
    const stale = report.stale || !(ageHours < (settings.trailReportStaleAfterHours || 36));
    const changed = report.sourceChanged || report.updated;
    // Never say "open" from an older day's report. The day is the day the report last changed on the
    // website, in Eastern time wherever the phone is. If that day isn't known, don't trust an "open" line.
    // Until today's report comes in, an "open" status line is swapped for a plain note. "Closed" shows as it is.
    const easternDay = (d) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(d);
    const changedDay = report.sourceChanged && !isNaN(new Date(report.sourceChanged)) ? easternDay(new Date(report.sourceChanged)) : null;
    const fromToday = changedDay !== null && changedDay === easternDay(new Date());
    const saysOpen = /\bopen\b/i.test(report.status || '') && !/\bclosed?\b/i.test(report.status || '');
    const notPosted = saysOpen && !fromToday;
    const statusLine = notPosted ? 'Today\'s report isn\'t posted yet' : report.status;
    const shownDay = new Date(changed);
    const showingFrom = notPosted && !isNaN(shownDay)
      ? `<div class="status-from">Showing the report from ${esc(shownDay.toLocaleDateString('en-US', { timeZone: 'America/New_York', weekday: 'short', month: 'short', day: 'numeric' }))}.</div>` : '';
    view.innerHTML = `
      <h1>Trail Conditions</h1>
      <p class="updated">Last updated <strong>${formatDateTime(changed)}</strong></p>
      ${stale ? '<div class="notice">This report may be out of date. We\'ll show the newest one as soon as it\'s posted.</div>' : ''}
      ${statusLine ? `<div class="card status"><div class="status-line">${esc(statusLine)}</div>${showingFrom}</div>` : ''}
      ${report.stats?.length ? `
        <dl class="stats">
          ${report.stats.map((s) => `
            <div><dt>${esc(s.label)}</dt><dd>${esc(s.value) || '–'}</dd></div>`).join('')}
        </dl>` : ''}
      ${report.notes?.length ? `<div class="card notes">${report.notes.map((n) => `<p>${noteHtml(n)}</p>`).join('')}</div>` : ''}
      ${report.text ? `<div class="card"><div class="report-text">${esc(report.text)}</div></div>` : ''}
      ${report.hours ? `<p class="meta">${esc(report.hours)}</p>` : ''}
      ${upcomingHtml(events)}
      <section class="menu-section comments" id="comments"></section>
      ${/^https?:/.test(report.source || '') ? `<p class="meta">From the <a href="${esc(report.source)}" target="_blank" rel="noopener">trail report on our website</a>.</p>` : ''}`;
    setUpComments(view.querySelector('#comments'));
  } catch {
    view.innerHTML = `<h1>Trail Conditions</h1>${errorCard("today's trail report")}`;
  }
}

/* ---------- Skier comments ---------- */
// Guests leave a comment (comment, name, hometown). It waits in the "Lapland Lake Guest
// Comments" Sheet until approved on the review page; only approved comments come back here.
// The photo inbox script (address in content/photos.json) handles both.
const commentDate = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const commentHtml = (c) => `
  <li class="comment">
    <p class="comment-text">${esc(c.comment)}</p>
    <p class="comment-who"><strong>${esc(c.name)}</strong>${c.hometown ? `, ${esc(c.hometown)}` : ''} <span class="meta">· ${esc(commentDate(c.date))}</span></p>
  </li>`;

async function setUpComments(box) {
  if (!box) return;
  let inbox = '';
  try { inbox = (await loadSaved('photos.json')).uploadUrl || ''; } catch {}
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem('approvedComments') || '[]'); } catch {}
  const SHOW = 5;
  const draw = (list, showAll = false) => {
    const listHtml = list.length
      ? `<ul class="comment-list">${list.slice(0, showAll ? list.length : SHOW).map(commentHtml).join('')}</ul>
         ${!showAll && list.length > SHOW ? '<button type="button" class="link-btn more-comments">Show more comments</button>' : ''}`
      : '<p class="meta">No comments yet. Be the first!</p>';
    box.innerHTML = `
      <h2>Skier Comments</h2>
      ${listHtml}
      <button type="button" class="btn btn-secondary leave-comment">Leave a Comment</button>
      <div class="comment-form-box"></div>`;
    box.querySelector('.more-comments')?.addEventListener('click', () => draw(list, true));
    box.querySelector('.leave-comment').addEventListener('click', (e) => { e.target.hidden = true; showForm(); });
  };
  const showForm = () => {
    const holder = box.querySelector('.comment-form-box');
    holder.innerHTML = `
      <form class="card comment-form">
        <label for="c-text">Your comment</label>
        <textarea id="c-text" rows="4" maxlength="1000" required></textarea>
        <label for="c-name">Your name</label>
        <input id="c-name" type="text" maxlength="60" autocomplete="name" autocapitalize="words" required>
        <label for="c-town">Hometown <span class="meta">(like Albany, NY)</span></label>
        <input id="c-town" type="text" maxlength="60" autocapitalize="words">
        <input class="visually-hidden" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="meta">Comments appear after a quick review.</p>
        <button class="btn" type="submit">Send Comment</button>
        <p class="comment-status" role="status"></p>
      </form>`;
    const form = holder.querySelector('form');
    try { form.querySelector('#c-name').value = localStorage.getItem('commentName') || ''; form.querySelector('#c-town').value = localStorage.getItem('commentTown') || ''; } catch {}
    form.querySelector('#c-text').focus();
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = form.querySelector('.comment-status');
      const msg = {
        type: 'comment',
        comment: form.querySelector('#c-text').value.trim(),
        name: form.querySelector('#c-name').value.trim(),
        hometown: form.querySelector('#c-town').value.trim(),
        website: form.querySelector('[name=website]').value,
      };
      if (!msg.comment || !msg.name) { status.textContent = 'Please add your comment and your name.'; return; }
      const button = form.querySelector('button[type=submit]');
      button.disabled = true;
      status.textContent = 'Sending…';
      try { localStorage.setItem('commentName', msg.name); localStorage.setItem('commentTown', msg.hometown); } catch {}
      let result = 'error';
      try {
        if (!inbox) { await new Promise((r) => setTimeout(r, 600)); result = 'ok'; } // preview: pretend to send
        else {
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 30000);
          const res = await fetch(inbox, { method: 'POST', body: JSON.stringify(msg), signal: ctrl.signal });
          clearTimeout(timer);
          result = (await res.json().catch(() => ({}))).status || 'error';
        }
      } catch {}
      if (result === 'ok') {
        holder.innerHTML = '<div class="card comment-thanks"><strong>Thanks!</strong> We\'ll post your comment after a quick look.</div>';
        return;
      }
      button.disabled = false;
      status.textContent = result === 'no links' ? 'Please leave out web links and try again.'
        : result === 'busy' ? 'Lots of comments right now. Please try again a little later.'
        : 'That didn\'t send. Check your Wi-Fi and try again.';
    });
  };
  draw(saved);
  if (!inbox) return;
  // Fresh list (the last one is remembered on the phone, so it shows right away and offline)
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    const res = await fetch(`${inbox}?comments=1`, { signal: ctrl.signal });
    clearTimeout(timer);
    const list = (await res.json()).comments;
    if (!Array.isArray(list) || !box.isConnected) return;
    try { localStorage.setItem('approvedComments', JSON.stringify(list)); } catch {}
    if (JSON.stringify(list) !== JSON.stringify(saved) && !box.querySelector('.comment-form-box')?.childElementCount) draw(list);
  } catch {}
}

// Trail difficulty, using the standard North American trail symbols (same as on the website).
const DIFFICULTY = {
  'easiest':        { label: 'Easiest' },
  'more-difficult': { label: 'More Difficult' },
  'most-difficult': { label: 'Most Difficult' },
};
const diffBadge = (d) => `<span class="diff diff-${d}"><span class="sym sym-${d}" aria-hidden="true"></span>${DIFFICULTY[d]?.label || ''}</span>`;
const PLACE_ICONS = { lodge: svg('lodge'), cottage: svg('lodge'), parking: '<b>P</b>', rest: svg('pine'), patrol: svg('plus'), tube: svg('tube'), homestead: svg('lodge'), caution: svg('alert'), entrance: svg('arrow') };

// Loads a script file once (used for the zoom library, which only the map needs).
const loadedScripts = {};
function loadScript(src) {
  return loadedScripts[src] ||= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src; s.onload = resolve; s.onerror = () => { delete loadedScripts[src]; reject(); };
    document.head.appendChild(s);
  });
}

// Live Trailforks maps: Nordic ski (13) or snowshoe (10), colored by difficulty.
// (Which trails are open comes from our own trail report, not from Trailforks.)
const LIVE_ACTIVITY = { ski: 13, snowshoe: 10 };
// The same live map, opened full screen on Trailforks (works even when the box in the app stays blank)
const liveOpenUrl = (activity) => 'https://www.trailforks.com/widgets/region_map/?rid=47922'
  + `&activitytype=${LIVE_ACTIVITY[activity]}&trailstyle=difficulty&controls=1`;
const liveMapUrl = (activity) => 'https://www.trailforks.com/widgets/region_map/?rid=47922&w=100%&h=420px'
  + `&activitytype=${LIVE_ACTIVITY[activity]}&maptype=trailforks&trailstyle=difficulty&controls=1&list=0&basicmap=0`;

/* reader:start */
/* ---------- Which trails are open, read from the trail report ---------- */
// The groomers write this in plain English ("5K of XC trail open today: Lake Trail, Vasa, and Kippis!").
// Rule: never guess. Every word around the trail names has to be one this knows; anything else means
// "can't tell", and no trail is marked. Tested against every saved report in scripts/open-trails.test.mjs.
// Returns { ok, day, ski: {trail name: 'open'|'part'|'closed'}, snow: 'open'|'closed'|null, why }.
const TRAIL_WORDS = [ // [how it's written (no dots or capitals), rows it means in trails.json]
  ['lake trail(?: \\(?(?:the )?(?:2|two)[- ]way(?: section)?\\)?)?', ['Lake Trail (2-way section)']],
  ['olavin uni', ['Olavin Uni']],
  ['practice field(?: with inside loops)?', ['Practice Field with Inside Loops']],
  ['era polku', ['Erä Polku']],
  ['ski school areas?', ['Ski School Areas']],
  ['kippis', ['Kippis']],
  ['vasa', ['Vasa']],
  ['joki latu', ['Joki Latu']],
  ['sisu', ['Sisu']],
  ['honka tie', ['Honka Tie']],
  ['karhu polku (?:via|with) (?:the )?short ?cuts', ['Karhu Polku via short cuts']],
  ['karhu polku with (?:the )?upper (?:expert )?loops', ['Karhu Polku with upper expert loops']],
  ['karhu polku', ['Karhu Polku via short cuts', 'Karhu Polku with upper expert loops'], 'unsure'],
  ['leilan latu', ['Leilan Latu']],
  ['tuulen tie', ['Tuulen Tie']],
  ['short ?cuts? to honka ?(?:/|and) ?sisu', ['Short cuts to Honka/Sisu']],
  ['short ?cuts?', ['Short cuts to Honka/Sisu', 'Shortcut'], 'unsure'],
  ['napa piiri', ['Napa Piiri']],
  ['tunturi(?: loop)?', ['Tunturi Loop']],
];

function readOpenTrails(report, trails, now = new Date()) {
  const nope = (why, extra = {}) => ({ ok: false, ski: {}, snow: null, why, ...extra });
  const eastern = (d, opts) => new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', ...opts }).format(d);
  const dayOf = (d) => eastern(d, { year: 'numeric', month: 'numeric', day: 'numeric' });
  const changed = new Date(report?.sourceChanged || NaN);
  if (isNaN(changed) || dayOf(changed) !== dayOf(now)) return nope('not from today');

  const MONTHS = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');
  const WEEKDAYS = 'sunday monday tuesday wednesday thursday friday saturday'.split(' ');
  const [month, date] = dayOf(now).split('/').map(Number);
  const weekday = eastern(now, { weekday: 'long' }).toLowerCase();
  const DATE = `(?:${MONTHS.join('|')})[a-z]*\\.? (\\d{1,2})(?:st|nd|rd|th)?\\b`;
  const isToday = (m) => MONTHS.indexOf(m[0].slice(0, 3)) + 1 === month && Number(m[1]) === date;

  // Plain lower-case letters, no dots over them, "Kippis!" without its "!"
  const plain = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/kippis!+(?=\s+[A-Z])/gi, 'Kippis.').toLowerCase()
    .replace(/[‘’]/g, "'").replace(/[–—]/g, '-').replace(/\s+/g, ' ')
    .replace(/kippis!+/g, 'kippis').replace(/\bre-open/g, 'reopen').trim();

  // ----- Only what's written about today -----
  const sentences = [];
  let typedDay = null; // does the day written at the start of the paragraph match today?
  let sawToday = false, sawOther = false;
  for (const note of report.notes || []) {
    let text = plain(note.text);
    const start = new RegExp(`^(?:(?:${WEEKDAYS.join('|')}),? )?${DATE}(?:,? \\d{4})?\\s*[-:.,]*\\s*`).exec(text);
    if (start) { typedDay = isToday(start); if (typedDay) sawToday = true; else sawOther = true; text = text.slice(start[0].length); }
    if (typedDay === false) continue; // an older (or later) day's paragraph, and what follows it
    // "All other trails are closed" tacked onto a list is a sentence of its own
    text = text.replace(/[,;]?\s*(?:and |but )?((?:all )?(?:the )?(?:other|remaining) (?:[a-z]+ )?trails (?:are |remain |will be )?closed)/g, '. $1')
      .replace(/;\s*(?=(?:all )?snowshoe trails)/g, '. ');
    sentences.push(...text.split(/(?<!\b(?:approx|dec|jan|feb|mar|nov|st))[.!?]+(?=\s|$|\))/));
  }
  const typedReportDay = new RegExp(DATE).exec(plain(report.reportDate));
  if (sawOther && !sawToday) return nope('the note is for another day');
  if (!sawToday && !(typedReportDay && isToday(typedReportDay))) return nope('no date on the report');
  sentences.push(plain(report.status));

  const otherDay = (s) => /\b(?:tomorrow|yesterday|tonight|next week|last (?:night|week|season)|this weekend|soon|later|season)\b/.test(s)
    || WEEKDAYS.some((d) => d !== weekday && s.includes(d))
    || [...s.matchAll(new RegExp(`\\b${DATE}`, 'g'))].some((m) => !isToday(m));

  // ----- Trail names become numbered marks: "§3§". Snowshoe trails are "§s§". -----
  const mark = (s) => {
    let out = s.replace(/\b(?:all |the |our )*snowshoe trails?\b/g, '§s§');
    TRAIL_WORDS.forEach(([words], i) => {
      out = out.replace(new RegExp(`(?<!woods )\\b${words}(?![a-z])`, 'g'), `§${i}§`);
    });
    return out.replace(/\)(?=\s*§)/g, ')');
  };
  // The only words allowed around a list
  const FILL = 'we will have are is now today currently approximately approx about around roughly of xc x-c ski skiing nordic cross-country cross country classic skate trail trails the our following these for with limited grooming groomed rolled open opened reopened and also again fully only just total be day km kilometers'.split(' ');
  const onlyFill = (s) => s
    .replace(/(?:from )?\d{1,2}(?::\d\d)? ?(?:am|pm)? ?(?:-|to) ?\d{1,2}(?::\d\d)? ?(?:am|pm)/g, ' ')
    .replace(/\d+(?:\.\d+)? ?k(?:m|ilometers?)?\b/g, ' ')
    .split(/[\s,:()\-]+/).filter(Boolean).every((w) => FILL.includes(w));
  const BIT = '(?:section|part|portion|half|stretch|piece|end|side)';
  const HOW = '(?:(?:very|short|first|second|last|lower|upper|near|far|front|back|small|open|groomed) )*';
  // "the first section of", "most of", "1K of", "two tenths of a kilometer of" just before a name
  const PART_BEFORE = new RegExp(`(?:(?:a|the) )?(?:${HOW}${BIT} of|most of|some of|half of|part of|(?:about |approximately )?\\d+(?:\\.\\d+)? ?k(?:m|ilometers?)? of|(?:the )?(?:first )?[a-z]+ tenths? of a (?:km|kilometer|mile) of)(?: the)? ?$`);
  const WHOLE_BEFORE = /(?:(?:the|all of|the (?:full|whole|entire)|all of the|full|entire)) ?$/;
  // "(first section only)", "to the bridge", "with man-made base" just after a name
  const PART_AFTER = new RegExp(`^ ?(?:\\((?:the )?${HOW}${BIT}(?: only)?\\)|\\((?:partial|partially|part|partly)\\)|(?:only )?(?:up to|as far as|to) the (?!and\\b)[a-z]+(?: only)?)`);
  const MAN_MADE = /^ ?(?:\(?with (?:the )?man[- ]?made (?:snow|base|snow base)\)?)/;

  // Pull the trails out of a list sentence, or null if any of it isn't understood
  const readList = (s, verb) => {
    const bits = mark(s).split(/§(\w+)§/); // text, name, text, name, … text
    const items = [];
    let before = bits[0];
    const n = (bits.length - 1) / 2;
    if (!n) return null;
    let pre = '';
    let more = false;
    for (let i = 0; i < n; i++) {
      let part = false;
      if (PART_BEFORE.test(before)) { part = true; before = before.replace(PART_BEFORE, ''); }
      else before = before.replace(WHOLE_BEFORE, '');
      if (i === 0) pre = before;
      else {
        if (/\b(?:including|such as)\s*$/.test(before)) { more = true; before = before.replace(/\b(?:including|such as)\s*$/, ''); }
        if (!/^\s*(?:,\s*(?:and|&|plus)?|and|&|\+|\/|plus)\s*(?:only|just)?\s*$/.test(before)) return null;
      }
      let after = bits[2 * i + 2];
      if (PART_AFTER.test(after)) { part = true; after = after.replace(PART_AFTER, ''); }
      if (part) after = after.replace(MAN_MADE, '');
      items.push({ id: bits[2 * i + 1], part });
      before = after;
    }
    let post = before;
    if (/,? ?and (?:more|others)\b/.test(post)) { more = true; post = post.replace(/,? ?and (?:more|others)\b/, ''); }
    if (/^ (?:is|are) (?:only )?(?:partly|partially) open\b/.test(post)) { items.forEach((it) => { it.part = true; }); post = post.replace(/partly|partially/, ''); }
    if (n === 1 && /^ is (?:only )?open (?:only )?(?:up to|as far as|to) the [a-z]+$/.test(post)) { items[0].part = true; post = ' is open'; }
    if (/\b(?:including|such as|like|among them)\b/.test(pre)) { more = true; pre = pre.replace(/\b(?:including|such as|like|among them)\b/, ' '); }
    if (verb === 'closed') {
      const ok = /^\s*(?:also )?(?:closed(?: today)?:?)?\s*$/.test(pre) && /^\s*(?:(?:is|are|remains?|still|will be|now) )*(?:closed)?(?: today)?(?: (?:due to|because) .*)?$/.test(post);
      return ok && !items.some((it) => it.part) ? { items, more } : null;
    }
    if (/\blimited to\s*$/.test(pre)) {
      return onlyFill(pre.replace(/\blimited to\s*$/, '')) && onlyFill(post) ? { items, more, whole: !more } : null;
    }
    if (!/\bopen|\breopened/.test(pre + ' ' + post) || !onlyFill(pre) || !onlyFill(post)) return null;
    // A full list says so: "… trails open today: A, B" or "only A and B are open". Just "A is open" doesn't.
    const saysAll = (/\bopen\b/.test(pre) && /\btrails?\b|:\s*$|\(\s*$/.test(pre)) || /\b(?:only|just)\s*$/.test(pre);
    const adds = /\b(?:also|again|reopened|now)\b/.test(pre + ' ' + post);
    const km = /(\d+(?:\.\d+)?) ?k/.exec(pre);
    return { items, more, whole: saysAll && !more && !adds, km: km ? Number(km[1]) : null, technique: /\b(?:skate|classic)\b/.test(pre + post) };
  };

  const open = new Set(); const part = new Set(); const shut = new Set(); const unsure = new Set();
  let whole = false, allOpen = false, allShut = false, snow = null, snowUnclear = false, more = false;
  const kms = [];
  const setSnow = (v) => { if (snow && snow !== v) snowUnclear = true; snow = v; };
  const rows = (id) => TRAIL_WORDS[id][1];
  const ALL_OPEN = /^(?:we (?:will )?have )?(?:all|100% of)(?: of)?(?: (?:our|the))?(?: \d+ ?km?(?: of)?)?(?: (?:xc|ski|cross[- ]country|nordic|groomed))*(?: trails)(?: (?:are|will be))?(?: now)? open(?: today)?(?: for skiing)?(?: and groomed)?(?: (?:except|except for|but|with the exception of) (.+))?$/;
  const TIMES = /(?:,? ?(?:from )?\d{1,2}(?::\d\d)? ?(?:am|pm)? ?(?:-|to) ?\d{1,2}(?::\d\d)? ?(?:am|pm))/g;

  for (const raw of sentences) {
    const s = raw.trim().replace(/^[-:,\s]+|[-:,\s]+$/g, '');
    if (!s) continue;
    const names = [...mark(s).matchAll(/§(\w+)§/g)].map((m) => m[1]);
    const ski = names.some((x) => x !== 's');
    const says = s.replace(/\b(?:all )?(?:the )?other open trails\b|\bopen trails (?=have|has|are (?!open))/g, '');
    const talks = /\b(?:re)?open(?:ed|s)?\b|\bclos(?:e|es|ed|ing)\b|\blimited to\b/.test(says);
    const avoid = /\b(?:stay off|avoid|do not ski|don't ski|off[- ]limits|roped off|impassable|not skiable|no access|turn around)\b/.test(s);
    if (otherDay(s)) {
      // Mixes today with another day ("Vasa opens tomorrow, Sisu is open today"): can't tell
      if (names.length && talks && /\btoday\b/.test(s)) { if (ski) return nope('a sentence mixes today with another day'); snowUnclear = true; }
      continue;
    }
    if (avoid && names.length) { if (ski) return nope('a trail to stay off'); snowUnclear = true; continue; }
    if (!talks) {
      // Trail names standing alone, cut off from their "open today": can't tell
      if (ski && onlyFill(mark(s).replace(/§\w+§/g, ' ').replace(/[&+/]/g, ' '))) return nope('trail names on their own');
      continue;
    }
    const bare = s.replace(TIMES, '').trim();
    const all = ALL_OPEN.exec(bare);
    if (all) {
      if (all[1]) {
        const but = readList(all[1], 'closed');
        if (!but || but.more || but.items.some((it) => it.id === 's')) return nope('unclear exceptions');
        but.items.forEach((it) => rows(it.id).forEach((r) => shut.add(r)));
      }
      allOpen = true;
      continue;
    }
    if (/^(?:sorry,? )?(?:(?:all|the|our|xc|ski|cross[- ]country) )*trails (?:(?:are|remain|will be) )?closed(?: today| for the day)?(?: (?:due to|because) .*)?$/.test(bare)
      || /^we are closed(?: today)?(?: (?:due to|because) .*)?$/.test(bare)) { allShut = true; continue; }
    if (/^(?:all )?(?:the )?(?:other|remaining) (?:[a-z]+ )?trails (?:are |remain |will be )?closed(?: today)?$/.test(bare)) { whole = true; continue; }
    if (!names.length) {
      if (/\btrails?\b/.test(says) && /\bclos/.test(says)) return nope('unclear about trails closing');
      continue;
    }
    const closed = /\bclos/.test(says);
    const list = closed && /\bopen/.test(says) ? null : readList(bare, closed ? 'closed' : 'open');
    if (!list) { if (ski) return nope(`can't read: "${s}"`); snowUnclear = true; continue; }
    for (const it of list.items) {
      if (it.id === 's') { if (it.part) snowUnclear = true; else setSnow(closed ? 'closed' : 'open'); continue; }
      const to = TRAIL_WORDS[it.id][2] ? unsure : closed ? shut : it.part ? part : open;
      if (it.part && list.technique) return nope('part of a trail, for one kind of skiing');
      rows(it.id).forEach((r) => to.add(r));
    }
    if (!closed && ski) {
      whole ||= list.whole;
      more ||= list.more;
      if (list.km) kms.push(list.km);
    }
  }

  // ----- Snowshoe trails, on their own -----
  const stat = (label) => plain((report.stats || []).find((x) => plain(x.label) === label)?.value);
  const kmOf = (v) => (/^\d+(?:\.\d+)? ?k?m?$/.test(v) ? parseFloat(v) : null);
  const snowStat = stat('km snowshoe'); const snowKm = kmOf(snowStat);
  const snowSays = snowStat === 'closed' || snowKm === 0 ? 'closed' : snowKm >= 10 ? 'open' : null; // 10 km = all of them
  if (snow === null) snow = snowSays;
  else if ((snowSays && snowSays !== snow) || (snow === 'open' && snowKm && snowKm < 10)) snowUnclear = true;
  if (allShut && snow === null && !snowUnclear) snow = 'closed';
  if (snowUnclear) snow = null;

  // ----- Ski trails: everything has to agree -----
  const out = {};
  const done = (why) => (snow ? { ok: true, day: changed, ski: {}, snow, why, skiUnclear: true } : nope(why));
  const totalKm = kmOf(stat('total km open'));
  const skiKm = totalKm === null ? null : totalKm - (snowKm || 0);
  const anyOpen = open.size || part.size || unsure.size;
  if (allShut) {
    if (allOpen || anyOpen || skiKm > 0) return done('says both open and closed');
    trails.forEach((t) => { out[t.name] = 'closed'; });
    return { ok: true, day: changed, ski: out, snow };
  }
  if (allOpen && (anyOpen || whole)) return done('says all trails, and also a list');
  if (!allOpen && !anyOpen) return done('no list of open trails');
  if (stat('total km open') === 'closed') return done('says both open and closed');
  if ([...open, ...part].some((r) => shut.has(r))) return done('a trail is both open and closed');
  for (const t of trails) {
    if (shut.has(t.name)) out[t.name] = 'closed';
    else if (part.has(t.name)) out[t.name] = 'part';
    else if (open.has(t.name) || allOpen) out[t.name] = 'open';
    else if (whole && !more && !unsure.has(t.name)) out[t.name] = 'closed';
  }
  // Olavin Uni is a section of the Lake Trail: if only "Lake Trail" is named, don't call it closed
  if (out['Olavin Uni'] === 'closed' && !shut.has('Olavin Uni') && (open.has('Lake Trail (2-way section)') || part.has('Lake Trail (2-way section)'))) delete out['Olavin Uni'];
  // Far fewer kilometers than those trails add up to: probably only part of them
  const sum = trails.filter((t) => out[t.name] === 'open').reduce((n, t) => n + parseFloat(t.length), 0);
  if ([...kms, ...(skiKm === null ? [] : [skiKm])].some((k) => k < sum / 2)) return done('the kilometers don\'t match the list');
  return { ok: true, day: changed, ski: out, snow };
}
/* reader:end */

async function renderTrailMap(view) {
  view.innerHTML = `<h1>Trail Maps</h1>${loading}`;
  let data;
  try {
    [data] = await Promise.all([loadSaved('trails.json'), loadScript('js/vendor/panzoom.min.js')]);
  } catch {
    view.innerHTML = `<h1>Trail Maps</h1>${errorCard('the trail map')}`;
    return;
  }

  const items = [
    ...data.trails.map((t, i) => ({ ...t, kind: 'trail', id: `t${i}` })),
    ...data.places.map((p, i) => ({ ...p, kind: 'place', id: `p${i}` })),
  ];

  const listRow = (it) => `
    <li><div class="trail-row">
      <span class="sym sym-${it.difficulty}" aria-hidden="true"></span>
      <span class="trail-name">${esc(it.name)}${it.fromBridge ? ' *' : ''}${it.meaning ? `<small>${esc(it.meaning)}</small>` : ''}${it.note ? `<small class="trail-note">${esc(it.note)}</small>` : ''}</span>
      <span class="trail-len">${esc(it.length)}<span class="trail-state" data-trail="${esc(it.name)}"></span></span>
    </div></li>`;

  view.innerHTML = `
    <h1>Trail Maps</h1>
    <h2 class="map-part">1. Trail Map</h2>
    <p class="map-part-note"><strong>Works anywhere, even with no signal.</strong> Pinch or use the + and − buttons to zoom in on trail names.</p>
    <div class="legend">${Object.keys(DIFFICULTY).map(diffBadge).join('')}</div>
    <div class="map-frame">
      <div class="map-canvas" style="aspect-ratio:${data.mapWidth}/${data.mapHeight}">
        <img src="${esc(data.mapImage)}" alt="Lapland Lake cross-country ski trail map, 2026-27" draggable="false" fetchpriority="high">
      </div>
    </div>
    <div class="map-controls">
      <button type="button" data-zoom="in" aria-label="Zoom in">+</button>
      <button type="button" data-zoom="out" aria-label="Zoom out">−</button>
      <button type="button" data-zoom="reset" aria-label="Reset map">Reset</button>
    </div>


    <h2 class="map-part">2. Trailforks Map</h2>
    <p class="map-part-note"><strong>Shows trail difficulty. Requires an internet connection.</strong> No download needed. For today's open trails, see the Trail List below.</p>
    <div class="map-switch" role="group" aria-label="Choose a live map">
      <button type="button" class="map-switch-btn" data-live="ski" aria-pressed="true">Ski trails</button>
      <button type="button" class="map-switch-btn" data-live="snowshoe" aria-pressed="false">Snowshoe trails</button>
    </div>
    <div class="live-map">
      <iframe width="100%" height="420" frameborder="0" allowfullscreen
        title="Lapland Lake ski trail map from Trailforks"></iframe>
    </div>
    <ul class="status-legend" aria-label="What the map colors mean">
      <li><span class="sym sym-easiest" aria-hidden="true"></span>Easiest</li>
      <li><span class="sym sym-more-difficult" aria-hidden="true"></span>More Difficult</li>
      <li><span class="sym sym-most-difficult" aria-hidden="true"></span>Most Difficult</li>
    </ul>
    <p class="live-open">Map blank? <a class="live-open-link" href="${esc(liveOpenUrl('ski'))}" target="_blank" rel="noopener">Open the Trailforks map ${svg('ext')}</a></p>

    <h2 class="map-part">3. Track Yourself on the Trails <span class="section-note">optional</span></h2>
    <p>Want a GPS dot on the trails? Download the free Trailforks app and save the Lapland Lake area while you're on Wi-Fi. Out on the trails, it shows where you are, even with no signal.</p>
    <a class="btn btn-secondary" href="https://www.trailforks.com/download" target="_blank" rel="noopener">Get the Trailforks app ${svg('ext')}</a>

    <h2 class="map-part">Trail List</h2>
    <div class="open-from" role="status"></div>

    ${Object.keys(DIFFICULTY).map((d) => `
      <h2 class="list-head">${diffBadge(d)}</h2>
      <ul class="trail-list">${items.filter((it) => it.kind === 'trail' && it.difficulty === d).map(listRow).join('')}</ul>`).join('')}

    <h2>Places</h2>
    <ul class="trail-list">${items.filter((it) => it.kind === 'place').map((it) => `
      <li><div class="trail-row">
        <span class="place-icon small" aria-hidden="true">${PLACE_ICONS[it.icon] || ''}</span>
        <span class="trail-name">${esc(it.name)}${it.description ? `<small>${esc(it.description)}</small>` : ''}</span>
      </div></li>`).join('')}</ul>

    ${data.routes?.length ? `
      <h2>Longer routes</h2>
      <ul class="trail-list">${data.routes.map((r) => `
        <li><div class="trail-row">
          <span class="trail-name">${esc(r.name)}${r.note ? `<small>${esc(r.note)}</small>` : ''}</span>
          <span class="trail-len">${esc(r.length)}${/snowshoe/i.test(r.name) ? '<span class="trail-state" data-snow></span>' : ''}</span>
        </div></li>`).join('')}</ul>` : ''}
    ${data.footnote ? `<p class="meta">${esc(data.footnote)}</p>` : ''}`;

  // ----- Open / Part open / Closed next to each trail, from the trail report -----
  // Filled in on its own, so a slow connection never holds up the map. No signal: the saved report.
  const STATES = { open: 'Open', part: 'Part open', closed: 'Closed' };
  const showOpen = async () => {
    const report = await loadContent('trail-report.json').catch(() => null);
    const from = view.querySelector('.open-from');
    if (!from) return; // the guest has moved to another screen
    const read = readOpenTrails(report, data.trails);
    const set = (el, state) => { el.textContent = STATES[state] || ''; el.className = `trail-state${state ? ` is-${state}` : ''}`; };
    const rows = [...view.querySelectorAll('.trail-state[data-trail]')];
    rows.forEach((el) => set(el, read.ski[el.dataset.trail]));
    view.querySelectorAll('.trail-state[data-snow]').forEach((el) => set(el, read.snow));
    const changed = new Date(report?.sourceChanged || report?.updated || NaN);
    const when = isNaN(changed) ? '' : changed.toLocaleString('en-US', { timeZone: 'America/New_York', weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    const link = 'See today\'s <a href="#/trails">Trail Conditions report</a>';
    const marked = rows.filter((el) => el.textContent).length;
    from.innerHTML = marked
      ? `<p>From the trail report, updated <strong>${esc(when)}</strong>.</p>
         ${marked < rows.length ? `<p>Trail not marked? ${link}.</p>` : ''}
         ${report.stale ? '<p class="notice">This report may be out of date. We\'ll show the newest one as soon as it\'s posted.</p>' : ''}`
      : `<p><strong>${link}</strong></p>
         ${when ? `<p class="meta">Newest report here: ${esc(when)}.</p>` : ''}`;
  };
  showOpen();

  // ----- Live map: Ski trails / Snowshoe trails -----
  const liveFrame = view.querySelector('.live-map iframe');
  // The Trailforks map sometimes doesn't load on the first try (slow or patchy signal).
  // Load it as soon as the page opens, and if it hasn't finished within a few
  // seconds, quietly try again (up to 3 tries), and again when the app is reopened.
  let liveActivity = 'ski', liveLoaded = false, liveTries = 0, liveTimer = null;
  const loadLive = () => {
    liveLoaded = false;
    clearTimeout(liveTimer);
    liveFrame.src = liveMapUrl(liveActivity);
    liveTimer = setTimeout(() => {
      if (!liveLoaded && liveTries < 3 && liveFrame.isConnected) { liveTries++; loadLive(); }
    }, 25000); // (a slow connection can take a while; restarting too soon only makes it slower)
  };
  liveFrame.addEventListener('load', () => { if (liveFrame.src) { liveLoaded = true; clearTimeout(liveTimer); } });
  loadLive(); // start right away, as soon as the Trail Maps page opens
  const onReturn = () => {
    if (!liveFrame.isConnected) { document.removeEventListener('visibilitychange', onReturn); return; }
    if (document.visibilityState === 'visible') showOpen(); // the app may have been left open since yesterday
    if (document.visibilityState === 'visible' && liveFrame.src && !liveLoaded) { liveTries = 0; loadLive(); }
  };
  document.addEventListener('visibilitychange', onReturn);
  view.querySelectorAll('.map-switch').forEach((group) => group.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-live]');
    if (!btn || btn.getAttribute('aria-pressed') === 'true') return;
    group.querySelectorAll('.map-switch-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    liveActivity = btn.dataset.live;
    liveTries = 0;
    loadLive();
    view.querySelector('.live-open-link').href = liveOpenUrl(liveActivity);
    liveFrame.title = `Lapland Lake ${liveActivity} trail map from Trailforks`;
  }));

  // ----- Zooming and panning -----
  const frame = view.querySelector('.map-frame');
  const canvas = view.querySelector('.map-canvas');
  const pz = window.Panzoom(canvas, { minScale: 1, maxScale: 6, contain: 'outside', step: 0.6 });
  frame.addEventListener('wheel', pz.zoomWithWheel);
  // Keep the tappable symbols the same size on screen at every zoom level
  canvas.addEventListener('panzoomchange', (e) => canvas.style.setProperty('--inv', 1 / e.detail.scale));
  view.querySelector('.map-controls').addEventListener('click', (e) => {
    const z = e.target.closest('button')?.dataset.zoom;
    if (z === 'in') pz.zoomIn();
    if (z === 'out') pz.zoomOut();
    if (z === 'reset') pz.reset();
  });
}

// Today's date as year-month-day, the format used in soup.json
function todayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

async function renderMenu(view) {
  view.innerHTML = `<h1>Upstairs Café</h1>${loading}`;
  try {
    const [soup, menu] = await Promise.all([loadContent('soup.json'), loadContent('menu.json')]);
    // titleNote in menu.json (e.g. "Closed until Ski Season") means the café is closed:
    // it's added to the title and the soup shows a dash. Remove it when the café opens.
    const closed = Boolean(menu.titleNote);
    // Only show the soup's name when it was posted for today; otherwise the card shows a dash
    const showSoup = !closed && soup.soup && soup.date === todayString();
    // "grabAndGo": true in soup.json (with today's date) = no one at the counter today:
    // show the notice, hide cooked-to-order items, and say the soup is heat-it-yourself.
    const grabAndGo = Boolean(soup.grabAndGo) && soup.date === todayString();
    view.innerHTML = `
      <h1 class="cafe-title">Upstairs Café${closed ? `<span class="title-note">${esc(menu.titleNote)}</span>` : ''}</h1>
      ${menu.titleSubNote ? `<p class="title-subnote">${esc(menu.titleSubNote)}</p>` : ''}
      ${grabAndGo ? `
        <div class="card grab-and-go" role="note">
          <div class="label">Grab &amp; Go Today</div>
          <p>${esc(menu.grabAndGoNotice)}</p>
        </div>` : ''}
      <div class="card soup">
        <div class="label">Soup of the Day</div>
        ${showSoup ? `
          <div class="name">${esc(soup.soup)}</div>
          ${soup.description ? `<p>${esc(soup.description)}</p>` : ''}
          <div class="meta">${formatDate(soup.date)}</div>` : `
          <div class="name" aria-label="Not posted yet">—</div>`}
      </div>
      ${menu.sections.map((section) => `
        <section class="menu-section">
          <h2>${esc(section.name)}${section.note ? ` <span class="section-note">${esc(section.note)}</span>` : ''}</h2>
          <div class="card">
            ${section.items.filter((item) => !(grabAndGo && item.cooked)).map((item) => `
              <div class="menu-item">
                <div>
                  <div class="name">${esc(item.name)}</div>
                  ${item.description ? `<div class="desc">${esc(item.description)}</div>` : ''}
                  ${grabAndGo && item.grabAndGoNote ? `<div class="desc grab-note">${esc(item.grabAndGoNote)}</div>` : ''}
                </div>
                ${item.price ? priceHtml(item.price) : ''}
              </div>`).join('')}
          </div>
        </section>`).join('')}
      ${menu.note ? `<p class="meta">${esc(menu.note)}</p>` : ''}`;
  } catch {
    view.innerHTML = `<h1>Upstairs Café</h1>${errorCard('the menu')}`;
  }
}

// Guest photos, newest first. Photos only appear here after staff approve them.
function photoDate(value) {
  if (!value) return '';
  const today = todayString();
  const y = new Date(); y.setDate(y.getDate() - 1);
  const yesterday = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
  if (value === today) return 'Today';
  if (value === yesterday) return 'Yesterday';
  // Photos older than about 3 months get the year too, so they don't look recent
  const d = new Date(value + 'T12:00:00');
  if (!isNaN(d) && Date.now() - d > 90 * 864e5) {
    return d.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
  }
  return formatDate(value);
}

// One-step photo sharing: tap the button, pick photos, and they're sent.
// Photos go to the staff inbox (uploadUrl in content/photos.json) and only
// appear in the gallery after staff approve them.
// "Take a Photo" uses a camera built into the page. Opening the phone's own camera app
// can make Android close the app, losing the photo; this way the app never leaves the screen.
const canUseCamera = () => Boolean(navigator.mediaDevices?.getUserMedia);
const shareButton = () => `
  ${canUseCamera() ? `<button type="button" class="btn share-btn take-photo">${svg('camera')} Take a Photo</button>` : ''}
  <label class="btn ${canUseCamera() ? 'btn-secondary gallery-btn' : 'share-btn'}">
    ${svg('photos')} ${canUseCamera() ? 'Choose from Gallery' : 'Share a Photo'}
    <input type="file" accept="image/*" multiple class="visually-hidden">
  </label>
  <p class="meta share-note">By sharing, you confirm it's your photo, you have permission from those pictured, and Lapland Lake may use it in our app, website, emails and social media. <a href="#/privacy">Privacy</a></p>`;

// Full-screen camera: live view, a shutter button, then Retake or Use Photo.
// Resolves with the photo, or null if the guest closes it.
function openCamera() {
  return new Promise(async (resolve) => {
    let stream;
    let facing = 'environment';
    const start = (mode) => navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: mode }, width: { ideal: 1920 }, height: { ideal: 1440 } }, audio: false,
    });
    try {
      stream = await start(facing);
    } catch {
      alert('The camera is turned off for this app. You can tap "Choose from Gallery" instead, or allow the camera in your browser settings.');
      resolve(null);
      return;
    }
    const cam = document.createElement('div');
    cam.className = 'camera';
    cam.setAttribute('role', 'dialog');
    cam.setAttribute('aria-label', 'Camera');
    cam.innerHTML = `
      <video autoplay playsinline muted></video>
      <img class="camera-still" alt="Your photo" hidden>
      <div class="camera-bar">
        <button type="button" class="camera-close" aria-label="Close camera">${svg('close')}</button>
        <button type="button" class="camera-shutter" aria-label="Take photo"></button>
        <button type="button" class="camera-flip" aria-label="Switch to selfie camera" hidden>${svg('flip')}</button>
      </div>
      <div class="camera-bar camera-review" hidden>
        <button type="button" class="btn btn-secondary camera-retake">Retake</button>
        <button type="button" class="btn camera-use">Use Photo</button>
      </div>`;
    document.body.append(cam);
    const video = cam.querySelector('video');
    video.srcObject = stream;
    // Selfie button, only on phones with a front and back camera
    const flip = cam.querySelector('.camera-flip');
    navigator.mediaDevices.enumerateDevices?.().then((devices) => {
      flip.hidden = devices.filter((d) => d.kind === 'videoinput').length < 2;
    }).catch(() => {});
    flip.addEventListener('click', async () => {
      const next = facing === 'environment' ? 'user' : 'environment';
      stream.getTracks().forEach((t) => t.stop());
      try {
        stream = await start(next);
        facing = next;
      } catch {
        stream = await start(facing).catch(() => null);
        if (!stream) { finish(null); return; }
      }
      video.srcObject = stream;
      video.classList.toggle('mirror', facing === 'user'); // selfie view acts like a mirror
      flip.setAttribute('aria-label', facing === 'user' ? 'Switch to back camera' : 'Switch to selfie camera');
    });
    const still = cam.querySelector('.camera-still');
    let photo = null;
    const finish = (result) => {
      window.removeEventListener('hashchange', onLeave);
      stream?.getTracks().forEach((t) => t.stop());
      if (still.src) URL.revokeObjectURL(still.src);
      cam.remove();
      resolve(result);
    };
    const showLive = (live) => {
      video.hidden = !live;
      still.hidden = live;
      cam.querySelector('.camera-bar').hidden = !live;
      cam.querySelector('.camera-review').hidden = live;
    };
    cam.querySelector('.camera-close').addEventListener('click', () => finish(null));
    // Phone's Back button: close the camera (and turn it off) instead of leaving it running
    const onLeave = () => finish(null);
    window.addEventListener('hashchange', onLeave);
    const shutter = cam.querySelector('.camera-shutter');
    shutter.addEventListener('click', async () => {
      if (shutter.disabled) return;
      shutter.disabled = true;
      let blob = null;
      // Best quality: ask the phone's camera for a real photo (sharper, better in low light).
      // It comes back full size, so it's shrunk to upload size right away.
      try {
        if ('ImageCapture' in window) {
          const track = stream.getVideoTracks()[0];
          const full = await Promise.race([
            new ImageCapture(track).takePhoto(),
            new Promise((_, reject) => setTimeout(reject, 5000)),
          ]);
          blob = await toUploadSize(full);
        }
      } catch { blob = null; }
      // Otherwise (iPhone, older phones): grab the frame on screen at upload size
      if (!blob) {
        const scale = Math.min(1, 1600 / Math.max(video.videoWidth, video.videoHeight));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(video.videoWidth * scale);
        canvas.height = Math.round(video.videoHeight * scale);
        canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
        blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', 0.85));
      }
      shutter.disabled = false;
      if (!blob) return;
      photo = blob;
      if (still.src) URL.revokeObjectURL(still.src);
      still.src = URL.createObjectURL(blob);
      showLive(false);
    });
    cam.querySelector('.camera-retake').addEventListener('click', () => showLive(true));
    cam.querySelector('.camera-use').addEventListener('click', () => finish(photo));
  });
}

// Shrinks a photo before sending (faster on weak signal) and drops hidden
// details like the phone's GPS location. Big camera photos (50+ megapixels on some
// phones) are shrunk while they're opened, so the phone never has to hold the
// full-size picture in memory, which can make the app close.
// Shrinks a camera photo to upload size, as a picture file (used for the built-in camera).
async function toUploadSize(file, max = 1600) {
  const data = await shrinkPhoto(file, max);
  const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
  return new Blob([bytes], { type: 'image/jpeg' });
}

// iPhone photos are often HEIC. iPhones (Safari) open those fine, but most Android phones and
// computers can't, so then a small converter is loaded (only when needed) to turn it into a JPEG.
const looksHeic = (file) => /hei[cf]/i.test(file.type) || /\.(heic|heif)$/i.test(file.name || '');
async function heicToJpeg(file) {
  await loadScript('js/vendor/heic2any.min.js');
  const out = await window.heic2any({ blob: file, toType: 'image/jpeg', quality: 0.9 });
  return Array.isArray(out) ? out[0] : out;
}
async function openPhoto(file, max) {
  try {
    return await createImageBitmap(file, { resizeWidth: max, resizeQuality: 'high' });
  } catch {
    return createImageBitmap(file); // older phones without shrink-while-opening
  }
}

async function shrinkPhoto(file, max = 1600) {
  let img;
  try {
    img = await openPhoto(file, max);
  } catch (err) {
    if (!looksHeic(file) && file.type) throw err; // not a HEIC photo: really can't open it
    img = await openPhoto(await heicToJpeg(file), max);
  }
  const scale = Math.min(1, max / Math.max(img.width, img.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  img.close?.();
  const data = canvas.toDataURL('image/jpeg', 0.8).split(',')[1];
  canvas.width = canvas.height = 0; // free the memory right away
  return data;
}

async function sendToInbox(uploadUrl, message) {
  if (!uploadUrl) return new Promise((r) => setTimeout(r, 800)); // preview: pretend to send
  // Give up after 60 seconds, so a dead connection shows "Try again" instead of spinning forever
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 60000);
  try {
    const res = await fetch(uploadUrl, { method: 'POST', body: JSON.stringify(message), signal: ctrl.signal });
    const reply = res.ok ? await res.json().catch(() => ({})) : {};
    if (reply.status !== 'ok') throw new Error('Upload failed');
  } finally {
    clearTimeout(timer);
  }
}

let sharingPhoto = false;
// True while a photo is still sending: leaving the page then would lose it, so ask first.
let activeUploads = 0; // batches still sending (a guest can send a second batch while one is going)
let photoUploading = false; // kept in step with activeUploads
const LEAVE_WARNING = 'Your photo is still sending. Leave anyway?';
window.addEventListener('beforeunload', (e) => { if (photoUploading) { e.preventDefault(); e.returnValue = LEAVE_WARNING; } });

// Google's photo program takes a few seconds to wake up; nudge it awake as soon as a guest
// starts taking or choosing a photo, so it's ready by the time the photo is sent.
let lastWakeUp = 0;
function wakeInbox(uploadUrl) {
  if (!uploadUrl || Date.now() - lastWakeUp < 60000) return;
  lastWakeUp = Date.now();
  fetch(uploadUrl).catch(() => {});
}

function setUpSharing(box, uploadUrl) {
  box.querySelector('input').addEventListener('click', () => { sharingPhoto = true; wakeInbox(uploadUrl); });
  box.querySelector('input').addEventListener('change', (e) => sendPhotos(box, uploadUrl, [...e.target.files]));
  box.querySelector('.take-photo')?.addEventListener('click', async () => {
    sharingPhoto = true;
    wakeInbox(uploadUrl);
    const photo = await openCamera();
    if (photo) sendPhotos(box, uploadUrl, [photo]);
  });
}

// Shows "Thanks!" right away and sends the photos in the background, with a small
// status line ("Uploading…" → "✓ Sent", or "Try again" if the signal drops).
// A short, happy burst of snowflakes (skipped for anyone who has motion turned down).
function snowBurst(target) {
  if (!target || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.className = 'snow-burst';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 26; i++) {
    const flake = document.createElement('span');
    flake.textContent = '❄';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${14 + Math.random() * 18}px`;
    flake.style.animationDelay = `${Math.random() * 0.5}s`;
    flake.style.setProperty('--drift', `${(Math.random() - 0.5) * 60}px`);
    layer.append(flake);
  }
  target.append(layer);
  setTimeout(() => layer.remove(), 2600);
}

async function sendPhotos(box, uploadUrl, files) {
  if (!files.length) return;
  const batch = Date.now().toString(36);
  const plural = files.length > 1;
  let saved = '';
  try { saved = localStorage.getItem('photoCredit') || ''; } catch {}
  box.innerHTML = `
    <div class="share-done" role="status">
      <strong>Thanks! Your ${plural ? 'photos are' : 'photo is'} uploading…</strong>
      <p class="upload-line" aria-live="polite"></p>
      <p class="share-next" hidden>We'll check ${plural ? 'them' : 'it'} soon — look for ${plural ? 'them' : 'it'} here in the gallery!</p>
      <p>Want credit when we post? <span class="meta">(optional)</span></p>
      <form class="tag-form">
        <label class="visually-hidden" for="credit">Your name or Instagram</label>
        <input id="credit" type="text" autocapitalize="words" autocomplete="name" placeholder="Name or @Instagram" value="${esc(saved)}">
        <button class="btn btn-secondary" type="submit">Credit Me</button>
      </form>
    </div>
    <button type="button" class="link-btn share-again" hidden>Share another photo</button>`;
  const line = box.querySelector('.upload-line');
  const shareAgain = box.querySelector('.share-again'); // shown once this batch has finished
  const heading = box.querySelector('.share-done strong');

  // Upload: shrink one photo at a time (easy on memory), send up to 3 at once.
  let waiting = [...files];
  let sentCount = 0;
  const upload = async () => {
    const queue = [...waiting];
    const failed = [];
    const unreadable = [];
    let shrinking = Promise.resolve();
    const show = () => {
      line.className = 'upload-line uploading';
      line.textContent = `Uploading${plural ? ` ${Math.min(sentCount + 1, files.length)} of ${files.length}` : ''}… please keep this page open.`;
    };
    show();
    activeUploads++; photoUploading = true;
    const worker = async () => {
      while (queue.length) {
        const file = queue.shift();
        const shrunk = shrinking.then(() => shrinkPhoto(file));
        shrinking = shrunk.catch(() => {});
        let photo;
        try {
          photo = await shrunk;
        } catch {
          unreadable.push(file); // the phone couldn't open it (usually Samsung's HEIF format)
          continue;
        }
        try {
          await sendToInbox(uploadUrl, { batch, photo, type: 'photo' });
          sentCount++;
          show();
        } catch {
          failed.push(file);
        }
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    activeUploads = Math.max(0, activeUploads - 1); photoUploading = activeUploads > 0;
    waiting = failed;
    shareAgain.hidden = false;
    if (!line.isConnected) return !failed.length; // the guest already moved on to another photo
    if (unreadable.length && !failed.length && !sentCount) {
      heading.textContent = `Sorry, we couldn't open ${plural ? 'those photos' : 'that photo'}.`;
      line.className = 'upload-line failed';
      line.innerHTML = `This phone saves photos in a format we can't open (HEIF). Please use <b>Take a Photo</b> instead, or turn off <b>High efficiency pictures</b> in your camera's settings.`;
      return false;
    }
    if (failed.length) {
      heading.textContent = sentCount ? 'Almost there!' : `Oops, ${plural ? 'your photos haven\'t' : 'your photo hasn\'t'} sent yet.`;
      line.className = 'upload-line failed';
      line.innerHTML = `${plural ? `${failed.length} photo${failed.length > 1 ? 's' : ''}` : 'Your photo'} didn't send. <button type="button" class="link-btn retry">Try again</button>`;
      line.querySelector('.retry').addEventListener('click', () => { shareAgain.hidden = true; uploads = upload(); });
      return false;
    }
    heading.textContent = 'Got it!';
    line.className = 'upload-line sent';
    line.textContent = `✓ Sent`;
    if (unreadable.length) line.textContent += ` (${unreadable.length} couldn't be opened, so ${unreadable.length > 1 ? 'they weren\'t' : 'it wasn\'t'} sent)`;
    box.querySelector('.share-next')?.removeAttribute('hidden');
    const done = box.querySelector('.share-done');
    if (done) snowBurst(done);
    sharingPhoto = false;
    return true;
  };
  let uploads = upload();

  box.querySelector('.tag-form').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const credit = box.querySelector('#credit').value.trim();
    if (!credit) return;
    try { localStorage.setItem('photoCredit', credit); } catch {}
    const form = ev.target;
    // Say "Got it" right away; the credit is saved quietly in the background
    // (after the photos have arrived, since it's attached to them), with a few retries.
    form.outerHTML = `<p class="credit-line">Got it! We'll credit you as <b>${esc(credit)}</b></p>`;
    const creditLine = box.querySelector('.credit-line');
    sharingPhoto = true; // don't reload for an app update until this is saved
    while (!(await uploads)) await new Promise((r) => setTimeout(r, 1000));
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        await sendToInbox(uploadUrl, { batch, credit, type: 'credit' });
        sharingPhoto = false;
        return;
      } catch {
        await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
      }
    }
    sharingPhoto = false;
    if (creditLine?.isConnected) creditLine.insertAdjacentHTML('afterend', '<p class="meta">(Your name didn\'t save because of a weak signal, but your photos got through.)</p>');
  });
  box.querySelector('.share-again').addEventListener('click', () => {
    box.innerHTML = shareButton();
    setUpSharing(box, uploadUrl);
  });
}

// Approved guest photos come live from the Admin's Drive ("Approved" folder) through the
// photo inbox; the photos in content/photos.json are always shown after them.
async function loadApproved(uploadUrl) {
  if (!uploadUrl) return [];
  // (the last list is remembered on the phone, so returning guests see photos instantly)
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch(`${uploadUrl}?list=1`, { signal: ctrl.signal });
    const reply = await res.json();
    const list = Array.isArray(reply.photos) ? reply.photos : [];
    try { localStorage.setItem('approvedPhotos', JSON.stringify(list)); } catch {}
    return list;
  } catch {
    return null; // no signal: keep showing the remembered photos
  } finally {
    clearTimeout(timer);
  }
}

async function renderPhotos(view) {
  view.innerHTML = `<h1>Guest Photos</h1>${loading}`;
  let data;
  try { data = await loadSaved('photos.json'); }
  catch { view.innerHTML = `<h1>Guest Photos</h1>${errorCard('the photos')}`; return; }
  const starters = data.photos || [];
  let remembered = [];
  try { remembered = JSON.parse(localStorage.getItem('approvedPhotos') || '[]'); } catch {}
  let photos = [...remembered, ...starters];
  const caption = (ph) => [photoDate(ph.date), ph.by].filter(Boolean).map(esc).join(' · ');
  // Drive photos can be fetched at any width: small tiles get small files, so the gallery loads fast
  const sized = (src, w) => src.replace(/=w\d+$/, `=w${w}`);
  const galleryHtml = () => photos.map((ph, i) => `
    <button type="button" class="gallery-item${i === 0 ? ' first' : ''}" data-i="${i}">
      <img src="${esc(sized(ph.src, i === 0 ? 1000 : 500))}" alt="Guest photo${ph.date ? ', ' + esc(photoDate(ph.date)) : ''}" ${i < 3 ? 'fetchpriority="high"' : 'loading="lazy"'}>
      ${caption(ph) ? `<span class="gallery-cap">${caption(ph)}</span>` : ''}
    </button>`).join('');
  view.innerHTML = `
    <h1>Guest Photos</h1>
    <p>Show us your Lapland Lake adventures! Skiing, snowshoeing, hiking, or just relaxing, in any season.</p>
    <div id="share">${shareButton()}</div>
    <div class="gallery">${galleryHtml()}</div>`;

  setUpSharing(view.querySelector('#share'), data.uploadUrl);

  const gallery = view.querySelector('.gallery');
  loadApproved(data.uploadUrl).then((approved) => {
    if (!approved || !gallery.isConnected) return;
    if (JSON.stringify(approved) === JSON.stringify(remembered)) return; // nothing new
    photos = [...approved, ...starters];
    gallery.innerHTML = galleryHtml();
  });

  gallery.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (!item) return;
    let i = Number(item.dataset.i);
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Photo. Swipe left or right for more.');
    box.innerHTML = `
      <button type="button" class="lightbox-close" aria-label="Close photo">${svg('close')}</button>
      <button type="button" class="lightbox-nav prev" aria-label="Previous photo">${svg('chev')}</button>
      <img src="" alt="">
      <button type="button" class="lightbox-nav next" aria-label="Next photo">${svg('chev')}</button>
      <p></p>`;
    const img = box.querySelector('img');
    const cap = box.querySelector('p');
    const show = (n) => {
      i = (n + photos.length) % photos.length;
      img.src = sized(photos[i].src, 1600);
      cap.innerHTML = caption(photos[i]);
      cap.hidden = !cap.innerHTML;
      // get the next and previous photos ready, so a swipe shows them right away
      [i + 1, i - 1].forEach((k) => { new Image().src = sized(photos[(k + photos.length) % photos.length].src, 1600); });
    };
    show(i);
    const close = ({ restoreFocus = true } = {}) => {
      box.remove(); document.removeEventListener('keydown', onKey); openOverlays.delete(close);
      if (restoreFocus && item.isConnected) item.focus();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(i + 1);
      if (e.key === 'ArrowLeft') show(i - 1);
      trapFocus(box, e); // keep Tab inside the photo viewer
    };
    document.addEventListener('keydown', onKey);
    openOverlays.add(close);
    // Swipe left = next photo, swipe right = previous. A plain tap closes, like before.
    let start = null, swiped = false;
    box.addEventListener('touchstart', (e) => { start = [e.touches[0].clientX, e.touches[0].clientY]; swiped = false; }, { passive: true });
    box.addEventListener('touchmove', (e) => {
      if (!start) return;
      const dx = e.touches[0].clientX - start[0];
      if (Math.abs(dx) > 10) img.style.transform = `translateX(${dx}px)`;
    }, { passive: true });
    box.addEventListener('touchend', (e) => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start[0], dy = e.changedTouches[0].clientY - start[1];
      img.style.transform = '';
      start = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { swiped = true; show(i + (dx < 0 ? 1 : -1)); }
    });
    box.addEventListener('click', (e) => {
      if (swiped) { swiped = false; return; }
      const nav = e.target.closest('.lightbox-nav');
      if (nav) { show(i + (nav.classList.contains('next') ? 1 : -1)); return; }
      close();
    });
    document.body.append(box);
    box.querySelector('.lightbox-close').focus();
  });
}

/* ---------- Usage count ----------
   Counts which screens are opened and which buttons are tapped, plus app errors, in the Admin's
   "Lapland Lake App Usage" Sheet (through the photo inbox script). No names or personal details:
   each phone gets a random number. Events are kept on the phone while offline and sent in
   small batches once there's Wi-Fi. */
const usage = (() => {
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  let visitor = store.get('visitor');
  if (!visitor) { visitor = Math.random().toString(36).slice(2, 10); store.set('visitor', visitor); }
  // Where this visit came from: a link tag like ?from=qr, another website, or nothing
  const params = new URLSearchParams(location.search);
  let from = params.get('from') || '';
  if (!from && document.referrer && !document.referrer.startsWith(location.origin)) {
    try { from = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch {}
  }
  if (params.has('from')) history.replaceState(null, '', location.pathname + location.hash); // tidy the address
  const ua = navigator.userAgent;
  const phone = /iPhone|iPod/.test(ua) ? 'iPhone' : /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'iPad'
    : /Android/.test(ua) ? 'Android' : 'Computer';
  let queue = [];
  try { queue = JSON.parse(store.get('usageQueue') || '[]'); } catch {}
  let inbox = null, timer = null, errorsSent = 0, sending = false;
  const save = () => store.set('usageQueue', JSON.stringify(queue.slice(-300)));
  async function send() {
    if (sending || !queue.length || !navigator.onLine) return;
    sending = true;
    try {
      if (inbox === null) inbox = (await loadSaved('photos.json')).uploadUrl || '';
      if (!inbox) { queue = []; save(); return; } // preview copy of the app: nothing to send to
      const batch = queue.slice(0, 50);
      const res = await fetch(inbox, { method: 'POST', keepalive: true, body: JSON.stringify({ type: 'usage', visitor, phone, installed: isInstalled(), events: batch }) });
      if ((await res.json().catch(() => ({}))).status === 'ok') { queue = queue.slice(batch.length); save(); if (queue.length) setTimeout(send, 1000); }
    } catch {} finally { sending = false; }
  }
  function add(event) {
    queue.push({ t: Date.now(), from, later: !navigator.onLine || undefined, ...event });
    save();
    clearTimeout(timer);
    timer = setTimeout(send, 3000); // a few seconds' wait gathers several taps into one send
  }
  window.addEventListener('online', () => setTimeout(send, 2000));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') send(); });
  // Taps worth counting: outside links (Buy Now, Book Lodging, Trailforks…), call, email, and key buttons
  document.addEventListener('click', (e) => {
    const el = e.target.closest('a[href^="http"], a[href^="tel:"], a[href^="mailto:"], .share-btn, .gallery-btn, .take-photo, .leave-comment, .install-btn, .send-link, .more-comments');
    if (!el) return;
    const label = (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    add({ screen: currentScreen(), tap: label || el.getAttribute('href') || '' });
  }, true);
  // App errors (a few per visit at most), so problems show up without anyone having to report them
  const error = (msg) => { if (errorsSent++ < 5) add({ kind: 'error', screen: currentScreen(), error: String(msg).slice(0, 300) }); };
  window.addEventListener('error', (e) => error(`${e.message} (${(e.filename || '').split('/').pop()}:${e.lineno})`));
  window.addEventListener('unhandledrejection', (e) => error(`Unhandled: ${e.reason?.message || e.reason}`));
  setTimeout(send, 4000); // send anything left over from last time (e.g. trail-side use with no signal)
  return { view: (screen) => add({ screen }) };
})();
function currentScreen() { return location.hash.replace(/^#\/?/, '') || 'home'; }

/* ---------- Navigation ---------- */

let currentHash = location.hash;
// Redraw the current screen in place (fresh content arrived), keeping the scroll position
function refreshScreen() {
  const y = window.scrollY;
  if (document.querySelector('.lightbox')) return; // don't yank a photo or dialog away
  route({ keepScroll: true });
  requestAnimationFrame(() => window.scrollTo(0, y));
}
function route({ keepScroll = false } = {}) {
  // Moving to another screen in the app while a photo is sending: ask first
  if (photoUploading && location.hash !== currentHash) {
    if (!confirm(LEAVE_WARNING)) { history.replaceState(null, '', currentHash || '#/'); return; }
    photoUploading = false;
  }
  currentHash = location.hash;
  let path = location.hash.replace(/^#\/?/, '');
  if (path === 'maps') path = 'map'; // "maps" with an s also opens Trail Maps
  const screen = SCREENS.find((s) => s.path === path) || PAGES.find((s) => s.path === path);
  // Swap in a fresh page area, so a slow screen that finishes loading after the guest
  // has already moved on can't draw over the screen they're on now
  const old = document.getElementById('view');
  const view = old.cloneNode(false);
  old.replaceWith(view);
  document.getElementById('back').hidden = !screen;
  view.className = '';
  // Close anything left open on top (a photo, the camera)
  openOverlays.forEach((close) => close({ restoreFocus: false }));
  document.querySelectorAll('.lightbox').forEach((el) => el.remove());
  document.title = screen ? `${screen.title} · Lapland Lake` : 'Lapland Lake';
  (screen ? screen.render : renderHome)(view);
  if (!keepScroll) usage.view(screen ? screen.path : 'home');
  if (!keepScroll) window.scrollTo(0, 0);
  if (screen && !keepScroll) view.focus({ preventScroll: true });
}

window.addEventListener('hashchange', route);
route();

/* ---------- Offline support ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  // When a new version of the app takes over, reload once so the phone shows it right away
  if (navigator.serviceWorker.controller) {
    // (but never while a guest is picking or sending a photo; then wait until they move on)
    const reloadWhenIdle = () => {
      if (sharingPhoto) window.addEventListener('hashchange', reloadWhenIdle, { once: true });
      else location.reload();
    };
    navigator.serviceWorker.addEventListener('controllerchange', reloadWhenIdle, { once: true });
  }
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
