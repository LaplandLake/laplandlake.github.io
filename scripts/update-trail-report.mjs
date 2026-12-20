/* Copies the daily trail report from the Lapland Lake website into
   content/trail-report.json, which the app displays.

   Runs automatically on GitHub (see .github/workflows/site.yml).
   - Only rewrites the file when the report actually changes, so
     "updated" means "when the report last changed".
   - If the website can't give the report right now (no answer, a server
     error, or its "One moment, please..." checking page), the robot waits
     one minute and asks again, up to three more times.
   - It never pushes past a "no": if the website refuses (for example
     "forbidden" or "too many requests"), or asks for a wait longer than
     a minute, the robot stops and leaves it for the next run. It always
     uses its own name and never tries to get around the checking page.
   - If every attempt fails, the previous report is kept and marked as
     possibly out of date.
   - If the real website page loads but the report isn't where the robot
     expects it, the page layout has probably changed. Asking again won't
     help, so the robot doesn't: it keeps the previous report, marks it as
     possibly out of date, and flags the run "Trail report needs a look"
     (a warning on the run in GitHub's Actions list, and a NEEDS A LOOK
     line in the run's log).

   Settings live in content/settings.json:
     trailReportUrl      the page to read
     trailReportHeading  the heading the report sits under on that page

   The report on the website is a block with:
     a "Current Date: ..." line, a status line ("Trails closed"),
     "Daytime High: ...", a table of label/value pairs, and notes paragraphs.
*/
import { readFile, writeFile } from 'node:fs/promises';
import * as cheerio from 'cheerio';

const REPORT_FILE = 'content/trail-report.json';
const settings = JSON.parse(await readFile('content/settings.json', 'utf8'));
const url = process.env.TRAIL_REPORT_URL || settings.trailReportUrl;
const heading = (settings.trailReportHeading || 'Current Conditions').toLowerCase();

// When the website can't give the report right now: ask again, politely.
const EXTRA_ATTEMPTS = 3;   // up to three more tries after the first
const WAIT_MS = Number(process.env.TRAIL_REPORT_RETRY_WAIT_MS) || 60000;   // one minute apart (the tests shorten this)
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const clean = (s) => s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
const stripColon = (s) => clean(s).replace(/:$/, '').trim();

// What kind of page did the website send?
//   'checking'  its "One moment, please..." checking page (temporary)
//   'website'   a real page of the Lapland Lake website
//   'unknown'   anything else; treated as temporary
export function pageKind(html) {
  const title = (html.match(/<title[^>]*>([^<]*)/i) || [])[1] || '';
  if (/one moment,? please/i.test(title)) return 'checking';
  if (/lapland lake/i.test(title) || html.includes('wp-content/')) return 'website';
  return 'unknown';
}

export function parseReport(html) {
  const $ = cheerio.load(html);

  // The block of the page that holds the report: the section containing the report's heading.
  const h = $('h1, h2').filter((_, el) => clean($(el).text()).toLowerCase().includes(heading)).first();
  if (!h.length) {
    const kind = pageKind(html);
    const err = new Error(`Could not find the "${settings.trailReportHeading}" heading on the page`
      + (kind === 'checking' ? ' (the website sent its "One moment, please..." checking page)' : ''));
    // The real website page without the heading: the layout has probably changed, and asking again won't help.
    // The checking page, or a page we don't recognize: temporary, worth asking again.
    if (kind === 'website') err.layoutChanged = true;
    else err.tryAgain = true;
    throw err;
  }
  const block = h.closest('.wpb_wrapper').length ? h.closest('.wpb_wrapper') : h.parent();
  block.find('script, style, noscript, iframe, form, img, svg').remove();

  const report = { reportDate: '', status: '', hours: '', stats: [], notes: [] };

  block.find('h3, h4').each((_, el) => {
    const t = clean($(el).text());
    if (!t) return;
    const m = t.match(/^current date:?\s*(.*)$/i);
    if (m) { report.reportDate = m[1]; return; }
    const pair = t.match(/^([^:]{2,40}):\s*(.*)$/);
    if (pair) { report.stats.push({ label: pair[1].trim(), value: pair[2].trim() }); return; }
    if (!report.status) report.status = t;
    else report.notes.push({ text: t });
  });

  // The table alternates label, value, label, value across each row.
  block.find('table tr').each((_, tr) => {
    const cells = $(tr).find('td, th').toArray().map((td) => clean($(td).text()));
    for (let i = 0; i + 1 < cells.length; i += 2) {
      const label = stripColon(cells[i]);
      if (label) report.stats.push({ label, value: cells[i + 1] });
    }
  });

  // Notes keep their links (e.g. "Download form here"), stored separately from the text.
  block.children('p').each((i, el) => {
    const t = clean($(el).text());
    if (!t) return;
    if (!report.hours && /trail hours/i.test(t)) { report.hours = t; return; }
    const links = $(el).find('a[href]').toArray()
      .map((a) => ({ text: clean($(a).text()), href: $(a).attr('href') }))
      .filter((l) => l.text && /^https?:/.test(l.href));
    report.notes.push(links.length ? { text: t, links } : { text: t });
  });

  if (!report.reportDate && !report.status && !report.stats.length) {
    const err = new Error('Found the heading, but no trail report under it');
    err.layoutChanged = true;
    throw err;
  }
  return report;
}

// How long the website asked us to wait (its "Retry-After" answer), in milliseconds. null = it didn't say.
function askedWaitMs(value) {
  if (!value) return null;
  if (/^\s*\d+\s*$/.test(value)) return Number(value) * 1000;
  const when = Date.parse(value);
  return Number.isNaN(when) ? null : Math.max(0, when - Date.now());
}

// One request for the page. Marks a failure "tryAgain" only when it looks temporary.
async function readOnce() {
  let res;
  try {
    res = await fetch(url, {
      headers: { 'user-agent': 'LaplandLakeApp/1.0 (reads the daily trail report)' },
      signal: AbortSignal.timeout(20000),
    });
  } catch (err) {
    err.tryAgain = true;   // no answer, or too slow
    throw err;
  }
  if (!res.ok) {
    const asked = askedWaitMs(res.headers.get('retry-after'));
    await res.body?.cancel().catch(() => {});
    const err = new Error(`Website answered with status ${res.status}`);
    // Temporary: server errors, and "too many requests" only when the website says when to come back.
    const temporary = res.status >= 500 || res.status === 408 || (res.status === 429 && asked !== null);
    // Anything else (forbidden, not found...) is a "no". So is a requested wait longer than ours.
    err.tryAgain = temporary && (asked === null || asked <= WAIT_MS);
    throw err;
  }
  return parseReport(await res.text());
}

// The first try plus up to EXTRA_ATTEMPTS more, WAIT_MS apart.
async function readWithRetries() {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await readOnce();
    } catch (err) {
      if (!err.tryAgain || attempt > EXTRA_ATTEMPTS) throw err;
      console.error(`Attempt ${attempt} of ${EXTRA_ATTEMPTS + 1} failed: ${err.message}. Trying again in ${Math.round(WAIT_MS / 1000)} seconds.`);
      await sleep(WAIT_MS);
    }
  }
}

async function main() {
  let previous = null;
  try { previous = JSON.parse(await readFile(REPORT_FILE, 'utf8')); } catch {}

  let report;
  try {
    const parsed = await readWithRetries();

    const reportContent = (r) => JSON.stringify([r.reportDate, r.status, r.hours, r.stats, r.notes]);
    const sameAsBefore = previous && previous.source === url && reportContent(previous) === reportContent(parsed);
    report = {
      updated: sameAsBefore ? previous.updated : new Date().toISOString(),
      stale: false,
      source: url,
      ...parsed,
    };
    console.log(sameAsBefore ? 'Trail report unchanged.' : 'Trail report changed.');
  } catch (err) {
    console.error(`Could not update the trail report: ${err.message}`);
    if (err.layoutChanged) {
      // Flag for a person to look at. "::warning" puts a warning on the run in GitHub's Actions list.
      console.log('::warning title=Trail report needs a look::The website page loaded, but the trail report was not where the robot expects it. The page layout may have changed. The app keeps showing the last good report.');
      console.error('NEEDS A LOOK: the website page loaded, but the trail report was not where the robot expects it. The page layout may have changed.');
    }
    if (!previous) process.exit(1);
    report = { ...previous, stale: true };
  }

  if (JSON.stringify(report) !== JSON.stringify(previous)) {
    await writeFile(REPORT_FILE, JSON.stringify(report, null, 2) + '\n');
    console.log('Saved content/trail-report.json');
  }
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
