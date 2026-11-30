# PROGRESS - session handoff

A snapshot for continuing in a future session. For full chronological history see
`CHANGELOG.md` and `daily_log.md`; for the practice-passage selections see
`practice_fragments_reference.md`.

Repo: `github.com/enricogiorgiodiomede/latinsuperapp` (branch `main`).

---

## >>> THE MAIN JOB (the user, 2026-11-20): VIRGIL TO 100 <<<

**Where the app stands:** v2.1.6 (cache `?v=290`), bank 756, verify 608/0. Augustus' Age live since v2.0.0. **Advanced settings** (metre marks + accentual/quantitative readings, caesuras in the readings, synaloephas drop only vowel (+ m)) live on all 30 Eclogue, 14 Georgics and 13 Aeneid excerpts (1121 verses; check with tools/audit_scansion.js): js/advanced.js, js/scansion.js, js/scansion-data.js (built by tools/build_scansion.js, checked against hypotactic.com).
**Virgil: Releases 1, 2, 3, 4, 7 and 8 done** (R4 = Georgics I in v2.1.4; R8 = Aeneid I in v2.1.5 and Aeneid IV in v2.1.6, both brought forward by the user) (Eclogues 1-10: **the Bucolica complete at 30** in v2.1.3; Georgics IV's Aristaeus/Orpheus/signature brought forward in v2.1.2 for the user's class).
The plan, with every verse range and the release table: `C:\Users\enric\.claude\plans\now-let-s-plan-the-breezy-dragonfly.md`;
the running record: practice_fragments_reference.md, "Virgil". **Next:** ask the user: the user said the Aeneid IV jump was the last one, so R5 (Georgics II + III) is the plan's next; still owed from R8/R10: Polydorus (Aen. III.22-48) and Palinurus (Aen. V.835-861). Version numbers are the user's.

**Deferred, on the list:** the user's notes on the Virgil excerpts (they are starting to study Virgil; fold in when
sent; Ecl. 8, 9, 10 still unreviewed). **Eclogues 2, 6, 7 and 8 need at least one more excerpt each** (the user,
25/11: "undercooked" at two), to do with the notes top-up; ask first. Scanned Augustan examples on the hexameter, Sapphic and elegiac metre pages. The other Augustan authors'
top-ups after Virgil. The two older owed jobs: reorder other authors' notes; re-read 15 Pro Caelio / De Oratore
translations. Later: Varro and Nepos.
---

## What the project is

A static, **no-build web app** (plain HTML/CSS/vanilla JS, no frameworks) for exploring Roman
(Latin) authors and practising translation. The **Archaic Era** and **Caesar's Age** are both live
(as of v1.0.0, 2026-06-30); the other three eras are placeholders.

Pages:
- `index.html` - home: 5-era menu (only Archaic live), era intro panel, author grid.
- `author.html` - author detail: portrait(s), biography, main works, style, a **per-criterion
  difficulty bar chart** + an **overall evaluation** badge, and a "Practice translation" button.
- `practice.html` - practice: **one fragment at a time** + a **"Next fragment ->"** button.
- `practice-select.html` - text chooser (Plautus, Terence, Caecilius, Varro; **Cicero nests one level
  deeper**: category -> work).
- `version.html` - the per-release excerpt list (`?v=X`).
- `metre.html` - the metre reference (`?m=<id>`, plus the excerpt to walk back to). v1.15.0.
  With no `?m=` it lists the metres. The metre of an excerpt is NOT a field on the fragment:
  it lives in the `ASSIGN` table in `js/metres.js`, checked against the bank by
  `tools/check_metres.js`.
- `tools/` - the fragment pipeline; see `tools/README.md`.

**Languages:** a **flag toggle** in the red header switches the whole interface EN<->IT
(persisted in `localStorage`, applied on reload; Latin excerpts never translated). Author
biography/works/style + era intro switch too (from `italian_translations_archaic.md`). Author
**names** switch to Italian forms and dates show **"a.C."** (data.js `AUTHOR_NAMES_IT` +
`localizeDates`). Every practice fragment now also has `titleIt`/`descriptionIt`/`analysisIt`
in `js/fragments.js` (shown in IT mode; practice.js falls back to English). Citations localize
at render time (`Act/Scene`->`Atto/Scena`, Roman numerals, `Prologue`->`Prologo`). All Italian
uses **proper accents** (the apostrophe-style `e'`/`piu'`/`virtu'` was normalized this session;
`build_content_it.js` does it for author prose, fragment IT fields are authored with accents).
The full Italian translation pass is **DONE**.

## Architecture / where things live

- `js/data.js` - **era-aware**: an `ERA_CONFIG` registry maps each available era (archaic, caesar)
  to its markdown file, image folder (`images_archaic/` / `images_caesar/`), and slug→portrait
  lookup. Loads + parses the per-era draft (fetch over http, embedded fallback `js/content.js` for
  `file://`, which now holds `__ARCHAIC_MD__` + `__CAESAR_MD__`); **scrubs tier/ranking language**
  from displayed prose; exposes `LatinData` (eras, authors, bio/works/style). To add an era: add an
  `ERA_CONFIG` entry, flip its `ERAS` `available:true`, drop its images in the folder, regenerate
  content.js + content-it.js, add ratings + fragments.
- `js/content.js` - GENERATED embedded copy of the drafts. **Regenerate from BOTH era drafts in one
  step** (`window.__ARCHAIC_MD__` + `window.__CAESAR_MD__`); the one-liner in README.md only writes the
  archaic one and would silently drop Caesar's Age. Then `node build_content_it.js` for the Italian.
  Since v1.6.5 `data.js` also cache-busts its runtime fetch of the drafts, so edited prose actually
  reaches returning readers.
- `js/ratings.js` - per-author difficulty data (4 criteria + overall evaluation). `js/chart.js` -
  the SVG bar chart.
- **`js/fragments.js` - THE PRACTICE FRAGMENT BANK (`window.PracticeBank`). Single source for
  practice content. This is the active work area.**
- `js/markdown.js`, `js/ui.js` (DOM helpers + breadcrumb), `js/menu.js` (era menu), `js/home.js`,
  `js/author.js`, `js/practice.js`, `js/select.js`, `js/version-list.js` (the `version.html?v=X`
  excerpt-list page), `js/metres.js` + `js/metres-it.js` (the metre reference and the
  excerpt-to-metre table) and `js/metre-page.js`. `css/styles.css` - all styles.
- **`js/i18n.js` (`window.I18n`) - the EN/IT string dictionary, persisted language state, `t()`
  lookup (English fallback), and the header flag toggle. Every module pulls user-facing strings
  from `I18n.t(...)`; the HTML pages tag static text with `data-i18n`.** `js/content-it.js` -
  GENERATED Italian biography/works/style + era intro (run `node build_content_it.js` to
  regenerate from the Italian working file; `data.js` overlays + scrubs it via `scrubRankingIt`
  when lang=it).
- `archaic_era_draft.md` - the long-form reference doc (the user edits this to add prose/excerpts
  and asks me to wire it up; don't reformat it unprompted). `italian_translations_archaic.md` -
  the user's Italian working file. `practice_fragments_reference.md` - record of selected
  practice passages (source, line refs, proofread status).

## Conventions / decisions - FOLLOW THESE

1. **Commit + push every change immediately** (don't wait to be asked). Date `CHANGELOG.md` by the
   REAL day (check `git log`). `daily_log.md` is auto-updated nightly by the `daily-log-updater`
   scheduled task (~23:51 local).
2. **Cache-busting**: every JS/CSS include in the **7** HTML files carries `?v=N`. **Bump N**
   (`sed -i 's/?v=OLD/?v=NEW/g' index.html author.html practice.html practice-select.html version.html metre.html 404.html`)
   whenever you change a JS/CSS file. **Currently `v=248`.** Bump it AFTER the last JS/CSS edit of the release, not before: in v1.15.0 the
   token moved first and js/changelog.js changed afterwards, so the preview browser cached a stale copy
   under the new token.
3. **Practice fragment bank** (`js/fragments.js`), `PracticeBank.authors[slug]`:
   `{ needsSelection, selectHeading, works: [ { id, label, labelIt?, fragments: [...] } ] }`.
   Each fragment: `{ title, citation, source, description, latin, italian, english, analysis,
   titleIt, descriptionIt, analysisIt }`. **The site is now bilingual: every new fragment MUST
   carry titleIt/descriptionIt/analysisIt** (proper accents è/à/ù/é/ò, never apostrophe-style;
   Italianize character names in the IT prose only - e.g. Davo, Cremete, Gnatone, Formione - and
   keep Latin excerpts + English + the speaker labels untouched).
   - `latin`/`italian`/`english` are `>`-prefixed (render as blockquotes); `analysis`/`*It` plain prose.
   - **`source`** = the website/edition the Latin came from (REQUIRED on every fragment).
   - `labelIt` (optional, per work) = Italian chooser/counter label; only set when the title is
     Italianized (Plautus: Amphitruo->Anfitrione, Pseudolus->Pseudolo). Latin play titles stay as
     `label` for both languages. Short IT chooser names (Plauto/Terenzio) live in `select.js`'s
     `IT_SHORT` map.
   - **Citations localize automatically**: `practice.js` `localizeCitation()` turns
     `Act N, Scene N` into `Atto N, Scena <Roman>` and Prologue->Prologo in IT mode. Keep the play
     title Latin in the citation. Write citations in English; do NOT pre-translate them.
   - **To add fragments, use `tools/` - do NOT hand-write a throwaway script any more.** See
     `tools/README.md`: fetch_sources -> extract -> apply_batch -> verify. The applier round-trips the
     file (`head + JSON.stringify(AUTHORS,null,2) + ';' + tail`), so the diff is only the new content,
     and it re-sorts each touched work by section number. `tools/reorder_works.js` handles work order.
     (Pre-v1.7.0 batches used one-off scripts: `add_miles.js`, `add_plautus.js`, `topup.js` etc. in
     git history. Same technique, now packaged.)
4. **Practice UX**: one fragment at a time; "Next fragment ->" steps **sequentially** (1/N -> 2/N
   -> wrap). Order fragments within a work chronologically (by line number). `needsSelection`
   authors route through `practice-select.html` first; works with 0 fragments are hidden there.
5. **Citations**: comedy fragments use **"(Comedy, Act N, Scene N, vv. start-end)"** (the Prologue
   is the one exception). `citation` is the scholarly reference; `source` is where the text was got.
6. **User's content guidance**:
   - Each comedy's fragments must come from **different parts of the play** (not clustered) and
     include **at least one famous passage** (others famous or lesser-known-but-interesting).
   - **Vary difficulty** within each text (some passages harder).
   - **Analyses short**, tailored to the passage's length and how much hidden meaning it carries.
   - Every fragment: original Italian + English (never copied), analysis, title, citation, source.
7. **Sourcing ("draft + proofread", agreed)**: Latin from The Latin Library
   (`thelatinlibrary.com/plautus/<play>.shtml`; Terence `ter.<play>.html`; Cato; fragmentary
   authors via Attalus / PHI). **Best method (used for Miles/Pseudolus/Terence): `curl` the whole
   play page**, then `sed`-strip the HTML tags and `&nbsp;`/`&amp;`/`&#151;` entities, then `grep`
   for the famous line and read the surrounding lines. Most pages carry line numbers (every ~5
   lines) and act/scene markers; a few don't (Phormio uses `{Sp.}` speaker braces and no act
   markers; **Adelphoe `ter.adel.html` has NO line numbers and no inline act/scene markers** - use
   canonical numbering and flag for proofread). Normalize editorial marks (`<...>` supplements,
   `(h)`/`(e)` optional letters) into clean text; keep TLL orthography (archaic spellings, elision
   apostrophes like `eiu'`, `Davo'`). **Flag all new Latin for the user's final proofread.**
   (WebFetch also works but refuses long continuous quotes; curl is far easier.)

## Current content state (fragment bank)

| Author (slug) | Works (fragment count) |
|---|---|
| Livius Andronicus | Odusia (3) |
| Gnaeus Naevius | Bellum Poenicum (2) + Epitaph (1) |
| Quintus Ennius | Annales (3) |
| **Plautus** *(needsSelection)* | **DONE: 10 comedies, 5 each = 50 frags** (v1.4.0): Amphitruo · Asinaria · Aulularia · Bacchides · Casina · Menaechmi · Miles Gloriosus · Mostellaria · Pseudolus · Truculentus (all alphabetical, all 5) |
| Cato the Elder | De Agri Cultura (10) |
| **Caecilius Statius** *(needsSelection)* | Plocium (5) · Other plays (3) |
| **Terence** *(needsSelection)* | Andria (5) · Hecyra (5) · Heautontimorumenos (5) · Eunuchus (5) · Phormio (5) · Adelphoe (5) |
| Pacuvius & Accius | Niptra (1) + Chryses (2) · Atreus (1) + Brutus (2) |
| Gaius Lucilius | Saturae (8) |
| Pomponius & Novius | Fullones (1) + Galli Transalpini (1) + Kalendae Martiae (1) · Maccus Exul (1) + Atellanae (2) |

**Caesar's Age (live as of v1.0.0)** - all `needsSelection:false`, fragments cycle on the practice page:

| Author (slug) | Eval | Fragment(s) |
|---|---|---|
| Marcus Terentius Varro | Manageable | **needsSelection** (work chooser): De Re Rustica (5) · De Lingua Latina (3) · Saturae Menippeae (3) = 11 |
| Cornelius Nepos | Good Exercise | **De Viris Illustribus (8)**: Praefatio, Themistocles, Alcibiades, Epaminondas, Pelopidas, Hannibal, Cato, Atticus |
| Quintus Hortensius Hortalus | **NA (grey badge, no chart)** | Cicero, Brutus 6 (1) |
| Publius Nigidius Figulus | **NA (grey badge, no chart)** | Gellius, NA X.9 (1) |
| **Marcus Tullius Cicero** *(needsSelection, NESTED chooser)* | Very Difficult | **Speeches (116 across 19 works, v1.5.0-v1.7.7), CHRONOLOGICAL**: **THE VERRINES ARE CLOSED AT 25 (5x5), 7 works: Divinatio 3 · Actio Prima 3 (cited BY CHAPTER) · II.1 3 · II.2 3 · II.3 3 · II.4 De signis 5 · II.5 De suppliciis 5** · **In Catilinam I 10 · II 7 · III 7 · IV 8 = 32** · Pro Archia 8 · **Pro Caelio 8** · **In Pisonem 8** · Pro Milone 8 · **Philippica I 7 · II 8 · IV 5 · XIV 7 = 27 (THE PHILIPPICS ARE FINISHED)**. **Letters (26 across 4 works, v1.8.0-v1.8.2)**: Ad Atticum 8 · Ad Familiares 8 · Ad Quintum 5 · Ad Brutum 5, all cited BY BOOK AND LETTER. **PHILOSOPHICAL FINISHED: 48 across 10 works, v1.8.3-v1.9.4**: De Re Publica 5 · Somnium Scipionis 5 · Paradoxa Stoicorum 3 · Tusculanae 5 · De Natura Deorum 3 · De Divinatione 3 · **De Fato 3** · De Senectute 8 · De Amicitia 8 · De Officiis 5, in PHIL_ORDER (chronological). **RHETORICAL FINISHED: 26 across 5 works, v1.10.0-v1.10.3**: De Oratore 8 · Brutus 5 · Orator 5 · De Optimo Genere Oratorum 3 · **Topica 5**, in RHET_ORDER. **CICERO IS COMPLETE at 216 across 38 works** - well over a third of the whole bank, and closed for a good while by the user's decision. (216 total across 38 works) **+3 on 13/10/2026, a school request inside v1.16.1: Pro Caelio 47-48 and 49-50 (now 10), De Oratore I.30-31 new and I.32-33 rebuilt as I.32-34, then II.51-54 on 15/10 (now 10) = 220.** |
| **Gaius Julius Caesar** *(needsSelection, NESTED chooser, v1.11.0)* | Good Exercise | **Two groups, ten book-works**: `bellum-gallicum` = `bg-i`..`bg-vii`, `bellum-civile` = `bc-i`..`bc-iii`, all mapped in sources.json. Filled so far: **Book I 6** (1, 13, 29, 39, 40.10-15, 53) · **Book II 4** (1, 20-21, 25, 27-28) · **Book III 3** (13, 14, 16) · **Book IV 5** (5, 14-15, 17, 25, 33) · **Book V 7** (7, 14, 27, 30, 37, 44, 48) · **Book VI 6** (11, 13, 14, 16, 21, 28) · **Book VII 9** (3, 4, 14, 15, 28, 52, 73, 77.12-16, 89) · **BC I 1** (7) = **41**. **THE GALLIC WAR IS COMPLETE at its allocated 40**, all seven books closed; what remains of the campaign is the Civil War (29 new) and Hirtius (42 new). Empty books are hidden by `PracticeBank.works()` until filled. |
| **Aulus Hirtius** *(needsSelection, flat chooser, v1.11.0)* | Manageable | **Two works**: `bellum-gallicum-viii` (BG VIII praef.) · `bellum-alexandrinum` (1, 2). Work ids deliberately distinct from Caesar's - sources.json is keyed by work id and shared across authors. (3) |
| Titus Lucretius Carus | Very Difficult | DRN I.80-101 Iphigenia (1) |
| **Gaius Sallustius Crispus** *(needsSelection, flat chooser, v1.16.0)* | START PRAYING, BOY | **THE PLAN: 70 = Caesar's count. De Coniuratione Catilinae 30 (v1.16.0-v1.16.5) then Bellum Iugurthinum 40 (v1.16.6-v1.16.13), 5 per release, stop and report after each.** **Since v1.16.14 the Latin of both works comes from PERSEUS (Ahlberg, Teubner 1919) with the archaic spellings, built by `tools/perseus_page.js` and checked case-blind; Perseus typos carry `emend`. The notes were reordered in v1.16.14 so additions sit next to the text they discuss - add any future note paragraph in its place, not before the Grammar notes.** Two works, `de-coniuratione-catilinae` and `bellum-iugurthinum`, cited by ARABIC chapter and section with `**n.**` subsections like Caesar. Filled so far: **Catilina 30 - COMPLETE** (1, 3.3-4.5, 5, 7, 9, 10-14, 15, 20.2-8, 20.9-17, 22, 23, 25, 31.4-9, 33, 35, 37, 38, 51.1-8, 51.20-31, 52.7-12, 52.19-23, 54, 55, 58.8-21, 60, 61) · **Iugurtha 40 - COMPLETE** (1, 4, 5, 6, 8, 10, 12, 14.1-6, 14.20-25, 15, 17, 18, 19, 26-27, 29, 31.9-16, 31.21-29, 33-34, 35, 38, 41, 42, 44, 51, 63, 64, 66-67, 71-72, 73, 79, 85.10-17, 85.29-37, 86, 91, 93, 95-96, 101, 102, 113, 114) = **70 - THE SALLUST EXPANSION IS COMPLETE (v1.16.13, 08/11/2026)**, the same as Caesar. Sections for the Iugurtha: `node tools/xml_sections.js phi0631.phi002 <chapters>` (the CTS API fails or overruns). Full chapter list per release in `practice_fragments_reference.md`. |
| **Gaius Valerius Catullus** *(needsSelection, flat chooser, v1.17.0)* | Manageable | **THE PLAN: 60 = 20 per part, 8 releases (see practice_fragments_reference.md).** `catullus-polymetra` **20, COMPLETE** (v1.17.0: 1, 2, 3, 5, 7, 8, 10, 11, 13, 16; v1.17.1: 22, 30, 31, 32, 36, 41, 46, 49, 50, 51) · `catullus-carmina-docta` **20, COMPLETE** (v1.17.4: 61 vv. 1-35, 61 vv. 211-235, 62 vv. 39-58, 63 vv. 1-26, 63 vv. 50-73; v1.17.5: 64 vv. 1-21 rebuilt from the launch vv. 1-7 (tag 1.0.0), 50-70, 132-153, 186-201, 215-237; v1.17.6: 64 vv. 238-253, 323-337, 384-408, 65 (whole, v. 9 lost), 66 vv. 1-14; v1.17.7: 66 vv. 39-50, 67 (explicit), 68 vv. 1-24, 41-72 (v. 47 lost), 89-104) · `catullus-epigrammata` **20, COMPLETE** (v1.17.2: 70, 72, 73, 75, 76, 77, 79, 83, 84, 85; v1.17.3: 86, 87, 92, 93, 95, 96, 101 rebuilt, 107, 109, 116) = **60 of 60: CATULLUS COMPLETE (v1.17.7)** |

Caesar images live in `images_caesar/` (Figulus's portrait is Pythagoras - no ancient likeness of
Nigidius survives). Many portraits carry a small **"this image is invented/uncertain" note** shown in
its own column on the right of the hero (`IMAGE_NOTE` in data.js, rendered by author.js as
`.portrait-note`, bilingual; spans both eras - Livius/Naevius/Ennius/Plautus/Terence, Pacuvius+Accius,
Pomponius+Novius, Varro, Nepos, Hortensius, Hirtius, Lucretius, Figulus). Caesar fragments carry no `analysisIt` from the docs (the IT excerpt sections
have only the translation), so Italian analyses were authored fresh during the v1.0.0 build.

## What remains (the plan)

- **Plautus**: DONE - 6 comedies (Pseudolus 3 + Mostellaria 3 + Amphitruo 4 + Aulularia 3 +
  Miles Gloriosus 3 + Menaechmi 4). Menaechmi: prologue, Peniculus, the Act V.1 mistaken-identity
  quarrel (vv.701-752), and the Act V.2 feigned-madness scene (vv.829-852) - the only work with 4.
- **Terence** (6 plays): **DONE - now 5 fragments per comedy** (was 3; +2 each in v1.1.2, 2026-07-07) -
  Andria, Hecyra, Heautontimorumenos, Eunuchus, Phormio, Adelphoe (5 each = 30 total). See the v1.1.2
  entry below for the added passages.
- **Caecilius**: DONE (extended to 5+3 in v1.1.1, 2026-07-06). `Plocium` now has 5: the 3 Gellius
  passages (NA II.23.10/13/21) plus "Vivas ut possis..." (Donatus, ad Andriam) and "Placere occepit
  graviter, postquam emortuast" (Nonius 314,21). `Other plays` now has 3: old age (*De Senectute* 25),
  *Synephebi* (*Tusc.* I.31), and "Saepe est etiam sub palliolo sordido sapientia" (*Tusc.* III.56).
- **Fragmentary authors**: ALL DONE. Cato (10, v1.1.5); Livius (3), Naevius (3), Ennius (3); Pacuvius (3),
  Accius (3), Novius (3), Pomponius (3). The Archaic Era practice bank is complete (3 per author,
  except Cato 10, Lucilius 8, and the multi-comedy authors Plautus/Terence).
- Optional: mirror the new practice Italians into `italian_translations_archaic.md`.

Per new fragment: verified Latin + source, original IT+EN + IT metadata (titleIt/descriptionIt/
analysisIt, proper accents), short tailored analysis, title, citation; spread across the work;
>=1 famous per comedy; chronological order; bump cache; verify in preview (no console errors);
commit + push; update `CHANGELOG.md`, `practice_fragments_reference.md`, and this file (table +
cache `v=`).

### >>> LIVE at v1.4.0, cache ?v=72 -- IN PROGRESS: FLESH OUT CAESAR'S AGE (Archaic done; NOT Augustan) <<<

**v1.3.0 (2026-07-20, CEST): the big Plautus job (new comedies).** Added 3 comedies at 5 excerpts each -
**Asinaria, Casina, Truculentus** (15 new fragments, all tagged `version: 1.3.0`, so the VIP badge now
sits on them) - and **reordered the Plautus `works` array alphabetically** (the chooser renders array
order; ORDER = Amphitruo, Asinaria, Aulularia, Bacchides, Casina, Menaechmi, Miles Gloriosus, Mostellaria,
Pseudolus, Truculentus). Plautus is now **10 comedies / 38 fragments**. Built with a throwaway Node script
(`add_plautus.js`: window-shim + eval, push 3 works, sort by ORDER, re-emit `head + JSON.stringify + tail`).
**Scope note (user, 2026-07-20):** this round was **new comedies only**; the existing 7 comedies were NOT
topped up to 5 (Amphitruo & Menaechmi stay 4, the other five stay 3) - that top-up is a **future task**.
**Proofread status (user, 2026-07-20):** **Asinaria + Casina are well-preserved -> self-proofread, NO user
proofread.** Casina's verse *numbers* are the only approximation (TLL prints none); each Casina fragment now
carries an in-app note saying so, appended to its `analysis`/`analysisIt` (added v1.3.0 follow-up, cache
v68). **Truculentus PROOFREAD by the user (2026-07-20, cache v69):** fixes applied - II.5 citation 447->**448**-460
(+ restored em-dashes `nimio -- minus` / `dolorem -- dolus`, moved `dolorem` to its own verse, `<nunc>` v.458
back in brackets + noted as an editor's fill); III.2 citation 668->**669**-678 (+ restored `<ego>` v.674 and
`qui<d metuam>?` v.675, noted); IV.3 citation 770-779 -> **775-784** (text unchanged). Frags 1-2 were already
fine. **All three new comedies now proofread/confirmed.** Citations: Casina uses "(Casina, Act N, vv. X-Y)"
with no scene number (TLL doesn't number Casina scenes).

**v1.2.2 (2026-07-14, EEST):** the version badges are now **clickable links** (`makeVersionBadge` builds an
`<a href="version.html?v=<version>">`; CSS restores `pointer-events` + hover). New page **`version.html` +
`js/version-list.js`**: lists every excerpt of one version (`?v=X`), sorted by author name then work/subject
(Nepos sub-sorted by the character parsed from the citation), each row deep-linking to the exact excerpt via
a new **`?frag=N`** param on `practice.js` (1-based pool index); prev/next arrows walk the versions that
actually added excerpts (distinct fragment versions). VIP badge -> newest version, papyrus -> its own. The
**What's New log now shows a release time**: every `js/changelog.js` entry has `time` (HH:MM, from the git
commit that shipped it) + `tz`; `whatsNew.released` template is now "Released {date}, {time} {tz}". Historical
= CEST, v1.2.2 = EEST (user in Greece). Also corrected six changelog dates to their real commit days
(0.9.8-0.9.10 -> 2026-06-26, 0.9.11-0.9.13 -> 2026-06-27; they had been bunched at 06-19).


**Version tracker (v1.2.0 addition; tags corrected in v1.2.1, cache v64):** every fragment in
`js/fragments.js` has a `version` field (app version it was first added in). `practice.js` computes the
newest version site-wide (max over fragment `version` fields, floor 1.0.0 - NOT the release number) and
shows a top-right badge per excerpt: **papyrus scroll** "Added in v.X" (deep-red text) for older ones,
**red "NEW!" VIP banner** (golden text) for the newest version's fragments. Self-maintaining: the VIP
moves to the next batch automatically when newer excerpts get a higher version. Badge markup in
`practice.js` (`makeVersionBadge` + `LATEST_VERSION`), styles in `css/styles.css`
(`.excerpt-version-badge.is-papyrus` / `.is-vip`, both CSS-drawn, no images), i18n `badge.addedIn`/
`badge.new`. Current VIP set = the 7 Nepos excerpts (v1.2.0, the max). **When adding a new excerpt batch:
tag the new fragments with the new version** (the version-tracker floor is `1.0.0`, so anything you leave
untagged shows as 1.0.0 - always set it).
**v1.2.1 correction:** the v1.2.0 back-fill script had wrongly tagged ALL pre-1.0.0 fragments as `1.0.0`.
Every Archaic fragment is now tagged with its real historical version, traced through the CHANGELOG:
launch originals=**0.1.0** (the 14 first fragments), Naevius Trojan wives=0.4.1, Plautus
Mostellaria+Amphitruo=0.6.0 / Aulularia=0.6.2 / Miles=0.8.0 / +2 Pseudolus=0.8.1 /
Menaechmi=0.9.11-0.9.13 / Bacchides=0.9.15, Terence originals=0.9.0-0.9.5, Caecilius +4=0.9.6, Cato
+4=0.9.7, split big-three poets=0.9.8, rest of fragmentists=0.9.9-0.9.10; Caesar's-Age (1.0.0+),
Varro-new=1.1.0, Caecilius-new=1.1.1, Terence-new=1.1.2, Lucilius=1.1.3/1.1.4, Cato-new=1.1.5,
Nepos-new=1.2.0 were already correct. Re-tag done by a scratch Node script (walk AUTHORS, set `version`,
re-emit via `head + JSON.stringify(AUTHORS,null,2) + ';' + tail` - the file round-trips byte-identical, so
the diff is only the changed version lines). Also v1.2.1: **VIP banner restyle** (brighter flat red
`#f01818->#e60f0f`, stripes removed, `top: -1px` so the gold roller straddles the card's top edge).

**Plan set 2026-07-06.** The user does NOT want to start the Augustan Era yet (that draft isn't written).
Instead, extend the Archaic Era practice bank and flesh out Caesar's Age. **Caecilius is DONE (v1.1.1).**

**Per-author update scope (user, 2026-07-06)** - how much each author will still grow:
- **DONE / no more** (enough already): Livius Andronicus, Naevius, Ennius, **Caecilius** (done v1.1.1),
  Pacuvius/Accius, Pomponius/Novius, Hortensius/Figulus.
- **Small** (a few more, for now): ~~**Terence**~~ **DONE v1.1.2 (5/comedy)**, ~~**Lucilius**~~ **DONE v1.1.3 (now 7)**.
- **Large** (main expansion): ~~**Plautus**~~ **DONE v1.4.0**, ~~Cato~~ **DONE v1.1.5**, **Varro** (more later,
  not now - already has 11), and the rest of Caesar's Age: ~~Nepos~~ **DONE v1.2.0**; **Cicero IN PROGRESS
  (Speeches done v1.5.0; Letters + Philosophical + Rhetorical still to build)**; still to do =
  **Caesar, Hirtius, Lucretius, Sallust, Catullus**.

**=== SESSION HANDOFF (updated 2026-08-24) ===**
Current: **v1.9.1, cache ?v=106**, pushed, tree clean. Archaic is complete (Plautus 10 comedies /
50 frags since v1.4.0). Caesar's-Age flesh-out in progress: **Nepos done (1->8, v1.2.0)**;
**Cicero is the big active job and is now the largest author in the app at 118 excerpts** (Plautus 50).

**Cicero's Speeches: 116 fragments across 19 works, in chronological order of delivery** -
**the Verrines, 7 works and CLOSED at 25 fragments (5x5)** (Divinatio 3, Actio Prima 3, II.1 3,
II.2 3, II.3 3, II.4 De signis 5, II.5 De suppliciis 5) · In Catilinam I 10, II 7, III 7, IV 8 (**the Catilinarians are finished, 32**) ·
Pro Archia 8 · Pro Caelio 8 · In Pisonem 8 · Pro Milone 8 · Philippica I 7, II 8, IV 5, XIV 7
(**the Philippics are finished, 27**).
His other three categories are barely started: **Letters 1** (Ad Atticum I.16), **Philosophical
works 1** (De Amicitia 20), **Rhetorical works 0**.

**THE PIPELINE NOW LIVES IN `tools/`** (added 2026-08-23). It used to be throwaway scripts in a
session temp folder, which meant every new chat rebuilt it from scratch. Read `tools/README.md`
first. The loop is: `node tools/fetch_sources.js` (cache the Latin Library pages; the cache is
gitignored) -> `node tools/extract.js spec.json passages.json` (cut passages verbatim; **never
retype Latin**) -> `node tools/apply_batch.js passages.json frags.js <version>` -> `node
tools/verify.js` (**must report 0 mismatched** - it checks every Latin field against its source).
`tools/sources.json` maps work id -> source page and must gain an entry for each new work.
`create_works.js` adds new works, `reorder_works.js` re-sorts the speeches chronologically.
**ROADMAP for the rest of the Speeches group (saved on the user's instruction, 2026-08-22).** Same
rules as the v1.6.x batches: 3-5 excerpts per patch release, self-proofread, tagged with the release
version, **pause for review after each**.
- ~~**v1.6.6**~~ DONE 23/08: **Pro Archia 3 -> 8** (1, 18, 25, 28, 32).
- ~~**v1.6.7**~~ DONE 23/08: **Pro Milone 3 -> 8** (28-29, 32, 57, 72, 84).
- ~~**v1.7.0**~~ DONE 23/08: **Pro Caelio** (3) + **In Pisonem** (3) + **Philippics I, IV, XIV** (3 each) = +15.
  Sources confirmed live: `cicero/cael.shtml`, `cicero/piso.shtml`, `phil1/phil4/phil14.shtml`.
**Roadmap shifted by one on 2026-08-24 at the user's instruction**, because deepening all four
Philippics is +15 and was split into two releases rather than shipped as one.
- ~~**v1.7.1**~~ DONE 24/08: **Philippica I 3 -> 7** (7, 11-12, 18, 26) + **Philippica IV 3 -> 5** (5, 12) = +6,
  plus a clause-by-clause translation-accuracy pass over all 12 fragments of those two speeches.
- ~~**v1.7.2**~~ DONE 24/08: **Philippica II 3 -> 8** (28-29, **44**, 67, 85-86, 104) + **Philippica XIV
  3 -> 7** (6, 10, 23, 27) = **+9**, with the translation-accuracy pass over all 15 fragments of those
  two speeches. **II.44 restored at the user's explicit instruction (2026-08-24)**, reversing the
  v1.5.0 exclusion; the excerpt stops at the end of 44 and **deliberately does not run into 45**, which
  the user confirmed after being shown what 45 contains. **THE PHILIPPICS ARE NOW FINISHED** (I 7, II 8,
  IV 5, XIV 7 = 27).
- ~~**v1.7.3**~~ DONE 25/08: **Pro Caelio 3 -> 8** (1, 12, 18, 37-38, 62), including the two passages the
  user asked for by name, the **Palatina Medea** (18, quoting Ennius) and the **quadrantaria** joke (62).
  Also fixed `tools/strip.js`, which was deleting `<br>` without a separator and welding verse lines
  together; all sources re-fetched, bank still 0 mismatched.
  **v1.7.3 follow-up the same evening (NOT a separate version - the user asked for it to stay 1.7.3):**
  proofread + extended **Pro Caelio 12** to the end of the section on the user's check against Poesia
  Latina, emending TLL's *ex contrarus* to *ex contrariis*; added **`emend` support to `apply_batch.js`
  + `verify.js`** so a declared correction stays machine-checked (see below). No new excerpts; the
  fragment keeps its `1.7.3` tag. Cache went `?v=87` -> `?v=88`.
- ~~**v1.7.4**~~ DONE 25/08: **In Pisonem 3 -> 8** (VI, XI, XIX, XXVI, XLI), spread over all 41
  chapters. **`apply_batch.js` now sorts Roman-numeral chapter citations**, so the reorder-by-hand
  trap flagged here is gone. It also **normalises line endings and asserts its head/tail markers**:
  with `core.autocrlf=true` a `git checkout` returns CRLF, `indexOf` returned -1 and `slice(-1)`
  silently truncated the whole bank to one character. That happened during this build and is fixed.
- ~~**v1.7.5**~~ DONE 26/08: **In Verrem SPLIT INTO 7 WORKS** (user's decision 25/08, superseding the
  2026-08-20 "keep it as one work" call) + **II.4 2 -> 5** (4-5, 106-107, 115) and **II.5 1 -> 5**
  (26-27, 100, 118-119, 169-170), +7. **Corrected the false `sources.json` note**: all seven parts ARE
  on TLL - the slug is `ver1`, not `verres.1`, and the Divinatio is `caecilium`. Hardened
  `create_works.js` + `reorder_works.js` against the CRLF truncation bug.
- ~~**v1.7.6**~~ DONE 26/08: **the five empty Verrine works filled** (+8) - Divinatio 1-2 and 40-43,
  Actio Prima ch. I and ch. XIV, II.1 53-54 and 104-105, II.2 2-3, II.3 47. **THE VERRINES ARE
  FINISHED at 18 across 7 works**, the largest single work in the app. The **Actio Prima is cited BY
  CHAPTER in Roman numerals** (`[I]`, `[XIV]`), since TLL's `ver1` prints 18 chapter numbers as
  `[1]`-`[18]` and printing Arabic would read as sections; `verify.js` strips both forms, so it still
  checks verbatim. **Second `emend` in the bank**: TLL's *in bis rebus* (II.1.105) -> *in his rebus*,
  confirmed on Poesia Latina.
- ~~**v1.7.7**~~ DONE 26/08: **the Verrines closed at 25 (5x5)** (+7) - the five thinner parts to 3
  each: Divinatio 19-20, Actio Prima ch. XI, II.1 46-47, II.2 86 and 192, II.3 120 and 207. **The
  user's call: no part should be left with only one or two.** Third `emend` (a stray full stop at
  II.1.46, confirmed on Poesia Latina), which slightly **widens the emendation policy to plain errors
  of any kind confirmed against another edition**, still never variants or orthography. Accuracy pass
  found a real error in a v1.7.6 note (*horreum*/*perfugium* named at II.2.2-3 but not in the text;
  the words are *subsidium*/*receptaculum*).
- ~~**v1.7.8**~~ DONE 27/08: **housekeeping, no new excerpts** (so the NEW! badges stayed on v1.7.7).
  Chooser nests a level deeper - Verrines/Catilinarians/Philippics became collections inside Speeches,
  19 buttons -> 7, chronology preserved. Restored the **Legacy and Impact** section to the author page
  for the six authors who have one, in both languages.
- ~~**v1.8.0**~~ DONE 27/08: **Cicero's LETTERS, +15** - `letters` went from 1 work / 1 fragment to
  **4 works / 16**: Ad Atticum 1->5, Ad Familiares 5, Ad Quintum fratrem 3, Ad Brutum 3 (weighted by
  collection size, the user's call). Flat siblings, no nested chooser needed. **`verify.js` covered
  `ad-atticum` for the first time and immediately caught a stray comma in the launch-era Att. I.16**,
  plus three translation slips in the accuracy pass (version kept at 1.0.0). `apply_batch.js` now sorts
  by book-then-letter; `normalise()` ignores whitespace around punctuation. Bank **293**, Cicero **133**.
  **`de-amicitia` is now the ONLY Cicero work with no `sources.json` entry**, so its one launch-era
  fragment is still unverified - map it in the Philosophical-works release.
- **v1.8.0 FOLLOW-UP (27/08, no version bump - the v1.7.3 precedent):** **POLICY CHANGED, the user's
  call - MEND THE SOURCE, DO NOT TRIM PAST IT.** Att. I.18 (+3 emendations, now the whole letter opening
  and no cut at all), Fam. V.12 (+1), Q.fr. I.1 (+1, no cut), Brut. I.3 (*Vtinam* -> *Utinam*, a declared
  orthographic normalisation). Two Italian translations fixed. Poesia Latina was unreachable, so the
  readings were checked against other texts of the letters. See `tools/README.md` for the new rule.
- ~~**v1.8.1**~~ DONE 28/08: **ad Quintum 3 -> 5, ad Brutum 3 -> 5, +5** (Fam. XVI.8 came along too,
  so Familiares is 6). Q.fr. III.1 (the building site) and III.5 (the De Re Publica rewritten, the
  hardest Latin in the section); Brut. I.9 (the consolation for Porcia) and I.15 (Solon, and the Ides);
  Fam. XVI.8, **which is by QUINTUS, not Cicero** - book XVI keeps incoming letters too.
  **TWO SILENT CACHE FAULTS FIXED:** `fetch_sources.js` decoded everything as latin1, so
  **`cicero/fratrem3`, which is served as UTF-16 with a BOM**, had been sitting in the cache as a page
  of spaced-out single letters - unusable and completely silent about it; and `strip.js` left named
  HTML entities (`&ocirc;`, `&ecirc;`) undecoded. Both fixed, all pages re-fetched with `--force`, bank
  re-verified. Letters **21 across 4 works**, bank **298**.
- **v1.8.1 FOLLOW-UP (28/08, no version bump):** the daggered clause went back into **Ad Brutum I.15**.
  Cutting around the crux had also removed **Solon's name**, leaving the next sentence to open on a bare
  *is* with no antecedent in the excerpt - the user caught it. **RULE REFINED: trimming around an
  unrepairable reading is right only when the trim costs nothing the reader needs; when it removes an
  antecedent or subject, print the damaged text WITH its daggers and explain them.** Three pieces -> two.
- ~~**v1.8.2**~~ DONE 28/08: **THE LETTERS ARE FINISHED, +5.** The user chose **8** for both:
  Ad Atticum 5 -> 8 (IV.1 the return from exile, VII.7 *quos tu bonos esse dicas*, XII.14 the lost
  Consolatio) and Ad Familiares 6 -> 8 (V.2 the Metellus quarrel, V.15 the Lucceius letter of 45 that
  answers V.12 across eleven years). **`cicero/att4` fetched** to close the 60-49 BC hole - the app had
  only books I, VII and XII. Letters **26 across 4 works**, Cicero **143**, bank **303**.
- **v1.8.2 FOLLOW-UP (28/08, no version bump): THE EMENDATION RULE IS NOW "IS IT A LATIN WORD?"**
  The user re-examined the three trims and was right on all three. *Brundinisorum* -> *Brundisinorum*
  (Att. IV.1, settled by *Brundisinae*/*Brundisi*/*Brundisinis* in the same passage), *iuiucunda* ->
  *iniucunda* (Fam. V.2, settled by the laughter in the next clause), *immicus* -> *inimicus* and
  *ahenum* -> *alienum* (Brut. I.15). All three excerpts now run whole with no cuts.
  **The flaw this exposed: I had treated "Perseus prints it too" as proof a reading was transmitted.
  Perseus and The Latin Library are NOT independent witnesses for these texts, and a non-word is a
  defect however many sites carry it.** Full rule in `tools/README.md`.
- ~~**v1.8.3**~~ DONE 29/08: **the philosophical works begin, +4** (De Amicitia 1 -> 5: 22, 64, 79,
  102; two of them quote Ennius by name). **ALL THE STRUCTURAL WORK FOR BOTH REMAINING GROUPS IS DONE**
  so the eight releases that follow are pure content: all 14 works mapped in `sources.json` and their
  ~30 pages fetched; the **author page split four ways** (De Oratore moved out of Philosophical Works,
  where it never belonged, into a new Rhetorical Works heading) in both languages; `reorder_works.js`
  given `PHIL_ORDER`/`RHET_ORDER`/`LETTER_ORDER`; `apply_batch.js` sort key widened to accept a citation
  range like `(De Oratore I.16-18)`; and `verify.js` now prints a NOTE when one `sources.json` key
  serves two authors, which **Cicero's Brutus will do in v1.10.0** against Hortensius' work of the same
  id. **`de-amicitia` mapped at last** - its launch-era §20 was verbatim, but its translations
  contradicted its own analysis on *haud scio an* and dropped the *qua*; fixed, tag kept at 1.0.0.
  **Hortensius' single fragment also came under verification for the first time and passes.**
  Cicero **147**, bank **307**.
- ~~**v1.8.4**~~ DONE 29/08: **De Senectute, new work, +5** (17 the helmsman, 32-33 Milo's ox and
  *tempestivitas*, 51-52 farming, 70 the *Plaudite*, 84 *ex hospitio, non e domo*). Philosophical
  **2 works / 10**, Cicero **152**, bank **312**. **The speaker is Cato the Elder, who is an app author**,
  so the farming excerpt cross-links to his own De Agri Cultura. **TLL prints De Senectute as `I.1.`
  chapter+section and OMITS the number for section 33** - extract from the first Latin word and supply
  markers as prefixes. Emended *fcontra* -> *contra* (52); kept the *ut*/*et* variant at 84, both real
  words.
- ~~**v1.9.0**~~ DONE 29/08: **THE PHILOSOPHICAL GROUP IS LIVE, +13** - De Officiis 5 (I.22, I.77,
  I.85, III.38-39 Gyges, III.99 Regulus), De Re Publica 4 (I.39 the definition, I.45 the mixed
  constitution, I.68 liberty into tyranny, II.1-2 not one man's genius), **Somnium Scipionis 4 as its
  own work** (VI.13, VI.16 *quasi punctum*, VI.18-19 the spheres, VI.26 *deum te igitur scito esse*),
  cited `De Re Publica VI.n`. Philosophical **5 works / 23**, Cicero **165**, bank **325**.
  **`normalise()` learned the parenthesised `(13)` marker style** - De Re Publica and the Somnium use it
  where everything else uses `[13]`, and the verifier would otherwise have rejected good text.
  **De Re Publica II.1-2 is cut so the bare *is* keeps its antecedent (Cato)** - the Brut. I.15 lesson.
- **v1.9.0 FOLLOW-UP (29/08, no version bump): A TRANSLATION MUST COVER EXACTLY THE LATIN, NO MORE.**
  The user found two fragments whose translations rendered sentences the extraction had left out -
  De Officiis III.99 (its opening) and Somnium VI.18-19 (its close). Both re-extracted whole.
  **Neither existing check could see this**: verify.js proves the Latin is genuine, the accuracy pass
  proves the translation is right about the Latin it does cover. **NEW TOOL `tools/lint_translations.js`**
  catches it by length ratio (EN/Latin median 1.21, band 1.07-1.36; the two faults were 1.43 and 1.50).
  **Run it as part of every release.** It flags 3 of 293, all documented in its header as known-good
  terse-Latin outliers. Also added two analysis notes the user asked for: **Machiavelli on anacyclosis**
  at De Re Publica I.45, and **the view-from-space tradition (Plato's Phaedo, Dante's *aiuola*)** at
  Somnium VI.16.
- ~~**v1.9.1**~~ DONE 30/08: **Tusculanae Disputationes, new work, +5** (I.74 the discharge argument
  and *commentatio mortis*, II.41 the gladiators, III.24 *est igitur causa omnis in opinione*,
  V.61-62 **the origin of the sword of Damocles**, V.64-66 Archimedes' tomb). Philosophical
  **6 works / 28**, Cicero **170**, bank **330**. **THE FIVE BOOKS ARE MARKED THREE DIFFERENT WAYS**:
  tusc1 bare arabic digits after a roman chapter numeral, tusc2 nothing at all, tusc3-5 `[n]` - and
  tusc3 sometimes `[24 ]` **with a space**, which `normalise()` does NOT strip. Extract after any
  numeral and stay inside one printed section run. Emended *lnmissi* -> *Inmissi* (V.65).
- **v1.9.1 RECOMPOSITION (30/08, no version bump):** the user asked why book IV was skipped while book V
  had two. It was picked by fame, not coverage. **Tusc. IV.68-69 (on love) added, Archimedes V.64-66
  removed** - the five now cover one book each. IV.68-69 quotes **Caecilius Statius** and **Ennius'
  Medea**, both app authors, and its analysis sets it against **Lucretius DRN IV.1058-1287** at the
  user's request. **ARCHIMEDES IS BENCHED, NOT SCRAPPED** - its full recipe is in
  `practice_fragments_reference.md`; restore it first if the Tusculans ever grow past 5.
  **First deliberate deletion in the project, and the first use of the `deleted` bucket.**
- ~~**v1.9.2**~~ DONE 30/08: **De Natura Deorum 3 + De Divinatione 3, two new works, +6** (ND I.18-19 Velleius asking Plato's god for the building site, II.95 Aristotle's underground men in **one sentence**, III.5-6 Cotta the sceptic pontifex; Div. I.86 Quintus and the magnet, II.52 Hannibal's *carunculae vitulinae* plus Caesar sailing against the haruspex, II.148 *nec vero superstitione tollenda religio tollitur*). Philosophical **8 works / 34**, Cicero **176 across 31 works**, bank **336**. **COVERAGE SHAPE DECIDED BEFORE PICKING** (the v1.9.1 lesson): one book each for ND, 1+2 for De Div. **divinatione1-2 print a roman chapter numeral plus a BARE arabic section number**, which `normalise()` cannot strip - the tusc1 trap again - so **every De Divinatione fragment stays inside one printed section**; that is why I.85-86 and II.51-52 were each cut back to a single section. **Kept and flagged, not emended**: *rutundum* (I.18) and *abundant i, qui* (II.95), where *i* is the old nom. pl. of *is*; no emendations at all this release.
- ~~**v1.9.3**~~ DONE 30/08: **THE PHILOSOPHICAL GROUP IS FINISHED, +8** - Paradoxa Stoicorum 2 (new work: 1-3 the preface to Brutus with *nihil est tam incredibile, quod non dicendo fiat probabile*; 34 *Quid est enim libertas? Potestas vivendi, ut velis*), De Amicitia 5 -> 8 (44 the first law, ten jussives in a row; 88 Archytas and nobody to tell, the **Somnium run backwards**; 89 the Terence quote and *aliter cum tyranno, aliter cum amico*), De Senectute 5 -> 8 (15 the four charges = the **map of the dialogue**, one app excerpt per block; 39-41 Archytas against pleasure, **oratio obliqua throughout**; 62-63 *miseram esse senectutem quae se oratione defenderet* + the seven passive infinitives of Roman deference). Philosophical **9 works / 42**, Cicero **184 across 32 works**, bank **344**. **THREE MARKER STYLES, ONE TRAP**: `paradoxa`/`amic` print `[n]` and span freely; `senectute` prints a bare arabic number **with a period** (`40. `), which `normalise()` DOES strip, so it spans too - but the style must be rewritten with a `fix` pair; its **roman chapter numerals (`VI.`, `XVIII.`) are NOT strippable**, so no senectute fragment may cross one. **`apply_batch.js`: `fix` now takes one pair OR an array of pairs** (Sen. 39-41 needed two). **Mojibake avoided by choice of passage**: `paradoxa` cannot set Greek (*parãdoja* in §4, *ploÊsiow* in §41), so the preface stops at the end of §3. Kept and flagged: *volt*, *volgus*, *inmortalibus*, *ecfrenate*, *inlecebris*. No emendations. Accuracy pass over all 18 fragments of the two touched works found one thing: "Milo of Croton" in the Sen. 32 translation is not in the Latin, and moved to the analysis.
- ~~**v1.9.4**~~ DONE 30/08: **the philosophical group is CLOSED, +6** - **De Fato 3 (new work)** (10-11 Zopyrus telling Socrates he is stupid while Alcibiades laughs, ending on *non est id positum in naturalibus causis, sed in voluntate, studio, disciplina*; 28-30 the *ignava ratio* and Chrysippus' *confatalia*, **carrying the MACHIAVELLI cross-reference the user asked for** to *Principe* XXV; 42-43 **the cylinder** and *volubilitas*), De Re Publica 4 -> 5 (II.5-7 Romulus siting Rome away from the sea, *inportantur non merces solum adventiciae sed etiam mores*), Somnium 4 -> 5 (VI.15 *nec iniussu eius ... migrandum est*, the direct pair to **Tusc. I.74**), Paradoxa 2 -> 3 (42-43 *Animus oportet tuus se iudicet divitem*). Philosophical **10 works / 48**, Cicero **190 across 33 works**, bank **350**. **`fato` has NO non-ASCII at all** - it transliterates its Greek - so no mojibake to route around; markers are `[n]`. **De Re Publica III.33 (the natural law) and V.1 (Ennius' *moribus antiquis*) are NOT on TLL at all**: the page prints only the palimpsest, so everything quoted by Lactantius and Augustine is missing, which is why the fifth excerpt is from book II. Kept and flagged: *quoi*, *inprimet*, and the source's unclosed dash at *-obstructas*. No emendations. **De Fato added to the author-page bibliography**, mirrored in Italian and regenerated.
- **v1.9.4 also fixed a silent staleness: `js/content.js` was 2759 characters behind `caesar_era_draft.md`.** Over http the app fetches the era drafts live and `js/content.js` is only the `file://` fallback, so it never shows up in browser testing; it had missed the v1.8.3 four-way split of Cicero's Main Works. `__ARCHAIC_MD__` was still byte-identical, `__CAESAR_MD__` was not. **NEW `build_content.js`** regenerates it, mirroring the existing `build_content_it.js`; **run it after editing any `*_era_draft.md`.**
- ~~**v1.10.0**~~ DONE 31/08: **THE RHETORICAL GROUP GOES LIVE, +11** - De Oratore 5 (I.32-33 speech as the human differentia and *leges, iudicia, iura*; I.150 *stilus optimus ... magister*; II.35-36 ***historia ... magistra vitae*, WHICH IS A QUESTION, not a statement**, and is about oratory not history; II.236 the ancient theory of laughter, *turpitudinem aliquam non turpiter*; III.213 *actio ... una dominatur* and the Aeschines anecdote), Brutus 3 (65 *Catonem vero quis ... legit?* with the count of 150+ lost speeches; 262 the verdict on **Caesar's** commentarii, *nudi enim sunt, recti et venusti*; 316 Molon of Rhodes and *prope mutatus*), Orator 3 (69 *ut probet, ut delectet, ut flectat*; 100-101 *Nemo is, inquies, umquam fuit. Ne fuerit.*; 120 *nescire ... semper esse puerum*). Rhetorical **11 across 3 works**, Cicero **201 across 36 works**, bank **361**. **ALL FIVE RHETORICAL PAGES ARE PURE ASCII** - no mojibake. **`oratore1`-`3` bracket BOTH numerals (`[LVI] [213]`), so spans are free; `brut` brackets its arabic sections; BUT `orator` does NOT bracket its roman chapter numerals (`XXI.`, `XXIX.`), which are unstrippable** - or.69 and or.100 both start immediately after one and no Orator fragment may cross a chapter break. **Two emendations, both declared**: *Vt* -> *Ut* (I.33) and *deformitate - quadam continetur* -> *deformitate quadam continetur* (II.236), a stray dash between a noun and its adjective. **`sources.json` key `brutus` is shared with Hortensius**, whose one fragment is Brutus §6; verify.js prints a NOTE and the new Cicero fragments (65, 262, 316) do not overlap it.
- ~~**v1.10.1**~~ DONE 31/08: **the rhetorical group is complete as a set of five, +5** - De Optimo Genere Oratorum 3 (1-2 the anti-Atticist opening, kinds vs degrees, **naming Ennius, Pacuvius and Caecilius**, all app authors; 5 the three *officia* and *memoria est quasi fundamentum, lumen actio*; 13-14 ***non verbum pro verbo*** and *adnumerare* vs *appendere*, **the paragraph Jerome answers in Ep. 57**), Topica 2 (1-5 Trebatius and *memoria repetita in ipsa navigatione conscripsi*, trimmed; 7-8 *locum esse argumenti sedem* and *rationem quae rei dubiae faciat fidem*). Rhetorical **16 across 5 works**, Cicero **206 across 38 works**, bank **366**. **`lint_translations.js` CAUGHT A REAL FAULT BEFORE RELEASE, its third**: Topica 7-8's translations rendered an opening sentence the Latin extract did not contain (EN 1.61, IT 1.64 against a 1.07-1.36 band). **The Latin was extended to cover it rather than the sentence dropped**, and js/fragments.js was reverted to HEAD and the batch rebuilt from scratch rather than patched. **`optgen` is pure ASCII; `topica` IS NOT** - every Greek term on that page is mangled - so both Topica excerpts sit in the clean stretches (1-5 up to the first bad byte inside 6, then 7-8). **First use of `fix` to delete a bracketed roman chapter numeral** (`[V]`) sitting mid-fragment, so the app shows only its own markers. No emendations.
- ~~**v1.10.2**~~ DONE 31/08: **THE RHETORICAL GROUP IS FINISHED AND SO IS CICERO, +7** - De Oratore 5 -> 8 (I.19-20 *nemo poterit esse omni laude cumulatus orator ... nisi omnium rerum ... scientiam consecutus* and *ex rerum cognitione efflorescat et redundet oportet oratio*; II.62-63 **the laws of history**, *ne quid falsi dicere audeat ... ne quid veri non audeat*, pairing with II.35-36; III.155-156 metaphor as *inopia* turned to *delectatio*, and *etiam rustici dicunt*), Brutus 3 -> 5 (1-2 the news of **Hortensius'** death at Rhodes, and *socium potius et consortem gloriosi laboris*; 330 *orbae eloquentiae quasi tutores relicti sumus* and *in hanc rei publicae noctem incidisse* - **the app now has both ends of the book**), Orator 3 -> 5 (8-9 **Phidias** and the *species pulchritudinis*, the passage 100-101 refers back to; 213-214 *me stante*, the crowd erupting at a dichoreus). Rhetorical **23 across 5 works**, **Cicero 213 across 38 works**, bank **373**. **Second use of `fix` to delete a bracketed chapter numeral** (`[VI]` at I.20). **Orator 213-214 stops at *Quaero nonne id numerus effecerit?*** because TLL misplaces the closing quotation mark in the next sentence; the rest is quoted in the analysis instead. No emendations, no mojibake - all three pages pure ASCII.
- ~~**v1.10.3**~~ DONE 01/09: **Topica 2 -> 5, and CICERO IS DONE, +3** - the user's call that De Optimo Genere stays at 3 (a genuinely short pamphlet) while the Topica, a hundred sections long, can carry five. **26-27** what a definition is, and things that *are* (touchable: *fundum aedes, parietem stillicidium...*) against things *quarum nullum subest corpus* (*usus capio, tutela, gens, agnatio*), ending on ***quam notionem voco***; **73** the *artis expers* proofs and the anatomy of *auctoritas*, ***non recte fortasse, sed vulgi opinio mutari vix potest***; **100** the last paragraph of the book, *rutis caesis receptis* and *mancipio dare*, conveyancing terms aimed at Trebatius. Rhetorical **26 across 5**, **Cicero 216 across 38 works**, bank **376**. **THE TOPICA MOJIBAKE WAS MAPPED SECTION BY SECTION FIRST**, as the reference sheet said it would have to be: **17 of 100 sections are damaged** (6, 12, 24, 30, 31, 35, 38, 42, 45, 48, 49, 55, 56, 79, 83, 93, 95), each because it carries a Greek term the page cannot set; the clean runs are listed in CHANGELOG and the reference sheet. **Section 26 also opens on *quos eui* for *quos exposui*** - the same dropped-letters corruption as *euissem* in section 2 - so the extract starts after it. No emendations.
- ~~**v1.11.0**~~ DONE 01/09: **CAESAR AND HIRTIUS GO STRUCTURAL, no new excerpts.** Scaffolding for the 109-excerpt campaign planned in `~/.claude/plans/let-s-continue-with-caesar-s-snoopy-peacock.md`. **`apply_batch.js` and `create_works.js` now take `--author=<slug>`** (defaulting to Cicero) - both were hardcoded to `AUTHORS['marcus-tullius-cicero']` and **could not touch Caesar at all**. **12 sources.json entries + 12 pages fetched.** Caesar got `needsSelection` + two groups + ten book-works (Verrines pattern); Hirtius got `needsSelection` + two flat works (Plautus pattern), with **ids deliberately distinct** because sources.json is keyed by work id and shared across authors. **All six launch-era fragments re-extracted verbatim and migrated by citation, tags kept at 1.0.0; THREE WERE WRONG** - BC I.7 capitalised *Nulla* for *nulla*, the DBG VIII praefatio carried an invented `[Praefatio]` marker AND invented `1`/`2` subsection numbers, and BA 1 had dropped the crux `+aptantur+` (now restored and explained in both languages). `verify.js` **217 -> 223, 0 mismatched**. `(De Bello Alexandrino n)` -> `(Bellum Alexandrinum n)`. Old `caesar-excerpts` and `corpus-caesarianum` removed.
- **v1.11.0 CORRECTED A PLANNING ASSUMPTION.** The plan was written believing TLL's Caesar pages carry bare-digit subsections inside each chapter (`[13] 1 In omni Gallia ... 2 Plerique ...`). **They do not** - the raw HTML is `[<a name="13">13</a>]  In omni Gallia`, and a scan of all twelve pages finds **zero**. So the two planned `normalise()` rules were **not written** (the plan's one genuine loosening of the verifier never happened), the planned `subsections: true` flag was **not written**, and the agreed bolded `**1.**` markers have nothing to mark. The only such digits in the app were the invented ones in the Hirtius praefatio, now gone.
- **v1.11.0 FOLLOW-UP (same day): the subsections go in after all, and a markdown bug is fixed.** The user asked for the bold arabic subsection markers regardless of the source not printing them - so **the app supplies them**, exactly as it supplies the `[n]` chapter markers. All six fragments marked: BG VI.13 (12), VI.14 (6), BC I.7 (8), the Gallic War VIII preface (7), BA 1 and 2 (5 each). **Three new tools**: `fetch_sections.js` (Perseus CTS `phi0448` - word-exact boundaries, covers the Bellum Gallicum incl. the preface as `8.0`, and the Bellum Civile), `fetch_sections_phi.js` (PHI/Packard author 428, the only source found for the **Bellum Alexandrinum**, which Perseus does not carry - PHI marks the LINE not the word, so those anchors are hand-written and recorded), and `mark_sections.js`, which matches on a folded word stream using **the shortest anchor prefix that occurs exactly once** and treats a zero or ambiguous match as a hard error. **`normalise()` now strips `**n.**`** - the plan's rule A, zero-risk; **223/0 before and after**. Rule B stays unwritten. Citation restored to `(De Bello Gallico VIII, Praefatio 1-7)`, now that the range is checkable.
- **THE BOLD-CONTAINING-ITALIC MARKDOWN BUG HAS SHIPPED TWICE, SO IT IS NOW LINTED.** The user reported `***De Bello Gallico*, Book VIII**` rendering as literal asterisks on Hirtius's page; a sweep found **four** such lines, two of them Italian ones that rendered far worse (`**Il *De Bello Gallico***` -> `*<em>Il </em>De Bello Gallico***`). All fixed. **New `tools/lint_markdown.js` runs in every release** alongside `verify.js` and `lint_translations.js`: it renders every emphasis-bearing line of the drafts, `js/content*.js`, the bank and the What's New exactly as `js/markdown.js` does and fails if an asterisk survives. **1990 lines checked, 0 leaking.**
- **v1.11.0 FOLLOW-UP 2 (same day): the subsection numbers run through the TRANSLATIONS too.** The user asked for it so that a translation error is easy to locate. English and Italian now carry the same `**n.**` markers at the same boundaries - **43 marked sections x 3 texts**, machine-checked to carry the same numbers in the same order. **`mark_sections.js` takes `english` and `italian` anchor arrays**; its folding is language-aware (NFD diacritic strip for the modern languages, u/j fold Latin-only) and it rejects an anchor list of the wrong length. **Translation anchors MUST be written by hand** - a numbered edition can say where the Latin turns a corner, not where a translation turns it - so **every future batch needs a `marks` spec with all three texts** (`batch/marks1111.json` is the worked example). Re-running a spec is safe: an already-marked field is skipped. **Also fixed:** the two Bellum Alexandrinum translations were printing `[1]`/`[2]` at the front where the other four were not (launch-era hand-typing); removed, since the citation already names the chapter.
- ~~**v1.11.2**~~ DONE 01/09: **THE FIRST DE BELLO GALLICO CONTENT BATCH - Book I (6) + Book II (4).** Bank **376 -> 386**, `verify.js` **223 -> 233, 0 mismatched** (a rise of exactly ten), Caesar **3 -> 13**. Book I covers the whole of 58 BC: **I.1** the proem (cut at section 4; 5-7 are a river survey), **I.13** Divico's embassy (the *oratio obliqua* showpiece), **I.29** the Helvetian tablets (368,000 out, 110,000 back, no comment), **I.39** the panic at Vesontio and *Vulgo totis castris testamenta obsignabantur*, **I.40 sections 10-15 only** (the answer to it, ending on the Tenth as *praetoria cohors*), **I.53** the rout and Procillus saved from the three lots. Book II is the Belgic campaign: **II.1** four ranked causes of revolt, **II.20-21** *Caesari omnia uno tempore erant agenda* (seven gerundives in asyndeton), **II.25** the shield taken from the rear rank in one suspended 130-word sentence, **II.27-28** the Nervii on a mound of their own dead, then 600 senators reduced to 3. **One emendation**: TLL prints *de quarta, vigilia* at I.40 with a stray comma; emended to *de quarta vigilia*, recorded on the fragment, noted in the analysis in both languages.
- **THE CHAPTER MARKER IS BACK AT THE HEAD OF THE TRANSLATIONS** (user's call, v1.11.2), for the new ten and the existing six. It had been dropped a few hours earlier on the grounds that the citation already names the chapter; with the subsection numbers running through all three texts, the chapter number is what makes them line up at a glance. **The Gallic War VIII preface is the one exception and correctly so** - the source prints no chapter number there, so neither does the Latin. **Every future batch: chapter marker + subsection markers in Latin, English AND Italian.**
- **`mark_sections.js` grew `sectionFiles`** for an excerpt that runs across a chapter boundary (`II.20-21`, `II.27-28`): the subsection count restarts at 1 after the inner chapter marker, which is how editions cite it, and the monotonic check still holds because it compares positions and not numbers. **`range` is now load-bearing** - three of the ten cover only part of a chapter and each has to declare it, because an unmatched anchor is a hard error.
- ~~**v1.11.1**~~ DONE 01/09: **THE ITALIAN PORTRAIT CAPTIONS, one regex.** The fault the markdown linter turned up at v1.11.0 and left unfixed, now fixed. `js/data.js` `cleanBody` now matches `\((?:imaginary reconstruction|ricostruzione immaginaria)\)` instead of the English wording alone, so the Italian caption is filtered out with the English one. **Four caption lines across two entries, Italian only** - `marcus-pacuvius-and-lucius-accius` and `pomponius-bononiensis-and-quintus-novius`, two each. These are **the only two paired-author entries in the app** and the only ones with two portraits; on every single-portrait entry the caption line sits directly under its image line and was already going out with it, which is why the bug only ever showed on these two. **No Latin touched: `verify.js` 223/0, unchanged**; `lint_translations.js` 344/3; `lint_markdown.js` 2002/0. Verified in the browser by walking every string field of every author of every available era in both languages (`LatinData.getEra` -> intro + authors): **0 hits** for either caption wording or a surviving `![`, against four hits in Italian before the fix. Cache-bust `?v=120` -> `?v=121`.
- **The caption filter is line-based, so the rule for future eras is: a portrait caption must sit on its own line, and must be worded `(imaginary reconstruction)` in English and `(ricostruzione immaginaria)` in Italian.** Any third wording will render as loose asterisks again. `tools/lint_markdown.js` already knows both wordings (it skips caption lines when checking for leaked asterisks); `js/data.js` now agrees with it.
- ~~**v1.11.2 FOLLOW-UP**~~ DONE 01/09 (same release, NOT a new version): **PROOFREADING PASS, no new excerpts** (bank 386, verify 233/0, version tags untouched at 1.11.2). **(1) I.39's translations opened on a bare `he`** with no antecedent in the excerpt - the Ad Brutum I.15 fault - so they now name Caesar. **The reported alternative was checked and rejected**: the suggestion was that the subject might be the army, which would make it `it`. It is not - *moratur* is third person SINGULAR, subject Caesar, carried over from the end of ch. 38 (*Huc Caesar... contendit*), and the army arrives later in the accusative as *omnem exercitum*, object of *occupavit*. A paragraph in the analysis now sets that out. **(2) II.25 gained two paragraphs** on the general and the army: no reserve arrives (section 1 says there was none), only Caesar does, and the charge slows - *in conspectu imperatoris* read against the Tenth of I.40 as *virtus* performed before witnesses. **(3) II.27-28 gained four**: courage on both sides, with the asymmetry that Roman valour is switched on by an arrival while Gallic valour simply is; and then the Gallic War as mass killing - *prope ad internecionem*, over 99% of the Nervii's fighting men, Plutarch's million dead and million enslaved - with the real subject being **the framing**, which is the most successful in Latin prose: Caesar never announces a decision to conquer, every war arrives as a response, and the killing is always somebody else's fault. Cato moved to hand him to the Germans and lost; the Senate voted a 15-day *supplicatio* at the end of this very book.
- ~~**v1.11.3**~~ DONE 01/09: **THE SECOND DE BELLO GALLICO BATCH - Book III (3), Book IV (5), Book VI top-up (2).** Bank **386 -> 396**, `verify.js` **233 -> 243, 0 mismatched**, Caesar **13 -> 23**. **Book III** is the Veneti war as one arc: **III.13** the enemy ships plank by plank (a nautical glossary, and a plain admission the Roman fleet was outclassed), **III.14** the battle won with a *falx muralis* on a pole and fought *in conspectu Caesaris atque omnis exercitus* (the II.25 claim again, with the seating arranged), **III.16** the reprisal - *omni senatu necato reliquos sub corona vendidit* - read against II.28 as the same instrument at its other setting. **Book IV**: **IV.5** the Gauls who stop travellers for news, **IV.14-15** the Usipetes and Tencteri (430,000 against not one Roman dead; Cato's motion), **IV.17** the Rhine bridge (the hardest Latin in the batch; built because boats were *neque suae neque populi Romani dignitatis*), **IV.25** the eagle-bearer of the Tenth - **the only direct speech in the batch** - **IV.33** the British chariot. **Book VI +2**: **VI.16** the wicker figures, **VI.21** the Germans defined by subtraction (*interpretatio Romana* flagged). **One emendation**: TLL prints *decrevat* for *decreverat* at IV.17. **One `fix`**: IV.25's spaced opening quotes, which `normalise()` already cancels.
- **v1.11.3 FOLLOW-UP (same release, NOT a new version): citations, *tela*, and eight analysis notes.** **(1) A citation must name its subsections whenever the excerpt does not cover the whole chapter** - three do not, and are now `I.1.1-4`, `I.40.10-15`, `I.53.1-7`; every other Caesar excerpt was audited against the cached section counts and runs section 1 to last. **`firstSection` needed a new rule for the three-part form or Book I would have sorted 1, 53, 40, 13, 29, 39** (the book-aware rule cannot match three numeric parts, so it fell through to plain digits). The new rule keys on the chapter and **is guarded by a comma test**, because an externally-sourced fragment citation ends in the same shape (`(Odusia, in Gellius, Noctes Atticae III.16.11)`); proved by keying every work old vs new - **91 of 92 identical, the one difference is the fix**. **(2) *tela* is now `projectiles`, not `missiles`** (IV.33 plus II.25, III.13, III.14). **(3) Eight analysis notes**: III.13 the stronger-enemy trade; III.14 the hook as *deus ex machina*; IV.5 if they cannot govern themselves someone must (paired with VI.16); IV.14-15 the freed leaders as calculated *clementia*; IV.17 Roman engineering + the one first-person verb *commemoravi*; IV.25 the Tenth as Caesar's only admitted favourite; IV.33 how little else survives about these peoples (with Tacitus's *Germania*); VI.21 the *Germania* as anticipation. **(4) CORRECTED**: the VI.16 Forum Boarium claim implied Romans were inured to human sacrifice. They were not - they found it abhorrent, and **the Senate outlawed it in 97 BC**, forty years before this was written, which makes the passage a sharper justification, not a blunter one.
- **Books I, II, III and IV are CLOSED at allocation.** Remaining Gallic War: **Book V (7)**, **Book VI (+2)**, **Book VII (9)** = 18 across two more releases.
- ~~**v1.11.4**~~ DONE 03/09: **THE THIRD DE BELLO GALLICO BATCH - Book V (7) + the last 2 of Book VI.** Bank **396 -> 405**, `verify.js` **243 -> 252, 0 mismatched**, Caesar **23 -> 32**. **Book V**: **V.7** Dumnorix killed shouting *liberum se liberaeque esse civitatis* (the only time a Gaul states the case against Rome; the order is conditional, so Caesar never orders a killing) · **V.14** Britain, woad and shared wives (*Vxores* with capital V kept verbatim - the Roman alphabet had no U) · **V.27** Ambiorix, **11 sections of unbroken oratio obliqua**, the hardest Latin so far · **V.30** the Sabinus/Cotta quarrel and *et id clariore voce, ut magna pars militum exaudiret* · **V.37** fifteen cohorts destroyed, Sabinus killed under a truce spun out *consulto*, Cotta *pugnans interficitur*, Petrosidius throwing the eagle back inside the rampart (read against IV.25) · **V.44** Pullo and Vorenus in twenty clauses of historic present · **V.48** the letter in Greek characters on a javelin. **Book VI +2**: **VI.11** the factions, whose last sentence explains the conquest · **VI.28** the aurochs, the only chapter in seven books with no Roman in it. **Two emendations**: TLL drops a word at V.27 (*apud in servitute*) and splits one at VI.11 (*contra potentio rem*). **One `fix`**: V.44's spaced quote and question mark.
- **VI.13 AND VI.14 EXTENDED** (the user asked): the two launch-era druid excerpts had two purely grammatical paragraphs each and now have four more between them, on the history - these two chapters are nearly the whole ancient record of the druids; Caesar's Gaul reproduces the Roman constitution (priesthood, knights, commons, and no kings or craftsmen), which should be held lightly; the Carnutes assembly sits oddly against the divided Gaul of VI.11; the refusal to write is why no druidic literature exists; the Vedic parallel; why *volunt persuadere* does not quite license the Pythagoras comparison; and **Diviciacus the Aeduan, Caesar's closest Gallic ally, was a druid** - attested by Cicero at *De Divinatione* I.90, which is already in the app. **Version tags left at 1.0.0.**
- **`mark_sections.js` gained `overrides`** (section number -> replacement anchor) for the case the shortest-prefix rule cannot rescue: the edition and TLL differ on a section's FIRST words. V.7.3 is the example, Perseus *quod Carus ventus* against TLL *quod Corus ventus*, both real spellings. **Respell the anchor, do not emend the text** - a variant is not an error.
- **v1.11.4 FOLLOW-UP (same release, NOT a new version): the user's proofreading pass.** No new excerpts; bank 405, verify 252/0, version tags untouched. **CONTEXT ADDED** where Book V assumes knowledge the reader has not got: **V.7** who Dumnorix was (Aeduan, *fratres consanguineique populi Romani*, richest man in the state, brother of Diviciacus, already forgiven once) and **why he ran** (Caesar was shipping the Gallic nobility to Britain as hostages in all but name; Dumnorix was one, and bolted) · **V.27** who Ambiorix was (client-king of the Eburones who owed Caesar two personal favours, hence the gratitude opening; the most successful enemy Caesar ever had) **and the Cicero of section 9 is QUINTUS**, the man besieged at V.48 · **V.30** what was being argued - whether to believe Ambiorix, on that speech and nothing else · **VI.11** who the Aedui were. **CONTRADICTION FIXED**: V.27's description said almost nothing in the speech was true, its analysis said everything was; both now say the checkable claims were true and that is what buys belief for the two inventions. **VI.28**: *Hos studiose foveis captos interficiunt* had drifted into section 3 in both translations, back in 2. **V.14 now prints *Uxores* not *Vxores*** (the ancient V-for-U convention reads as a typo) as a **declared emendation**, so verify still checks it against the source.
- **ITALIAN GRAMMAR FIX, worth remembering:** *perche apparisse aver usato misericordia* -> ***affinche apparisse DI aver usato misericordia***. The clause is final, so *affinche* removes the causal reading, and the *di* is required after *apparire*. Fixed in II.27-28's translation and in the three analyses quoting it (II.27-28, III.16, IV.14-15) - **and the identical fault was found and fixed in `(In Catilinam IV.19)`** while sweeping for it.
- **A CLAIM WITHDRAWN: `De Divinatione` I.90 is NOT in the app.** VI.14's analysis said it was. The Cicero reference stands (it is the one place a named druid - Diviciacus - is described by someone who met him), but the claim about the app is gone. **Kept as a candidate excerpt if De Divinatione is ever extended.**
- **NOTES ADDED**: V.37 the arranged irony (Sabinus's loud accountability speech at V.30 against his death mid-parley, Cotta fighting, Petrosidius - who holds no command - behaving best), the silence about who dispersed the legions, and the 53 BC erasure of the Eburones with neighbouring peoples invited in to do the plundering · V.48 the besiegers ARE the Nervii spared at II.28, so the *clementia* of Book II has a bill · VI.11 *Gallia est omnis divisa in partes tres* (a division Caesar performs) against *omnes civitates in partes divisae sunt duas* (one the Gauls already made), and *divide et impera* with the first half done for him.
- ~~**v1.11.5**~~ DONE 03/09: **BOOK VII - AND THE GALLIC WAR IS FINISHED.** Bank **405 -> 414**, `verify.js` **252 -> 261, 0 mismatched**, Caesar **32 -> 41**. **All seven books closed at their allocated 40.** **VII.3** Cenabum and the shouting relay (160 miles between sunrise and the first watch; read against IV.5) · **VII.4** Vercingetorix, the only extended portrait of an enemy commander (father killed *quod regnum appetebat*, then *rex ab suis appellatur* - the oldest Roman nightmare, and Caesar would be accused of it within three years) · **VII.14** the scorched-earth council, the best strategy in the seven books and it belongs to the enemy · **VII.15** twenty towns in a day and the one argument Vercingetorix loses · **VII.28** *nec fuit quisquam, qui praedae studeret*, 40,000 to 800, and the last section handed to Vercingetorix · **VII.52** the assembly after Gergovia (blame on the troops, the plan never mentioned - the V.37 silence again) · **VII.73** the Alesia traps and the soldiers' nicknames *cippi/lilia/stimuli* · **VII.77.12-16** Critognatus, **the only enemy speech in direct discourse in the whole work**, framed by Caesar as *singularem et nefariam crudelitatem* so that the finest anti-imperial argument in Latin arrives disqualified · **VII.89** the surrender in four clauses and two agentless passives.
- **THREE SOURCE FAULTS in `gall7`**: **VII.52.2 prints `Euit` for `Exposuit`** (the head of the verb dropped), and **VII.3.1 / VII.28.2 print `Vbi`** - all three emended and recorded, the last two following the `Vxores` -> `Uxores` precedent. **`mark_sections.js` needed three `overrides`**: two for the Vbi/Ubi respelling, and one worth remembering for a different reason - **Perseus divides `Qua re` at VII.73.2 where TLL writes `Quare`**, and since the matcher works on whole words a word-division difference defeats it exactly as a variant reading would.
- **VII.77 is the only partial chapter in the batch**, cited `VII.77.12-16`. It begins mid-speech, so it ends on a closing quotation mark whose partner is nine sections earlier; the analysis explains it rather than the text being altered.
- **NEXT: the plan is written out release by release in
  `C:/Users/enric/.claude/plans/now-time-to-continue-snuggly-steele.md`.** v1.8.4 = De Senectute 5;
  **v1.9.0** = De Officiis 5 + De Re Publica 4 + Somnium Scipionis 4; v1.9.1 = Tusculanae 5;
  v1.9.2 = De Natura Deorum 3 + De Divinatione 3; v1.9.3 = Paradoxa 2 + De Amicitia and De Senectute to
  8 (**PHILOSOPHICAL FINISHED at 42 across 9 works**); **v1.10.0** = De Oratore 5 + Brutus 3 + Orator 3;
  v1.10.1 = De Optimo Genere 3 + Topica 2; v1.10.2 = the three big ones to 8/5/5 (**RHETORICAL FINISHED
  at 23 across 5**). Then **Caesar, Hirtius, Lucretius, Sallust, Catullus**. **THE WHOLE PLAN IS SHIPPED. CICERO IS COMPLETE AND CLOSED** - 216 across 38 works,
  Speeches 116, Letters 26, Philosophical 48, Rhetorical 26. The user has said he is to be left
  alone for a good while. **The next thing in this app is
  the rest of Caesar's Age: Caesar, Hirtius, Lucretius, Sallust, Catullus** - all five already
  have entries and a handful of excerpts each. Two questions stay open and are the user's call:
  whether the Tusculans grow past 5 (if so, restore the benched Archimedes tomb V.64-66 first),
  and whether any rhetorical work grows past its current size. The one philosophical question still open is whether the Tusculans grow past 5, in
  which case the benched Archimedes tomb (V.64-66) is the first thing to restore. `de-amicitia` was mapped in v1.8.3 and all eight of its fragments now verify. Rhetorical is still empty - its five works are
  mapped in `sources.json` and cached, but no work objects exist until v1.10.0.
  Candidates are in `practice_fragments_reference.md` under
  "Still to build". After that: **Caesar, Hirtius, Lucretius, Sallust, Catullus**.
- **THEN: Cicero's other two groups** - **Letters** (Ad Atticum has 1; add Ad Familiares, Ad
  Quintum, Ad Brutum - all already in `_notLive` in sources.json and cached), **Philosophical works**
  (De Amicitia has 1; De Senectute, Somnium Scipionis, Tusculanae, De Officiis), **Rhetorical works**
  (empty; De Oratore, Brutus, Orator). Then the rest of Caesar's Age: **Caesar, Hirtius, Lucretius,
  Sallust, Catullus** (Varro already has 11). Candidate passages for all of these are listed under
  "Still to build" in `practice_fragments_reference.md`.

**`emend` (new in the v1.7.3 follow-up).** A fragment may carry `emend: [[sourceReading, appReading], ...]` when the
source has a plain error and the app prints the correction. `apply_batch.js` applies it to the
extracted Latin and stores it; `verify.js` puts the source reading back before comparing, so
everything else is still proved verbatim, and a stale emendation fails hard (tested). Distinct from
`fix`, which only reconciles source style that `normalise()` already handles and is not recorded.
**Policy unchanged: trim past a source typo rather than mend it, UNLESS the correct reading has been
confirmed against another edition** - as the user did here against Poesia Latina. `(Pro Caelio 12)` is
currently the only emended fragment in the bank.

**THIRD SOURCE, PROOFREADING ONLY: Poesia Latina** (`http://www.poesialatina.it/index.htm`; Cicero at
`_ns/ProsaLat/Cic/<work>.html`, e.g. `OrProCael.html`, `OrInPison.html`). **The app's Latin still comes
from The Latin Library** - `verify.js` needs one text to check against, and `sources.json` maps to TLL
only. Consult Poesia Latina **only when a typo is suspected** on TLL or Splash Latino. **It prints
classical orthography** (consonantal *v* as *u*: *uidetur*, *uitia*, *diuersisque*; also *inl-*/*inr-*
for *ill-*/*irr-*), which is an editorial convention and **NOT a typo** - never emend on those grounds.
It also has real variants (*Pro Caelio* 12: *diversisque **atque** inter se* against TLL's *et*), which
are also not typos. Only plain errors qualify for `emend`.
 User's note: it should end up the **longest of them
  all**, since it is 7 speeches and each book of the *actio secunda* runs to 100+ sections.
  **In Verrem is currently ONE work** (user's call, 2026-08-20); if it grows past ~8, revisit the
  De signis (II.4) / De suppliciis (II.5) split, but **ask first**.
Per-passage candidates are in `practice_fragments_reference.md` under "ROADMAP" and "Still to build".
**AFTER that:** Cicero's Letters + Philosophical works + Rhetorical works (same 3-per-work shape), then
**Caesar, Hirtius, Lucretius, Sallust, Catullus** (Varro later, already 11).
**NESTED CHOOSER, DEEPENED IN v1.7.8.** A group may now carry a **`parent`**, so the chooser goes
category -> collection -> work to any depth. Cicero's `speeches` holds three collections -
**`verrines`**, **`catilinarians`**, **`philippics`** - which is how 19 buttons became 7. Helpers:
`directWorks` (works attached to exactly one node), `childGroups`, `subtreeWorks`, `groupPath`,
**`chooserItems`** (merges collections + works into one list, ordered by their position in the works
array, which keeps the Speeches page chronological). `groups()` = `childGroups(slug, null)`.
**Authors with no `groups` array are untouched.** `tools/reorder_works.js` buckets by the TOP-LEVEL
ancestor, so adding a sub-group no longer makes it throw.

**AUTHOR PAGE: the "Legacy and Impact" section is rendered since v1.7.8**, just before the difficulty
chart. `classifySection()` in data.js used to return `null` for it and drop it; six Caesar-era authors
have one (Cicero, Caesar, Hirtius, Lucretius, Sallust, Catullus). **The Italian needed `build_content_it.js`
fixed in TWO places** - `classify()` and the field whitelist in `extractAuthor`'s return - then
`node build_content_it.js` to regenerate. Italian headings vary: *Eredità e Impatto* for most,
*Impatto e lascito* for Cicero.

**NEW STRUCTURE (v1.5.0): the chooser can nest.** An author entry may carry a `groups` array
(`{id,label,labelIt,heading,headingIt}`) and each work a `group` id; `practice-select.html` then shows
categories first and `&group=<id>` shows that category's works. Only Cicero uses it so far; every other
`needsSelection` author is unchanged. Helpers: `PracticeBank.groups/hasGroups/getGroup/groupOfWork/
groupFragmentCount`, and `works(slug, groupId)`.
**Per-batch workflow (follow every time).** Always confirm which author/work + how many fragments
before starting. Then: pick passages and **explain the context of each pick in the report**, the user
judges whether they are interesting; source verbatim (well-preserved authors -> self-proofread, no
user proofread; fragment-only authors -> flag + ask the user); avoid the sexually explicit stretches
(Phil. II.44, Cat. II.8, Mil. 73, Cael. 36 were all deliberately excluded, and the neighbouring
passage usually carries the same register); write both languages, with `titleIt`/`descriptionIt`/
`analysisIt` and proper accents; **tag new fragments with the release version, and never bump the tag
of an old fragment you merely edited**; run `node tools/verify.js`; bump the `?v=` in all five HTML
files; check it in the browser preview (counts, badge, IT mode, no console errors); commit + push;
then update CHANGELOG.md, the in-app What's New in `js/changelog.js` (**date and time from the actual
commit** - check `git log` afterwards, the release time has needed correcting almost every time),
this file, `practice_fragments_reference.md`, and memory.
**=== end handoff ===**

Remaining work items:

- ~~**Plautus**: 10 comedies, 5 each.~~ **FULLY DONE.** v1.3.0 added the 3 new comedies (Asinaria, Casina,
  Truculentus, alphabetized); **v1.4.0 (2026-08-13) topped up the older 7 to 5 each (+12)** = **50 frags**.
  The +12: Amphitruo I.1 (427-440, wine-cask/gaslighting); Miles II.2 (221-234, mil-commands, Naevius note
  in analysis) + IV.2 (991-1004, Milphidippa's flattery); Pseudolus I.4 (394-405, quasi poeta) + IV.2
  (963-977, Simia baits Ballio); Aulularia Prologue (1-12, Lar) + IV.10 (740-752, cross-purposes
  confession); Mostellaria II.2 (493-505, ghost) + III.1 (532-543, danista); Bacchides II.3 (349-362,
  Chrysalus gloat) + III.1 (368-381, Lydus/Bacchae); Menaechmi II.2 (285-298, Cylindrus). Self-proofread
  (well-preserved); editorial marks kept + flagged (Miles 226-228, Pseud 398, Bacch 377-378 bracketed;
  Most danista/ghost angle-brackets; Most ghost `[...]` gap). Fragments in each work re-sorted by verse.
- ~~**Caecilius Statius**: +2 Plocium fragments (3 -> 5) and +1 "Other plays" fragment.~~ **DONE (v1.1.1,
  2026-07-06)**: Plocium 5 (added Donatus "Vivas ut possis" + Nonius "Placere occepit... postquam
  emortuast"); Other plays 3 (added Cicero Tusc. III.56 "Saepe est etiam sub palliolo sordido sapientia").
- ~~**Terence** *(small)*: a few more for now.~~ **DONE (v1.1.2, 2026-07-07)**: +2 to each of the 6
  comedies -> **5 each** (reached the eventual target early). New: Andria (III.2 "fake birth" 471-480,
  V.3 reconciliation 889-905); Eunuchus (prologue furtum 23-34, Thraso siege 771-782); Phormio (prologue
  1-11, "fortis fortuna adiuvat" 201-206); Adelphoe (prologue 6-21, Syrus "patinas" 428-434); Hecyra
  (Syra 58-70, Bacchis 833-840); Heauton (Menedemus 93-101, Clitipho 213-219). Line refs/act-scene
  flagged for proofread (Adelphoe has no TLL line numbers; Andria/Phormio/Hecyra act-scene to confirm).
- ~~**Cato the Elder** *(large)*: +5 De Agri Cultura fragments (5 -> 10).~~ **DONE (v1.1.5, 2026-07-08):
  10 total.** New: villica (cap.143, placed right after the villicus cap.5), lime-kiln (cap.38), olive
  harvest (cap.64), placenta cake (cap.76,3-4), winter wine for the slaves (cap.104). Verbatim from TLL,
  self-proofread (well-preserved). Also **tuned Cato's chart**: density 1.6->1.2 (green), lexicon
  2.3->2.4 (still yellow). Cato's other works (Origines/Orationes) are fragment-only -> would need user
  proofread if ever added. **Also (still v1.1.5, cache v61):** extended 3 excerpts - villicus (cap.5,
  +personal-conduct duties to match villica length), olive (cap.64, now the full chapter incl. "bis in die
  depleto" + amurca/fraces), lime-kiln (cap.38, +white-stone/flue/siting).
- ~~**Lucilius** *(small)*: a few for now.~~ **DONE (v1.1.3 -> 8 total).** Manifesto
  (Book 26, Iunius Congus line), Concilium Deorum / Lupus (Book 1), Iter Siculum voyage (Book 3, = first
  journey satire, cf. Horace Sat. I.5), Albucius "chaere Tite" (Cic. De Fin. I.9), myth parody
  (Book 15: Cyclops + Lamiae), Roman rat-race (Lactantius). NOTE: surviving Iter frags do NOT name Capo
  Colonna/Lacinium (they run to the Sicilian strait - Messana/Rhegium); the Scipio/lower-classes manifesto
  bit is only Cicero's paraphrase, so it lives in the analysis, not the translatable Latin. All flagged for
  proofread (esp. the reassembled Book-1 and Book-15 fragments).
  **v1.1.4 (same day, user-supplied verbatim lines):** fleshed out the two fragments. Lupus/Concilium
  now runs luxury -> gods sizing up Lupus's face ("quae facies, qui vultus viro? / vultus item ut facies,
  mors cetera, morbus, venenum", vv.43-44) -> a god's dinner-plot ("ad cenam adducam, et primum hisce
  abdomina tunni / advenientibus priva dabo cephalaeaque acarnae", vv.49-50) -> death punchline ("Occidunt,
  Lupe, saperdae te et iura siluri!", Varro L.L. VI.47; pun on lupus the sea-bass). Order follows sense,
  not verse-number. Voyage gained the "no delicacies" line ("ostrea nulla fuit, non purpura, nulla peloris
  / asparagi nulli", vv.127-8) before the honey verses, plus the earlier "nam mel..." + "exhalas... ructus"
  (Charisius/Nonius, Book 3). All from Warmington ROL III; scattered, gaps marked "...". Cache -> v57.
  Also added an **8th fragment** (kept under v1.1.4): poetic pride, "publicanus vero ut Asiae fiam, ut
  scripturarius, / pro Lucilio, id ego nolo, et uno hoc non muto omnia" (Book 26; Nonius 351,6 = Warmington
  650-1 = vv.627-8 T-M) - refuses to trade being a poet for a tax-farmer's riches; placed 2nd, after the
  manifesto (both Book 26). Cache -> v58. Lucilius `Saturae` now = 8.
  **Proofread fixes (v1.1.4, cache v59):** voyage -> `susque et deque` (not `susque haec deque`) +
  reordered to the standard edition (propempticon, then mantica+`susque`, then road, then food) + a
  side-note on the Greek `αἰγίλιποι`; Lupus `amphitapi` -> `amphitapae` (agrees with psilae/molles) +
  ellipsis style normalized (standalone `...` lines for skipped verses, no leading `...` glued to a line).
- **Caesar's Age flesh-out** *(large)*: ~~Nepos~~ **DONE (v1.2.0, 1->8)**; still to do: Cicero, Caesar,
  Hirtius, Lucretius, Sallust, Catullus. Varro later (already 11). Specifics per author TBD by the user.
  - **Nepos (v1.2.0, 2026-07-09):** De Viris Illustribus 1->8. Order (book order, Praefatio first):
    Praefatio 1-3, Themistocles IV.1-5, Alcibiades I.1-4, Epaminondas (existing, citation fixed),
    Pelopidas III.1-3, Hannibal II.3-6, Cato III.1-3, Atticus VI.1-3. Verbatim from TLL `nepos/nepos.*.shtml`,
    self-proofread (well-preserved). **Citation style fixed** to "(De Viris Illustribus, [Name]
    [chapter-Roman].[section]-[section], ...)" - chapter in Roman numerals, sections arabic; Epaminondas
    corrected to "IX.3-4, X.1-2". Sentence-per-line blockquotes.

Per-fragment checklist unchanged (see below). Augustan is deferred until the above is done and the user
gives permission.

**Current state (v1.1.0, 2026-07-05):** Archaic + Caesar's Age both live. Since the v1.0.0 launch:
- **v1.0.1/1.0.2 fixes**: Caesar BG VI split into VI.13/VI.14; Hirtius Bell. Alex. split into 1/2;
  grey "Not Assessable (NA)" badge for Hortensius/Figulus (no chart); Nepos chart lowered; Lucretius
  lexicon maxed; Sallust badge purple + IT "IN BOCCA AL LUPO"; Varro full twelve-gods invocation;
  Sallust BI full Latin; Catullus dup-excerpt removal + "(Liber, Carmen N)" citations; per-portrait
  invented/uncertain-likeness notes (`IMAGE_NOTE`) in a right-hand hero column (Figulus = Pythagoras).
- **v1.1.0 (this line)**: **Varro is now `needsSelection:true`** with a 3-work chooser - De Re Rustica
  (5), De Lingua Latina (3), Saturae Menippeae (3) = 11 fragments (Menippeans from Gellius on TLL,
  editorial "inquit" removed; De Re Rustica 2-5 later extended to ~0.6-1.1k chars each). Per-author IT
  chooser heading via `selectHeadingIt` ("Scegli un'opera di Varrone"). EN grid label fixed ("Authors
  of Caesar's Age", no stray "the"). Chooser footer EN now "Pick a work..." (was "a comedy or text").
- **Caesar's Age now has 29 practice fragments total.** All verified in the browser (EN & IT), verbatim
  Latin validated, no console errors. Committed + pushed (latest: `b5d3369`).

**The Caesar's Age web-app build is DONE**: era-aware `data.js`, the 10-author grid + profiles
(scrubbed bio/works/style + chart + evaluation, EN & IT), images, regenerated content.js/content-it.js,
ratings, changelog through v1.1.0.

**Archaic Era practice bank is complete. Caesar's Era writing was COMPLETE as of 2026-06-29; the app
integration completed 2026-06-30.**

**Caesar's Era draft state (COMPLETE):**

| Entry | Tier | Status |
|---|---|---|
| Era Introduction | -- | Done |
| Marcus Terentius Varro | C | Done |
| Cornelius Nepos | D | Done |
| Quintus Hortensius Hortalus | NC | Done |
| Publius Nigidius Figulus | NC | Done |
| Marcus Tullius Cicero | A Low End | Done (2026-06-28) |
| Gaius Julius Caesar | D | Done (2026-06-28) |
| Aulus Hirtius | C | Done (2026-06-28) |
| Titus Lucretius Carus | A High End | Done (2026-06-29) |
| Gaius Sallustius Crispus | S | Done (2026-06-29) |
| Gaius Valerius Catullus (+ neoteric sidebar) | C | Done (2026-06-29) |

Both `caesar_era_draft.md` (English) and `italian_translations_caesar.md` (Italian) are fully in sync. All legacy sections present. Italian file headers standardised to "Eredità e Impatto" throughout.

**Catullus entry summary (2026-06-29):**
- Three excerpts: carmina 3 (full, 18 lines -- sparrow), carmina 101 (full, 10 lines -- brother's grave), carmina 64.1-7 (epyllion opening, shows carmina docta difficulty).
- Neoteric circle sidebar: Calvus, Bibaculus, Helvius Cinna, Cornificius -- all NC.
- Legacy includes Petrarch's 14th-century study of the *Codex Veronensis* and the Catullan model behind the *Canzoniere*.
- Tier C (Manageable): polymetrics/epigrams D-to-C, carmina docta low B.

**Augustan Era draft state (COMPLETE, 2026-10-31):**

| Entry | Tier | Status |
|---|---|---|
| Era Introduction | -- | Done |
| Augustus | D | Done |
| Vitruvius | C | Done |
| Gaius Cornelius Gallus | NC | Done |
| Virgil | A | Done |
| Horace | S | Done |
| Livy | B | Done |
| Tibullus | C | Done |
| Sulpicia | C | Done |
| Propertius | A | Done |
| Ovid | B | Done |
| Hyginus | D | Done (2026-10-31) |
| Grattius | B | Done (2026-10-31) |
| Pompeius Trogus (via Justin) | C | Done (2026-10-31) |
| Marcus Manilius | S | Done (2026-10-31) |

Both `augustan_era_draft.md` (English) and `italian_translations_augustan.md` (Italian) are fully in sync; the order matches `CLAUDE.md`. Justin gets his own entry in a later era. Excerpt list per author: see `progress_notes.md`, Session 7.

**Next step (as of 2026-10-31): START THE EARLY IMPERIAL ERA DRAFT** in a new chat. First propose the era introduction and the author list in chronological order (current list in `CLAUDE.md`: Seneca, Lucan, Petronius, Pliny the Elder, Quintilian, Statius, Martial, Pliny the Younger, Juvenal, Tacitus, Suetonius, Apuleius as mainstream; Velleius Paterculus, Valerius Maximus, Persius, Columella, Silius Italicus, Valerius Flaccus, Fronto, Gellius as lesser known), and wait for the user's changes and permission. Same two-file structure, English draft + Italian mirror (suggested names `early_imperial_era_draft.md` and `italian_translations_early_imperial.md`; confirm with the user and add them to `CLAUDE.md`). Workflow that worked for the Augustan Era: read The Latin Library through the built-in browser (`fetch` + DOMParser, `<br>` to newline), check every Latin block with a normalised `includes()` before committing, append via `_tmp_` files, test deletion before committing (the permission lapses between sessions), commit only the draft files; the user pushes. App flesh-out of Caesar's Age (Sallust *Iugurtha*, Catullus, translation re-reads) can continue in parallel or after.

**Optional (Archaic bank)**: mirror new practice fragment Italians into `italian_translations_archaic.md`; or add more Plautus/Terence fragments (user deferred this decision).

Sourcing notes worth keeping: some TLL pages are **UTF-16** (Cicero *De Divinatione* / *De Oratore*,
Gellius) - `curl ... -o f.raw` then `tr -d '\000' < f.raw | sed 's/<[^>]*>//g' ...` to read them.
TLL has a `naevius.html` page but NO Pomponius/Novius/Macrobius pages; for Atellan/tragic fragments,
Cicero (De Div / De Off / De Oratore / Tusc) and LacusCurtius Macrobius
(`penelope.uchicago.edu/Thayer/L/Roman/Texts/Macrobius/Saturnalia/N*.html`, plain HTML, curl-able)
are the practical official sources. Edition numbering varies (Naevius Malta = fr. 40 on TLL, fr. 32
elsewhere) - note variants in the analysis. When an entry bundles 2+ distinct fragments, split them
(one fragment per practice entry).

Per-fragment checklist is unchanged (see "What remains" above): verified Latin + source, original
IT+EN, IT metadata (titleIt/descriptionIt/analysisIt, proper accents), short tailored analysis,
title, citation; vary difficulty; >=1 famous passage per comedy; chronological order; bump cache;
verify in preview; commit + push; update CHANGELOG + reference sheet + this file.

## How to run / verify

Double-click `index.html` (works via the embedded fallback) or serve the folder
(`python -m http.server 8000`). In dev, the browser may cache stale assets - append `&cb=<rand>`
to the page URL and/or inject cache-busted scripts when verifying. Check there are no console
errors.
