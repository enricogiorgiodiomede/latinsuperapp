/*
 * strip.js - turn a saved Latin Library HTML page into plain text.
 * Shared by fetch_sources.js and verify.js. No dependencies.
 */
'use strict';

function stripHtml(html) {
  return html
    // The Latin Library sets verse with <br> between lines and no whitespace
    // around it (`discidit<br>Vestem` in Pro Caelio 38). Dropping the tag with
    // everything else welded the two words together, so break the line first.
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    // The Tibullus pages indent every pentameter with a bare "&nbsp" (no
    // semicolon), which browsers forgive; accept it too (v2.0.0).
    .replace(/&nbsp;?/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#8217;/g, "'")
    .replace(/&#151;|&#8212;|&mdash;/g, '--')
    // Sallust (v1.16.0). The Catilina page sets its parentheses off with
    // &#150;, the Windows-1252 en dash, which the numeric rule below would turn
    // into the C1 control character U+0096 - invisible in the cache and in the
    // app. The Iugurtha page uses &mdash; for the same job, which no rule
    // decoded at all, so it stayed in the cache as the literal entity.
    .replace(/&#150;|&#8211;|&ndash;/g, '-')
    // Accented letters arrive as named entities in a handful of pages - the
    // transliterated Greek of ad Quintum III and ad Brutum I is full of
    // &ocirc; and &ecirc;. Left undecoded they end up in the cache as literal
    // "&ocirc;", which would then have to be reproduced in a fragment or
    // trimmed around for no reason. Decode the accent entities and any
    // numeric one, then anything still unrecognised stays visible as itself.
    .replace(/&([aeiouyAEIOUY])(acute|grave|circ|uml|ring|tilde);/g, function (m, letter, kind) {
      var marks = { acute: '\u0301', grave: '\u0300', circ: '\u0302', uml: '\u0308', ring: '\u030A', tilde: '\u0303' };
      return (letter + marks[kind]).normalize('NFC');
    })
    .replace(/&([cC])cedil;/g, function (m, c) { return c === 'c' ? '\u00E7' : '\u00C7'; })
    .replace(/&([nN])tilde;/g, function (m, c) { return c === 'n' ? '\u00F1' : '\u00D1'; })
    .replace(/&#(\d+);/g, function (m, n) { return String.fromCodePoint(parseInt(n, 10)); })
    .replace(/&#x([0-9a-fA-F]+);/g, function (m, n) { return String.fromCodePoint(parseInt(n, 16)); })
    .split('\n')
    .map(function (l) { return l.replace(/[ \t]+$/, ''); })
    .filter(function (l) { return l.trim().length; })
    .join('\n');
}

// The comparison form used when checking our Latin against the source: one
// long line, with section numbers ([12]), chapter numerals ([XII]) and the
// "12." style markers Pro Milone uses all removed.
function normalise(text) {
  return text
    // Macrons are vowel lengths, not text: the Latin Library prints Aeneid I.1-33
    // with them and the app prints none (v2.1.5). Only the macron goes; a
    // diaeresis (poeëtae, aëria) is kept.
    .normalize('NFD').replace(/̄/g, '').normalize('NFC')
    .replace(/\s+/g, ' ')
    // Caesar and Hirtius carry the standard editorial SUBSECTION numbers as
    // `**1.**`, bold so they cannot be read as numerals in the sentence. The
    // Latin Library prints no subsections at all, so this marker is always the
    // app's own and never the source's. Nothing can be lost by removing it: a
    // pair of asterisks cannot occur in Latin.
    .replace(/\*\*[\dIVXLCDM]+\.\*\*/g, ' ')
    .replace(/\[\d+\]/g, ' ')
    .replace(/\[[IVXLC]+\]/g, ' ')
    .replace(/\b\d+\. /g, ' ')
    // De Re Publica and the Somnium Scipionis are printed with parenthesised
    // section numbers - "(13) Sed quo sis, Africane" - where every other text
    // uses [13] or "13.". Strip that style too, so a fragment can carry the
    // app's usual [n] markers and still match. Both sides get the treatment,
    // so this only ever cancels a marker, never a difference in wording.
    .replace(/\(\d+\)/g, ' ')
    // Spacing around punctuation is typesetting, not text. The Latin Library
    // sets some quoted questions as `" praesidium a nobis postulabatis ?`
    // (Att. I.16), with a space after the opening quote and before the mark.
    // Both sides get the same treatment, so this only ever removes a
    // whitespace difference: no two different sequences of letters can be
    // made to match by it.
    .replace(/\s+([,;:.?!])/g, '$1')
    .replace(/(["'])\s+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

// A few prose pages print the editorial SUBSECTION numbers as bare digits in
// the running text - `[5] 1 L. Catilina ... credibile est.4 Animus audax` - and
// the only one in use is Sallust's Catilina (sources.json lists them under
// `_bareSections`). Latin prose never contains a digit, so on such a page every
// run of digits outside square brackets is a section number and nothing else.
// stripBareSections() removes them, for verify.js; markBareSections() turns
// them into the app's own `**n.**`, for extract.js - the page IS a numbered
// edition, so its boundaries are used as printed and never derived.
const BARE = /(?<![\[\d])(\d+)(?![\]\d])/g;
function stripBareSections(text) {
  return text.replace(BARE, ' ');
}
function markBareSections(text) {
  return text.replace(BARE, ' **$1.** ').replace(/\s+/g, ' ').trim();
}
function barePages() {
  const cfg = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'sources.json'), 'utf8'));
  return new Set((cfg._bareSections || []).map(cacheName));
}

// The cache file a sources.json page is stored under. Most pages are
// <page>.shtml and are listed without the extension; Terence and Sallust are
// published as .html and are listed WITH it, and the extension is not part of
// the cache name. fetch_sources.js always wrote it this way; verify.js and
// check_verses.js did not strip it, which went unnoticed only because no work
// id pointed at such a page before Sallust.
// SPEAKER TAGS (v2.1.0). Virgil's dialogue eclogues name the speaker on the
// Latin Library page in two ways: glued to the verse ("MeliboeusTityre, tu
// patulae", "Tityrus Hic tamen") or on a line of its own ("Menalcas", then the
// verse). Both become a short tag in front of the verse, "ME. Tityre, tu
// patulae", the way the Terence pages print their speakers ("SI.", "SO."), so a
// label line is not counted as a verse and the excerpt can show who is talking.
// Which names, and which tags, is set per page in sources.json _speakerTags.
// A name only counts as a label when an UPPER-CASE letter follows it, so a verse
// that begins with the name as a word, "Tityrus hinc aberat", is left alone.
// Applied when a page is READ (extract_verse, verify, check_verses); the cache
// itself stays as the site prints it.
let _tagCfg = null;
function speakerTagsFor(file) {
  if (_tagCfg === null) {
    const cfg = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'sources.json'), 'utf8'));
    _tagCfg = {};
    for (const [page, tags] of Object.entries(cfg._speakerTags || {})) {
      if (typeof tags === 'object') _tagCfg[cacheName(page)] = tags;
    }
  }
  return _tagCfg[require('path').basename(file)] || null;
}
function applySpeakerTags(text, file) {
  const tags = speakerTagsFor(file);
  if (!tags) return text;
  const names = Object.keys(tags);
  const out = [];
  let pending = null;
  for (const raw of text.split('\n')) {
    const t = raw.trim();
    if (names.indexOf(t) >= 0) { pending = tags[t]; continue; }
    let line = raw;
    for (const n of names) {
      const m = t.match(new RegExp('^' + n + '\\s*(?=[A-Z])'));
      if (m) { line = tags[n] + ' ' + t.slice(m[0].length); break; }
    }
    if (pending && t) { line = pending + ' ' + line.trim(); pending = null; }
    out.push(line);
  }
  return out.join('\n');
}

function cacheName(page) {
  return page.split('/').pop().replace(/\.s?html$/, '') + '.txt';
}

// Verse pages (Lucretius) print a line number every five verses at the end of
// the line, after a run of spaces - `immortali aevo summa cum pace fruatur 45` -
// sometimes with a letter for an editor's inserted line (`164a`), and mark a
// lacuna with a line of `* * *` that can carry a number of its own. Latin verse
// never contains a digit, so a trailing number is always the page's and never
// the poet's. Returns one entry per verse: { n, text }, where n is the printed
// number where there is one and null otherwise.
// v2.0.0: the Augustan poets' pages use the same convention (Virgil, Horace,
// Tibullus and Sulpicia, Propertius, Ovid, Grattius, Manilius).
const VERSE_PAGE = /^(lucretius\/|vergil\/|horace\/|ovid\/|tibullus\d|prop\d|grattius|manilius\d)/;
function verseLines(text) {
  const out = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (/^\*[\s*]*\*\s*[0-9a-z]*$/.test(line)) { out.push({ lacuna: true }); continue; }
    const m = line.match(/^(.*?\S)\s*(\d+[a-z]*)$/);
    if (m && /[A-Za-z]/.test(m[1])) out.push({ n: m[2], text: m[1] });
    else out.push({ n: null, text: line });
  }
  return out;
}
function verseText(text) {
  return verseLines(text).filter(v => !v.lacuna).map(v => v.text).join('\n');
}

module.exports = {
  stripHtml: stripHtml, normalise: normalise, applySpeakerTags: applySpeakerTags, verseLines: verseLines, verseText: verseText, VERSE_PAGE: VERSE_PAGE,
  stripBareSections: stripBareSections, markBareSections: markBareSections, barePages: barePages, cacheName: cacheName
};
