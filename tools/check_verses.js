/*
 * check_verses.js - for POETRY excerpts, prove that every verse marker sits on
 * its verse and that every line is the source's line, spacing included.
 *
 *   node tools/check_verses.js            # every verse excerpt in the bank
 *   node tools/check_verses.js 1.14.0     # only fragments tagged 1.14.0
 *
 * Why this exists. v1.14.0 numbered two Latin blocks by the manuscript numbers
 * Perseus keeps for a transposed line - `**15.**` on *inde ferae pecudes*, which
 * is the 14th verse as the poem is read, and `**156.**` on *quas ob res*, the
 * 155th - and the user found both against a printed edition. The app numbers
 * verses IN READING ORDER, the way school editions do: the first line of
 * `(De Rerum Natura I, vv. 1-20)` is verse 1 and every line after it is one more.
 *
 * Checks, per verse excerpt (a citation ending `, vv. a-b)`):
 *   1. The Latin has exactly b - a + 1 lines.
 *   2. Every `**n.**` in the Latin is on line n - a, followed by one space, and
 *      either opens the line or follows a single space.
 *   3. Every line, markers removed, is IDENTICAL to the corresponding line of the
 *      cached Latin Library page - same words, same punctuation, same spacing -
 *      with any `emend` on the fragment put back first, the way verify.js does it,
 *      so a declared correction of the source is not reported as a mismatch -
 *      and the run of lines is contiguous on the page. No doubled, leading or
 *      trailing spaces.
 *   4. Each translation's blocks are `**a-b.**` ranges (or `**a.**` for one
 *      verse) that start on the Latin's markers and together cover the excerpt
 *      exactly, with no gap and no overlap.
 *
 * Exit code 1 if anything fails.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { verseLines, VERSE_PAGE, cacheName, applySpeakerTags } = require('./strip');

const REPO = path.join(__dirname, '..');
const CACHE = path.join(__dirname, '.cache');
const only = process.argv.slice(2).filter(a => !a.startsWith('-'))[0] || null;

const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'sources.json'), 'utf8'));
global.window = {};
eval(fs.readFileSync(path.join(REPO, 'js/fragments.js'), 'utf8'));
const AUTHORS = window.PracticeBank.authors;

const pageLines = {};
function linesOf(page) {
  if (!pageLines[page]) {
    const file = path.join(CACHE, cacheName(page));
    if (!fs.existsSync(file)) throw new Error('no cached page ' + page + ' - run fetch_sources.js');
    // v2.1.5: the Latin Library prints Aeneid I.1-33 with macrons; the app prints
    // no vowel lengths in its Latin (the Advanced settings show them), so a macron
    // is not a difference in the text.
    pageLines[page] = verseLines(applySpeakerTags(fs.readFileSync(file, 'utf8'), file)).filter(v => !v.lacuna).map(v => v.text.normalize('NFD').replace(/̄/g, '').normalize('NFC'));
  }
  return pageLines[page];
}

let checked = 0, failed = 0;
for (const author of Object.values(AUTHORS)) {
  for (const w of author.works) {
    const pages = (cfg[w.id] || []).filter(p => VERSE_PAGE.test(p));
    if (!pages.length) continue;
    for (const f of w.fragments) {
      if (only && f.version !== only) continue;
      // `, vv. a-b)`; or `, vv. a-b, c)` where an editor has moved a distant
      // verse into the passage and it keeps its own number (II, vv. 646-659, 680);
      // or `, vv. a-b, c-d)` for a TRIMMED excerpt, whose pieces are separated in
      // the Latin by the `[...]` cut mark (VI, vv. 738-755, 760-766).
      const cm = f.citation.match(/, vv\. (\d+)-(\d+)((?:, \d+(?:-\d+)?)*)\)$/);
      if (!cm) continue;
      checked++;
      const from = parseInt(cm[1], 10), rangeTo = parseInt(cm[2], 10);
      const verseNo = [];
      for (let n = from; n <= rangeTo; n++) verseNo.push(n);
      for (const part of (cm[3] ? cm[3].split(',').map(s => s.trim()).filter(Boolean) : [])) {
        const r = part.split('-').map(Number);
        for (let n = r[0]; n <= (r.length > 1 ? r[1] : r[0]); n++) verseNo.push(n);
      }
      const to = verseNo[verseNo.length - 1];
      const bad = [];
      // A `[...]` line marks a gap the SOURCE prints - a lacuna the manuscripts
      // leave, shown on the page as a row of asterisks (Book V, between vv. 1012
      // and 1013). It is not a verse: it is not counted and not numbered, and it
      // splits the page match into runs, the way verify.js splits a trimmed
      // fragment on the same mark.
      const rawLines = f.latin.split('\n').map(l => l.replace(/^> /, ''));
      const gapAfter = new Set();                    // index into `lines`
      const lines = [];
      for (const l of rawLines) {
        if (l.trim() === '[...]') { gapAfter.add(lines.length - 1); continue; }
        lines.push(l);
      }
      if (gapAfter.has(-1)) bad.push('the excerpt opens on a [...] gap mark');

      // 1. line count
      if (lines.length !== verseNo.length) bad.push('the Latin has ' + lines.length + ' lines for ' + verseNo.length + ' verses');

      // 2. markers on their verses
      const starts = [];
      lines.forEach((l, i) => {
        const re = /\*\*(\d+)\.\*\*/g;
        let m;
        while ((m = re.exec(l))) {
          const n = parseInt(m[1], 10);
          starts.push(n);
          if (n !== verseNo[i]) bad.push('marker ' + n + '. is on verse ' + verseNo[i] + ': ' + JSON.stringify(l));
          if (l[re.lastIndex] !== ' ' || l[re.lastIndex + 1] === ' ') bad.push('marker ' + n + '. is not followed by exactly one space');
          if (m.index > 0 && (l[m.index - 1] !== ' ' || l[m.index - 2] === ' ')) bad.push('marker ' + n + '. is not preceded by exactly one space');
        }
      });
      if (starts[0] !== from) bad.push('the first block does not open the excerpt');

      // 3. verbatim lines, spacing included
      const clean = lines.map(l => l.replace(/\*\*[\dIVXLCDM]+\.\*\* /g, ''));
      clean.forEach((l, i) => {
        if (/ {2}|^ | $/.test(l)) bad.push('verse ' + verseNo[i] + ' has a doubled, leading or trailing space: ' + JSON.stringify(l));
      });
      // A declared emendation is undone before the lines are matched, exactly as
      // verify.js does it: the app prints the corrected reading, the page prints
      // its own, and the fragment records the pair. Without this, an emended
      // verse is reported here as a mismatch (v. 1061, the mirror's mismatched
      // bracket pair "[revertit>", in v1.14.4).
      let stale = null;
      const onPage = clean.map((l) => {
        let t = l;
        for (const [sourceReading, appReading] of (f.emend || [])) {
          if (t.indexOf(appReading) >= 0) t = t.split(appReading).join(sourceReading);
        }
        return t;
      });
      for (const [, appReading] of (f.emend || [])) {
        if (!clean.some(l => l.indexOf(appReading) >= 0)) stale = appReading;
      }
      if (stale) bad.push('stale emendation: the Latin no longer contains ' + JSON.stringify(stale));

      let matched = false;
      if (gapAfter.size) {
        // With a lacuna in the middle, the excerpt is several unbroken runs that
        // must appear on the page IN ORDER, with the source's own gap mark
        // between them. Each run is matched whole; nothing may be reordered.
        let unfound = null;
        const runs = [];
        let cur = [];
        onPage.forEach((l, i) => { cur.push(l); if (gapAfter.has(i)) { runs.push(cur); cur = []; } });
        if (cur.length) runs.push(cur);
        for (const page of pages) {
          const P = linesOf(page);
          let at = 0, ok = true, failed = null;
          for (const run of runs) {
            let found = -1;
            for (let j = at; j + run.length <= P.length; j++) {
              if (run.every((t, k) => P[j + k] === t)) { found = j; break; }
            }
            if (found < 0) { ok = false; failed = run[0]; break; }
            at = found + run.length;
          }
          if (ok) { matched = true; break; }
          if (failed) unfound = failed;
        }
        if (!matched) {
          bad.push('the runs either side of the gap are not on the page in order' +
            (unfound ? ', starting at ' + JSON.stringify(unfound) : ''));
        }
      } else
      for (const page of pages) {
        const P = linesOf(page);
        const hits = P.map((t, j) => (t === onPage[0] ? j : -1)).filter(j => j >= 0);
        for (const j of hits) {
          const k = onPage.findIndex((t, i) => P[j + i] !== t);
          if (k < 0) { matched = true; break; }
          if (hits.length === 1) {
            bad.push('verse ' + verseNo[k] + ' differs from the page:\n      app : ' + JSON.stringify(onPage[k]) + '\n      page: ' + JSON.stringify(P[j + k]));
            matched = true;
          }
        }
        if (matched) break;
      }
      if (!matched && !gapAfter.size) bad.push('the first verse is not a line of the source page: ' + JSON.stringify(onPage[0]));

      // 4. translation ranges - unless the excerpt has been converted to the
      // LINE-FOR-LINE standard, which v1.15.10 started moving Lucretius onto:
      // one translation line per verse, the same markers on the same lines.
      // That form is checked by tools/check_numbering.js, which owns it for
      // Catullus, Plautus and Terence already, so this tool only has to notice
      // it and stand aside. Rules 1 to 3 above still ran: the Latin is still
      // proved verbatim against the source page, whichever standard it is in.
      // `lines` already has the [...] marks taken out, so the translations are
      // counted the same way: a lacuna is not a verse in any of the three.
      const lineForLine = ['english', 'italian'].every(
        lang => f[lang].split('\n')
          .filter(l => /^>\s*\S/.test(l) && l.replace(/^>\s*/, '').trim() !== '[...]')
          .length === lines.length);

      for (const lang of (lineForLine ? [] : ['english', 'italian'])) {
        const marks = [];
        // `**14-16.**`, `**974.**`, or `**655-659, 680.**` for a block that ends on a
        // transposed verse; the block's end is its last number.
        const re = /\*\*(\d+)(?:-(\d+))?((?:, \d+)*)\.\*\*/g;
        let m;
        while ((m = re.exec(f[lang]))) {
          const tail = m[3] ? m[3].split(',').map(s => s.trim()).filter(Boolean).map(Number) : [];
          const end = tail.length ? tail[tail.length - 1] : (m[2] ? parseInt(m[2], 10) : parseInt(m[1], 10));
          marks.push([parseInt(m[1], 10), end, !!m[2]]);
        }
        if (marks.length !== starts.length) { bad.push(lang + ': ' + marks.length + ' blocks, the Latin has ' + starts.length); continue; }
        marks.forEach(([a, b, ranged], i) => {
          // The verse a block ENDS on is the one before the next block starts
          // AS THE EXCERPT RUNS, which is not next - 1 when a trim has removed
          // the verses in between: 753 runs to 755, not to 759.
          const nx = i + 1 < starts.length ? verseNo[verseNo.indexOf(starts[i + 1]) - 1] : to;
          const want = nx;
          if (a !== starts[i] || b !== want) bad.push(lang + ': block ' + a + (ranged ? '-' + b : '') + ' should be ' + starts[i] + (want > starts[i] ? '-' + want : ''));
          if (ranged && a === b) bad.push(lang + ': one-verse block written as a range ' + a + '-' + b);
          if (!ranged && want > starts[i]) bad.push(lang + ': block ' + a + ' needs its range ' + a + '-' + want);
        });
      }

      if (bad.length) {
        failed++;
        console.log('FAIL ' + f.citation + '\n  ' + bad.join('\n  '));
      } else {
        console.log('OK   ' + f.citation + '  (' + lines.length + ' verses, ' + (lineForLine ? 'line-for-line' : starts.length + ' blocks') + ')');
      }
    }
  }
}
console.log('\n' + checked + ' verse excerpts checked, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
