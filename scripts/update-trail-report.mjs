/* Copies the daily trail report from the Lapland Lake website into
   content/trail-report.json, which the app displays.

   Runs on GitHub in the public site repo (see .github/workflows/trail-report.yml).
   Three things can start it: a person pressing "Run workflow" (manual), the
   Google timer (timer), or GitHub's own timer (backup).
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
   - Quiet hours: an automatic run (timer or backup) checks the real Eastern
     time before every website request, retries included. Outside the
     allowed hours or season it makes no request. A manual run is never held.
   - A backup run skips its check when another run really retrieved a valid
     report in the last hour.
   - When a check fails, the report file gets a short "problem" note with one
     word from a fixed list (never anything copied from the website). It is
     cleared when a check succeeds; "lastProblem" keeps the most recent one.

   Settings live in content/settings.json:
     trailReportUrl      the page to read
     trailReportHeading  the heading the report sits under on that page

   The report on the website is a block with:
     a "Current Date: ..." line, a status line ("Trails closed"),
     "Daytime High: ...", a table of label/value pairs, and notes paragraphs.
*/
import { readFile, writeFile, appendFile } from 'node:fs/promises';
import * as cheerio from 'cheerio';

const REPORT_FILE = 'content/trail-report.json';
const settings = JSON.parse(await readFile('content/settings.json', 'utf8'));
const url = process.env.TRAIL_REPORT_URL || settings.trailReportUrl;
const heading = (settings.trailReportHeading || 'Current Conditions').toLowerCase();

// When the website can't give the report right now: ask again, politely.
const EXTRA_ATTEMPTS = 3;   // up to three more tries after the first
const WAIT_MS = Number(process.env.TRAIL_REPORT_RETRY_WAIT_MS) || 60000;   // one minute apart (the tests shorten this)
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Who started this run. Anything unexpected counts as a person pressing the button.
const SOURCE = ['timer', 'backup'].includes(process.env.TRAIL_REPORT_SOURCE) ? process.env.TRAIL_REPORT_SOURCE : 'manual';

// The clock. Tests can start it at a chosen moment; it then runs on normally.
const STARTED = Date.now();
const TEST_START = process.env.TRAIL_REPORT_TEST_NOW ? Date.parse(process.env.TRAIL_REPORT_TEST_NOW) : NaN;
const now = () => (Number.isNaN(TEST_START) ? new Date() : new Date(TEST_START + (Date.now() - STARTED)));

// The only words the "problem" note may ever contain.
export const PROBLEM_KINDS = ['checking-page', 'layout', 'refused', 'page-missing', 'server-error', 'no-answer', 'unknown-page', 'other'];

// Automatic checks: November 1 through May 1, Eastern time.
//   timer:  5:00 AM up to 8:30 PM        backup: 6:00 AM up to 6:00 PM
// A person pressing "Run workflow" (manual) is always allowed, any day, any hour.
export function automaticCheckAllowed(source, when) {
  if (source !== 'timer' && source !== 'backup') return true;
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York', hourCycle: 'h23', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
  }).formatToParts(when).map((x) => [x.type, x.value]));
  const month = Number(parts.month);
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  const day = Number(parts.day);
  if (!(month >= 11 || month <= 4 || (month === 5 && day === 1))) return false;
  const [from, to] = source === 'backup' ? [6 * 60, 18 * 60] : [5 * 60, 20 * 60 + 30];
  return minutes >= from && minutes < to;
}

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
    err.kind = kind === 'website' ? 'layout' : kind === 'checking' ? 'checking-page' : 'unknown-page';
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
    // A colon between numbers is part of a time (4:30PM), not the end of a label.
    const pair = t.replace(/(\d):(\d)/g, '$1\u0000$2').match(/^([^:]{2,40}):\s*(.*)$/);
    const back = (x) => x.replace(/\u0000/g, ':').trim();
    if (pair) { report.stats.push({ label: back(pair[1]), value: back(pair[2]) }); return; }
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
    err.kind = 'layout';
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
    err.kind = 'no-answer';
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
    err.kind = res.status >= 500 || res.status === 408 ? 'server-error' : (res.status === 404 || res.status === 410) ? 'page-missing' : 'refused';
    throw err;
  }
  const html = await res.text();
  const parsed = parseReport(html);
  // When the website says its page last changed (public information on the page itself). Used to measure
  // how long a change takes to reach the app. Kept only if it is a real date.
  const stamp = Date.parse((html.match(/<meta[^>]+property=["']article:modified_time["'][^>]+content=["']([^"']+)["']/i) || [])[1] || '');
  return { parsed, sourceChanged: Number.isNaN(stamp) ? null : new Date(stamp).toISOString() };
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
      if (!automaticCheckAllowed(SOURCE, now())) {
        err.message += ' (stopped asking: the automatic hours ended)';
        throw err;
      }
    }
  }
}

// A date we wrote ourselves, or nothing. Keeps anything unexpected out of the public file.
const isoOrNull = (v) => (typeof v === 'string' && !Number.isNaN(Date.parse(v)) ? new Date(Date.parse(v)).toISOString() : null);
const cleanProblem = (p, endKey) => {
  if (!p || !PROBLEM_KINDS.includes(p.kind)) return null;
  return endKey ? { kind: p.kind, from: isoOrNull(p.from), to: isoOrNull(p.to) } : { kind: p.kind, since: isoOrNull(p.since) };
};

// Backup runs only: how many minutes ago did another run REALLY retrieve a valid trail report?
// Reads GitHub's own record of this robot's recent runs. A run counts only if its marker step
// "Valid trail report retrieved" succeeded (that step runs only when a valid report was read).
// Returns null when there was none in the last hour, or when GitHub can't be asked: then the check goes ahead.
const MARKER_STEP = 'Valid trail report retrieved';
// How long the robot can go without a good report before the app says it may be out of date.
const STALE_AFTER_MINUTES = 30;

async function minutesSinceGoodCheck() {
  const { GITHUB_TOKEN: token, GITHUB_REPOSITORY: repo, GITHUB_RUN_ID: self } = process.env;
  const api = process.env.GITHUB_API_URL || 'https://api.github.com';
  const workflow = process.env.TRAIL_REPORT_WORKFLOW || 'trail-report.yml';
  if (!token || !repo) return null;
  const ask = async (path) => {
    const res = await fetch(`${api}/repos/${repo}/${path}`, {
      headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'user-agent': 'LaplandLakeApp/1.0' },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`GitHub answered with status ${res.status}`);
    return res.json();
  };
  try {
    const hourAgo = now().getTime() - 60 * 60000;
    const runs = ((await ask(`actions/workflows/${workflow}/runs?status=completed&per_page=10`)).workflow_runs || [])
      .filter((r) => String(r.id) !== String(self) && Date.parse(r.updated_at) >= hourAgo)
      .slice(0, 5);
    for (const run of runs) {
      const jobs = (await ask(`actions/runs/${run.id}/jobs`)).jobs || [];
      for (const job of jobs) {
        const step = (job.steps || []).find((st) => st.name === MARKER_STEP && st.conclusion === 'success');
        const at = step ? Date.parse(step.completed_at || job.completed_at || run.updated_at) : NaN;
        if (at >= hourAgo && at <= now().getTime()) return Math.round((now().getTime() - at) / 60000);
      }
    }
  } catch (err) {
    console.error(`Could not read the record of recent runs (${err.message}); doing the check.`);
  }
  return null;
}

async function main() {
  let previous = null;
  try { previous = JSON.parse(await readFile(REPORT_FILE, 'utf8')); } catch {}
  const stamp = () => now().toISOString();

  console.log(`Started by: ${SOURCE}`);
  if (!automaticCheckAllowed(SOURCE, now())) {
    console.log('Outside the automatic hours or season: no website request made.');
    return;
  }
  if (SOURCE === 'backup') {
    const minutes = await minutesSinceGoodCheck();
    if (minutes !== null) {
      console.log(`Backup check skipped: another run retrieved a valid trail report ${minutes} minutes ago.`);
      return;
    }
  }

  let report;
  try {
    const { parsed, sourceChanged } = await readWithRetries();
    // Tell GitHub this run really retrieved a valid report (the workflow's marker step reads this).
    if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, 'retrieved=true\n');

    const reportContent = (r) => JSON.stringify([r.reportDate, r.status, r.hours, r.stats, r.notes]);
    const sameAsBefore = previous && previous.source === url && reportContent(previous) === reportContent(parsed);
    report = {
      updated: sameAsBefore ? previous.updated : stamp(),
      stale: false,
      source: url,
      ...parsed,
    };
    // When the website's page last changed, noted once per new report.
    const changedAt = sameAsBefore ? isoOrNull(previous.sourceChanged) : sourceChanged;
    if (changedAt) report.sourceChanged = changedAt;
    // The problem note is cleared by this success; the most recent problem stays on record.
    const was = cleanProblem(previous?.problem);
    const lastProblem = was ? { kind: was.kind, from: was.since, to: stamp() } : cleanProblem(previous?.lastProblem, 'to');
    if (lastProblem) report.lastProblem = lastProblem;

    console.log(sameAsBefore ? 'Trail report unchanged.' : 'Trail report changed.');
    if (!sameAsBefore && sourceChanged) {
      console.log(`Website page last changed ${sourceChanged}; picked up ${Math.round((now().getTime() - Date.parse(sourceChanged)) / 60000)} minutes later.`);
    }
  } catch (err) {
    console.error(`Could not update the trail report: ${err.message}`);
    if (err.layoutChanged) {
      // Flag for a person to look at. "::warning" puts a warning on the run in GitHub's Actions list.
      console.log('::warning title=Trail report needs a look::The website page loaded, but the trail report was not where the robot expects it. The page layout may have changed. The app keeps showing the last good report.');
      console.error('NEEDS A LOOK: the website page loaded, but the trail report was not where the robot expects it. The page layout may have changed.');
    }
    if (!previous) process.exit(1);
    // Keep the last good report, mark it possibly out of date, and note the kind of problem:
    // one word from PROBLEM_KINDS and a time. Nothing from the website's reply goes in.
    const kind = PROBLEM_KINDS.includes(err.kind) ? err.kind : 'other';
    // Short website hiccups (a few minutes) don't show the warning in the app. It shows only once
    // the robot has gone more than STALE_AFTER_MINUTES without a good report.
    const { problem: _old, failingSince: _f, ...rest } = previous;
    const was = cleanProblem(previous.problem);
    const failingSince = isoOrNull(previous.failingSince) || (was && was.since) || stamp();
    const failingMinutes = (now().getTime() - Date.parse(failingSince)) / 60000;
    report = { ...rest, stale: previous.stale === true || failingMinutes > STALE_AFTER_MINUTES };
    if (was && was.kind !== kind) report.lastProblem = { kind: was.kind, from: was.since, to: stamp() };
    report.problem = { kind, since: was && was.kind === kind && was.since ? was.since : stamp() };
    report.failingSince = failingSince;
    console.log(`Problem noted: ${kind}`);
  }

  if (JSON.stringify(report) !== JSON.stringify(previous)) {
    await writeFile(REPORT_FILE, JSON.stringify(report, null, 2) + '\n');
    console.log('Saved content/trail-report.json');
  }
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
