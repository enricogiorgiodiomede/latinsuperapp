#!/usr/bin/env node
/*
 * audit_scansion.js - checks EVERY scanned verse the way the reader will see it
 * (v2.1.6). build_scansion.js compares the codes with a scanned text; this checks
 * what js/advanced.js draws from them:
 *   - one code per syllable, and feet that make a hexameter (half-lines are listed);
 *   - every full verse has exactly one main caesura, placed at the end of a word;
 *   - every elided syllable drops a final vowel (or diphthong), or vowel + m, and
 *     nothing else; the next word begins with a vowel or h + vowel (a hypermetric
 *     last syllable has no next word, and is listed);
 *   - before es / est it is the e of est that drops;
 *   - no syllable that is not elided drops anything else.
 *
 *   node tools/audit_scansion.js        exit code 1 if anything is wrong
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..');
global.window = {};
eval(fs.readFileSync(path.join(REPO, 'js/fragments.js'), 'utf8'));
eval(fs.readFileSync(path.join(REPO, 'js/scansion-data.js'), 'utf8'));
const S = require(path.join(REPO, 'js/scansion.js'));

const problems = [], half = [], hyper = [], hiatus = [], noCodes = [];
let verses = 0, elisions = 0, beforeH = 0, prodelisions = 0, withM = 0;
for (const slug of Object.keys(window.ScansionData)) {
  const data = window.ScansionData[slug];
  for (const w of window.PracticeBank.authors[slug].works) {
    for (const f of w.fragments) {
      const from = +/vv\. (\d+)/.exec(f.citation)[1];
      if (!data[w.id]) { noCodes.push(f.citation); continue; }
      f.latin.split('\n').forEach((raw, i) => {
        const text = raw.replace(/^>\s*/, '').replace(/^\*\*\d+\.\*\*\s*/, '').replace(/^[A-Z]{2}\.\s+/, '');
        const key = w.id + ' ' + (from + i), codes = data[w.id][from + i];
        const bad = m => problems.push(key + ': ' + m + '\n    ' + text);
        if (!codes) { noCodes.push(key); return; }
        verses++;
        const p = S.parseVerse(text);
        if (p.sylls.length !== codes.length) { bad('codes and syllables differ'); return; }
        const feet = S.hexFeet(codes);
        if (!feet) { bad('not a hexameter: ' + codes); return; }
        const caes = S.caesurae(p, codes, feet);
        if (feet.length < 6) { half.push(key); if (caes.length) bad('a half-line with caesurae'); }
        else {
          if (caes.filter(c => c.main).length !== 1) bad('main caesurae: ' + caes.filter(c => c.main).length);
          caes.forEach(c => { if (!p.sylls[c.after].last) bad('a caesura inside a word: ' + c.kind); });
        }
        p.sylls.forEach((s, g) => {
          const word = p.words[s.wi].word, next = p.words[s.wi + 1];
          const d = S.droppedLetters(p, codes, g);
          const gone = d ? word.slice(d[0], d[1]) : '';
          if (codes[g] === 'E') {
            elisions++;
            if (!s.last) bad('elision inside a word: ' + word);
            if (!next) hyper.push(key);
            else if (!/^h?[aeiouyëïü]/i.test(next.word)) bad('elision before a consonant: ' + word + ' ' + next.word);
            else if (/^h/i.test(next.word)) beforeH++;
            if (S.prodelision(p, codes, g)) { prodelisions++; if (d) bad('prodelision drops letters of ' + word); }
            else {
              if (!/^([aeiouy]|ae|oe|au|eu|ui)m?$/i.test(gone)) bad('drops "' + gone + '" of ' + word);
              if (!d || d[1] !== word.length) bad('does not drop the end of ' + word);
              if (/m$/i.test(gone)) withM++;
            }
          } else if (d) {
            if (!(g > 0 && S.prodelision(p, codes, g - 1) && /^e$/i.test(gone))) bad('a syllable that is not elided drops "' + gone + '"');
          } else if (s.elided) hiatus.push(key + ' ' + word + ' ' + next.word);
        });
      });
    }
  }
}
console.log(problems.join('\n'));
console.log(verses + ' verses; ' + elisions + ' elisions (' + withM + ' vowel + m, ' + beforeH + ' before h, ' + prodelisions + ' prodelisions)');
console.log('half-lines: ' + (half.join(', ') || 'none'));
console.log('hypermetric: ' + (hyper.join(', ') || 'none'));
console.log('hiatus: ' + (hiatus.join('; ') || 'none'));
console.log('without codes: ' + (noCodes.join(', ') || 'none'));
console.log(problems.length + ' problem(s)');
process.exit(problems.length ? 1 : 0);
