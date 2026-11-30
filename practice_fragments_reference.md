# Practice fragments - reference sheet

Working record of the passages selected for the practice fragment bank (`js/fragments.js`):
where each came from, line numbers, and notes. Used to pick passages and to expand later.
Latin from official sources (The Latin Library for complete texts; Attalus / PHI / standard
fragment editions for the fragmentary authors). Translations in the bank are original.

Difficulty is varied on purpose within each text (some passages harder than others).

---

# AUGUSTUS' AGE [v2.0.0, 2026-11-20]

The launch bank is the 29 excerpts of `augustan_era_draft.md`, moved into the app unchanged in substance by
`batch/aug200_build.js` (reads both draft files through `batch/aug200_parse.js`; refuses to run if any Augustan author
already exists). Rebuild from a pre-2.0.0 bank only. Verse is line-for-line from the start (first verse + every
fifth); a `...` gap in the draft becomes `[...]` and the count resumes at the next `from` entry. Work ids are
prefixed where two authors would share one in `tools/sources.json` (`tibullus-elegiae`, `propertius-elegiae`,
`horace-*`). Choosers (needsSelection): Virgil, Horace, Ovid.

| author (slug) | work id(s) | excerpts | source page |
|---|---|---|---|
| Augustus (`augustus`) | res-gestae | RG 1-3, 20-21 | augustus/resgestae.html |
| Vitruvius (`marcus-vitruvius-pollio`) | de-architectura | I.3.1-2, III.1.2-3, IX praef. 9-10 | vitruvius1/3.html; IX from LacusCurtius (`_external`) |
| Gallus (`gaius-cornelius-gallus`) | gallus-fragmenta | fr. 2, vv. 1-9 | Living Poets (`_external`, NOT in verify: inline apparatus) |
| Virgil (`publius-vergilius-maro`) | bucolica, georgica, aeneis | Ecl. 2 vv. 6-18; G. IV 1-24; Aen. III 655-665 | vergil/ec2, geo4, aen3 |
| Horace (`quintus-horatius-flaccus`) | horace-carmina, -epodi, -sermones | C. II.10; Epod. 10; S. I.5 vv. 1-26 | horace/carm2, ep, serm1 |
| Livy (`titus-livius`) | ab-urbe-condita | XXV.31.4-11; XXXIX.8.3-8; CXX (Sen. Suas. 6.17 + 6.22, two pieces) | livy/liv.25, liv.39, seneca.suasoriae.html |
| Tibullus (`albius-tibullus`) | tibullus-elegiae | I.3 vv. 1-10 + 53-58; I.10 vv. 1-14 | tibullus1.html |
| Sulpicia (`sulpicia`) | sulpiciae-elegidia | [Tib.] III.13, III.18 | tibullus3.html |
| Propertius (`sextus-propertius`) | propertius-elegiae | IV.7 vv. 1-18; IV.8 vv. 49-70 | prop4.html |
| Ovid (`publius-ovidius-naso`) | amores, ars-amatoria, metamorphoses | Am. I.9 1-20; Ars I 135-162; Met. VIII 823-842 + 875-878 | ovid/ovid.amor1, artis1, met8 |
| Hyginus (`gaius-julius-hyginus`) | fabulae | Fab. 220 | hyginus/hyginus5 |
| Grattius (`grattius`) | cynegetica | vv. 171-181 | grattius.html |
| Trogus (`pompeius-trogus`) | justin-epitome | Justin XXXVIII.6.7-8 | justin/38.html |
| Manilius (`marcus-manilius`) | astronomica | IV 1-16; V 567-576 | manilius4.html, manilius5.html |

**Page quirks found by verify.js** (all declared with `emend` and an "About the text" paragraph, EN + IT): the
Latin Library's Vitruvius is full of OCR slips (*turrimque*, *distrtbutio*, *vertices*, *ReIiqua*, *conlocantum*);
Epodes page has *ilics* and no stop after *ruperit*; dashes for brackets/colons (Georgica IV, Amores I.9); Met. VIII
carries the narrator's opening quote and a closing dash; Justin prints a bare section number mid-sentence. The
Tibullus pages indent pentameters with a bare `&nbsp` (strip.js now reads it). Krohn (LacusCurtius) prints sentence
openings in lower case: kept. Horace's Epodes are `horace/ep`, not `epodes`.

**Top-up (next job):** propose counts per author to the user first, then batches with a stop after each, as for
Caesar's Age.

## Virgil (`publius-vergilius-maro`) - THE TOP-UP TO 100 [v2.1.0-, from 2026-11-20]

**The plan (the user, 20/11/2026):** Bucolica 30, Georgica 30, Aeneid 40 = 100, the three launch excerpts included,
over 13 releases of ~7-10 with a stop after each. Full list of ranges: the plan file
`C:\Users\enric\.claude\plans\now-let-s-plan-the-breezy-dragonfly.md`. **The Aeneid books are covered unevenly on
purpose** (the user): V, VIII, X and XI are not bad, just less noteworthy than I, II, IV, VI, IX and XII; say so once
in the What's New of the first Aeneid release. **The user's notes on Virgil are a DEFERRED job** (they are starting
to study him): fold them in place when they arrive.

**Structure (v2.1.0):** groups `bucolica` / `georgica` / `aeneis`; works `bucolica-1..10` ("Eclogue N" / "Egloga N"),
`georgica-i..iv`, `aeneis-i..xii` ("Book N" / "Libro N"); empty works stay hidden. Citations `(Bucolica 1, vv. 1-18)`,
`(Georgica IV, vv. 1-24)`, `(Aeneis III, vv. 655-665)`.

**How a Virgil batch is built:** spec `{key: ["ec1"|"geo4"|"aen3", from, to]}` -> `node tools/extract_verse.js`
(numbers every verse by Perseus, diffs every verse; differences are variants unless a word is broken) -> part files
`batch/verg21NN_frags_x.js` (backticks; `{work, key, from, citation, en:[...], it:[...], title.., emend?, version?}`)
-> builder `batch/verg2100_frags.js` pattern -> `node tools/apply_batch.js <passages> <builder> <version>
--author=publius-vergilius-maro`. Speaker tags: add the poem's names to `sources.json` `_speakerTags` before
extracting (Ecl. 5 Menalcas/Mopsus, Ecl. 7 Meliboeus/Corydon/Thyrsis, Ecl. 9 Lycidas/Moeris: check each page). Use
`emend`, never `fix`, for whitespace: check_verses compares lines exactly and puts back emends only. Notes: Where we
are -> what the passage does -> style (figures named; link to the three styles where it helps) -> theme ->
Translating it -> On the text -> Grammar notes. Descriptions ~250 characters.

**v2.1.0 record (Release 1, Ecl. 1-3):** Ecl. 1 vv. 1-18, 19-39, 40-63, 64-83 (the whole poem); Ecl. 2 vv. 1-18
(rebuilt from the launch 6-18, keeps 2.0.0) and 56-73; Ecl. 3 vv. 1-15, 16-31, 44-59. Emends: Ecl. 1.17 doubled
space, 1.18 *Tityre, nobis*; Ecl. 2.59 *inmisi*; Ecl. 3.9 and 3.54 dashes -> brackets. Perseus prints the
interpolated Ecl. 1.17a (from Ecl. 9.15) as v. 18; the fetcher drops it (DROP table) so Ecl. 1 has the standard 83.
Cross-links written in: Ecl. 2 <-> Aen. III (*informis*), Ecl. 1 <-> Ecl. 2 (evening closes), Ecl. 1 -> Georg. II.458
(*O fortunatos*, coming in R5), Ecl. 3 -> Livius Andronicus (*Camena*). Launch excerpts Georg. IV 1-24 and Aen. III
655-665 re-noted and re-described (the user's request), translations re-read: no change needed. **Next: R2 = Ecl. 3
vv. 84-99, 100-111; Ecl. 4 (3); Ecl. 5 (4).**

**THE USER'S THESES FROM THE NOTES ON RELEASE 1 (23/11/2026), folded into v2.1.0 - write them into every later
Virgil note from the start:** the civil wars' anguish runs under every eclogue (the idyll is an escape history keeps
breaking into); Tityrus = Virgil before the loss, Meliboeus = Virgil after (a READING: the *Lives* say he got the
farm back, Ecl. 9 suggests not); the Eclogues as an Epicurean refuge (Siro, "living unnoticed"), but peace now has
to be GRANTED by power, which is politics; love as madness, often unrequited, comic in Ecl. 2 and tragic in Ecl. 10
(Gallus); *omnia vincit amor* (Ecl. 10) vs *labor omnia vicit* (Georg. I.145-146): work as the cure; the *Georgics*
as an answer to farming ruined by the confiscations (a common reading); Virgil leaves things OPEN for the reader
(Meliboeus's answer, Amaryllis's fruit) - say so where it happens; bucolic does not mean peaceful; Ecl. 3: escalation
is the comedy, and the contest is fought for pride, not for song. Cross-references they like and that were checked:
Tasso's Erminia among the shepherds (*Ger. lib.* VII, back in XIX) for short-lived pastoral peace; Ariosto's Orlando
(*Furioso* XXIII, the shepherd who tells him the story) for love's madness. A correction given: in Ecl. 3 the cups
never replace the heifer; Palaemon's verdict (vv. 108-111) still speaks of the heifer. **For R2:** Ecl. 3's verdict
(both deserve the heifer: a draw, which fits the "fought for pride" reading); Ecl. 5's pipe quoting Ecl. 2 and 3.

**v2.1.1 record (Release 2, 23/11/2026):** Ecl. 3 vv. 84-99, 100-111; Ecl. 4 vv. 1-17, 18-39, 40-63 (the whole poem);
Ecl. 5 vv. 1-19, 20-44, 56-80, 81-90. Bucolica 18 of 30. Speaker tags added for ec5. Emends: dashes -> brackets at
Ecl. 3.93, 3.102, 3.104, 4.48; Ecl. 5.79 *Vt* -> *Ut*. Ecl. 5's page writes consonantal v as u (kept). Cross-links
written in: Horace Epode 10 (Mevius), Dante Inf. VII.84 (*latet anguis*), Pascoli *Myricae*, Catullus 64 vv. 323-337
(the Fates' refrain) and 384-408 (the lost golden age), Dante Purg. XXII (Statius), Lucretius V.8, Georg. I.154 and
I.145, Theocritus *Id.* 1 and 7, Ecl. 1's *otia* and young god. **Next: R3 = Ecl. 6 (1-12, 64-73), Ecl. 7 (1-20,
61-70), Ecl. 8 (37-50, 64-80), Ecl. 9 whole (1-25, 26-50, 51-67), Ecl. 10 (1-15, 50-69, 70-77): Bucolica complete at
30.** Speaker tags to add first: Ecl. 7 and Ecl. 9 (check the pages).

**THE USER'S NOTES ON RELEASE 2 (24/11/2026), folded into v2.1.1 for Ecl. 3 only:** Virgil's gratitude to Pollio
(immortality in verse as the poet's only lasting reward; Ecl. 4, also Ecl. 8); the snake hidden by word order and
killed in Ecl. 4 (an idyll less safe than it looks: Ecl. 1, Ecl. 9); the tie as full circle (they learned nothing, the
reader got fine poetry; shepherds are master poets); unanswered riddles make the tie; Palaemon's last line literal and
metaphorical, echoing Catullus 61's close (*claudite ostia ... lusimus satis*, app vv. 231-232). **Their notes on
Ecl. 4 and Ecl. 5** arrived 24/11/2026 and are folded into v2.1.2's follow-up. Theses to reuse: the central eclogues
(4, 6, and 5 less so) rise above pastoral, with false modesty (*paulo*); the great year + Hesiod's ages, humanity
redeemable; ships/trade end the golden age (Argo, Catullus 64); the golden age perhaps a metaphor for long peace;
Virgil's boast as the surprise of a modest poet; the circle humble -> high -> tender; friendship as an Epicurean
good; Daphnis = Caesar, the protector's death -> turmoil -> confiscations; the protector watching from heaven ->
Augustus's peace; self-quotation as an authorship mark and a handover. Corrections given gently: the harmony of gods
and mortals is in Catullus 64's OPENING (Thetis marrying Peleus) and its loss in the epilogue; the Virgin as the last
to leave is Aratus; Octavian cannot be the newborn *puer*; Menalcas answers point by point, not word for word.

**v2.1.2 record ("Release 7" brought forward, 24/11/2026; the user needed it for class):** Georgica IV vv. 315-332,
453-466, 467-484, 485-506, 507-527, 559-566 (Book IV now 7, Georgica 7 of 30). No emends; Proteus's speech keeps the
page's quotation marks (v. 453 to v. 527). Translation trap recorded in the note: vv. 500-502, it is EURYDICE who
never sees Orpheus again (*neque illum ... vidit*). Cross-links: Catullus 64 (story within a story), Ecl. 3.93 (the
snake), Ecl. 2.69 (*dementia*), Georg. I (*labor omnia vicit*), Aen. VI.306-308 (repeated lines), Georg. IV.15
(Procne / Philomela), Ecl. 1.1 and Ecl. 5.86-87 (self-quotation), Res Gestae (*volentes per populos*), Catullus 68
(*lusi*). **The plan resumes at R3 (Ecl. 6-10)**; R7's list is now DONE, so later Georgics releases skip it.

**v2.1.3 record (Release 3, 24/11/2026): THE BUCOLICA COMPLETE AT 30.** Ecl. 6 vv. 1-12, 64-73; Ecl. 7 vv. 1-20,
61-70; Ecl. 8 vv. 37-50, 64-84 (extended from the planned 64-80 so it ends on the refrain, not mid-sentence); Ecl. 9
vv. 1-25, 26-50, 51-67 (whole); Ecl. 10 vv. 1-15, 50-69, 70-77. Speaker tags added for ec7 (ME./CO./TH.) and ec9
(LY./MO.). Emends: Ecl. 7.5 *repondere* -> *respondere*; Ecl. 8.70 *caminibus* -> *carminibus*, *Vlixi* -> *Ulixi*;
Ecl. 9.39 *Galarea* -> *Galatea*. Kept: Ecl. 10.12 *Aonie*, Ecl. 10.61 *aut* (Perseus *ut*), old spellings. Two
check_context fixes worth remembering: a lower-case *Ad familiares* is not recognised as a work name (cite *Ad
Familiares*, or drop the numeral), and a bare `(I.18)` needs the author in front (`Propertius I.18`). Cross-links
written in: Callimachus's *Aetia* prologue; Ecl. 1.2 and Ecl. 5.40 self-quoted (signature); Hesiod's *Theogony*
initiation; Georg. IV.510 (Orpheus); Sannazaro's *Arcadia*; Ecl. 3's draw vs Ecl. 7's winner; Theocritus *Id.* 1, 2,
3, 11; *Iliad* XVI and Catullus 64 (born of rocks); Ecl. 3.93's cold snake in Ecl. 8.71; *carmina* = charms vs
*carmina ... tela inter Martia* (Ecl. 9.12); Ecl. 1.73 *insere ... piros* in Ecl. 9.50; the *sidus Iulium*; Helvius
Cinna's death; Callimachus's Heraclitus epigram; Pliny NH on the wolf; Gallus's fall in 26 BC; *labores* (Ecl.
10.64) vs *labor omnia vicit*; Propertius I.18, Ariosto XIX/XXIII; Ecl. 1's *umbra* and Ecl. 10's; Ecl. 3.111 and
Catullus 61's *lusimus satis*. **Next: R4 = Georgics I.**

**The user's notes on R3, Ecl. 6 and 7 (25/11/2026), folded in place as a v2.1.3 follow-up (cache ?v=285, via
`batch/verg2103_sync_notes.js`, which copies analysis/description from the part files into the bank).** THESES to
reuse from now on: the shepherds KEEP THEIR IDENTITY from poem to poem (Menalcas 3 = 5 = 9; Corydon 2 = 7, proved by
Alexis at Ecl. 7.55; Meliboeus 7 perhaps the exile of Ecl. 1 remembering - left open); Apollo calling the poet
"Tityrus" (Ecl. 6.4) -> Virgil = the Tityrus of Ecl. 1 and probably KEPT his land (this NUANCES the older "Tityrus
before / Meliboeus after" reading, which Ecl. 9's notes still carry - the user has not reviewed Ecl. 8-10 yet; ask
before harmonising); Thalia, Muse of comedy, consecrated as the Muse of pastoral, her name = the tenuis/humilis
style, a BOLD move; the recusatio refuses kings and battles only, so the Lucretian cosmogony is no contradiction
(Ecl. 6 rises above pastoral while staying pastoral, Ecl. 4 barely pastoral); a dedication = the nearest thing to
a celebration (Varus; Pollio in Ecl. 4); Gallus = Virgil's closest friend and helper in the confiscations, repaid
with immortality, praised above Varus, his poetry lost after the fall ("better than nothing"); friendship as an
Epicurean good; ARCADIA as Virgil's great contribution, a fusion of Greece, Mantua (Mincius) and Sicily (Hybla, Ecl.
7.37), an ideal refuge from the civil wars, unlike Theocritus's realistic Sicily; its afterlife: Sannazaro, Tasso's
*Aminta* (otium vs duty nearly tragic), the 17th century (Poussin, Accademia dell'Arcadia 1690); Virgil's *brevitas*
explains his own myths; Thyrsis loses for roughness and irreverence (Priapus, vv. 33-36); what Ecl. 7 leaves out
vs Ecl. 3 (prizes, friends/rivals, in medias res, quatrains vs couplets); "Corydon Corydon" answers Ecl. 2.69.

**v2.1.4 record (Release 4, 25/11/2026): GEORGICS I, 7.** vv. 1-23, 24-42, 43-70 (plan 43-63: v. 63 ends on *ergo age,
terrae*), 118-146 (plan 121-146: v. 121 opens mid-sentence), 311-334, 463-488, 489-514 (the book's end). Georgica 14
(I 7, IV 7). Emend: I.55 *inussa* -> *iniussa*. Kept: *ac prius* (I.50), *lammina* (I.143), *Atho* (I.332); Perseus
brackets I.135 (kept, said in the note). check_context: the u-spelt vocative *Siluane* needed naming in "On the text"
(the tool does not fold u/v in names). Cross-links written in: Varro RR I.1 (twelve gods) and the Menippean *quid
vesper serus vehat* (Georg. I.461); Lucretius V.925-944 (*durum genus*), V.1448-1457 (*usus ... paulatim*),
V.1218-1240 and VI.387-399 (thunder); Hesiod WD; Ecl. 1's *iuvenis* and the confiscations; Ecl. 4 (golden age);
Ecl. 5 (Daphnis = Caesar), Ecl. 9 (*Caesaris astrum*), Ecl. 10 (*omnia vincit Amor*); Res Gestae 2 (*vici bis
acie*); Tibullus I.10 (swords); Isaiah 2:4 reversed; Georg. IV.559-566 (the Euphrates, closing the circle);
Theocritus *Id.* 7 (Athos and Rhodope). **Advanced settings extended to all 14 Georgics excerpts** (see ADVANCED
SETTINGS below: geo1..geo4 pages, new rules, 2 OVERRIDES, the elision-caesura fallback). **Next: R5 = Georgics II
(136-157, 158-176, 323-345, 458-474, 475-494, 513-540) + III (1-22, 242-263, 349-370)**; fetch geo2, geo3 first.

**v2.1.5 record ("Release 8" brought forward, 29/11/2026; the user: "RED ALERT", the Aeneid needed now, no time for
their notes): AENEID I, 6.** vv. 1-11, 12-33, 81-101, 254-282 (plan 254-279: v. 279 ends on *Quin aspera Iuno,*),
441-465, 613-630. Aeneis 7 (I 6, III 1). **Polydorus (Aen. III.22-48), planned for R8, was NOT included** (the user
asked for Book I): add it with a later Aeneid release. The Latin Library's aen1 is MACRONISED for vv. 1-33: macrons
stripped from the passages; strip.js normalise() and check_verses ignore U+0304. Emends: dashes -> brackets at
I.24-28 (three pairs: *Argis--*, *(necdum etiam causae*, *honores).*) and I.268. check_context: a reference written
"*De Divinatione* I.40-41" is read as dangling; write "quoted by Cicero in *De Divinatione*". The uneven-books
statement went into the What's New (EN + IT). Cross-links written in: Ecl. 6.1-12 (the refused kings and battles),
Sallust Cat. 10 (Carthage), Odyssey V (Odysseus's macarism), Georg. I.311-334 (the storm), Ennius Annales I (Ilia),
Suetonius Aug. 40 (*gentem togatam*), Catullus 64 vv. 50-70 (ekphrasis) and vv. 132-153 (Ariadne/Dido), the proem's
*iactatus* vs Dido's *iactatam*, Hannibal (Dido's curse, Book IV). **Scansion:** aen1/aen3 pages; Aen. I.448 is
HYPERMETRIC (OVERRIDE, *-que* E); Aen. III.661 is a HALF-LINE (engine: < 12 syllables = partial feet, type P, no
caesurae); new rules listed in CHANGELOG [2.1.5]. 970/970.

**v2.1.6 record (Aeneid IV, brought forward 30/11/2026; the user: the last jump, no time for notes yet):** vv. 1-29,
173-197, 305-330, 607-629, 642-671 (the suicide; plan 642-666), 688-705. No emends. Owed: Polydorus (III.22-48),
Palinurus (V.835-861), the user's notes. Cross-links: Lucretius IV.1058-1078, Catullus 64 vv. 132-153 and 186-201,
Ecl. 2 and 10, Aen. I (all), Aen. III.655-665 (*monstrum horrendum*), Dante Purg. XXX.48 and Inf. V.61-62, Sophocles's
Ajax, Euripides's Alcestis, Cleopatra (Aen. VIII.709), Servius. **CORRECTIONS to the records above:** hypotactic does
NOT drop *nexaeque* (Aen. I.448) and its Book III is not misnumbered: our parser skipped div classes; I.332 is no
longer an override. Lessons: never conclude from truncated output; print compared and hand-settled verses apart; run
`node tools/audit_scansion.js` after every build; do the translation-accuracy pass BEFORE releasing; read the console
before saying there are no errors; fetch with plain curl (no browser User-Agent).

**OWED, LATER (the user, 25/11/2026): Eclogues 2, 6, 7 and 8 are "undercooked" at two excerpts each; give each AT
LEAST ONE MORE excerpt.** Do it together with the notes top-up (the user's notes on Ecl. 8, 9, 10 are still to
come). That takes the Bucolica from 30 to at least 34 (the plan's 100 becomes at least 104 unless the user says
otherwise). New excerpts there also need scansion data (Advanced settings) before they show the menu. Ask first.

**ADVANCED SETTINGS (v2.1.3 follow-up, 24/11/2026, the user's request): metre marks and readings on verse excerpts.**
Live on all 30 Eclogue excerpts. Every NEW Virgil hexameter excerpt (Georgics, Aeneid) can get it too: fetch the
matching hypotactic pages (georgics1.., aeneid1.. - check the names in hypotactic.com/latin/authors.html), extend
`tools/build_scansion.js` beyond `bucolica-N` (work id -> page name), run it, settle every reported verse with a rule
in js/scansion.js or an OVERRIDE with its reason, then `--write`. The menu appears by itself once every verse of an
excerpt has codes. A verse whose Latin changes later (an emend) drops out of the menu until the data is rebuilt, so
REBUILD the data after any emend on a scanned excerpt. Found on the first run: Ecl. 5.57 lacked *-que* (now mended). **Georgics (v2.1.4):** hypotactic names the books `geo1`..`geo4` (listed in its authors.html, "georgics" block);
Book IV's text there LACKS v. 563 (*Illo Vergilium*), so that verse is an OVERRIDE, and so is I.332 (*Atho aut*,
correptio without a hiatus flag). The builder now accepts a short long-syllable when hypotactic flags *semihiatus*.
Caesura fallback: if no main pause falls at a clean word end, a word end inside a synaloepha right after the
penthemimeral/trochaic/hephthemimeral position counts (the mark sits after the elided word). Scan of all 833
verses: every line has a main caesura.
The user's spec: accentual reading = the ictus (first long of each foot) in capitals with an accent, e.g. a-VÉ-na,
pa-tu-LÉ; quantitative = long syllables with a doubled vowel, a-vee-naa; ecclesiastical ae/oe = e; synaloephas
shown in both.

---

## Gaius Valerius Catullus (`gaius-valerius-catullus`) - needsSelection, three works [v1.17.0, 2026-11-08]

**THE PLAN (the user, 08/11/2026): 60 excerpts, Lucretius's count, 20 per part of the Liber**:
`catullus-polymetra` (Carmina 1-60), `catullus-carmina-docta` (61-68), `catullus-epigrammata` (69-116).
**10 per release for the short poems, 5 per release for the carmina docta**, a stop after each. Release order:
polymetra I, II -> epigrams I, II -> docta I-IV (the run ends on Carmen 64). The three launch excerpts (3, 101,
64 vv. 1-7) are rebuilt and COUNT; they keep tag 1.0.0. Version numbers are the user's to give.

**SOURCE.** The Latin Library `catullus.shtml` (one page, Roman heading per poem, no line numbers), cut by poem
and verse with `node tools/extract_poem.js <spec> <out>`; every verse checked against Perseus phi0472.phi001
perseus-lat2 (`node tools/fetch_sections_catullus.js` -> `tools/.cache/sections/catullus.<poem>.json`).
Translations line for line (first verse + every 5th), built by the batch file's own `mark()`; citations
`(Carmen 8)`, `(Carmen 2, vv. 1-10)`, `(Carmen 64, vv. 1-21)`; apply_batch sorts on poem*1000+verse.
**Explicit poems are IN** (the user: unfair to leave them out "because of one bad word or sensual image"): field
`explicit: true` -> a warning banner above the Latin, nothing hidden (16; then 32, 36, 41; maybe 67).
**Notes**: Where we are -> what the poem does -> the style (how he says it) -> the theme -> On the text (page vs
Perseus readings) -> Grammar notes. The user's thesis to carry through every note: **the lexicon** - Catullus
re-uses ordinary Roman words (fides, foedus, pietas, amare vs bene velle, Venus/venustas, lepos, sal, nugae,
otium) with a private meaning; the author page has the section "The Lexicon of Love" (v1.17.0), Lexicon bar 3.0.

| release | poems (the user's picks starred) | status |
|---|---|---|
| 1 polymetra | 1*, 2* (vv. 1-10), 3 (rebuilt), 5*, 7, 8*, 10, 11, 13, 16* (explicit) | **DONE v1.17.0** |
| 2 polymetra | 22, 30, 31, 32* (explicit), 36* (explicit), 41* (explicit), 46, 49, 50, 51 | **DONE v1.17.1** (polymetra complete at 20) |
| 3 epigrams | 70, 72*, 73, 75*, 76*, 77, 79, 83, 84, 85* (odi et amo) | **DONE v1.17.2** |
| 4 epigrams | 86* (Quintia), 87*, 92, 93, 95* (Zmyrna), 96, 101 (rebuild), 107, 109*, 116 | **DONE v1.17.3** (epigrams complete at 20) |
| 5 docta | 61 vv. 1-35, 61 vv. 211-235, 62 vv. 39-58, 63 vv. 1-26, 63 vv. 50-73 | **DONE v1.17.4** (docta 6 of 20) |
| 6 docta | 64 vv. 1-21 (rebuild of 1-7), 50-70, 132-153, 186-201, 215-237 | **DONE v1.17.5** (docta 10 of 20) |
| 7 docta | 64 vv. 238-253, 323-337, 384-408; 65 (whole); 66 vv. 1-14 | **DONE v1.17.6** (docta 15 of 20) |
| 8 docta | 66 vv. 39-50, 67, 68 vv. 1-24, 41-72, 89-104 | **DONE v1.17.7** (docta complete at 20: CATULLUS COMPLETE AT 60) |

Docta verse ranges are provisional: fix them against Perseus at the release. New metre pages, each in the release
where the metre first appears: **choliambic + Sapphic stanza DONE v1.17.0**; greater asclepiad (30, R2); glyconic
stanza + galliambic **DONE v1.17.4**.

**v1.17.0 notes on the text (page vs Perseus, all kept and explained):** 1.2 *arida* (fem. pumex) / arido; 1.6
*cartis*; the page's dots after v. 6 and dash after v. 8; 2 the page splits 2b off (vv. 11-13 not taken); 3.7
*ipsam* / ipsa; 3.15 no punctuation after *abstulistis*; 7.4 *lasarpiciferis*; 8.6 *cum* / tum (translated as
*cum*); 10.8 *et quonam* / ecquonam; 10.21 *nec hic* / neque hic; 10.26 *Serapim*; 10.29-30 the page's `--`
dashes; 11.5-6 *Arabesve*, *Sagas* / Arabasve, Sacas. **101.7 on the page is *prisco quae more parentum*** - the
launch Latin (*prout ea consuetudo*) had never been verified (no sources.json entry); fixed with the translation.
**v1.17.1 notes on the text:** 22.6 *cartae*; 22.7 *membranae* / membrana; 22.13 *scitius* / tritius (real variant);
30.10 *aereas*; 31.5 *Thuniam*, *Bithunos*; 31.13 *gaudente* / gaudete; 32.1 *Ipsitilla* / Ipsithilla; 36 *carta*,
*ustulanda*, ***Vriosque* emended to *Uriosque*** (declared); 46.3 *aureis* = auris (not "golden"); 46.11 *diuersae*,
*varie* / variae; 49 heading misprinted *IL.* on the page (extract_poem.js alias); 51 v. 8 LOST: built as two pieces
(1-7, 9-16) joined by [...], numbering resumes at 9. **Links made:** 30 <-> De Amicitia 64; 49 <-> Pro Caelio 1;
51 <-> DRN III vv. 152-160 and Sallust Cat. 10 (otium); internal 22 -> 1, 10, 16, 36; 31 <-> 46 <-> 10, 101; 50 <-> 51;
51 <-> 11 (*identidem*, the Sapphic frame); 32 -> 2, 3, 5, 7, 16; 36 -> 5, 22, 1; 41 -> 13, 16.

**THE USER'S THESES (notes on Release 1, 11/11/2026) - write them into later notes from the start, do not wait to be told:**
- **Small subjects are worth as much as epic** if the craft is there: the prayer of Carmen 1 is a statement, the key to
  all of Catullus; the sparrow hymn (3) proves it. Point back to 1 and 3 whenever he lavishes care on a trifle.
- **Epic and colloquial language are the engine, not a contradiction**: the small words give intimacy, the grand ones
  lift it. Expect it in 64 and 68 too.
- **Lesbia's intimate portrait against Cicero's** (Pro Caelio 18 Medea, 62 quadrantaria): compare at every Lesbia poem.
- **Huge numbers protect love from the evil eye** (5, 7): uncountable = uncursable.
- **Learned allusion shows the refined poet**, not just the love poet with bad words (7, Callimachus).
- **Servitium amoris** (8): Catullus as Lesbia's slave, taken up by Tibullus and Propertius; **against the mos maiorum's
  self-control**. **Inner turmoil made into poetry**, anticipating Petrarch. Ring structure = he cannot let go.
- **Love is a foedus kept by fides; sex is not love** (11). CORRECTION GIVEN: the user wrote that when the foedus
  breaks "amare becomes simply bene velle"; Carmen 72 says the reverse - *amare magis, sed bene velle minus*: desire
  stays, esteem dies. Write it the poem's way (and say so gently if it comes up). Also: Petrarch is ~14 centuries
  after Catullus, not 1300 years.
- **Money measures nothing; friendship has no price** (13).
- **Don't judge the author entirely by the work, nor the work by the author** (16); the explicit poems must be read
  whole or the message collapses. The user's own wording on 16: worth reading "if you decide that one bad word or
  threat is not worth disregarding everything else".
- Tone points they liked: comic misunderstanding from Plautus (10), the mosquito temperament, Horace + Falernian as the
  calm foil; Tasso's Aminta (Act I chorus) translating Carmen 5 vv. 4-6; Carmen 58 (*glubit*) beside 11.

**THESES FROM THE NOTES ON RELEASE 4 (15/11/2026):** beauty is a whole and comes from within (*venustas*, *mica salis* =
wit, quickness of mind); Catullus borrows political words (*fides*, *foedus*) to give private love a soul - no
contradiction with keeping politics out; his freedom vs the Augustan *recusatio*; the labor limae as the real point
(not anti-epic), pushed further by Virgil and Horace; "perhaps" as room for hope (96) vs no hope (101); friendship tested
and passed (96); Catullus not wholly cut off from Rome - he uses the Roman RITE in earnest (101); hope dies last (107);
the Fides temple and treaties (109); 116 as a war in miniature, and the book's order probably not his own. The user
gave no corrections to make this round. NEXT: the carmina docta - the user says "next are the learned poems".

**THESES FROM THE NOTES ON RELEASE 5 (16/11/2026), folded into v1.17.4:** the wedding (61) has everything Catullus's
love lacked - lawful, blessed by gods and families, lasting (fides/foedus) - and shows his ideal of love even read after
the break; tenderness is a defining trait of his love poetry, even when he rivals the Greeks; the docta are dense with
Greek allusion but short lines (glyconics) keep the syntax simple, while the hexameter (62, 64) adds interlocked word
order - comment on TRANSLATION DIFFICULTY in each docta note; the general case ends well, Catullus's own badly (62 vs
11); furor = danger of impulsive, irreversible acts (63), with its two faces (madness / divine inspiration); Attis's
identity erased; Attis as an allegory of Catullus and Lesbia (as a reading) and the *servitium amoris* of Tibullus and
Propertius; Catullus likes rare metres and rare versions of myth. External reference CHECKED and added: Virgil Ecl. 3
v. 111 *claudite iam rivos, pueri* (echo of 61 *claudite ostia*). CORRECTIONS GIVEN: the flower of 11 is *tactus*
(touched by the plough), not trampled - trampling is Sappho's hyacinth; the date of 61 relative to the break is
uncertain, so the "jealousy" is written as a hypothesis. For Release 6 (64): carry the translation-difficulty remark,
the epic + colloquial engine, Ariadne abandoned = the broken foedus (*perfide*, *immemor*, the forgotten promises - link
70, 72, 76, 87, 30), furor again (Ariadne's), and the moral decline at the end of 64 (link Sallust Cat. 10).

**THESES FROM THE NOTES ON RELEASE 6 (16/11/2026), folded into v1.17.5:** count the FIGURES OF SPEECH in docta passages
(anaphora, metonymy, hyperbaton, brevity) - the user likes them named; pine = ship metonymy, Ovid Met. I 94-95 and
Tasso's Aminta chorus (CHECKED, used); the first ship innocent, a golden age now lost (the decline comes from men's use
of it - write the epilogue in Release 7 as the answer: lost golden age, gods no longer come; link Sallust Cat. 10 and
64a); Catullus definitively Callimachean in 64; Ariadne's stages shock -> lament -> anger -> curse; the frame left
hanging ~215 lines; broken promises are THE recurrent theme across all three parts, explored in variations (61 well,
62 debate, 64 abandonment); Ariadne = Catullus/Lesbia mirror, roles reversed, her fate worse (unburied); ingratitude;
cautionary lesson + Ariosto OF XXIII (CORRECTION GIVEN: Angelica never promised Orlando anything; Theseus did);
Dido overshadowed Ariadne; the prayer becomes a prophecy; readers sympathise with Ariadne - a reason to read Catullus
beyond the clichés; Ariadne's many endings (Od. XI 321-325, Hesiod Theog. 947-949; Catullus's Bacchus vv. 251-264 -
USE IN RELEASE 7); 64e the most tender scene, the innocent who pays. The user's professor's "scapegoat" reading with
Romeo and Juliet: CHECKED and NUANCED - R&J fits the strict sense (death that ends the feud, prologue checked); Aegeus
only half (innocent, but his death heals nothing; closer to a curse on a house). For Release 7: write Aegeus's death
(vv. 238-253) as the curse fulfilled and the innocent who pays; Bacchus's arrival as Ariadne's happier ending.

**v1.17.7 (Release 8, the last) record:** CATULLUS COMPLETE AT 60. Carmen 68: Perseus prints vv. 41-160 as a
separate poem numbered 1-120 (offset 40; the app keeps standard numbering); v. 47 lost, built in two pieces. Emends:
68 v. 56 stray full stop removed, v. 101 *simul* restored. Carmen 67 carries the explicit banner (impotence, the
father in his son's bed, v. 30's crude metaphor) and its note says why it is worth reading (Verona, Brescia, gossip;
the comic mirror of 61-64; *fides* in a comic key). Links: 66b -> Aeneid VI 460 and Pope's Rape of the Lock (both
checked); 67 -> 64 epilogue (the father's crime), 76/87/109 (*fides*); 68a -> 65, 101, 50, 61 (*lusi*), Sappho's
*glukupikron*; 68b -> 61 (the bride lifted over the threshold, vv. 159-161 of 61, not in the app) and 63 (*era*, v. 136),
30 (*officium*); 68c -> 101 (backlinked), the close of the whole run.

**THESES FROM THE NOTES ON RELEASE 8 (20/11/2026), folded into v1.17.7 - THE LAST CATULLUS NOTES:** explain the
dramatic situation when an excerpt starts mid-speech (the lock's protest needed it); Lucretius V on iron as the serious
twin of the lock's curse; 67's rapid-fire dialogue -> Horace's Sermones, learned in manner not subject, Carmen 16's
rule, the blameless door; three letters about poetry (116, 65, 68); grief heals slowly; friendship as debt turned into
a test (Cicero, De Amicitia 79); Lesbia's furta tolerated in 68 because 68 is earlier than the break (the user saw a
contradiction); *era* confirms the 63 reading (as a reading); 68 as a synthesis and the fitting end; Foscolo's *In morte
del fratello Giovanni* with 101 (and, reversed, 68). CORRECTION OWED BY ME AND GIVEN: my sentence "a war over a broken
marriage killed his brother" was misleading (the brother did not die in the Trojan War) - rewritten. Nuances given:
Carmen 10 already has quick exchanges, but 67 is the only full dialogue. CATULLUS IS CLOSED.

**THESES FROM THE NOTES ON RELEASE 7 (19/11/2026), folded into v1.17.6:** inverted fates and poetic justice
(Theseus falls, Ariadne saved); the jolt from broken promises (Ariadne) to the perfect pact (Parcae), with 61 and 87;
corruption needed no ships, only lost values - the most sacred ones; Catullus's brevitas leaves the cause unsaid
(but *cupida de mente*); the docta are HARD TO UNDERSTAND, not only to translate, because of periphrasis and rare
names - decode them in the note; 65 as one Ciceronian period, learned references suited to Hortensius; 65 as 66's
prelude and as the mirror of 116; *vertere* from Livius Andronicus on. CORRECTIONS GIVEN: Torquatus's wedding is
Carmen 61, not 81; Catullus shows Bacchus arriving, not the marriage; 65 is a period with a parenthesis, not "a
massive hyperbaton" (and not an anacoluthon, as the user first thought); 65 is the clearest prelude-poem but 68 may be
another (68a/68b); the speaking lock is Callimachus's device, not Catullus's adaptation. For Release 8 (the last):
decode every periphrasis; say whether 68 vv. 1-40 is a covering letter; carry the brother (65, 101), Lesbia as
*candida diva* and *era* (63's *era*), and close the whole Catullus run.

**v1.17.6 (Release 7) record:** the R6 guess for the Carmen 64 page lines was wrong for the Parcae: the page also
prints a row of asterisks after v. 253 (+2 from there) but has NO line where Perseus prints v. 378 (back to +1 in the
epilogue). Real ranges: vv. 238-253 = page 239-254, vv. 323-337 = page 325-339, vv. 384-408 = page 385-409. Always
locate a passage by its TEXT on the page before trusting an offset. Carmen 65: v. 9 lost, built as two pieces like 51
(keys cat.65a/b, fromPieces [1, 10], nums with null). Emend: 64 v. 395 *Amarunsia* -> *Rhamnusia*. Kept: 64 v. 243
*infecti* (Perseus *inflati*; it matches *infecta lintea* v. 225), v. 404 *penates* (Perseus *parentes*); 65 v. 1
*confectum*; 66 v. 7 *limine*, v. 9 *multis ... dearum*. Links made: 64h <-> Sallust Cat. 10 (*miscere omnia* /
*permixta*) and Cat. 15 (Catiline's son / vv. 401-402), both backlinked; 64g -> Virgil Ecl. 4 vv. 46-47 (Parcae's
*currite*), Iliad XVIII 432-434 (Thetis unwilling); 64h -> Aratus's Justice; 65 <-> 101 and Hortensius (Cicero, Brutus
6), both backlinked; 65/66 <-> 116 (*carmina Battiadae*; 116 backlinked); 65 -> 30, 70, 64 (the winds: here Catullus
KEEPS his word); 66 -> 51 (translation as rivalry), Livius Andronicus's Odusia. Release 8 = 66 vv. 39-50 (*Invita, o
regina*; Virgil Aen. VI 460 echoes it - check), 67 (the door; check whether it needs the explicit banner), 68 vv.
1-24, 41-72, 89-104 (the brother again, Lesbia as *candida diva*, Allius). Check 66, 67, 68 page/Perseus alignment
by text first.

**v1.17.5 (Release 6) record:** Carmen 64 is cut by PAGE line after v. 23: the page prints v. 23b (*progenies, salvete
iter...*, preserved by an ancient commentary on Virgil) as its own line, so page line N = v. N-1 (Perseus labels it
"23b"); spec batch/cat1705_spec.json, `from` in the builder. **Release 7 must do the same** (64 vv. 238-253 = page
239-254, 323-337 = page 324-338, 384-408 = page 385-409; check against Perseus before writing). The launch vv. 1-7 was
removed by batch/cat1705_remove64.js and rebuilt as vv. 1-21 with tag 1.0.0. Declared emends: v. 16 *atque alia* ->
*siqua alia* (Perseus), v. 142 *aereii* -> *aerii*, v. 153 *iniacta* -> *iniecta*. Kept page readings: v. 148
*metuere* (manuscripts; Perseus *meminere*), v. 151 *dessem*, v. 196 *vae misera*, v. 215 *longa* (Perseus *longe*).
Every note has a **Translating it** paragraph (the user's R5 request). Links: 64a <-> Pro Caelio 18 (Ennius's *Medea*
opening, Clodia the "Palatine Medea"; both ways); 64b/64c/64d <-> 30 (*immemor*, *irrita* on the winds, *Fides*; 30
backlinked), 64c <-> 70 (the verdict on promises reversed; 70 backlinked), 64c -> 76 (*neglecto numine divum* vs 76's
oath), 101 (burial), 8 (*miser*); 64b/64d -> 63 (furor); 64e -> 61 (father and son), 101. The Ariadne-as-Catullus
reading is given AS A READING. Saved for Release 7: Aegeus's death from the citadel and the sails (vv. 238-253: write
the curse fulfilled, *immemor* punished by *immemor*), Bacchus finding Ariadne, the Parcae's refrain, the epilogue
(link Sallust Cat. 10 and the "world where gods and mortals met" of 64a), and Virgil's Dido (Aen. IV 316 *per conubia
nostra, per inceptos hymenaeos* echoes 64 v. 141) - checked, USED in 64 vv. 132-153 (*An heir in Virgil*).

**v1.17.4 (Release 5) record:** ranges fixed against Perseus: 61b is vv. 211-235 (the last five stanzas, so the
excerpt ends on *exercete iuventam*); **62 is cut by PAGE line** - the page prints two asterisk rows after v. 32, so its
lines 41-60 are vv. 39-58 (`from: 39` in the builder); 61 and 63 align with Perseus. Declared emends: 63 v. 5 *de
volsit* -> *devolsit* (Perseus *devolvit*), v. 60 *gyminasiis* -> *gymnasiis*. Text notes: 61 *Iunia* / Vinia,
*roscido* / rosido, *lubet*, *approbet*, *assiduo*; 62 *coluere* / accoluere; 63 *typanum tuum, Cybebe* / typanum,
tubam Cybelles, *Cybebes* / Cybelles, *a* / ah, *figurast* / figurae est. Links: 62 <-> 11 (flower and plough, the
roles reversed; 11 backlinked); 61 -> 109, 76 (the foedus he never had), 2/3 (diminutives), 50 (*lusimus*); 63 -> Pro
Caelio 1 (Megalesia; one way) and <-> DRN II vv. 646-659 (both ways); 63b <-> 101 (*vectus* over the sea; both ways),
-> 31, 46 (home), 8 (too late). Attis's gender: masc. *vectus* v. 1 -> fem. *citata* v. 8; in the lament masc. when
remembering (*miser* v. 51), fem. in the frenzy (*furibunda* v. 54); *ego* x15 in vv. 51-71 counting *egone*. The
Attis-as-lover reading is given AS A READING (*era* = Cybele in 63, = Lesbia in 68 v. 136). Metre pages:
glyconic-stanza (61 vv. 11-15 and 216-219; the closing *semihiante labello* is left out, it needs a slurred syllable)
and galliambic (63 vv. 1 and 50; basic-form lines only, since check_metre_quotes has no shape for resolved lines).
batch/cat17_sync.js now also syncs translations, titles and descriptions. NEXT: Release 6 = Carmen 64 (remove the
launch vv. 1-7 first, like 101).

**v1.17.3 (Release 4) record:** 95 built as vv. 1-8 in two pieces (lost v. 4); 95b (Antimachus couplet) is a
separate heading on the page, quoted in the note, not in the Latin; 116 vv. 1-8 with two declared emends (v. 4 *mihi*,
v. 7 *evitamus amictu*); 96 *Qvintiliae* normalised; 101 rebuilt via batch/cat1703_remove101.js. Links: 93 <-> DBG
IV.17; 95 <-> Hortensius (Cicero, Brutus 6). THE CARMINA DOCTA ARE NEXT (Releases 5-8, 5 per release): new metre pages
due - glyconic stanza (61) and galliambic (63); 64 vv. 1-7 is rebuilt as vv. 1-21 in Release 6 (remove the old one
first, like 101). Theses for the docta: epic and colloquial as one engine (64), Catullus rivalling the Greeks (51 ->
64, 66), the brother again in 65 and 68 (link 101), Lesbia's last appearance in 68 (*candida diva*), and the moral
decline at the end of 64 (link Sallust Cat. 10).

**THESES FROM THE NOTES ON RELEASE 3 (15/11/2026):** the user now states the amare/bene velle mechanism correctly
(united inside an intact foedus, split when it breaks: desire stays, esteem turns to hate - that is *odi et amo*);
promises made in passion are the passion's, not the person's (70, "not a rule about women"); the epigrams read in order
are a DESCENT, darker poem by poem, culminating in 76 (the gloomiest poem) - say so where it applies; 75 = self-blame,
76 = innocence claimed (contrast them); military vocabulary in 76; betrayal from inside a friendship (77) vs failure in
need (30) vs turning hostile (73); Cicero and Catullus share an enemy in Clodius (79); 83 read both ways (right: both
burn; wrong: love's self-deception); 84 is comic relief, no lesson (vs 22). External references the user asked for,
CHECKED and added: Virgil Ecl. 3.93 *latet anguis in herba* (77), Ariosto OF canto XXIII (83), Petrarch RVF 134 *Pace
non trovo* (85), Lucretius DRN IV 1058-1078 (76, both ways). For Release 4: 87 and 109 should be written as the
answer to this descent (the foedus named outright); 107 (Lesbia returns) as the one bright moment after it.

**v1.17.2 (Release 3) record:** Rufus of 77 = Caelius (link Pro Caelio 1 both ways); 79 Lesbius = Clodius Pulcher (link
Pro Caelio 32 both ways); 83 dated before 59 BC by the husband (Metellus Celer); 84 Arrius = Q. Arrius (Cicero, Brutus),
Syria 55 BC; 76 v. 21 *torpor in artus* echoes 51; 85 = 14 words, 8 verbs. Release 4 should build on: 86 (Quintia vs
Lesbia: beauty is more than parts - *venustas*), 87 (*fides in foedere*: write it as the climax of 72/75/76), 92 (= 83
turned on Catullus), 93 (Caesar: link to DBG), 95 (Cinna's Zmyrna vs Volusius: link 36, 22), 96 (Calvus: link 50), 101
(rebuild; brother; link 46, 31, 65 later), 107 (Lesbia returns: joy), 109 (*aeternum foedus amicitiae*), 116
(Callimachus, Battiades: link 7, 65).

**MORE THESES (the user's notes on Release 2, 13/11/2026) - carry them forward:**
- **Personal, intimate themes are worth as much as epic** (31 + 46): Catullus as the first Latin poet whose personal
  poetry of love and friendship survives, and his legacy (elegists, Petrarch, Foscolo, Leopardi). CORRECTIONS GIVEN:
  he rejects long old-style epic (Volusius), not epic as such (Carmen 64); Lucilius put his life into satire before
  him; Calvus survives in a few fragments and Cicero's Brutus, so 50 is "the most vivid portrait", not the only one.
- **One failure at the testing moment can reveal character** (30), alongside 16's "don't judge by one thing".
- **Quality vs quantity, with a nuance** (22): usually quality, sometimes quantity, best both; modern analogies OK.
- **The jab that turns into a reflection** (22): everyone a Suffenus; we see our faults through others.
- **Home as familiarity and safety** (31); mention those without a home, gently.
- **Explicit poems: explain the comic timing and say why they are worth reading** (32, 41) - every explicit poem's note
  should end with why it should not be skipped.
- **Many Lesbias**: track her facets poem by poem; almost all we know comes from Catullus and Cicero (36).
- **Invective craft**: short and sharp like Martial; diminutives that sneer; the real target behind the named one (41).
- **Irony vs sincerity**: weigh the evidence and admit the gaps (49).
- **Catullus rivalling the Greeks** shows the refined poet and previews the carmina docta (51). The user's own
  hypothesis: 51's otium stanza was added later, after the break-up - written in as "a hypothesis", not as fact.

**Cross-links made both ways in v1.17.0:** 1 <-> Nepos Praefatio 1-3; 10 <-> DRN I vv. 21-43 (Memmius);
5 <-> Pro Caelio 33-34 (the stern old men); 2, 3 <-> Pro Caelio 18 (the Medea portrait; 3 also -> 62), added in the 11/11 follow-up. One-way: 11 -> DBG IV.25 (no Britain paragraph there to anchor).

---

## Gaius Sallustius Crispus (`gaius-sallustius-crispus`) - needsSelection, one work per monograph [v1.16.0, 2026-10-11]

**THE PLAN (the user, 11/10/2026): 70 excerpts, the same count as Caesar - De Coniuratione Catilinae 30,
Bellum Iugurthinum 40.** "We need to prove he isn't just a practice author or a lesser known author to be
skimmed." **5 per release, v1.16.0 to v1.16.13, stop and report after each; the Catilina complete first in
chapter order, then the Iugurtha.** The two v1.0.0 launch excerpts count toward the 70 and were rebuilt in
v1.16.0. The user's picks are starred; section cuts are provisional until each batch and are finalised
against the numbered text so every excerpt opens and closes on a sentence.

**De Coniuratione Catilinae (`de-coniuratione-catilinae`) - 30**
- **v1.16.0 (DONE, 5):** ★1 · ★3.3-4.5 · ★5 (launch excerpt rebuilt whole, section 9 added, no break) · ★7 · ★9
- **v1.16.1 (DONE, 5):** ★10 · ★11 · ★12 · ★13 (the digression is 7, 9, 10-13: six) · 14 (whole, with *pene* in 14.2 - the user's decision)
- **v1.16.2 (DONE, 5):** 15 · ★20.2-8 · ★20.9-17 · 22 · 23 (wired both ways: 20.9-17 <-> In Cat. I.1-2, 20.2-8 <-> De Amicitia 20, 15 <-> DRN III, vv. 152-160, 23 <-> Iug. 85.10-17, 13 <-> 20.9-17; sall.1 now in `_paragraphQuotes`; 15 has a doubled "4" on the page, 22 has +dictitare+ -> †dictitare†)
- **v1.16.3 (DONE, 5):** ★25 Sempronia · 31.4-9 · 33 · 35 · 37 (wired both ways: 25 <-> Pro Caelio 49-50, 31.4-9 <-> In Cat. I.1-2, 37 <-> In Cat. II.7, 35 <-> BC I.7, 33 <-> Phil. IV.15; 25.5 has no printed number, `fix` adds it; 35 is probably a genuine document, not Sallust's style)
- **v1.16.4 (DONE, 5):** 38 · ★51.1-8 · ★51.20-31 (moved from 20-29 to finish the Thirty) · ★52.7-12 · ★52.19-23 (wired both ways: 51.20-31 <-> DRN III 830-842 and In Cat. IV.7, 51.1-8 <-> In Cat. IV.7 and BC I.23, 52.19-23 <-> In Cat. IV.15-16 and De Agri Cultura Praefatio; compared with Cicero throughout - Sallust leaves the Fourth Catilinarian out; 51.24 *neglegeris* kept)
- **v1.16.5 (DONE, 5) - THE CATILINA IS COMPLETE AT 30:** 54 · 55 · ★58.8-21 (Pistoia; cut so 58.21 meets 61.7) · 60 · ★61 (wired both ways: 61 <-> Pro Caelio 12, 60 <-> BC I.76 and Phil. XIV.12; internal pointers from 5, 20.9-17, 33, 37; ch. 54 unreachable on the Perseus API, diffed by hand from the GitHub XML)

**Bellum Iugurthinum (`bellum-iugurthinum`) - 40**
- **v1.16.0 (DONE, 1):** ★85.10-17 (launch excerpt rebuilt as one unbroken run; the old one stitched 85.1, 4, 10-13)
- **v1.16.6 (DONE, 5) - the Iugurtha begins:** ★1 · ★4 · ★5 · 6 · 8 (wired both ways: 1 <-> Cat. 1 and DRN III 830-842, 4 <-> Cat. 3.3-4.5, Pro Archia 14, Iug. 85.10-17, 5 <-> Cat. 3.3-4.5, 6 <-> Cat. 5, 8 <-> Cat. 10 and De Amicitia 102; sections from tools/xml_sections.js - the CTS API fails or overruns on these chapters)
- **v1.16.7 (DONE, 5):** 10 · 12 · ★14.1-6 · ★14.20-25 · 15 (wired both ways: 10 <-> De Amicitia 64, 15 <-> Cat. 54; internal 6 -> 12, 8 -> 10, 14.20-25, 15; 14.24 *neu vivere* kept)
- **v1.16.8 (DONE, 5):** ★17 · ★18 · ★19 (the African excursus) · 26-27 (26 is 80 words; runs on through Memmius) · 29 (wired both ways: 17 <-> DBG VI.11; internal 15 -> 29, 14.20-25 -> 26-27; 29 -> Cat. 11)
- **v1.16.9 (DONE, 5):** 31.9-16 · 31.21-29 · 33-34 (34 is 67 words) · ★35 · 38 (wired both ways: 31.9-16 <-> Cat. 20.2-8 and De Amicitia 20, 31.21-29 <-> Cat. 52.7-12, 35 <-> 8, 38 <-> BC II.42)
- **v1.16.10 (DONE, 5):** 41 · 42 (the digression on the parties) · 44 · 51 (the Muthul) · 63 (Marius) (wired both ways: 41 <-> Cat. 10 and Cat. 38, 42 <-> In Cat. I.3, 44 <-> Cat. 5 and Cat. 11, 51 <-> Cat. 60 and Cat. 58.8-21, 63 <-> Iug. 85.10-17 and In Pisonem XIX; 44.5 *muniebatur* is a section override)
- **v1.16.11 (DONE, 5):** 64 · 66-67 (67 is 105 words) · 71-72 (72 is 78 words) · 73 (stops before the damaged last sentence) · 79 (the Philaeni) (wired both ways: 71-72 <-> Cat. 15, 66-67 <-> Cat. 61 and In Verrem II.5.162-163, 79 <-> Iug. 19 and 42; internal 44 -> 64, 63 -> 64, 73; chapter-qualified overrides `"67.1"` in marks1171.json)
- **v1.16.12 (DONE, 5):** ★85.29-37 (the second Marius excerpt) · 86 (117 words, alone) · 91 (Capsa) · 93 (the Ligurian) · ★95-96 (Sulla) (wired both ways: 85.29-37 <-> Pro Archia 14, Cat. 5, Iug. 4; 86 <-> BC I.7; 91 <-> DBG VIII.44 and Iug. 66-67; 93 <-> Iug. 1 and 63; 95-96 <-> Cat. 5, Cat. 11, Iug. 64; 85.10-17 -> 85.29-37)
- **v1.16.13 (DONE, 4) - THE IUGURTHA IS COMPLETE AT 40, SALLUST AT 70:** 101 · 102 · 113 · 114 (the ending, 84 words, alone on purpose) (wired both ways: 101 <-> Cat. 61 and Iug. 8; 102 <-> Iug. 26-27; 113 <-> Cat. 15 and Iug. 12; 114 <-> Cat. 55, Cat. 61, Iug. 5, 8, 63, 86; 95-96 -> 101, 102, 113)

**SOURCE (since v1.16.14).** Latin from PERSEUS, perseus-lat3 (Ahlberg, Teubner 1919), for both works: `node tools/xml_sections.js phi0631.phi00N <chapters>` for the sections, `node tools/perseus_page.js phi0631.phi00N` for the verify page, and `batch/perseus1174.js` shows how an excerpt is rebuilt (TRIM, EXTEND, EMEND for the Perseus typos, capitalised sentence openings, edge quotes dropped). The rest of this paragraph describes the Latin Library pages used before v1.16.14.

**OLD SOURCE.** Latin from the Latin Library, `sall.1.html` (Catilina) and `sall.2.html` (Iugurtha), cached as
`sall.1.txt` / `sall.2.txt`. Subsection boundaries and the typo diff from **Perseus `phi0631.phi001` /
`phi0631.phi002`, edition `perseus-lat3`** (Ahlberg): `node tools/fetch_sections.js phi0631.phi002 85 perseus-lat3`.
- **The Catilina page prints its subsection numbers as bare digits** (`[5] 1 L. Catilina ... est.4 Animus`).
  `extract.js` turns them into `**n.**`, so **start every Catilina passage ON its digit**
  (`"3 Sed ego adulescentulus"`), and `verify.js` strips them (sources.json `_bareSections`). The page IS the
  numbered edition there; Perseus is the second witness, checked with `tools/diff_edition.js`.
- **The Iugurtha page prints chapter numbers only.** Sections come from Perseus through `mark_sections.js`,
  like Caesar's. It also opens every paragraph of a speech with a `"` it never closes: drop each with a
  `fix` pair (sources.json `_paragraphQuotes` makes verify.js ignore the mark on that page).
- **Known disagreement:** Cat. 3.5 - the page starts the section at *ac me, cum*, Perseus two words later
  at *quom*. The page is followed. (Cat. 3.2 *actorem* / Perseus *auctorem* is a real variant, outside the
  excerpt.)
- **NEITHER PAGE IS CONSISTENTLY ARCHAISING.** The Catilina keeps *maxuma, lubido, divorsa, pessuma,
  capiundae* but prints *cuius, cuiquam, cum, arduus* (Perseus *quoius, quoiquam, quom, arduos*). The
  Iugurtha normalises further: *aegerrime, vestris, existimo, fortissimum, optimos* in ch. 85. **A note
  describes the forms the app prints**, and where a chapter is heavily modernised it says so in a
  paragraph headed "A warning about spelling" (Iug. 85.10-17 is the model).

**CONVENTIONS.**
- Layout as Caesar: `> [5] **1.** ...` in all three texts, **one paragraph per chapter and never a break
  inside one** (the user asked for the break in Cat. 5 to go; it also keeps `check_numbering.js` from
  reading a later paragraph as verse). An excerpt across two chapters is two paragraphs, numbering
  restarting.
- Citations are ARABIC: `(De Coniuratione Catilinae 5)` whole chapter, `(... 20.2-8)` part,
  `(... 3.3-4.5)` across a boundary, `(Bellum Iugurthinum 95-96)` two whole chapters. `apply_batch.js`
  sorts them as chapter + section/1000.
- **Notes (the user, 11/10/2026): focus on Sallust's STYLE - syntax, figures, archaism - and on HOW HE
  PAINTS ROME'S CORRUPTION.** Shape, with bold leads: `Where we are` (year, place, people) -> what the
  passage does -> the style -> `The corruption theme` -> `Grammar notes`. The v1.16.0 notes run
  4,500-7,000 characters. Comparison with Cicero and Caesar only where the contrast is largest.
- *Virtus* is "excellence" in the English and "virtù" in the Italian, with the gloss in the Grammar notes
  of Cat. 1. *Quirites* is "fellow citizens" / "Quiriti". *Imagines* are "ancestor masks" / "maschere di
  antenati".
- A correction after a batch is applied goes through `tools/patch_fields.js` AND into the batch file.

**CROSS-LINKS.** Wired both ways in v1.16.0: Cat. 5 <-> Pro Caelio 12 (Cicero's own double portrait of
Catiline). **Added in the 12/10 follow-up, from the user's notes:** Cat. 7 <-> Cat. 9; Cat. 7 and 9 <->
De Rerum Natura V, vv. 1011-1027 (and 925-944 named in Cat. 7) - the user's reading: both say humans were
harder once and softened, a good bargain for Lucretius, loss in every respect for Sallust; Cat. 3.3-4.5 and
Cat. 7 -> De Agri Cultura, Praefatio. **The user's theses for the Catilina, to carry through the later
notes:** the proem exists to justify leaving politics, and history is the one dutiful way to serve a corrupt
state; Sallust is the man who tasted corruption and backed away, and the one who brought the monograph to
Rome, picking episodes emblematic of the corruption; Catiline is its biggest symptom, a man with every
gift spent the wrong way; the good days end with the Punic wars (no enemy to fear, wealth by trade); and
Sallust stays readable where Tacitus, who takes the style to its limit, does not. **To wire when their chapters arrive:** Cat. 31.4-9 <-> In Catilinam I; Cat. 51 <-> In Catilinam
IV.7 (whose English note says *Bellum Catilinae* (51) and whose Italian says *De Coniuratione Catilinae* -
make them agree then); Cat. 51.20 (death as rest) <-> the Lucretius death passages; Cat. 9 already points
forward to 51 and 52 in prose. De Oratore II.35-36 mentions "the Bellum Iugurthinum excerpt", singular -
reword once there are several.

**Wired in v1.16.1, both ways:** Cat. 14 <-> In Catilinam II.7; Cat. 11 <-> In Verrem II.4.1-2. One way: Cat. 12 ->
Verrines and In Pisonem; Cat. 14 -> Pro Caelio 12; Cat. 13 -> De Rerum Natura V, vv. 1011-1027; Philippica II.44 ->
De Bello Civili II.42 (Curio's death). **Readings to remember:** 10.3 the page prints *primo imperi, deinde pecuniae*
(manuscripts the reverse); 14.5 *molles etiam* (others *aetate*); boundaries 10.4 and 13.5 follow the page.
*Virtus* is "virtue" where it stands against *vitium* (11.1, 12.1), "excellence" elsewhere.

**The user's notes on 10-14 (15/10, folded into v1.16.1) - theses to carry forward:** the decline is what
psychology calls EXTINCTION (*metus hostilis* removed, the learned behaviour fades); luxury in an ARMY is the
unforgivable kind, and the scandal is not admiring art but looting it from Romans - the army turned on the
people; greed has no ceiling (Lucretius III, vv. 59-73, wired both ways; Caesar's De Bello Civili III.96,
wired both ways); **Sallust is NOT NEUTRAL** - an insider's precision with his own verdicts, first-person
verbs, and he wants indignation; luxury goes against one's own nature and against nature itself, which
leads to *contra ius fasque* in ch. 15; Catiline the extreme case of a corrupt society, surrounded by the
most corrupt and by the most deceivable.

**The user's notes on 15-23 (17/10, folded into v1.16.2) - carry forward:** Catiline the MOST PROMINENT symptom,
the only one breaking human and divine law together (Sempronia in 25 is the same pattern on the human side -
do not anticipate more than that); the speech of 20 is grounded and appealing, makes him look like a saviour,
and so shows how dangerous he was - "the right diagnosis, the wrong cure" is the user's reading; the blood
oath is an INITIATION (speech, cup, plan); explain political outcomes from the other sources when Sallust
gives only the motive (they asked why the nobles elected Cicero). They see Sallust as a Caesarian who
despised Cicero - the notes say the hostility shows as coolness.

**The user's notes on 25-37 (21/10, folded into v1.16.3) - carry forward:** portraits are often TYPES (Sempronia =
the conspiracy's women; a smaller female Catiline); Catiline answers class, not charges, and his last threat is
*nimis alta* (5.5) at the end; COMPARE SALLUST WITH CICERO'S OWN ACCOUNT where both exist (they asked for it at
31; In Cat. II.12-13 is Cicero's); the rebels and Catiline as "good men with the wrong method" - noble intent,
monstrous method; Sulla as the root of the corruption (5, 11, 37); Rome "very cooked" = nobody deserted.

**The user's notes on 38-52 (23/10, folded into v1.16.4) - carry forward:** ch. 38 = the hypocrisy of the fine names, conspiracy as one frame of a longer story; Caesar's maxim on passion as real psychology, his two excerpts linked as cause -> effect, Cicero's exile in 58 as the precedent coming home; Caesar proposed confiscation + life in chains (51.43), NOT flogging (the user first read the flogging questions as a plea for it - corrected); Cato = act now, mercy-talk dangerous, return to the *mos maiorum* -> *more maiorum supplicium* (52.36). For 54: build on the contrast already drawn, do not repeat it.

**The user's notes on 54-61 (26/10, folded into v1.16.5) - carry forward into the Iugurtha:** Sallust owed Caesar his career (expelled 50 BC, Africa, the extortion charge) and the portraits show it; Sallust gives Cicero his due without the boasting; Catiline as a man who refused to live "like cattle" - the parallel with Sallust (1.1 *veluti pecora* / 58.21 *sicuti pecora*) and its limit; virtue used against Rome; Cicero hoped removing the bad would save the state, Sallust shows corruption outliving the battle - the civil wars ahead. Corrections given: Cato the Elder was Cato's GREAT-grandfather; "concussione" = extortion (*repetundae*), and Sallust was accused, never tried to a verdict; Catiline did not "back away" from corruption (5.2).

**The user's notes on Iug. 1-8 (folded into v1.16.6) - carry forward:** blaming fortune as self-deception (1); Sallust's irony and his bluntest first person (4.9); the war bigger than the conspiracy as an emblem, *divina et humana* (5 <-> Cat. 15); corruption, not Jugurtha, as the book's enemy - but Jugurtha NOT innocent (his ambition, the murders of Hiempsal and Adherbal: write that in when 12 and 26 come); ambition turned upside down, Scipio's noble warning that fails, corruption reaching an allied kingdom; *Romae omnia venalia* returns at 35.10 (wire 8 <-> 35 when 35 is added). Corrections given: 8.1 phrases grow longer (my slip); 4.9 is not Sallust's only first person (Cat. 36.4, 3.3-4.5) but the bluntest.

**The user's notes on Iug. 10-15 (folded into v1.16.7) - carry forward:** Micipsa's advice stands though insincere; Jugurtha's plans were his own (11.1) - the portrait of 6 lasts six chapters; Adherbal loses because he has no money - his defeat is Rome's; public vs private friendship (bought one senator at a time); Jugurtha does pay in the end (Bocchus, Sulla, triumph, Tullianum) - say so again at 113-114; Scaurus refuses here, is bought at 29 (write it in when 29 comes in v1.16.8). Corrections given: Micipsa did not warn against Rome as such; the "prophecy" of 14.21 is fulfilled late and through betrayal, not by a senate that cared.

**The user's notes on Iug. 17-29 (folded into v1.16.8) - carry forward:** corruption as a general law (Cat. 2) but with a Roman cause in Numidia; the map as the frame of the war; Memmius as a hero (*acer*, hostile to the nobility) - for 31 and 34; a bought peace does not last. Corrections given: the Africans die by sword or beasts, NOT disease; the elephants/silver were the official surrender price paid to the quaestor as treasurer, the bribes went secretly to Bestia and Scaurus.

**The user's notes on Iug. 31-38 (folded into v1.16.9) - carry forward:** Sallust and Cicero agree on friendship among good men (DA 18, 64); impunity breeds more crime, and even the law fails at first; Memmius right, beaten by money; the one time money fails (35); even the army bought (38, with Cat. 11). When 41 comes (the factions digression) the Mamilian court of 109 and its partisan excess (40.5) belong in the Where we are. Lesson: avoid cryptic closing sentences - the user asked what "had watched the bidding" meant.

**The user's notes on Iug. 41-63 (folded into v1.16.10) - carry forward:** the extinction mechanism (Cat. 10) turned Rome into an oligarchy; both sides to blame, the nobility more; the Gracchi = "honest political participation is impossible" (Sallust's biography); the army's virtues turned into vices, and work cures them (44-45); the first battle Jugurtha cannot buy (51 - and he lost it, 52-53); the pattern of new men: Marius, Cicero, Sallust (first governor of Africa Nova), Catiline's *inquilinus* (Cat. 31). Corrections given: a new man was treated less as a danger than as a defilement (*quasi pollutus*, Cat. 23 *quasi pollui*); the barrier was *nobilitas*, not patrician birth. When 64 comes (Metellus's sneer at Marius), build on 63's pattern of new men rather than repeat it.

**The user's notes on Iug. 64-79 (folded into v1.16.11) - carry forward:** Marius moved by desire AND anger, the joke the trigger, no scruple about the means (as Catiline, Cat. 5), revenge in 100 BC; hospitality broken at Vaga, the whole town in arms, harsh verdicts on whole peoples (Numidians; Alexandrians in BA 7); the letter story as Plautine comedy; the tables turned in 73, precedent with Caesar's *omnia mala exempla*; the Philaeni as the hidden moral, every major figure flawed except perhaps Memmius. Iug. 85.10-17 now carries *the right order and the wrong one* and *the man behind the speech* - when 85.29-37 comes (v1.16.12), build on both and do not repeat them. Corrections given: a 180, not a 360; not the nobility's first defeat (the Mamilian law, 65.5); the precedent point was the note's, not Sallust's; Marius learned war from service, not from being an *eques*.

**The user's notes on Iug. 85.29-37 to 95-96 (folded into v1.16.12) - carry forward:** nobility earned once and inherited (forum road vs army road, Cicero vs Marius); Marius's jibe at soft commanders vs his own loose discipline and Metellus's prevention-first discipline; armies of generals from Marius to Octavian; plunder forbidden then shared = control; the snail chapter refines Iug. 1 (Machiavelli, Prince 25); Sulla as the Catiline who won, *post dominationem L. Sullae* (Cat. 5, 37). Corrections given: Cat. 5 says after Sulla's *dominatio* (dictatorship), not his conspiracy; Sallust implies but never states that Catiline modelled himself on Sulla; Pompey belongs in the list of armies of generals; Marius's *per mollitiem agas* is the general's own soft life, not loose discipline. For v1.16.13 (101, 102, 113, 114): Sulla is the man who takes Jugurtha - build on 95-96, and close the book with the user's theses (Jugurtha not innocent, bought peace does not last, the nobility's *superbia*).

**The user's notes on Iug. 101-114 (folded into v1.16.13) - the last of the expansion:** the war decided in the two battles near Cirta, then ended by a sale; Rome's "friends, not slaves" is real policy with real limits; the seller sold, and Sulla learns the lesson; the ending's silence, and 88-82 BC after it. Corrections given: Sallust does not name the first battle's site (Setif is a modern guess); the kings' alliance only starts to come apart after 101, it ends in 113; the war was decided at Cirta but formally ended by the capture; Sulla took the state by arms with an army whose loyalty he had bought, rather than buying the state itself; Marius died in 86, so the civil war of 83-82 was against the Marians, not Marius. **THE SALLUST EXPANSION IS FINISHED.**

**FLAGS FOR LATER BATCHES.** Cat. 14.2 stays as printed (decided). Iug. 85.1-4, the opening of Marius's speech, was in the launch excerpt
and is no longer in the bank - the user chose 85.10-17 + 85.29-37.

---

## Cicero - school additions [v1.16.1 follow-up, 2026-10-13]

The user is reading these at school and asked for them as an emergency, inside v1.16.1: **Pro Caelio 47-48**
(my pick, the lead-in) and **49-50** (theirs), and **De Oratore I.30-34 in two parts**, I.30-31 new and the old
v1.10.0 **I.32-33 rebuilt as I.32-34** (tag kept). Long notes in the plain Cicero shape ("a comprehensive
analysis"): setting, argument, rhetoric, history, `A note on the text.`, `Grammar notes.` - 5,700 to 7,400
characters. *Meretrix* is "prostitute" / "prostituta" throughout. Source misprint emended: Pro Caelio 47
*nihihne* -> *nihilne*. **Perseus is no second witness for Cicero through `fetch_sections.js`** (a section is
the leaf there, so it finds no sections): the passages were proofread by reading. **Owed:** the
clause-by-clause re-read of the fifteen older translations in the two works. Cicero 219, bank 556.
**15/10: De Oratore II.51-54 added** (the user wanted ten, not nine): the annales maximi, Cato/Pictor/Piso,
*brevitas*, Coelius Antipater; wired both ways with Sallust Cat. 1 and Cat. 3.3-4.5. Cicero 220, bank 557.

---

## Titus Lucretius Carus (`titus-lucretius-carus`) - needsSelection, one work per book [v1.14.0, 2026-09-13]

**THE PLAN (the user, 13/09/2026): 60 excerpts, 10 per book**, counts adjustable where a book has more good
passages; drafted across releases, **v1.14.0 the big one** (tooling + all of Book I), then **5 per release**
(II a/b, III a/b, IV a/b, V a/b, VI a/b = v1.14.1-1.14.10, each only when the user asks). The existing
v1.0.0 I.80-101 counts toward the 60. The user's picks are starred.

- **Book I (DONE, v1.14.0)**: ★1-20 · ★21-43 · ★50-61 · ★62-79 · 80-101 · 136-145 · ★146-158 · 311-321 · 926-950 · 968-983
- **Book II (DONE at 10: v1.14.1 + v1.14.2)**: ★1-13 · 14-33 · 112-124 · 216-224 · 251-262 · **part 2 (v1.14.2):** 352-366 · 646-659, 680 (v. 680 transposed) · 991-1012 (extended to the sentence end) · 1023-1039 (the note in De Natura Deorum II.95 links here; **REMOVE CONDITION, the user: its 'What comes next' paragraph summarises vv. 1040-1066 - delete it, both languages, if that passage is ever added**) · 1164-1174
- **Book III (DONE at 10: v1.14.3 + v1.14.4; follow-up notes on part 2: grief is allowed but must end, death as release (Williams 1973), Epicurus's three kinds of desire + The Lorax as a thematic companion, *taedium vitae*; *pectus* is the chest, not the breast; part 2 = 894-911, 931-951, 952-977, 995-1002, 1053-1075, the last extended to the sentence end; follow-up notes: *haedi* are young goats, never "kids"; the hymn to Venus and the second eulogy of Epicurus are paired aretalogies, the user's reading, split across 1-13 and 14-30 - keep the halves together if either is ever rewritten)**: ★1-13 · ★14-30 (*E tenebris tantis* split) · 59-73 · 152-160 · ★830-842 · 894-911 · ★931-951 · ★952-977 (Nature's prosopopoeia split) · 995-1002 · 1053-1075
- **Book IV (DONE at 10: v1.14.5 + v1.14.6; part 2 = 1058-1078 (the plan said 1076, which stops mid-sentence), 1121-1140, 1149-1170, 1192-1208, 1278-1287; the Tusculanae IV.68-69 cross-link is wired BOTH ways; vv. 387-396, the ships, are a FOOTNOTE inside the vv. 436-446 note and deliberately not an excerpt) (part 1 was v1.14.5: 353-363, 436-446, 469-477, 823-842, 962-986; v. 823 emended, see the CHANGELOG)**: 353-363 · 436-446 · 469-477 · 823-842 · 962-986 · ★1058-1076 · ★1121-1140 (love as a pathology; **cross-ref Tusculanae Disputationes IV.68-69 both ways**) · 1149-1170 · 1192-1208 · 1278-1287
- **Book V (DONE at 10: v1.14.7 + v1.14.8; part 2 = 1120-1135, 1161-1182, 1183-1203, 1218-1240, 1448-1457; the De Divinatione II.148 cross-link to vv. 1198-1203 is wired BOTH ways) (part 1 was v1.14.7: 1-12, 222-234, 837-854, 925-944, 1011-1027; the last carries a LACUNA between vv. 1012 and 1013 - the page prints `* * *`, the app prints `[...]`, and the tools now carry a gap through extract/apply/check)**: 1-12 · 222-234 · 837-854 · 925-944 · 1011-1027 · 1120-1135 · ★1161-1182 · ★1183-1203 (how religion began; Cicero note links to 1198-1203) · 1218-1240 · 1448-1457
- **Book VI (part 1 DONE, v1.14.9: 9-23, 387-399, 647-669, 738-755 + [...] + 760-766, 906-916; the De Divinatione I.86 magnet link is wired BOTH ways; the last two were EXTENDED in the same-day follow-up, and 738-766 is the bank's first trimmed VERSE excerpt - `from` is a list, one start per piece)**: 9-23 · 387-399 · 647-669 · 738-766 · 906-916 · 1138-1162 · 1163-1181 · 1205-1229 · 1230-1253 · 1267-1286. **BOOK VI IS DONE AT 10 (v1.14.10) AND SO IS LUCRETIUS, AT 60.** The plague ranges were re-cut from the first sketch (1138-1159, 1172-1196, 1230-1251, 1252-1271, 1272-1286) so that every excerpt opens and closes on a sentence, so that the self-mutilation passage (1205-1229, *usque adeo mortis metus*) is in, and so that the last one ends on the poem's last verse. 113 of the 149 plague verses; no trim was needed in the end. VI.68-79 was not needed either. **Same-day follow-up: EVERY BLOCK NOW OPENS A VERSE, EVERYWHERE IN THE BANK.** Three markers had sat mid-line in this batch (1179, 1221, 1222) and seven more in Books I-III (I, vv. 80-101, 311-321, 926-950; II, vv. 14-33; III, vv. 1-13, 14-30, 152-160); all ten were merged into the block before them and the translation ranges merged with them. **The `[n, "words"]` mid-line form in a batch item is therefore no longer used - do not reach for it.** The batch files that built those seven (frags1140/1141/1143) were NOT updated: they predate the v1.14.0 follow-up that introduced translation RANGES and have not matched the bank since, so they are a historical record rather than a source. **Italian: *edere vitam* is to give life up, never *rendere la vita*.**

**SOURCE.** Latin from the Latin Library (`lucretius/lucretius1`..`6`); numbering and the typo diff from
**Perseus `phi0550.phi001.perseus-lat1`** (`tools/fetch_sections_perseus_verse.js` -> `drn.<book>.json`).
**The Latin Library does NOT omit I.50-61 (*Quod superest*): it prints them after v. 135 with their own
numbers.** Splash Latino does omit them. **Do not trust the page's printed numbers** (I.155/156 misprinted)
- `tools/extract_verse.js` numbers lines by matching Perseus. Book VI's cache has 2 hits for the
`xpos` grep - check them before the Book VI releases.

**VERSE CONVENTIONS (the user's ruling, v1.14.0: "numbered sentence blocks").** Latin one verse per `> `
line; each sentence block opens with bold `**n.**`, n = the verse the sentence begins on (a mid-line start
is written `[n, "words"]` in the batch's `blocks`). Blocks follow full stops / question marks; a block may
end on a semicolon when the thought turns (I.62, I.136, I.311). Translations are prose, blocks separated by
a bare `>` line, carrying the same numbers - `check_sections.js` holds them to the Latin. **THESE ARE VERSES, NOT SECTIONS (the user,
v1.14.0 follow-up).** Citation **`(De Rerum Natura I, vv. 62-79)`** - book, comma, `vv.` - like the comedies'
`(Amphitruo, Prologue, vv. 50-63)`; a cross-reference is `De Rerum Natura IV, vv. 1058-1076`. **In the notes a
block is never a "section" / "sezione": name the verses it covers** (`vv. 10-13`, `i vv. 10-13`), and where a
block holds a transposed verse give the real range. **VERSES ARE NUMBERED IN READING ORDER (the user, 14/09,
against a printed edition)**: line k of `vv. a-b` is verse a + k, even where Perseus and the Latin Library keep a
transposed line's manuscript number (I.14/15, I.155/158) - so `**14.** inde ferae`, `**155.** quas ob res`. **The
translations mark each block with its RANGE** - `**1-9.**`, `**14-16.**`, one-verse `**974.**` - the Latin keeps
the start verse. `tools/check_verses.js` enforces markers-on-verses, verbatim lines with spacing, and the ranges. **A verse moved in from FAR AWAY keeps its own number** (II.680 printed after v. 659 -
renumbering would shift twenty verses): cite `(De Rerum Natura II, vv. 646-659, 680)`, build it from two keys joined by
`"\n"`, and label the last translation block `**655-659, 680.**`; every check reads that form (v1.14.2).
**religio is SUPERSTITION**: keep *religion* in the translation if you like, but every note where the word
matters must say so. The English author page's pessimism section is a `###` inside Writing Style (a `##`
heading data.js does not know is silently dropped). **Catullus's two neoteric `##` sections were restored in
v1.14.1**: js/data.js and build_content_it.js attach any `##` heading matching /neoter/ to Works as a `###`. **A transposed verse keeps its number and the excerpt prints the numbers in
page order**; say so in a "On the text" paragraph (I.1-20, I.146-158). **Write Cicero pointers without
italics between title and numeral** (`Tusculanae Disputationes III.24`), or check_context misreads them.
Every note still opens with **Where we are**: the place in the argument, and who Memmius / Epicurus are.

## Plautus (needsSelection) - comedies

Source for all: The Latin Library, https://www.thelatinlibrary.com/plautus/<play>.shtml

### Mostellaria (`mostellaria`)
- **Act I, Sc. 1, vv. 1-10** - opening quarrel, Grumio vs Tranio. Medium; colloquial abuse.
- **Act I, Sc. 2, vv. 84-92** - Philolaches' house metaphor. Harder; extended moral allegory.
- **Act II, Sc. 1, vv. 348-353** - Tranio's panic at the master's return. Medium; personified abstractions, mock-epic.

### Amphitruo (`amphitruo`) - deliberately spread across acts
- **Prologue, vv. 50-63** - the "tragicomoedia" passage. Medium; metatheatrical, genre-by-class joke.
- **Act I, Sc. 1, vv. 342-350** - Mercury (as Sosia) vs the real Sosia: the identity dispute. Medium; rapid stichomythia.
- **Act II, Sc. 2, vv. 839-842** - Alcmena: "my true dowry is my virtue". Harder; dense moral abstractions, dramatic irony.
- **Act V, Sc. 1, vv. 1107-1116** - Bromia reports the infant Hercules strangling the serpents. Medium; messenger-speech, archaic forms.

(Citation format for comedy fragments: "[Comedy], Act N, Scene N, vv. start-end"; the Prologue is the one exception.)

### Aulularia (`aulularia`) - spread across acts; verbatim verified from TLL; proofread against TLL/Splash
- **Act I, Sc. 1, vv. 40-51** - Euclio drives out the slave Staphyla ("oculis emissiciis"). Medium; colloquial abuse. (Proofread fix: v.48 `in manu` -> `in manum`.)
- **Act III, Sc. 5, vv. 475-484** - Megadorus: rich men should marry poor brides dowryless. Medium; social satire, anaphora.
- **Act IV, Sc. 9, vv. 713-720** - Euclio's "Perii! interii!" lament (the famous one; Molière's Harpagon), now extended through his fourth-wall accusation of the audience ("quid ridetis?", calling the spectators thieves). Medium; staged panic. (Proofread fixes: citation was off by one - it's vv.713-720, not 714-717; v.715 `obsecro ego vos` -> `obsecro vos ego`.)

### Miles Gloriosus (`miles-gloriosus`) - spread across acts; verbatim from TLL (curl); label kept untranslated
- **Act I, Sc. 1, vv. 1-18** - the braggart Pyrgopolynices + the parasite Artotrogus (shield brighter than the sun; legions blown away "like wind through leaves"; fantasy general Bumbomachides Clutomistaridysarchides). Medium; mock-heroic, comic names. (v.8 obelised crux trimmed.)
- **Act III, Sc. 1, vv. 678-689** - Periplectomenus's bachelor speech ("liberae sunt aedis, liber sum"; the liber/liberi pun; a wife only ever asks for money). Medium-hard; domestic/colloquial lexicon (oblatratrix).
- **Act V, Sc. 1, vv. 1424-1437** - the humiliating finale: Pyrgopolynices beaten/fined, the `carebis testibus` castration pun, the closing moral, ending on `plaudite`. Medium; quick, savage.

### Pseudolus (`pseudolus`) - spread across acts; verbatim from TLL (curl)
- **Act I, Sc. 1, vv. 22-36** - the illegible love-letter (migrated; "a love-letter only a chicken could have written").
- **Act I, Sc. 3, vv. 357-369** - Pseudolus + Calidorus hurl the insult-litany at Ballio, who tops every insult ("Fateor"; "occidi quoque"). Medium; lexical (insult-nouns + interjections). Speakers abbreviated CAL./PS./BAL.
- **Act V, Sc. 2, vv. 1293-1306** - the drunken finale (Pseudolus garlanded, belching in Simo's face; the celox onusta belly metaphor). Medium; colloquial. Speakers PS./SIM.

### Menaechmi (`menaechmi`, labelIt "Menecmi") - the 6th comedy
- **Prologue, vv. 17-28** - the twin premise (identical twins, one lost, both named Menaechmus). Medium; narrative senarii.
- **Act I, Sc. 1, vv. 77-95** - Peniculus the parasite: food binds better than chains ("apud mensam plenam homini rostrum deliges"). Medium; extended food conceit.
- **Act V, Sc. 1, vv. 701-752** - the mistaken-identity quarrel (user-specified; abridged with [...]): the wife (MAT.) mistakes the visiting Syracusan twin (MEN. = Sosicles) for her husband and rails at him over the stolen palla; he, a baffled stranger, answers with mythological jokes - Hecuba the "dog" (canes), and knowing her/her father "as well as Porthaon / Calchas". Speakers MEN./MAT. Verse 700 = TLL file line 1056; <o>/<esse me> supplements normalized.
- **Act V, Sc. 2, vv. 829-852** - the feigned-madness scene (continues V.1): the wife fetches her father (SEN.), and the cornered twin feigns possession - Bacchus/Apollo turned into jokes (Apollo "orders" him to burn the wife's eyes). One corrupt line (the goat-insult against the father) omitted, marked [...]. Verse nums approx (TLL annotations 831/835/840/845/850). Analysis cross-refs the V.1 Hecuba/Calchas jabs.

### v1.4.0 top-ups (2026-08-13): the older 7 comedies -> 5 each (+12)
Verbatim from TLL via curl; well-preserved -> self-proofread, NO user proofread. Editorial marks kept + noted. Fragments re-sorted by verse within each work. User picks: Amphitruo I.1, Miles II.2 (+ Naevius note), Pseudolus quasi-poeta; the rest chosen for act-spread.
- **Amphitruo** (4->5): **I.1 vv. 427-440** - the wine-cask proof + "Vbi ego Sosia nolim esse, tu esto sane Sosia" gaslighting. Contiguous, clean.
- **Miles Gloriosus** (3->5): **II.2 vv. 221-234** - Periplectomenus's mock-military commands (analysis carries the **Naevius allusion note**, vv. 210-212 "os columnatum poetae... barbaro"); prepended "PER."; **vv. 226-228 bracketed** (kept). **IV.2 vv. 991-1004** - Milphidippa's staged flattery reels in the vain braggart.
- **Pseudolus** (3->5): **I.4 vv. 394-405** - the *quasi poeta* monologue (trimmed from 20; keeps v.401/404; **v.398 bracketed**). **IV.2 vv. 963-977** - Simia (as Harpax) baits Ballio ("illa mea sunt cognomenta"; merged line 969-970).
- **Aulularia** (3->5): **Prologue vv. 1-12** - the Lar Familiaris + the buried gold (archaic *thensaurum*). **IV.10 vv. 740-752** - the cross-purposes confession (Molière's model; *tango*/*tactio* double meaning).
- **Mostellaria** (3->5): **II.2 vv. 493-505** - Tranio's invented ghost *Diapontius* (the "Mirum quin vigilanti diceret" banter; **`[...]` gap at v.496**, `<...>`/`[...]` supplements; TLL line-nums wander ±1-2 here). **III.1 vv. 532-543** - the *danista* (moneylender); vv. 537-538 angle-bracket supplements.
- **Bacchides** (3->5): **II.3 vv. 349-362** - Chrysalus's gloat (nautical + weaving metaphors; the "Crucisalum me ex Chrysalo" name-pun). Clean. **III.1 vv. 368-381** - Lydus's "gate of Orcus" outburst ("Bacchides non Bacchides, sed bacchae"; *gerulifigulos*); **vv. 377-378 bracketed**.
- **Menaechmi** (4->5): **II.2 vv. 285-298** - Cylindrus the cook greets the wrong (Syracusan) twin (the Cylindrus/Coriendrus pun; "iube te piari"). Lacuna-free window (the scene's *** at v.284 avoided).

**Plautus COMPLETE: 10 comedies, 5 each = 50 fragments.**

NOTE on sourcing: Latin pulled from The Latin Library via curl (whole page, then exact lines
by canonical numbering). Famous lines cross-checked. Well-preserved Plautus is self-proofread verbatim.

### Asinaria (`asinaria`) - NEW [v1.3.0, 2026-07-20]; verbatim from TLL `plautus/asinaria.shtml` (curl); well-preserved -> self-proofread
- **Act I, Sc. 3, vv. 153-166** - Cleareta the bawd on courtesan-economics (nautical *remigio veloque* / financial-toll puns). Medium-hard; lexical.
- **Act II, Sc. 4, vv. 491-503** - *lupus est homo homini, non homo* (v.495) + the full *Fortasse* refrain & Periphanes name-drop. FAMOUS. Medium. [extended v71]
- **Act III, Sc. 3, vv. 591-602** - the lovers' teasing farewell (Argyrippus/Philaenium) + the slaves' Solon joke. Medium; stichomythia.
- **Act IV, Sc. 1, vv. 746-755** - the mock *syngraphus* (exclusivity contract) read aloud; legal-parody register. Medium. (Ended at 755 to skip the *** lacuna at 758.)
- **Act V, Sc. 1, vv. 830-841** - the father-son dinner-couch rivalry over Philaenium (*pietas, pater...*). Easy-medium. (Skips the bracketed suspect vv. 828-829.)

### Casina (`casina`) - NEW [v1.3.0, 2026-07-20]; verbatim from TLL `plautus/**cas.shtml**` (NOT casina.shtml). **Well-preserved -> self-proofread, NO user proofread (user confirmed 20/07).** TLL prints NO line numbers -> verse ranges are standard-edition (Lindsay/OCT) approximations; anchor by first line. **Each Casina fragment carries an in-app note (in analysis/analysisIt) that the line numbers are approximate** (added v1.3.0 follow-up, cache v68). u-for-v orthography kept. Citations use "(Casina, Act N, vv. X-Y)" - no scene number (TLL doesn't number Casina scenes).
- **Act I, vv. 89-103** - the two slaves' rivalry, "quasi umbra, quoquo tu ibis" + town/country slanging match + "abi dierectus". Medium. [extended v71]
- **Act II, vv. 217-227** - Lysidamus's *senex libidinosus* love-song (love the *condimentum*; *fel/mel*; "uxor me excruciat, quia uiuit"). HARD (lyric canticum). **Crux: *lituntur* v.219** (for lutantur/linuntur) kept verbatim.
- **Act II, vv. 357-369** - the *sortitio* (*sortes*/*sitella*) + Lysidamus's give-away slip "Casina ut uxor mihi daretur". Medium. [extended v71]
- **Act III, vv. 621-633** - Pardalisca's mock-tragic panic ("Nulla sum...") + the *Perii!* volley with Lysidamus. HARD. Normalized OCR *espetam*->*expetam*, *exslluit*->*exsiluit*. [extended v71]
- **Act V, vv. 998-1010** - the forgiveness finale: the exposed old lecher grovels, wife's "Hector Ilius te oppressit", the *amasso/occepso/admisero* oath. Medium. [v71 REPLACED the old Olympio-narration window 937-944, which could not be extended - text collapses into *** lacunae right after v.944; this finale is clean and pays off his Act II love-song.]

### Truculentus (`truculentus`) - NEW [v1.3.0, 2026-07-20]; verbatim from TLL `plautus/truculentus.shtml` (curl). Notoriously lacunose play; **PROOFREAD BY THE USER (2026-07-20)** - citation + editorial-mark fixes applied to frags 3-5 (below); frags 1-2 were already fine.
- **Act I, Sc. 1, vv. 22-34** - Diniarchus's love-as-bankruptcy overture (*summa summarum*) + the *merces annua*/*bolus* ledger. HARD. [extended v71; added vv.31-34 incl. the ~ crux at v.33 -> user-proofread OK, confirmed]
- **Act II, Sc. 2, vv. 256-268** - Truculentus berating Astaphium (*arietat*; salve/salute/sanior pun) + the *truncum lentum* name-pun. Medium. [extended v71; added vv.264-268 -> user-proofread OK, confirmed]
- **Act II, Sc. 5, vv. 448-460** - Phronesium's borrowed-baby scheming (*dolus*; *alienos dolores mihi supposivi*). Medium-hard; roughest window (lacunose). **PROOFREAD FIXES:** citation 447->448; restored em-dashes `nimio -- minus` and `dolorem -- dolus`; `dolorem` starts its own verse (per Splash Latino + TLL); `<nunc>` v.458 restored in angle brackets + analysis notes it's a conjectural fill.
- **Act III, Sc. 2, vv. 669-678** - the reversal, "iam non <ego> sum truculentus" / "tuam expecto truculentiam". Medium. **PROOFREAD FIXES:** citation 668->669(-678); restored angle brackets `<ego>` (v.674) and `qui<d metuam>?` (v.675), now noted in analysis.
- **Act IV, Sc. 3, vv. 775-784** - Callicles' menacing "gentle master" interrogation (*colubrino ingenio*; *bilinguis*; *tintinnaculos viros*). Medium. **PROOFREAD FIX:** citation 770-779 -> 775-784 (text unchanged). (*mitis* v.776 confirmed - the earlier fetch "milis" was an artifact.)

**Scope (user, 2026-07-20):** this was **new comedies only**. The existing 7 comedies were NOT topped up to 5 - deferred to a later update (+12: Amphitruo/Menaechmi +1, the other five +2). Works array reordered alphabetically.

---

## Terence (needsSelection) - all 6 plays, now 5 each (v1.1.2, 2026-07-07); verbatim from TLL (curl, ter.*.html)
Works ordered chronologically in the chooser (Andria, Hecyra, Heautontimorumenos, Eunuchus, Phormio, Adelphoe).
The lines below marked "DONE" are the original 3 per comedy; the **v1.1.2 additions** (+2 each = 30 total) are listed in their own block after them.
- **Andria** (`andria`) DONE: I.i vv.115-126 ("hinc illae lacrumae", funeral narration); I.ii vv.185-195 ("Davo' sum, non Oedipus"); III.iii vv.550-555 ("amantium irae amoris integratiost"). Speakers SI./SO./DA./CH.
- **Hecyra** (`hecyra`) DONE: Prologue vv.33-45 (Ambivius Turpio - the twice-failed premieres); IV.ii vv.585-595 (Sostrata offers to retire to the country); V.i vv.750-760 (Bacchis's noble oath). Speakers SO./PA./BA./LA.
- **Heautontimorumenos** (`heauton-timorumenos`) DONE (3): I.i vv.75-87 ("homo sum", migrated); IV.ii vv.668-678 (Syrus, "nil tam difficilest..."); V.i vv.915-923 (Menedemus turns "homo sum" back on Chremes - "foris sapere, tibi non posse te auxiliarier"). Speakers ME./CH./SY.
- **Eunuchus** (`eunuchus`) DONE: II.ii vv.247-254 (Gnatho's flattery manifesto, the "Gnathonici"); IV.v vv.727-732 ("sine Cerere et Libero friget Venus"); V.ix vv.1084-1094 (the cynical finale - keeping Thraso to fleece him). Speakers GN./PA./CH.(Chremes)/PY./PH./CHAE.(Chaerea, relabelled)/TH.
- **Phormio** (`phormio`) DONE: II.iv vv.447-459 (the advisors, "quot homines tot sententiae"); III.ii vv.317-328 (Phormio's bravado, "accingere"); V.ix vv.1040-1055 (the Nausistrata finale - "unam amicam... uxores duas"). TLL `{Sp.}` braces rendered as plain labels (DE./HE./CRA./CRI./PH./GE./CH./NA.).
- **Adelphoe** (`adelphoe`) DONE: I.i vv.64-77 (Micio's lenient-fatherhood philosophy, "hoc pater ac dominus interest" - humanitas); I.ii vv.112-121 (the strict-vs-lenient clash, "siquid peccat, mihi peccat ... de meo"); V.iv vv.866-879 (Demea's volte-face soliloquy, the six-adjective asyndeton "ego ille agrestis saeuos tristis parcus truculentus tenax" + the turn "age age nunc porro experiamur contra"; trochaic septenarii). Speakers DE./MI. **`ter.adel.html` has NO line numbers and NO act/scene markers**: verse numbers derived from canonical numbering (Micio's monologue = vv.26-81, so I.ii starts at v.82; Demea's soliloquy "Numquam ita quisquam..." = v.855). Source artifact normalized: v.65 "o et errat longe" -> "et errat longe". FLAG all Adelphoe Latin for final proofread.

### Terence v1.1.2 additions (+2 per comedy -> 5 each; verbatim from TLL via curl)
User specified Andria(V confrontation), Phormio(prologue), Adelphoe(prologue); Eunuchus/Hecyra/Heauton passages chosen freely; Eunuchus keeps its existing "yes-man" fragment and gets two different passages. Three of the six are the "accusation prologues" (Eunuchus/Phormio/Adelphoe), the rest are famous content scenes.
- **Andria**: III.ii vv.471-480 (the "fake birth" - Simo dismisses Glycerium's real *Iuno Lucina, fer opem* cry as a staged trick; dramatic irony); V.iii vv.889-905 (father-son reconciliation, *tibi pater me dedo*, closes on Chremes's *pro peccato magno paullum supplici satis est patri*). Speakers SI./PA./CH./GL./DA.
- **Eunuchus**: **Prologue** vv.23-34 (the *furtum*/plagiarism charge - Colax of Naevius/Plautus; Terence pleads *imprudentia*); IV.vii vv.771-782 (Thraso's mock-siege, trochaic septenarii; Gnatho's *recte/probe/pulchre*, Sanga's sponge *peniculus*; long lines reconstructed from `<br>` markers). Speakers THR./GN./SA.
- **Phormio**: **Prologue** vv.1-11 (the "thin style" charge *tenui oratione et scriptura levi*; omitted interpolated line 11a); II.i vv.201-206 (**fortis fortuna adiuvat**, Geta bracing the panicking Antipho; PH. here = Phaedria). `{Sp.}` braces rendered plain (AN./GE./PH.).
- **Adelphoe**: **Prologue** vv.6-21 (contaminatio: Diphilus *Synapothnescontes* / Plautus *Commorientes*; + noble-help charge). Corrected two TLL page typos: `ieripit`->`eripit`, `tabula`->`fabula`; kept archaic u-for-v (uerbum, uobis). IV.ii ~vv.428-434 (drunk Syrus's *tamquam in speculum in patinas* cookery parody). Speakers SY./DE. **No line numbers on TLL** - canonical numbering, FLAG for proofread.
- **Hecyra**: I.i vv.58-70 (Syra's cynical advice, asyndeton *spolies mutiles laceres*); V.iii vv.833-840 (Bacchis's honour-over-profit monologue, closing sententia *multa ex quo fuerint commoda, eius incommoda aequomst ferre*; trochaic septenarii). Speakers PH.(Philotis)/SY.(Syra).
- **Heautontimorumenos**: I.i vv.93-101 (Menedemus's self-torment confession, *immo habui... nunc habeam necne incertumst*; sits right after the existing "homo sum" 75-87); II.i vv.213-219 (Clitipho on unjust fathers, *a pueris ilico nasci senes*). Speakers ME./CH./CL.
- **PROOFREAD FLAGS** (all v1.1.2 Latin flagged, but especially): Adelphoe has no TLL line numbers (canonical); Andria V.iii and Phormio II.i and Hecyra V.iii act/scene numbers to confirm; Adelphoe IV.ii verse numbers approximate.

### Terence - all done
All 6 comedies complete, **5 fragments each** (30 total) as of v1.1.2: Andria, Hecyra, Heautontimorumenos, Eunuchus, Phormio, Adelphoe.

## Caecilius (needsSelection) - DONE (Plocium 5 + Other plays 3) [v1.1.1, 2026-07-06]
Source: The Latin Library (Gellius `gellius/gellius2.shtml`; Cicero `cicero/senectute.shtml`, `cicero/tusc1.shtml`, `cicero/tusc3.shtml`). The two non-Gellius Plocium lines are grammarian-transmitted (Donatus, Nonius) - text verified against Wikiquote + a Latin anthology, cited with the Ribbeck fragment number.
- **Plocium** (`plocium`) - 5 fragments; the first 3 are the passages Gellius quotes side by side with Menander in *Noctes Atticae* II.23:
  - §10: the husband's monologue on his rich, domineering wife ("is demum miser est... dum eius mortem inhio, egomet vivo mortuus") - migrated; v.5 is a transmitted crux. Medium-hard.
  - §13: the "fasting-breath kiss" dialogue (A./B.) - wife kisses him to smell if he drank out ("ut devomas, vult, quod foris potaveris"). Gellius: Caecilius "ridiculus magis quam aptus". Easy/colloquial.
  - §21: the slave on the poor man whose troubles can't be hidden ("is demum infortunatus est homo... opulento famam facile occultat factio"). Gellius: "trunca... ex Menandro... verba tragici tumoris". Medium, sententious.
  - **NEW** "Vivas ut possis, quando nec quis ut velis" (Donatus, *Commentum ad Andriam* IV.5 = Ribbeck Plocium fr. 11) - the famous "live as you can, not as you'd wish" maxim; Terence reworked it in the Andria, which is why Donatus preserved it. Short/gnomic; note *possis* (possum) vs *quis* (queo) vs *velis* (volo).
  - **NEW** "Placere occepit graviter, postquam emortuast" (Nonius 314,21 = Ribbeck Plocium fr. 3) - black-comedy one-liner ("she began to please me deeply, after she had died"); pairs with the §10 "dum eius mortem inhio". *emortuast* = *emortua est* (prodelision). Short.
- **Other plays** (`other`, labelIt "Altre commedie") - 3 fragments, all via Cicero:
  - *Incertae fabulae* on old age (Cicero, *De Senectute* 25): "Edepol senectus... multa quae non volt videt" + "Tum equidem in senecta hoc deputo miserrimum, sentire ea aetate eumpse esse odiosum alteri." Cicero quotes both to refute them.
  - *Synephebi* (Cicero, *Tusc.* I.31): "serit arbores, quae alteri saeclo prosint" - the famous one-liner on planting for a future generation.
  - **NEW** *Incertae fabulae* (Cicero, *Tusc.* III.56, verbatim on TLL `cicero/tusc3.shtml`): "Saepe est etiam sub palliolo sordido sapientia" - Caecilius's most-quoted line ("wisdom under a shabby cloak"); s-alliteration + diminutive *palliolum*. Short/gnomic.
- Through-line for the whole entry: Caecilius survives mostly because Gellius, Cicero, and the grammarians quoted him.

## Cato the Elder - DONE (De Agri Cultura, 10 fragments) [+5 in v1.1.5, 2026-07-08]
Source: The Latin Library, `cato/cato.agri.html` (full continuous text; chapters bracketed [N]). Well-preserved -> self-proofread verbatim, NO user proofread. Order: Praef, 1, 5(villicus), 143(villica), 38, 64, 76, 104, 141, 156. Line breaks = one sentence/clause per `>` line (matches the "do this, do that" style). Bio's "agricultural cheat-sheet" joke referenced in the furnace + wine analyses.
- **Praefatio** (migrated): farming vs trade/usury ("bonum agricolam bonumque colonum"). Medium.
- **cap. 1**: how to choose a farm - inspect repeatedly, judge by the neighbors, the land-checklist, buy where sellers regret selling ("eos pigeat vendidisse"). Medium; asyndeton, archaic siet/habeto/advertito.
- **cap. 5**: vilicus duties ("Haec erunt vilici officia... dominus inpune ne sinat esse") - discipline + humane treatment + downward accountability. Medium; jussive subjunctives.
- **cap. 143 (NEW)**: vilica (housekeeper) duties - placed right after cap.5; the overseer's assigned wife, keep the house clean, mind the household religion, stay in, no rites without the master. Note TLL spelling "Vilicae"/"coenam".
- **cap. 38 (NEW)**: the lime-kiln (fornax calcaria) - build 10x20 ft, praefurnium/lacuna/fortax, "never let the fire go out". Technical-vocab showcase (cheat-sheet joke).
- **cap. 64 (NEW)**: olive harvest - pick ripe & fast, tabulatum rots it, leguli vs factores incentives, "nolito credere oleum in tabulato posse crescere".
- **cap. 76,3-4 (NEW)**: placenta cake - cheese soaked/pounded/sieved + honey (P. IIII S.) layered with tracta on oiled bay-leaves. Excerpt ends at "abusus eris" (before the daggered/corrupt baking line "+ de ve primo +", deliberately excluded).
- **cap. 104 (NEW)**: winter wine for the familia (slaves) - must + vinegar + sapa + water + old seawater; lasts to the solstice, leftovers -> vinegar. Measures Q./sextarius/dolium (cheat-sheet joke).
- **Chart tweak (v1.1.5):** ratings.js Cato density 1.6->1.2 (now green), lexicon 2.3->2.4 (still yellow); syntax/style/evaluation unchanged. Color thresholds: green <1.5, yellow <2.5, orange <3.5, red else.
- **cap. 141**: the suovetaurilia / lustratio agri - the Mars prayer. Hardest; archaic carmen (sies, prohibessis, servassis, siris, duis, duonam, averruncesque). Excerpt uses one [...] to drop the Janus/Jupiter praefatio instruction; keeps TLL spelling "suovitaurilia". FLAG for proofread.
- **cap. 156**: De brassica - cabbage surpasses all vegetables + the pre-party hangover hack. Medium/easy; rapid imperatives (esto, intinguito, comesto). "lotium... salubre" = the cabbage-eater's urine (Cato's urine-therapy, noted in analysis).

## The "big three" archaic poets - DONE (3 fragments each)
Latin from The Latin Library. Bundled entries were split (one distinct fragment per practice entry).
- **Livius Andronicus** (`odusia`, 3): fr. I.1 "Virum mihi, Camena, insece versutum" (split); fr. V.297 "Igitur demum Ulixi cor frixit prae pavore" (split); the Morta line "quando dies adveniet, quem profata Morta est" (NEW; in Gellius NA III.16.11, `gellius/gellius3.shtml`). All Saturnian, 1 line each.
- **Gnaeus Naevius** (3 total): Bellum Poenicum fr. 8 (Trojan wives) + **fr. 40 the Malta raid** (NEW; `naevius.html`: "transit Melitam Romanus exercitus, insulam integram urit populatur vastat, rem hostium concinnat", 3 lines - numbered 40 on TLL, = fr. 32 in some editions; FLAG) + Epitaph fr. 67.
- **Quintus Ennius** (`annales`, 3): **Ilia's dream** (NEW; Annales I, 17 lines, in Cicero De Div. I.40-41, `cicero/divinatione1.shtml` - the page is UTF-16, strip nulls; nested quotes; archaic ecfatus/postilla/exim, dactylic hexameter); the Cunctator "Unus homo nobis cunctando restituit rem" (split, Book IX); the Rudiae self-portrait "Nos sumus Romani qui fuimus ante Rudini" (split, Book XVIII).

## Pacuvius / Accius / Pomponius / Novius - DONE
Combined entries. Pacuvius=3, Accius=3, Novius=3, Pomponius=2.
- **Pacuvius & Accius** (`marcus-pacuvius-and-lucius-accius`):
  - Pacuvius: Niptra (existing, Cic. Tusc. II.50) + **Chryses** ×2 (both Cic. De Div. I.131): birds/diviners "nam isti qui linguam avium intellegunt... magis audiendum quam auscultandum"; cosmology "Quidquid est hoc, omnia animat... omniumque idemst pater".
  - Accius: Atreus (existing, "oderint dum metuant", Cic. De Off. I.97) + **Brutus** ×2 (Cic. De Div. I.44-45): Tarquin's dream (12 lines, sun reverses course) + the soothsayer's interpretation (10 lines, "rem Romanam publicam summam fore").
- **Pomponius & Novius** (`pomponius-bononiensis-and-quintus-novius`):
  - Pomponius (3): Fullones (existing, PHI/Ribbeck) + **Galli Transalpini** "Mars, tibi voveo facturum, si unquam rediero, bidente verre" (Macrobius Sat. VI.9) + **Kalendae Martiae** "Vocem deducas oportet, ut mulieris videantur" (Macrobius Sat. VI.4 - a man told to fake a woman's voice; the play is named for the Matronalia). Both Macrobius fragments via LacusCurtius `penelope.uchicago.edu/Thayer/L/Roman/Texts/Macrobius/Saturnalia/6*.html`.
  - Novius: Maccus Exul (existing) + **Atellanae** ×2 (Cic. De Oratore II): "Quid ploras, pater? Mirum ni cantem: condemnatus sum" (II.279); "sapiens si algebis, tremes" (II.285).

Note: De Divinatione / De Oratore TLL pages are UTF-16 (strip nulls: `tr -d '\000'`). LacusCurtius Macrobius is plain HTML, curl-able (URLs literally contain `*`). **The Archaic Era practice bank is now complete.**

## Gaius Lucilius (`gaius-lucilius`, `saturae`) - DONE, now 8 fragments [v1.1.3-1.1.4, 2026-07-07]
Not needsSelection (single `Saturae` work, cycles). Lucilius survives only in quotation across several editions (Marx / Warmington ROL III / Terzaghi-Mariotti / Krenkel). Sourcing: Cicero + Pliny on TLL; the rest from Warmington ROL III full-text OCR on archive.org (`L329RemainsOfOldLatinIIILuciliusTheTwelveTables`). **All new Latin flagged for proofread** (esp. the reassembled Book-1 and Book-15 fragments; edition line-numbers vary). Order in the bank: manifesto, poetic-pride, Lupus, voyage, Albucius, myth, rat-race, then the existing virtus.
- **Manifesto** (Book 26, trochaic septenarii): verbatim = "Manium Persium haec legere nolo, Iunium Congum volo" (Pliny *NH* praef. 7; TLL prints "Congium", standard = "Congum"). Cicero variant "Persium non curo legere... Laelium Decumum volo" (*De Or.* II.25) and the Scipio/Tarentines-Consentini-Siculi point (*De Fin.* I.7) are Cicero's paraphrase - kept in the analysis, not the translatable Latin. **No "Cosconius" exists in the sources** (user misremembered "Laelium Decumum").
- **Poetic pride** (Book 26, trochaic septenarii; **v1.1.4, user-supplied**): "publicanus vero ut Asiae fiam, ut scripturarius, / pro Lucilio, id ego nolo, et uno hoc non muto omnia" (Nonius 351,6 = Warmington 650-1 = vv.627-8 T-M). Refuses to trade being Lucilius the poet for a tax-farmer's riches. Placed 2nd, pairs with the manifesto (both Book 26 programmatic).
- **Concilium Deorum / Lupus** (Book 1, hexameter): reassembled scattered lines, ordered by SENSE not verse-number: council "Consilium summis hominum de rebus habebant" (Servius ad Aen. IX.227) + "quo populum atque urbem pacto servare potisset amplius Romanam" + luxury "praetextae ac tunicae Lydorum opus sordidulum omne / psilae atque amphitapi villis ingentibus molles" (Nonius) + **[v1.1.4, user-supplied]** the gods on Lupus's face "quae facies, qui vultus viro? / vultus item ut facies, mors cetera, morbus, venenum" (vv.43-44) + the dinner-plot "ad cenam adducam, et primum hisce abdomina tunni / advenientibus priva dabo cephalaeaque acarnae" (vv.49-50) + death punchline "Occidunt, Lupe, saperdae te et iura siluri!" (Varro L.L. VI.47; pun on lupus the sea-bass). Model for Seneca's *Apocolocyntosis*. **PROOFREAD FIX (user):** `amphitapi` -> `amphitapae` (must agree with fem. pl. psilae/molles; amphitapa neuter would need psila/mollia; amphitapae is also the commonest source reading, vs amphitapoe). Standalone `...` line before the `praetextae` line (not leading `...praetextae`).
- **Iter Siculum voyage** (Book 3, hexameter): "Praeterea omne iter est hoc labosum atque lutosum" (Nonius) + "Mantica cantheri costas gravitate premebat" (Porphyrio; cf. Hor. Sat. I.6.106) + susque deque "verum haec ludus ibi... / illud opus durum, ut Setinum accessimus finem, / αἰγίλιποι montes, Aetnae omnes, asperi Athones" (Gellius XVI.9, KEEP the Greek word) + **[v1.1.4, user-supplied]** the food complaint "ostrea nulla fuit, non purpura, nulla peloris / asparagi nulli" (vv.127-8) + "nam mel regionibus illis / incrustatus calix rutai caulis habetur" + "exhalas tum acidos ex pectore ructus" (Charisius/Nonius, frr.127-130) + arrival "optasti, freta, Messanam, Regina videbis / moenia, tum Liparas, Facelinae templa Dianae" (Probus). **PROOFREAD FIXES (user):** reordered to the standard edition sequence (arrival/propempticon FIRST, then mantica + susque block adjacent, then road, then food, then belches); `susque et deque` (not `susque haec deque`); analysis got a side-note on the Greek αἰγίλιποι (macaronic Greek-in-Latin; cf. Horace Sat. I.10). Ellipsis style = standalone `...` lines for skipped verses. **First Roman travel-satire, model for Horace Sat. I.5** (noted in the analysis). **Capo Colonna / Cape Lacinium does NOT appear in any surviving fragment** - the route runs to the Sicilian strait (Messana/Rhegium); told user.
- **Albucius** (Cic. *De Fin.* I.9, hexameter, 7 lines verbatim on TLL): "Graecum te, Albuci... maluisti dici... 'chaere,' inquam, 'Tite!'... hinc hostis mi Albucius, hinc inimicus." Scaevola mock-greets the philhellene in Greek. (User cited vv.78-84 T-M; Warmington puts it Book 3.)
- **Myth parody** (Book 15, hexameter): two adjacent frags joined - Homer's Cyclops "Polyphemus ducentos / Cyclops longus pedes" (Nonius) + the Lamiae "Terriculas Lamias, Fauni quas Pompiliique / instituere Numae... veri nil, omnia ficta" (Lactantius *Div. Inst.* I.22). Rationalist debunking of myth/superstition. (User's "vv.511-516 T-M" = Warmington 520-529.)
- **Roman rat-race** (Lactantius *Div. Inst.* V.9, hexameter, 7 lines): "Nunc vero a mani ad noctem... insidias facere ut si hostes sint omnibus omnes." Negative image of the virtus fragment (both from Lactantius). **My added 6th** (user invited extras). Archaic "a mani" (=a mane), "indu foro" (=in foro).
- **Virtus** (existing, Lactantius *Div. Inst.* VI.5, Krenkel): unchanged, moved to last.

---

# CAESAR'S AGE

## Cornelius Nepos (`cornelius-nepos`, `de-viris-illustribus`) - now 8 fragments [v1.2.0, 2026-07-09]
Source: The Latin Library, `nepos/nepos.*.shtml` (each Life its own page; `[N]` = chapter, inline `1. 2. 3.` = sections). Well-preserved -> self-proofread verbatim, NO user proofread. Not needsSelection (cycles). Order = book order, Praefatio first: Praefatio, Themistocles, Alcibiades, Epaminondas, Pelopidas, Hannibal, Cato, Atticus. Blockquotes = one sentence per `>` line.
**CITATION STYLE (user):** `(De Viris Illustribus, [Name] [chapter-Roman].[section]-[section], [more chapters])`. Chapter in ROMAN numerals, sections in arabic; take a whole `[N]` chapter or a clean run between section marks (never cut mid-section). Epaminondas fixed `(Epaminondas IX.3-4 and X.1-2)` -> `(De Viris Illustribus, Epaminondas IX.3-4, X.1-2)`.
- **Praefatio 1-3** (`nepos.pr`): defends his method to Atticus; cultural relativism "non eadem omnibus esse honesta atque turpia, sed omnia maiorum institutis iudicari". (No chapter numeral - it's the preface.)
- **Themistocles IV.1-5** (`nepos.them`): the Salamis ruse (fake message to Xerxes via his slave); ends "victus ergo est magis etiam consilio Themistocli quam armis Graeciae". oratio obliqua in the slave's message.
- **Alcibiades I.1-4** (`nepos.alc`): the character sketch ("nihil illo fuisse excellentius vel in vitiis vel in virtutibus" ... pivots on `idem` to the vices). Dropped the editorial `[dicendo]` bracket in I.2.
- **Epaminondas IX.3-4, X.1-2** (existing, `nepos.epam`): "Satis vixi; invictus enim morior" + the Leuctra-as-child retort. Citation fixed this release.
- **Pelopidas III.1-3** (`nepos.pel`): liberation of Thebes; Archias's "In crastinum differo res severas" (fatal procrastination), then asyndetic rush of the coup.
- **Hannibal II.3-6** (`nepos.han`): the boyhood oath - direct speech within direct speech (Hannibal quoting Hamilcar; outer `'...'`, inner `"..."`); "numquam me in amicitia cum Romanis fore".
- **Cato III.1-3** (`nepos.cat`): Cato's industria (agricola/iuris consultus/imperator/orator/litterarum) + the Origines table of contents. Ties to our De Agri Cultura work.
- **Atticus VI.1-3** (`nepos.att`): principled neutrality "neque se civilibus fluctibus committeret" + the maritime image + staccato refusals (numquam/nullius/neminem).


**OLD SHORT NOTES, STILL TO LENGTHEN (the user, 16/09/2026).** The early analyses are one or two short paragraphs;
the current shape is five paragraphs with a `Where we are` opening and grammar notes. **Varro (11) and Nepos (8)
were rewritten in v1.14.3.** **ALL FOUR CATILINARIANS ARE DONE: I (10) v1.14.5, II (7) v1.14.6, III (7) v1.14.7, IV (6 + IV.7 and IV.10 closed) v1.14.8 - 30 notes in all** - each note kept its rhetorical analysis and gained a
paragraph of history or aftermath and a paragraph of grammar, which is the pattern for the rest. **Pro Archia (8) was done in v1.14.9.** **60 Cicero notes
remain**, and the criterion is MEASURED, not estimated: under 1,600 characters AND three paragraphs or fewer. By work:
Pro Milone 8, In Pisonem 8, Pro Caelio 5, the Verrines 14 (II.1 1, II.2 2, II.3 1, II.4 5, II.5 5), the Philippics 21
(I 6, II 5, IV 5, XIV 5), Ad Atticum 3, De Amicitia 1. Next by size: Pro Milone or In Pisonem. **Catullus and Sallust are excluded on the user's instruction** - their
notes get revised together with him when those authors are worked on.
## Marcus Tullius Cicero (`marcus-tullius-cicero`) - needsSelection, NESTED chooser [Speeches: v1.5.0 2026-08-18, split + top-up v1.6.0 2026-08-20]
First author with a **nested chooser**: `groups` on the author (Speeches / Letters / Philosophical
works / Rhetorical works), `group` on each work. `practice-select.html` shows categories, `&group=<id>`
shows that category's works. **Since v1.7.8 a group may carry a `parent`, so the tree is three deep
where it needs to be:** `speeches` holds the collections **`verrines`** (7), **`catilinarians`** (4)
and **`philippics`** (4), which turned a 19-button page into 7. The four standalone speeches
(Pro Archia, Pro Caelio, In Pisonem, Pro Milone) still hang directly off `speeches`, and collections
are interleaved with them **chronologically**, at the date of their earliest speech. Nothing about a
fragment changed: only the `group` field on 15 works. Target shape agreed with the user: **4-5 works per category, 3 fragments
per work**. Release 1 = Speeches (done); release 2 = Letters + the philosophical and rhetorical works.

Source: The Latin Library, `cicero/<file>.shtml` (`cat2`, `cat3`, `verres.2.4`, `verres.2.5`, `arch`,
`milo`, `phil2`). All five speeches are well-preserved -> **self-proofread verbatim, NO user proofread**;
every `latin` field was checked programmatically against the stripped page (14/14 exact substring match).
Note: the Verrines Actio Prima is NOT on TLL (`verres.1`/`verrem` 404), only `verres.2.*`.

Section markers normalised to the app's `[n]` style (Pro Milone prints `2.` / `11.` / `105.` inline).
Editorial marks kept as printed and explained in the analysis: `<hospitis>` (Verr. II.4.2), `[oratori]`
(Mil. 1). **Two TLL slips avoided by trimming, not reproduced:** `cognitatione` for `cogitatione`
(Arch. 14 - fragment ends at `...reliquerunt?`) and `non minis` for `non hominis` (Mil. 11 - fragment
ends at `...quam iusta repetenda`). `Illias` (Arch. 24) and `inplevit` (Phil. II.63) kept + noted.

### Speeches (`speeches`) - **19 works, 116 fragments** (v1.7.7), 15 of them inside the three
sub-collections added in v1.7.8. **ORDER: CHRONOLOGICAL by delivery, restored in v1.6.6** (v1.6.3 had alphabetised them; the user asked for chronology back). The seven Verrine works lead, being 70 BC, in the canonical order of the case rather than by date, since they share a year. Only the speeches bucket is sorted; groups stay contiguous. Fragments inside a work stay in paragraph order.
- **THE VERRINES - 7 WORKS since v1.7.5**, 70 BC, all in the `speeches` group and leading it.
  **ALL SEVEN PARTS ARE ON TLL** (the old note claiming otherwise was wrong): `caecilium` (Divinatio),
  **`ver1`** (Actio Prima, NOT `verres.1`), `verres.2.1` ... `verres.2.5`. Index: `cicero/ver.shtml`.
  **`ver1` prints 18 CHAPTER numbers as `[1]`-`[18]`, not the 56 sections modern editions use** - they
  sit evenly across the page and the speech has 18 chapters - so cite that one BY CHAPTER.
  - **Divinatio in Caecilium** (`in-verrem-divinatio`) - **2 fragments** (v1.7.6). Cited BY SECTION;
    the source has both `[1]`-`[73]` sections and `[I]`-`[XXII]` chapters, and the inline chapter
    numerals are dropped. Gotchas: a leading nav block of bare numbers, and **the speech's first word
    is lowercase `si`** (a lost decorated initial), kept as printed.
    - **1-2 (v1.7.6)** the exordium: a career *patronus* explaining why he is *ad accusandum
      descendere* (his opponents' word, used on purpose), and the Sicilians coming *publice* to hold
      him to a promise from his quaestorship at Lilybaeum, 75 BC.
    - **19-20 (v1.7.7)** the legal argument (*eorum arbitratu lege agi quorum causa lex sit
      constituta*), then **prosopopoeia of the province itself** filing a claim in the court's own
      language: *quo nomine abs te sestertium miliens ex lege repeto* (100 million HS; a senator's
      census was 1 million). Then the imagined Sicilian snub to Caecilius, withdrawn because they DO
      know him - he was Verres's quaestor. Inline `[VI]` dropped via `fix`.
    - **40-43 (v1.7.6)** *quid ergo? haec in te sunt omnia?* -> *Vtinam quidem essent!*; then
      *non solum commoveor animo, sed etiam toto corpore perhorresco*; then Caecilius's memorised
      exordium (*Iovem ego optimum maximum* / *vellem, si fieri potuisset, iudices*) after the triple
      *nihil metuis, nihil cogitas, nihil laboras*. The inline `[XIII]` is dropped via `fix`.
  - **In Verrem I: Actio Prima** (`in-verrem-i`, labelIt "Verrine I: Prima azione") - **2 fragments**
    (v1.7.6). **CITED BY CHAPTER, IN ROMAN NUMERALS.** TLL's `ver1` prints 18 units as `[1]`-`[18]`
    and **those are chapters, not sections** (18 chapters vs 56 sections; the markers sit evenly
    across the page). Printing Arabic would read as a section number, so the marker is normalised to
    `[I]` / `[XIV]`, matching the In Pisonem convention. `verify.js` strips Arabic AND Roman markers
    from both sides, so this still checks verbatim, and `apply_batch.js` has sorted Roman chapter
    citations since v1.7.4.
    - **ch. I (v1.7.6)** *his iudiciis quae nunc sunt, pecuniosum hominem, quamvis sit nocens, neminem
      posse damnari* - reported, not asserted (*inveteravit opinio ... omnium sermone percrebruit*).
      The offer to the senatorial juries whose monopoly fell within months of the trial. Keeps the
      editorial `[reus]` and `[C. Verres]`.
    - **ch. XI (v1.7.7)** **THE HINGE OF THE WHOLE PROSECUTION.** Cicero gives up the *perpetua
      oratio* in open court - *fructum istum laudis ... in alia tempora reservemus* - and prosecutes
      with documents and witnesses instead, to defeat Hortensius's plan of running the clock past two
      sets of games into 69 BC (Hortensius consul, friendlier praetor). *Comperendinare* = adjourn to
      the second hearing. It worked: Verres left for exile before it. **So the five books of the
      Actio Secunda in this app ARE the speech declined here**, written up and published afterwards.
    - **ch. XIV (v1.7.6)** the three-year budget in reported speech (one year for himself, one
      *patronis et defensoribus*, the third *totum iudicibus*), then the provinces wanting the
      extortion court abolished, closing on *se avarissimi hominis cupiditati satisfacere posse,
      nocentissimi victoriae non posse*. M'. Glabrio presiding.
  - **II.1 De praetura urbana** (`in-verrem-ii-1`, labelIt "Verrine II.1: La pretura urbana") -
    **2 fragments** (v1.7.6).
    - **46-47 (v1.7.7)** Delos: the night theft from Apollo's temple, the storm, the wreck, the
      statues found on the beach and restored by Dolabella's order - told in **five historic presents**
      (*frangitur, reperiuntur, reponuntur, sedatur, proficiscitur*) after a page of perfects, with the
      divine agency implied and never stated. Then the apostrophe and the charge of not knowing
      *litterae* (**the Pro Archia argument turned into an accusation**), and Latona at Delos.
      **EMENDED**: TLL prints *in onerariam navem. suam*, a full stop inside the sentence; Poesia
      Latina has none. **Third emended fragment in the bank.**
    - **53-54 (v1.7.6)** Aspendos stripped bare; the Greek proverb of the harpist who *intus canebat*
      turned against the man who put his statue in his innermost rooms; Diana of Perge; and the
      standing argument that even a storming army took its spoils to Rome, not home.
    - **104-105 (v1.7.6)** the auspices taken *a Chelidone*; the Annius Asellus case (the *lex
      Voconia* did not bind an unregistered father, so the daughter inherited); the edict clause sold
      to the second heir and then offered to the girl's mother for **not** issuing it - the same
      clause sold twice in opposite directions. **EMENDED**: TLL's *in bis rebus* -> *in his rebus*,
      confirmed on Poesia Latina; declared via `emend`, so verify reports `(1 emended)`. **One of only
      two emended fragments in the bank** (the other is Pro Caelio 12).
  - **II.2 De praetura Siciliensi** (`in-verrem-ii-2`, labelIt "Verrine II.2: La pretura siciliana") -
    **1 fragment** (v1.7.6).
    - **2-3 (v1.7.6)** why Sicily matters: *princeps ... prima omnium ... prima docuit ... sola fuit*;
      first foreign nation to come over (263 BC), first territory called a *provincia* (241), and the
      *subsidium* + *receptaculum* that brought down Carthage. The frame for the whole book.
      **v1.7.7 CORRECTED THIS NOTE**: it used to say *horreum* + *perfugium*, and **neither word is in
      the passage**; Cicero does call the island a *horreum*, but at II.2.5, a few sections later.
    - **86 (v1.7.7)** Scipio Aemilianus restoring Himera's art to the Sicilians after Carthage fell
      (146 BC), and the survivors at Thermae feeling they recovered *patrum fortunas et dignitatem*.
      **The exact counterpart to the Segesta Diana at II.4.77** - same Scipio, same act - and the
      standard the rest of the case measures Verres against. **Shortest excerpt in the Verrines (604).**
    - **192 (v1.7.7)** the close of the book: *occupatio*, each defence Hortensius might use raised in
      three words (*At mores commodi*) and killed in the next clause, the objections shortening as it
      goes; the chiastic *magis vir inter mulieres, impura inter viros muliercula*; and the Crassi and
      Antonii, who chose their cases and would have refused this one (**M. Antonius the orator is the
      grandfather held up to Mark Antony in Philippica I.33-34, also in this app**).
  - **II.3 De frumento** (`in-verrem-ii-3`, labelIt "Verrine II.3: Il grano") - **1 fragment** (v1.7.6).
    - **120 (v1.7.7)** the registers read in court. *Recita tandem* is an instruction to the clerk,
      not a figure. Leontini 84 -> 32, Mutyca 187 -> 86, Herbita 252 -> 120; **every subtraction Cicero
      states was checked and is correct** (52, 101, 132). The *lex Hieronica* (Hiero II's tax system,
      taken over intact) is why the figures exist. The nouns shift *aratores* -> *patres familias* ->
      *extorres*. **TRIMMED after Herbita**: the rest of the section is damaged in the source
      (`++...++` for dashes, `§jjl` for a numeral).
    - **207 (v1.7.7)** the widest thing in the Verrines: the rising tricolon *provinciae / liberi
      populi / regna*, no place *intra Oceanum* far enough, and *non vim, non arma, non bellum, sed
      luctum, lacrimas, querimonias*. Closes on the *deerunt* -> *deerit* pivot (precedents will not
      fail him; the republic will).
    - **47 (v1.7.6)** Cicero back *quadriennio post* his own quaestorship, finding the corn country
      like a war zone. *Ager ipse cultorem desiderare ac lugere dominum videretur* (the two verbs a
      household uses of the absent and the dead); six named districts; counting owners rather than
      *iuga*; and *in uberrima Siciliae parte Siciliam quaereremus*.
  - **II.4 De signis** (`in-verrem-ii-4`, labelIt "Verrine II.4: Le statue") - **5 fragments**;
    +3 in v1.7.5, order 1-2 · 4-5 · 77 · 106-107 · 115.
    - **4-5 (v1.7.5)** Heius's shrine at Messana: Cupid by Praxiteles, bronze Hercules by Myron, two
      Canephoroe by Polyclitus. *Nimirum didici etiam, dum in istum inquiro, artificum nomina* (the
      feigned indifference to Greek art) and the staged prompt *sed earum artificem--quem? quemnam?
      recte admones--Polyclitum esse dicebant*. **`idiotae` = the same grecism thrown at Piso in the
      In Pisonem.** Mummius left the Cupid because it was consecrated. Closes on the double dative
      *domus erat non domino magis ornamento quam civitati*.
    - **106-107 (v1.7.5)** Henna, *umbilicus Siciliae*, Ceres and Proserpina. **The plainest Latin in
      the app, deliberately** - the charge that follows is the theft of the goddess's statue.
      *Peragrasse* syncopated (cf. *complesse* at 77); *prope incunabula*; the lake is Cyane.
    - **115 (v1.7.5)** the Marcellus comparison: four *huius ... illius* pairs, then the chiasmus
      *ab illo qui cepit conditas, ab hoc qui constitutas accepit captas dicetis Syracusas*.
      **Starts mid-section** at *Vnius etiam urbis*; **at 599 chars the shortest in the work**.
    - v1.5.0 base: **1-2** the three names (*studium* / *morbus et insania* / *latrocinium*), the
      archaic imperative *penditote*, the `Nego`-catalogue, and *Latine me scitote, non accusatorie
      loqui*; keeps the editorial `<hospitis>`. **77** Segesta's Diana, the *tum... nunc* mirror,
      *complesse*, *negoti*.
  - **II.5 De suppliciis** (`in-verrem-ii-5`, labelIt "Verrine II.5: I supplizi") - **5 fragments**;
    +4 in v1.7.5, order 26-27 · 100 · 118-119 · 162-163 · 169-170.
    - **26-27 (v1.7.5)** the working year: *non modo extra tectum, sed ne extra lectum quidem*, the
      chiastic *diei brevitas conviviis, noctis longitudo stupris*, spring beginning *cum rosam
      viderat*, the *lectica octaphoro* with a *perlucidus Melitensis* cushion *rosa fartus*, and the
      day ending with the rest of the time owed *Veneri et Libero*. Contains a `--` from `&#151;`.
    - **100 (v1.7.5)** the pirate *myoparo* in the Great Harbour; *ludibrio esse* (double dative);
      *praedonum remi respergerent*; the pirates leaving *satietate*; the diminutive *mulierculae*.
      **Keeps the editorial `<omnium>`.**
    - **118-119 (v1.7.5)** the prison door: *postremum spiritum ore excipere*, the lictor Sextius's
      tariff quoted with the amounts left blank (*tantum ... tantum*), *cum Sextio suo*, and
      *Non vitam liberum, sed mortis celeritatem pretio redimere cogebantur parentes*. Note *liberum*
      = *liberorum*.
    - **169-170 (v1.7.5)** the cross turned to face Italy, *servitutis extremum summumque supplicium*,
      and **the most famous sentence in the Verrines**: *facinus est vincire civem Romanum, scelus
      verberare, prope parricidium necare: quid dicam in crucem tollere?* Closes on the tricolon
      *in conspectu Italiae, vestibulo Siciliae, praetervectione omnium*. Sits immediately after 162-163.
    - v1.5.0 base: **162-163** Gavius. Opening imperfect *Caedebatur*, delayed subject *civis Romanus*,
      *crux, crux inquam*, then the four exclamations of 163 (cut at *...virgis caederetur?*, before
      the Numitorius/Glabrio coda). **v1.7.5 fixed one word**: *ius eximium* was "privilege" in the
      English, now "right", matching the Italian *diritto*.
- **In Catilinam I-IV** - 63 BC. **SPLIT into four works in v1.6.0** (user's call: four speeches, two
  different audiences, four weeks apart): `in-catilinam-i` / `-ii` / `-iii` / `-iv`, labelIt
  "Prima/Seconda/Terza/Quarta Catilinaria". The 3 pre-split fragments were routed by citation and keep
  their tags (I.1-2 = 1.0.0; II.1 and III.1-2 = 1.5.0); the other 9 are v1.6.0. Sources `cat1`-`cat4`.
  - **I** (`cat1`) - **the deep one: heading for 10 fragments** (the user's textbook draws its Cicero
    only from this speech). v1.6.0 base: I.1-2 *Quo usque tandem* (existing) · **I.17-18** the *patria*
    prosopopoeia (the extract starts mid-17 at *Nunc te patria...* so the speaker is named before she
    speaks; closes on the *si verus / sin falsus* dilemma) · **I.33** the Jupiter Stator prayer
    (*Stator* pun, future indicatives *arcebis/mactabis*, `[aris]` and `[omnium]` brackets kept).
    Archaic *Hisce*, *volneras*.
    - **v1.6.1 (+4, user-chosen passages 1-4 of 7):**
      - **I.3** - Scipio/Gracchus + Ahala/Maelius exempla (a minore ad maius), geminatio *Fuit, fuit*,
        closing *nos, nos, dico aperte, consules desumus*. Tie to the SCU of 21 Oct 63 in the analysis.
      - **I.5** - *Castra sunt in Italia... in Etruriae faucibus*; *videtis* implicates the Senate;
        the delay defended with *serius* vs *crudelius*, bare future *interficiere*, and the undefined
        *certa de causa* (he was waiting for evidence - got it at the Mulvian Bridge, see III.6).
      - **I.8-9** - Laeca's house *inter falcarios*; parenthesis *non agam obscure*; §9's four
        unanswered questions + *hic, hic* + the sword/word paradox; then six asyndetic perfects
        (*distribuisti... dixisti*) and the two knights, *in meo lectulo*. Longest at ~1280 chars.
        `[esse]` kept. Extract runs from *Recognosce tandem...* to *...pollicerentur.*
      - **I.10** - five imperatives around *patent portae*, *Manliana castra* taunt, *purga urbem*
        (medical thread), tricolon *non feram, non patiar, non sinam*. The short one, ~380 chars.
    - **v1.6.2 (+3): In Catilinam I is now DONE at 10.**
      - **I.20-21** - extract starts at *Quid est, Catilina? ecquid attendis...*, NOT at the section
        break, so it does not repeat I.10's *egredere ex urbe*. Tricolon *cum quiescunt, probant, cum
        patiuntur, decernunt, cum tacent, clamant* (*decernunt* = the Senate's technical verb);
        Sestius/Marcellus counterfactual; *prosequantur* as a threat in polite clothing.
      - **I.27-29 trimmed** - the second prosopopoeia (the *patria* vs **Cicero**), answering I.17-18.
        **Composed from 3 extracted pieces** via the new `keys`/`joins` support: `cat1.27a` +
        `' [28] '` + `cat1.28a` + `' [...] [29] '` + `cat1.29a`. Kept: intro, challenge, the three
        objections knocked down with *At*. Cut: the ingratitude-to-the-Roman-people stretch at the end
        of 28 and the first sentence of 29. Archaic *existumas*.
      - **I.31-32** - the *ut... sic* fever simile, *in venis atque in visceribus rei publicae*, six
        jussive subjunctives, four-fold *tantam* anaphora (concordia ordinum), asyndetic *patefacta,
        inlustrata, oppressa, vindicata*. `[id]` editorial bracket kept.
      - **Final order:** 1-2 · 3 · 5 · 8-9 · 10 · 17-18 · 20-21 · 27-29 · 31-32 · 33.
      - **Tooling note:** `apply_batch.js` now accepts `keys` + `joins` for composed/trimmed
        fragments, and `verify.js` splits a fragment on `[...]` and requires every piece to be
        verbatim **and in source order** - so trimmed passages are still machine-checked.
  - **II** (`cat2`) - **7 fragments.** v1.6.0 base: II.1 *Abiit, excessit, evasit, erupit* (existing) ·
    **II.11** *intus insidiae sunt...*, the unnamed *unius virtute* = Pompey, *sanare*/*resecanda*
    medical metaphor · **II.22-23** the sixth class (extract starts at *Postremum autem genus*),
    *seminarium Catilinarum*, naked-dancing punchline. Archaic *inberbis*, *inpuri*.
    - **v1.6.3 (+4)** - the user doubled this batch so II and III reach 7, not 5:
      - **II.7** *sentina urbis* + 14 *quis* questions on one verb (*congeries*). Lexis:
        *testamentorum subiector*, *circumscriptor*, *ganeo*, *nepos* (= spendthrift). Ends at
        *...non per illum?*; **§8 deliberately excluded** (explicit sexual invective).
      - **II.12-13** the empty benches (*nudam atque inanem*) + sarcasm *ego vehemens ille consul* +
        the military inventory ending in Marius's silver eagle. `[ubi fuisset,]`, `[scelerum]` kept.
        **Cross-ref: same scene as I.8-9, told to the people instead of the Senate.**
      - **II.25** seven *hinc... illinc* pairs, *pugnat* stated once then understood; massed virtues vs
        vices; closes *bona spes* vs *omnium rerum desperatione*. Best pure-antithesis exercise here.
      - **II.29** peroration: gods *hic praesentes* not *procul*; *precari, venerari, implorare*.
  - **III** (`cat3`) - **7 fragments.** v1.6.0 base: III.1-2 the *videtis* period (existing) ·
    **III.6** the Mulvian Bridge sting - historic presents, *integris signis*, the deadpan Lentulus
    line; **the easiest Latin in the group** · **III.26** *nullum praemium... praeterquam huius diei
    memoriam sempiternam* + the *duos civis* pairing.
    - **v1.6.3 (+4):**
      - **III.9** the Gauls' testimony, **almost entirely oratio obliqua** (best acc.+inf. drill in the
        Cicero set): Lentulus as the third Cornelius after Cinna and Sulla; the fated-year arithmetic
        (10th after the Vestals' acquittal, 20th after the Capitol fire of 83). Sets up *fatalis* at IV.2.
      - **III.10** the seals opened; Cethegus *bonorum ferramentorum studiosus*; Lentulus's grandfather
        on the signet ring, *etiam muta revocare debuit*. Also: the Saturnalia timetable quarrel.
      - **III.15** the *supplicatio* *meo nomine*, first ever *togato*; the decree quoted verbatim
        (syncopated *liberassem*); antithesis *bene gesta* vs *conservata re publica*.
      - **III.20-21** the Jupiter statue: haruspices' spec, the two-year delay (*tanta fuit operis
        tarditas*), payoff *eo ipso tempore*; closing *illustrata et patefacta* echoes the prophecy.
        `[et senatus et vos]` kept.
  - **IV** (`cat4`) - **7 fragments.** v1.6.0 base (3) + **v1.6.4 (+4)**; user set the target at 7 to
    match II and III, noting Cat I is at 10 "simply because it is very long and has a lot of memorable
    parts". Order: 1-2 · 3 · 7 · 11 · 15-16 · 19 · 24.
    - **IV.3 (v1.6.4)** five imperatives; the maxim *neque turpis mors forti viro... nec misera
      sapienti*; the household - Quintus in tears, Terentia fainting, Tullia prostrate, 2-year-old
      Marcus as *obses consulatus mei*, Piso the son-in-law outside. The emotional one.
    - **IV.7 (v1.6.4)** the two motions in *alter... alter* balance; Caesar's Epicurean-sounding view
      of death reported straight; *vincula... et ea sempiterna*; the practical municipia objection.
      `[, qui populum Romanum]` kept. **Setup for the existing IV.11** - keep them adjacent.
    - **IV.15-16 (v1.6.4)** concordia ordinum as a crowd scene down the social ladder (knights,
      tribuni aerarii, scribae at the Treasury lottery, free-born poor, freedmen, slaves *qui modo
      tolerabili condicione sit servitutis*). Extract starts mid-15 at *Ceteri vero, di inmortales!*.
      `[hoc]`, `[tantum]` kept. Longest of the batch (~1720).
    - **IV.19 (v1.6.4)** *habetis ducem memorem vestri, oblitum sui* + the *Cogitate* sentence ending
      *una nox paene delerit* (syncopated, indirect question). `[non]` kept. The short one (~680).
    - **IV.10 (v1.6.5)** - added on the user's request, taking Cat IV to **8**: the *lex Sempronia*
      argument (*qui autem rei publicae sit hostis, eum civem esse nullo modo posse*), the jab at the
      absent unnamed *popularis*, the note that Gaius Gracchus himself was killed *iniussu populi*, and
      three syncopated perfects (*decrerit, cogitarit, iudicarit*). Historically the most consequential
      passage in the speech and the basis of Clodius's exile law. Sits between IV.7 and IV.11, so the
      debate reads 7 · 10 · 11.
    - **v1.6.5 also:** IV.7's analysis (EN + IT) gained a brief cross-reference to **Sallust, *Bellum
      Catilinae* 51**, where Caesar has a speech of his own - shared tropes: death ends suffering
      rather than inflicting it, perpetual imprisonment is heavier, the danger is the precedent.
      IV.7's `version` stayed `1.6.4` (first-added, not last-edited).
    - v1.6.0 base: **IV.1-2** six *non* phrases before *fuit*, `[sella curulis]` kept,
    Lentulus's *fatale* name vs Cicero's *prope fatalem* consulship (the longest fragment, ~1580 chars) ·
    **IV.11** Silanus vs Caesar, then *evidentia*: *videor videre* / *cerno animo* / *versatur ante
    oculos*, *sepulta in patria... insepultos acervos* · **IV.24** nine phrases on *decernite*, then
    *habetis eum consulem*.
  - **I.1-2 harmonised with TLL (v1.6.0, user's call).** The fragment came from the era draft and was
    missing the bracketed supplement; it now reads *quam tu in nos [omnes iam diu] machinaris*, with the
    IT/EN re-rendered ("contro tutti noi, e ormai da tempo" / "against us all, and for a long time now")
    and a closing note in the analysis explaining the square-bracket convention. **`version` deliberately
    left at `1.0.0`** - that field is "first added", not "last edited", so the VIP badge is unaffected.
    All 24 Speeches fragments now match TLL verbatim (24/24).
- **Pro Archia** (`pro-archia`) - 62 BC:
  - **14**: past-unreal period *nisi... suasissem... numquam... obiecissem*; *pleni omnes sunt libri* tricolon;
    *imagines* = ancestral wax masks (good line for a *novus homo*).
  - **16**: the nine-verb asyndeton *haec studia adulescentiam alunt... peregrinantur, rusticantur*; *ceterae*
    agrees with an unstated *delectationes*; *animi adversionem* = older form of *animadversionem*. The easy one.
  - **24**: Alexander at Achilles's tomb + the Pompey/Theophanes nudge. Narrative, easiest Latin of the five works.
- **Pro Caelio** (`pro-caelio`) - 56 BC, delivered during the Ludi Megalenses. **8 fragments**; +5 in
  v1.7.3, order 1 · 12 · 18 · 32 · 33-34 · 37-38 · 42 · 62.
  - **1 (v1.7.3)** the exordium: ONE period, three stages (*miretur ... nec dubitet* / *cum audiat ...
    non improbet, requirat* / *cum audiat ... non reprehendat, putet, existimet*), seven present
    subjunctives off a single *si*. **The hardest Latin in the speech** - included on purpose to widen
    the difficulty range of the work. Closes on *quibus otiosis ne in communi quidem otio liceat esse*.
    `[Atratini]` is an editorial supplement, kept and explained. Atratinus was 17; his father was the
    man Caelius had prosecuted twice (*quem ipse in iudicium et vocet et vocarit*).
  - **12 (v1.7.3)** Catiline: *permulta maximarum non expressa signa, sed adumbrata [lineamenta]
    virtutum* - sculpture metaphor (*exprimere* full relief / *adumbrare* outline), with *maximarum ...
    virtutum* wrapped round *signa*; then four antithetical pairs, verb first in each half.
    **Cross-ref: In Catilinam I-IV, 32 excerpts.** **EXTENDED to the end of the
    section in a v1.7.3 follow-up**, after the user checked the speech against **Poesia Latina**
    and confirmed the reading. It now closes on *Neque ego umquam fuisse tale monstrum ...
    cupiditatibusque conflatum*, with *conflatum* - a smith melting metals into one mass - running the
    craft metaphor to the last syllable. TLL's *ex contrarus* is **emended to *ex contrariis*** via the
    new `emend` field, **the only emended word in the whole bank**, and both analyses explain it.
  - **18 (v1.7.3)** **THE PALATINA MEDEA - requested by the user (25/08/2026).** Cicero disposes of the
    charge cheaply (*non magno*, father's approval, distance from the forum) and then quotes **Ennius's
    *Medea Exul***: *Utinam ne in nemore Pelio--*, broken off mid-line because the jury could finish it
    (Crassus had used the same tag minutes earlier about King Ptolemy), then *Medea animo aegra, amore
    saevo saucia*, and lands *hanc Palatinam Medeam*. **Cross-ref: Ennius, Archaic era.** Clodia is
    never named. The victory *mihi quidem molestam, sibi tamen gloriosam* = Caelius's conviction of
    C. Antonius Hybrida (59), Cicero's ex-colleague, whom Cicero had defended.
  - **37-38 (v1.7.3)** the two comic fathers, *prosopopoeia* used twice in a row for opposite
    characters. Harsh father = **Caecilius Statius**, quoted three times, no comedy named; mild father =
    Micio from **Terence's *Adelphoe***, *fores ecfregit, restituentur; discidit vestem, resarcietur*.
    **Cross-refs: Caecilius (8 excerpts) AND Adelphoe (5).** Archaic forms: *Egon* (= *ego* + *-ne*),
    *relicuom*, *dide*, *disice*, *nosti*. *Versura* = borrowing at interest to clear an earlier debt.
    *Cuius frater germanus...* raises the Clodius rumour inside a sentence denying that gossip proves
    anything. **This fragment is why `tools/strip.js` was fixed** - see the pipeline note below.
  - **62 (v1.7.3)** **THE QUADRANTARIA JOKE - requested by the user (25/08/2026).** The prosecutor's
    story reported at length in his own words, then demolished physically: *calceati et vestiti*, men in
    togas with nowhere to hide in a bathhouse. Closes on *quadrantaria illa permutatione* (ablative of
    means): a *quadrans* was the bath entry fee, and Quintilian records that **Caelius** coined
    *quadrantaria Clytaemnestra* for Clodia. Cicero uses the coin, never the nickname. *Mulier ingeniosa*
    is Cicero's sarcasm planted inside the prosecutor's reported sentence; *comprenderent* is syncopated.
  - v1.7.0 base: **32** the *fratre volui dicere* slip + *amicam omnium potius quam cuiusquam inimicam*;
    **33-34** Appius Claudius Caecus (*minimum enim dolorem capiet, qui istam non videbit*; closes on
    *pacem Pyrrhi / aquam adduxi / viam munivi*); **42** *detur aliquid aetati* + the list of limits.
    **All three re-checked clause by clause in v1.7.3 and needed no corrections.** **§36 stays
    excluded (explicit).**
- **Pro Milone** (`pro-milone`) - 52 BC. **8 fragments**; +5 in v1.6.7, order 1-2 · 10-11 · 28-29 · 32 ·
  57 · 72 · 84 · 104-105.
  - **28-29 (v1.6.7)** the *narratio*: the two journeys contrasted by inventory (carriage/cloak/wife/
    *magno et impedito et muliebri ac delicato* retinue vs *expeditus* on horseback), then the ambush in
    historic presents, then the concession that the slaves did it, insulated by *nec imperante nec
    sciente nec praesente domino*. Extract starts at *Milo autem cum in senatu fuisset* (skips §27).
    Analysis flags that **Asconius tells it differently**.
  - **32 (v1.6.7)** *illud Cassianum 'cui bono fuerit'* (L. Cassius Longinus Ravilla) + the
    pre-emptive *etsi boni nullo emolumento impelluntur in fraudem, improbi saepe parvo*.
  - **57 (v1.6.7)** the short one (~330 chars): *Occideritne? occidit. Iure an iniuria?* closing on
    *facti enim in eculeo quaestio est, iuris in iudicio*; note on slave evidence under torture.
  - **72 (v1.6.7)** the hypothetical boast *Occidi, occidi* (kept counterfactual by *mentiri*);
    Maelius + Gracchus dismissed as lesser cases. **Ends at the first *eum qui* item (Bona Dea)** -
    the catalogue runs on through 73-74, and **§73's incest allegation is deliberately excluded**
    (same policy as Phil. II.44 and Cat. II.8).
  - **84 (v1.6.7)** *est, est profecto illa vis*: the you-cannot-see-your-own-mind analogy, and the
    god who *mentem iniecit* rather than striking directly.
  - v1.5.0 base:
  - **1-2**: exordium in the armed forum; *ne non timere quidem sine aliquo timore possimus*; Pompey flattery.
    Description carries the Massilia red-mullet joke.
  - **10-11**: *non scripta, sed nata lex*, the two triads (*didicimus/accepimus/legimus* vs
    *adripuimus/hausimus/expressimus*), *non docti sed facti, non instituti sed imbuti*, *silent enim leges inter arma*.
  - **104-105**: peroration; sermocinatio (*'Minime, minime,' inquit*), tricolon *beatam/ingratam/miseram*,
    break-off for tears, closing compliment to Pompey. Milo convicted 38-13.
- **Philippica II** (`philippica-ii`, labelIt "Seconda Filippica") - autumn 44, written and never
  delivered. **8 fragments**; +5 in v1.7.2, order 1 · 28-29 · 44 · 63 · 67 · 85-86 · 104 · 118-119.
  - **28-29 (v1.7.2)** the complicity charge answered by widening it: Brutus naming Cicero re-read as a
    compliment (*aemulum mearum laudium*), then *omnes boni, quantum in ipsis fuit, Caesarem occiderunt;
    aliis consilium, aliis animus, aliis occasio defuit, voluntas nemini* - the verb written once, with
    the third member, understood in the other three. Analysis notes *vide ne* as polite suggestion and
    TLL's *laudium* for *laudum*.
  - **44 (v1.7.2)** **RESTORED at the user's instruction 24/08/2026**, reversing the v1.5.0 exclusion.
    The four-garment attack: *praetexta* (bankrupt as a boy) -> *virilis* -> *muliebris* (the prostitute's
    and adulteress's dress) -> *stola* (Curio imagined giving it). Legal core = *lex Roscia theatralis*
    (67 BC), fourteen rows for the equestrians, a separate place for bankrupts, no exception for honest
    failure. Closes on *collocare in matrimonio*, the formula for a father giving a daughter away.
    **STOPS AT THE END OF 44 and deliberately does not run into 45**, which drops the technique and says
    it outright - the user was shown what 45 contains and confirmed the cut (24/08). No act is described
    anywhere in 44; the whole thing runs on implication.
  - **67 (v1.7.2)** *Quae Charybdis tam vorax?*, abandoned for the Ocean within a line. The Pompey
    auction inventory: *nihil clausum, nihil obsignatum, nihil scriptum*, then imperfects and impersonal
    passives, ending on *conchyliata Cn. Pompei peristromata* over slaves' bunks + potential *videres*.
    Vocab: *peristroma* (Greek loan), *medius fidius*; TLL's *urbis*/*aedis* for *urbes*/*aedes*.
  - **85-86 (v1.7.2)** the Lupercalia. Historic presents *escendis/accedis/ostendis*, the two-word
    verbless *Gemitus toto foro*, the repeated-action imperfects *inponebas* / *reiciebat* framed by
    *cum plangore populi* / *cum plausu*, and the closing question that justifies the assassination.
    Links back to 44 via *qui ita a puero vixeras*. *Paterere* = *patereris*; *contionatus* < *contio*.
  - **104 (v1.7.2)** Varro's villa at Casinum (**cross-ref: Varro's own entry, 11 excerpts**).
    *Hasta Caesaris* (the auction spear, a procedure) against *confidentia et temeritas tua* (none), with
    the swords in the room holding the difference. *Ab hora tertia bibebatur, ludebatur, vomebatur* -
    three impersonal passives, no subject named. Closes on two genitives sharing one noun,
    *studiorum ... non libidinum deversorium*. The unidentified verse *quam dispari domino*.
    **Source note:** TLL marks a chapter division (`[XLI]`) mid-section; dropped via a `fix`, since the
    app cites by section for every speech except the In Pisonem.
  - v1.5.0 base:
  - **1**: *Quonam meo fato*; praeteritio; *audacior quam Catilina, furiosior quam Clodius*.
  - **63**: Antony vomiting on the tribunal; triple contemptuous *iste*; ironic exit *veniamus ad splendidiora*.
    (Originally chosen instead of §44, which is now also in the app.)
  - **118-119**: *Defendi rem publicam adulescens, non deseram senex*; the childbirth metaphor *pariat, quod iam
    diu parturit*; the two closing wishes. **Source note (v1.7.2):** TLL prints *quanto verius non negabo
    seni* where the sense requires *nunc* (most editions read *nunc negabo*). Latin kept verbatim, the
    translation follows the needed reading, and the analysis now explains the difference.
- **Philippica XIV** (`philippica-xiv`, labelIt "Quattordicesima Filippica") - April 43, the last speech
  Cicero published. **7 fragments**; +4 in v1.7.2, order 1-2 · 6 · 10 · 12 · 23 · 27 · 31-32.
  - **6 (v1.7.2)** *Imbuti gladii sunt ... vel madefacti potius* - the self-correction is the speech in
    miniature. Then the verbless dilemma *si hostium ... nefarium scelus, si civium* (second *si* thrown
    to the end). *Quousque* **quotes the opening of the First Catilinarian**, which the app also carries.
    Closes on the *mucrones* hesitating mid-thrust. *Dubitantis* = TLL's *dubitantes*. **Starts
    mid-section**, at *Imbuti*, skipping the transitional first sentence (standard practice here - 11
    other fragments do the same).
  - **10 (v1.7.2)** the two days Rome believed Antony had won: six *quis* clauses on a single verb,
    narrowing from children and wife to the *lar familiaris*. *Metator* + *decempeda* (Decidius Saxa had
    already surveyed the city for distribution). Closes on the understatement that calls *hostis* a
    *vulgare* word and invites a heavier one.
  - **23 (v1.7.2)** the argumentative spine: four precedents (Sulla, the Octavian war, Cinna, Pharsalus),
    each ending on a missing *supplicatio*. **Trap: *bellum Octavianum* is Gnaeus Octavius, cos. 87 BC,
    NOT Octavian** - flagged in the analysis. *Quos voluit, expulit, quos potuit, occidit*. Ends on the
    remarkable admission that Rome would have survived a Pompeian victory. **Source note:** TLL prints
    *supplicatio [Cinnae} nulla victori*, square bracket closed with a curly brace; reproduced exactly
    and explained.
  - **27 (v1.7.2)** Hirtius carrying the eagle of the Fourth (**cross-ref: Hirtius's own entry**).
    Forty-word hyperbaton between *hostes nefarios* and *imminentes*, with the threatened list climbing
    from the temple they are sitting in outward; then *prostravit, fudit, occidit*. The seventh-legion
    clause is **easy to misread** - it says the battle proved the Senate's name dear to Caesar's
    veterans, not that the veterans were taught a lesson. Ends on *O solem ipsum beatissimum*.
  - v1.7.0 base: **1-2** saga/toga and *confectio ... D. Bruti salus*; **12** *hostium dico; ita, inquam,
    hostium*; **31-32** the monument to the Martian legion, *O fortunata mors*, *brevis a natura vita ...
    memoria sempiterna*.
- **Philippica I** (`philippica-i`, labelIt "Prima Filippica") - 2 Sept 44. **7 fragments**; +4 in
  v1.7.1, order 1-2 · 7 · 11-12 · 18 · 26 · 33-34 · 38.
  - **7 (v1.7.1)** the voyage: Brundisium avoided, Syracuse *Kalendis Sextilibus*, Leucopetra, blown
    back by the *auster*. **Deliberately the easy one** - `cum` + pluperfect subjunctive throughout,
    almost no rhetoric. Analysis notes Sextilis = August (renamed 8 BC) and that TLL prints *afferet*,
    a future indicative where the fear clause wants *adferret*.
  - **11-12 (v1.7.1)** *Hannibal, credo, erat ad portas*: three questions of rising absurdity, then
    Appius Claudius Caecus carried in blind and old (**cross-ref: the Pro Caelio 33-34 prosopopoeia**),
    then Antony's threat *cum fabris se domum meam venturum esse*. Analysis glosses *supplicatio* and
    the *pignus*/fine as the Senate's real means of compulsion, and the Palatine house rebuilt at
    public expense after the exile (*publice ... publicis operis*).
  - **18 (v1.7.1)** the *acta Caesaris* defined by induction: *Quaere acta Gracchi; leges Semproniae
    proferentur. Quaere Sullae; Corneliae* (verb elided in the second), Pompey answered with *nempe*.
    The *chirographa* trap. Tense ladder *si quaereres ... responderet ... si dedisset ... non duceret*.
  - **26 (v1.7.1)** the bronze tablet: *CONSULES POPULUM IURE ROGAVERUNT ... POPULUSQUE IURE SCIVIT*
    broken by *Qui populus? Quo iure?*, with *hocine* (= *hoc* + *-ne*) wedged into the quotation;
    closes on the asyndeton *demonstro vitia; tollite: denuntio vim, arma; removete*. **Title is
    "By what right?"** so it matches the *iure* echo the English now keeps.
  - v1.7.0 base: **1-2** the Tellus amnesty (Athenian Greek word) + the imperfects for the Antony who
    still behaved; **33-34** *libertate esse parem ceteris, principem dignitate* + *oderint dum metuant*
    (**cross-ref: the Accius Atreus fragment in the Archaic era**); **38** *mihi fere satis est*.
- **Philippica IV** (`philippica-iv`, labelIt "Quarta Filippica") - 20 Dec 44, a *contio*, only 16
  sections. **5 fragments**; +2 in v1.7.1, order 1-2 · 5 · 8 · 12 · 15.
  - **5 (v1.7.1)** the *legio Martia* judging Antony *hostis* by its own decree before the Senate did,
    and drawing its name *divinitus* from Mars, father of Romulus (**cross-ref forward: Philippica
    XIV.31-32**, the monument to its dead at Forum Gallorum). Gerundive inside indirect statement,
    *arbitratur ... honores exquirendos [esse]*.
  - **12 (v1.7.1)** the close: *immani taetraque belua ... in foveam incidit, obruatur* (jussive), the
    tricolon *tenetur, premitur, urguetur*, the bracketed `[iam]`, and *agitur enim, non qua condicione
    victuri, sed victurine simus an cum supplicio ignominiaque perituri*. **Analysis flags two traps**:
    *nullius supplicii crudelitas erit recusanda* (gerundive of obligation under a negative) and
    *victuri* from *vivo*, not *vinco* - the pairing with *perituri* settles it.
  - v1.7.0 base: **1-2** *verbo* vs *re* + Octavian's private army; **8** the chiasmus (**shortest
    fragment in the app, 250 chars**); **15** *scelere par, industria inferior*.

### ROADMAP (saved on the user's instruction, 2026-08-22)

The Catilinarians are done (32). The rest of the Speeches group gets built out in small patch
releases, same rules as the v1.6.x batches: 3-5 excerpts per release, self-proofread, tagged with the
release version, pause for review after each.

| Release | Content | Target |
|---|---|---|
| ~~v1.6.6~~ DONE | **Pro Archia +5** (1, 18, 25, 28, 32) | 3 -> **8** |
| ~~v1.6.7~~ DONE | **Pro Milone +5** (28-29, 32, 57, 72, 84) | 3 -> **8** |
| ~~v1.7.0~~ DONE | **Pro Caelio (3) + In Pisonem (3) + Philippics I, IV, XIV (3 each)** = +15 | 5 new works |
| ~~v1.7.1~~ DONE | **Philippica I +4** (7, 11-12, 18, 26) + **Philippica IV +2** (5, 12) = +6 | 3 -> **7** / 3 -> **5** |
| ~~v1.7.2~~ DONE | **Philippica II +5** (28-29, **44**, 67, 85-86, 104) + **Philippica XIV +4** (6, 10, 23, 27) = +9 | 3 -> **8** / 3 -> **7**; **PHILIPPICS FINISHED** |
| ~~v1.7.3~~ DONE | **Pro Caelio +5** (1, 12, **18 Medea**, 37-38, **62 quadrantaria**); **follow-up the same evening** extended 12 to the end of the section and emended *ex contrarus* -> *ex contrariis* (kept as 1.7.3 at the user's request, NOT a separate version) | 3 -> **8** |
| ~~v1.7.4~~ DONE | **In Pisonem +5** (VI, XI, XIX, XXVI, XLI); `apply_batch.js` taught to sort Roman-numeral chapter citations, and hardened against a CRLF bug that silently truncated the bank | 3 -> **8** |
| ~~v1.7.5~~ DONE | **In Verrem SPLIT INTO 7 WORKS** + **II.4 +3** (4-5, 106-107, 115) and **II.5 +4** (26-27, 100, 118-119, 169-170); corrected the false sources.json note that had hidden five available texts | 3 -> **10** across 7 works |
| ~~v1.7.6~~ DONE | **the five empty Verrine works filled** (+8): Divinatio 1-2 / 40-43, Actio Prima ch. I / ch. XIV, II.1 53-54 / 104-105, II.2 2-3, II.3 47 | 18 across 7 works |
| ~~v1.7.7~~ DONE | **the five thinner parts to 3 each** (+7): Divinatio 19-20, Actio Prima ch. XI, II.1 46-47, II.2 86 / 192, II.3 120 / 207. **THE VERRINES ARE CLOSED** | **25 across 7 works (5x5)** |
| ~~**v1.8.0**~~ DONE | **THE LETTERS, +15**: Ad Atticum 1 -> 5, and three new works - Ad Familiares 5, Ad Quintum fratrem 3, Ad Brutum 3. Verified `ad-atticum` for the first time and fixed the launch-era Att. I.16 | **16 across 4 works** |
| ~~**v1.8.1**~~ DONE | **THE SHORT PAIR**: Ad Quintum fratrem +2 (III.1, III.5) and Ad Brutum +2 (I.9, I.15), plus Fam. XVI.8 by Quintus. Fixed two silent cache faults (UTF-16 pages, HTML entities) | 3 -> **5** each |
| ~~**v1.8.2**~~ DONE | **THE LARGE PAIR, the user chose 8**: Ad Atticum +3 (IV.1, VII.7, XII.14) and Ad Familiares +2 (V.2, V.15). `cicero/att4` fetched to close the 60-49 BC hole. **THE LETTERS ARE FINISHED** | **26 across 4 works** |
| **THEN** | Cicero's **Philosophical works** and **Rhetorical works** groups (see "Still to build"), then **Caesar, Hirtius, Lucretius, Sallust, Catullus** | |

**LETTERS EXTENSION PLAN, saved 27/08/2026 on the user's instruction.** The Letters get deepened
*before* the philosophical and rhetorical groups. Final shape: **ad Quintum 5, ad Brutum 5, Atticum 7-8,
Familiares 7-8** = 24 to 26 across the four works. Candidates already scouted in the cache, none of them
used yet:
- ~~**Ad Atticum**~~ **DONE at 8 in v1.8.2** (IV.1, VII.7, XII.14 used). If ever deepened again:
  `att1` I.1 (the canvass: *Petitionis nostrae ... ratio est*, and the list of rivals), I.12/I.13 (the
  Bona Dea affair breaking); `att4` IV.3 (Clodius' gangs) or IV.10 (*Ego hic pascor bibliotheca
  Fausti*, short and charming); `att7` VII.3; `att12` 12.13 or 12.16 (more of the Astura sequence).
- ~~**Ad Familiares**~~ **DONE at 8 in v1.8.2** (V.2 and V.15 used). If ever deepened again:
  `fam5` V.13 (Lucceius' own letter of consolation, which V.15 answers), `fam14` XIV.1 or XIV.2 (more
  exile letters to Terentia), XIV.7 (the crossing to Greece in 49), `fam16` XVI.5 or XVI.9 (more Tiro). **`fam16` VIII is now USED, not avoided** - its mojibake
  Greek was decoded and emended in v1.8.1. Books beyond 5/14/16 would need a new fetch.
- ~~**Ad Quintum fratrem**~~ **DONE at 5 in v1.8.1** (III.1 and III.5 used). If it is ever deepened
  again: `fratrem1` I.1 elsewhere (the *cohors* and the governor's staff; the Greeks passage at
  section 7, *de caelo divinum hominem esse in provinciam delapsum*), I.2, I.4 (the last exile letter);
  `fratrem2` II.10 onwards; `fratrem3` III.1 sections 17-25 (Caesar writing from Britain, and the
  *embolium* on Piso and Gabinius - **cross-ref In Pisonem**).
- ~~**Ad Brutum**~~ **DONE at 5 in v1.8.1** (I.9 and I.15 used). If it is ever deepened again:
  `adbrutum1` I.12, I.18 (the last letter, and Servilia); `adbrutum2` (5 letters, **still entirely
  unused**, notably II.5, Cicero's fullest statement of his war policy). **Still avoid I.16 and I.17**,
  the two whose authenticity is most disputed. Letter I's `&ocirc;` is no longer a reason to avoid it:
  entities are decoded since v1.8.1.


**ROADMAP SHIFTED BY ONE, 2026-08-24 (user's instruction).** Deepening all four Philippics to the
sizes the user set - I and XIV to 7, II to 8, IV (the shortest) to 5 - is +15, so it was split into
two releases instead of one, and everything downstream moved down a slot. **Philippica II.44 goes
back in at the user's explicit instruction**, reversing the v1.5.0 exclusion; the excerpt stops at
the end of 44 and does not run into the far more graphic 45.

**v1.7.1 passages, for the record.** Philippica I (`phil1`): **7** the voyage (Syracuse, Leucopetra,
the *auster*) - the deliberately easy one; **11-12** *Hannibal, credo, erat ad portas* + Appius
Claudius Caecus + *cum fabris se domum meam venturum esse*; **18** *Quaere acta Gracchi; leges
Semproniae proferentur* + the *chirographa*; **26** the bronze-tablet formula broken by *Qui populus?
Quo iure?*. Philippica IV (`phil4`): **5** the *legio Martia* and its name from Mars; **12** the
*belua* in the *fovea* and *victurine simus an ... perituri*.

**v1.7.2 passages, for the record.** Philippica II (`phil2`): **28-29** the complicity charge widened,
*voluntas nemini*; **44** the four garments (**restored, see the work entry above**); **67** Charybdis and
the Pompey auction; **85-86** the Lupercalia diadem; **104** Varro's villa. Philippica XIV (`phil14`):
**6** *imbuti ... vel madefacti potius* + *Quousque*; **10** the six *quis* clauses; **23** no
*supplicatio* for a civil war; **27** Hirtius and the eagle. **THE PHILIPPICS ARE FINISHED**: I 7, II 8,
IV 5, XIV 7 = 27.

**v1.7.3 passages, for the record.** Pro Caelio (`cael`): **1** the exordium, one period, the imagined
foreigner (**hardest Latin in the speech**); **12** Catiline *non expressa signa, sed adumbrata
[lineamenta]* (**cross-ref: the Catilinarians**); **18** **the Palatina Medea, requested by the user** -
Cicero quotes Ennius's *Medea Exul* (*Utinam ne in nemore Pelio--*) and lands *hanc Palatinam Medeam*
(**cross-ref: Ennius, Archaic era**); **37-38** the two comic fathers, Caecilius harsh and Terence's
Micio mild (**cross-ref: Caecilius Statius AND Terence's Adelphoe**); **62** **the quadrantaria joke,
requested by the user** - *calceati et vestiti* and *quadrantaria illa permutatione*.
**§12 WAS TRIMMED one sentence early and then EXTENDED the same evening** once the user confirmed the
reading against Poesia Latina; TLL's *ex contrarus* is now emended to *ex contrariis*. Editorial
brackets kept and explained: `[Atratini]` (1), `[lineamenta]` (12).

**`emend`, NEW IN THE v1.7.3 FOLLOW-UP.** A fragment may carry `emend: [[sourceReading, appReading], ...]` when the
source has a plain error and the app prints the correction. `apply_batch.js` applies it to the
extracted Latin and records it on the fragment; **`verify.js` puts the source's own reading back before
comparing**, so every other character is still proved verbatim, and a stale emendation fails hard
(deliberately tested: it printed `FAIL ... stale emendation` and `1 mismatched`). Successes print as
`OK (citation) (1 emended)`. Distinct from `fix`, which only reconciles source STYLE that `normalise()`
already handles and is not recorded anywhere. **Policy unchanged: trim past a source typo rather than
mend it, UNLESS the correct reading has been confirmed against another edition** - as the user did here
against Poesia Latina. **POLICY WIDENED IN v1.7.7**: `emend` now covers **plain errors of any kind**
confirmed against another edition, not only non-words - a manifest punctuation defect qualifies
(*navem. suam*, Verr. II.1.46). It still **never** covers variant readings or classical orthography.
**And trimming remains the first resort**: where a passage carries several defects, drop it and pick
another. Rejected this way in v1.7.7: **Verr. II.2.32** (*practor*, *civirate*, *civi* - three in one
section), **II.2.33** (*ldque* for *Idque*), and the tail of **II.3.120** (`++...++`, `§jjl`).
**Three emended fragments in the bank:** `(Pro Caelio 12)`, `(In Verrem II.1.104-105)`,
`(In Verrem II.1.46-47)`.

**THIRD SOURCE, PROOFREADING ONLY (user's instruction, 25/08/2026): Poesia Latina**,
`http://www.poesialatina.it/index.htm`; Cicero lives at `_ns/ProsaLat/Cic/<work>.html`
(`OrProCael.html`, `OrInPison.html`, ...). **Not** a source for the app's Latin - that stays The Latin
Library, because `verify.js` needs a single text to check against. Consult it **only when a typo is
suspected** on TLL or Splash Latino. **It prints classical orthography** - consonantal *v* written *u*
(*uidetur*, *uitia*, *uigebant*, *diuersisque*), and *inl-*/*inr-* for *ill-*/*irr-* - which is an
editorial convention and **NOT a typo**; never emend on those grounds. It also carries genuine variants
(*Pro Caelio* 12 has *diversisque **atque** inter se pugnantibus* where TLL has *et*), which are also
not typos. Only plain non-words qualify.

### Letters (`letters`) - **4 works, 26 fragments** (COMPLETE at v1.8.2; 16 at v1.8.0, 21 at v1.8.1). Order is by manuscript collection:
Ad Atticum, Ad Familiares, Ad Quintum fratrem, Ad Brutum. **Flat, NOT nested** - four buttons does not
need the third chooser level the Speeches got in v1.7.8. **Cited by BOOK and letter** ("Ad Familiares
XIV.20"), never by section, because The Latin Library prints these collections without section numbers
in most books; where a book does have them (Att. VII, and the `1.`-style markers in ad Quintum and ad
Brutum) they appear as `[n]` inside the Latin instead. `apply_batch.js` was taught the matching sort
key in this release (book * 100000 + letter * 10, +1 for a doublet like **I.3a**).

**Header styles differ per book and mean nothing to the pipeline** (extract.js works on start/end text):
`att1` prints `I.XVI (16)`, `att7` prints `[XI]`, `att12` prints `12.15`, the Familiares books print
`XX. Scr. ...` + a capitalised salutation, ad Brutum prints `[IIIa] Scr. ...`.

- **Epistulae ad Atticum** (`ad-atticum`, labelIt "Lettere ad Attico" - **added in v1.8.0, it had none**)
  - **5 fragments**, sources `cicero/att1`, `att7`, `att12`.
  - **I.2** (v1.8.0) the son born + *hoc tempore Catilinam, competitorem nostrum, defendere cogitamus*
    and *Iudices habemus, quos volumus*. **Cross-ref: In Catilinam.**
  - **I.16** (v1.0.0, launch) the bought jury. **First verified in v1.8.0** - see the note below.
  - **I.18** (v1.8.0) the whole letter opening, *fucosae amicitiae* / *splendore forensi* vs *fructum
    domesticum*, and *mellito Cicerone* (the four-year-old son of I.2). **THREE DECLARED EMENDATIONS**
    (v1.8.0 follow-up): *uam* -> *quam*, *que* -> *quae*, and `destitutus. ut` -> `destitutus, ut`
    (the *ita ... ut* consecutive needs a comma). **No cut at all** - it used to start at *Tu autem* and
    skip the famous sentence.
  - **VII.11** (v1.8.0) sections 1 + 3, *an de Hannibale loquimur?* and the Pompey dialogue. Keeps one
    transliterated Greek word, *aporo*; **TLL transliterates the Greek of the Atticus letters** rather
    than printing it, which is why it reads like a Latin verb.
  - **XII.15** (v1.8.0) the whole letter from Astura, ~370 chars. Book XII is printed with lowercase
    sentence openings - the edition's convention, not a defect.
- **Epistulae ad Familiares** (`ad-familiares`, labelIt "Lettere ai familiari") - **NEW WORK, 5**,
  sources `cicero/fam5`, `fam14`, `fam16`.
  - **V.7** the reply to Pompey; opens on **S. T. E. Q. V. B. E.** = *si tu exercitusque valetis, bene
    est*. Ends on the Africanus/Laelius comparison. **Cross-ref: De Amicitia.**
  - **V.12** to Lucceius, *epistula enim non erubescit*. **EMENDED**, *quani* -> *quam* (v1.8.0
    follow-up); the trim had been costing *neque tamen ignoro, quam impudenter faciam*.
  - **XIV.4** exile, to Terentia. **XIV.20** the four-line bathtub note, the **shortest complete text
    in the app** (~270 chars); its two `--` are the source's own (from `&#151;`). The two are
    deliberately in the same work and cross-reference each other.
  - **XVI.1** to Tiro at Patrae. Double-l spellings *paullo*/*paullum* are the source's convention.
- **Epistulae ad Quintum fratrem** (`ad-quintum`, labelIt "Lettere al fratello Quinto") - **NEW WORK, 3**,
  sources `cicero/fratrem1`, **`fratrem2` (fetched in v1.8.0 specifically for the Lucretius letter)**,
  `fratrem3`.
  - **I.1** sections 23 + 24 continuous, the Cyropaedia and *imperium ita datum est ut redderent*.
    **EMENDED**, *antiqissimum* -> *antiquissimum* (v1.8.0 follow-up), which recovers the sentence
    stating the principle: *ut ii, qui erunt in eorum imperio, sint quam beatissimi*. A `fix` turns the
    source's own ` 24. ` marker into ` [24] `. Still avoided elsewhere in this letter: *occuras* for
    *occurras* (section 4) and the inline MSS note printed mid-sentence at the *lictor* passage
    (section 13), which is a genuinely open reading and so NOT emendable.
  - **I.3** *mi frater, mi frater, mi frater* ... *effigiem spirantis mortui*.
  - **II.9** sections 1 + 3: *epistulae nostrae debent interdum alucinari* + **the Lucretius verdict**.
    **Cross-ref: Titus Lucretius Carus.**
  - Note a source slip that does NOT affect any fragment: `fratrem1` labels its second letter `III.`
    where it should be `II.`; the headers are not part of any excerpt.
- **Epistulae ad Brutum** (`ad-brutum`, labelIt "Lettere a Bruto") - **NEW WORK, 3**, sources
  `cicero/adbrutum1`, `adbrutum2`.
  - **I.3** the *puer* Octavian, with ***Vtinam* normalised to *Utinam*** and declared via `emend`
    (v1.8.0 follow-up): TLL sets this collection with a capital V for the vowel u, which is the ancient
    majuscule convention rather than an error, but it reads as a different word at first sight;
    **I.3a** Hirtius and Pansa dead (**cross-ref: Aulus Hirtius**);
    **I.14** *breves litterae tuae*. **The `Cicero` promised a longer letter in I.14 is Cicero's SON.**
  - **Deliberately avoided:** letters I.16/I.17 (Brutus' own, the most disputed for authenticity) and
    letter I, which contains the only un-decoded HTML entity in the whole cache (`&ocirc;`).
  - `adbrutum` (no digit) is a table of contents only; the letters are on `adbrutum1`/`adbrutum2`.

**ATT. I.16 WAS NEVER VERIFIED UNTIL v1.8.0.** `verify.js` silently skips a work with no `sources.json`
entry, and the Letters had none, so this launch-era fragment - typed by hand before the pipeline
existed - had never been proved against the source. Mapping it found a comma the source does not print
(*pleno foro servorum, XXV*), removed; and the accuracy pass found three translation errors:
*promisit, intercessit, dedit* is a bribe paid in stages (promised / **stood surety** / paid), not
interceding, and the *perire* / *perdere omnia* pairing was flattened in both languages. **Version kept
at 1.0.0.** `de-amicitia` is now the only Cicero work still unmapped, and its one fragment is therefore
still unchecked.

**PIPELINE FIX (v1.7.3).** `tools/strip.js` deleted `<br>` along with every other tag, and TLL sets
verse as `discidit<br>Vestem` with no surrounding space - so verse lines were being welded into one
word. It now turns `<br>` into a newline first. All 25 pages re-fetched with `--force`, whole bank
re-verified at **0 mismatched**. The artefact existed in exactly one live page (`cael.txt`) and one
not-live one (`att12.txt`). **Handled in v1.8.0:** `att1.txt` has *ab aLus* for *ab aliis* (Ad Atticum I.9),
a genuine TLL typo and not a stripper artefact - no fragment goes near I.9. The letter pages turned out
to be typo-rich in general (*uam*, *que*, *quani*, *antiqissimum*, *occuras*). **In the v1.8.0 follow-up
these stopped being reasons to trim**: see the policy change below.

**v1.8.2 ADDITIONS - THE LETTERS ARE FINISHED at 26 across 4 works** (Atticum 8, Familiares 8,
ad Quintum 5, ad Brutum 5).
- **Ad Atticum IV.1** (`att4`, **fetched for this release**) - the return from exile, two pieces.
  **`cicero/att4` was added to sources.json because books I/VII/XII cover only 68-60 and 50-45 BC**, so
  the exile and the triumvirate years had no source at all. **TRIMMED, not emended**: the source prints
  *Brundinisorum* and the other texts disagree (*Brundisinorum*, *Brundisiorum*) - **a disagreement
  among witnesses is a VARIANT, and variants are cut past, never chosen between.** Also keeps *quom*
  for *cum*, an archaic spelling and not an error.
- **Ad Atticum VII.7** - *ego quos tu bonos esse dicas non intellego*, the demolition of *boni*
  class by class. One piece, clean.
- **Ad Atticum XII.14** - the lost **Consolatio** being written. One piece, prefix `[3]`. Contains a
  `--` from the source and the parenthesis *(vis enim urget)*.
- **Ad Familiares V.2** - the Metellus Celer quarrel. **Prints the S.T.E.Q.V.B.E. formula IN FULL**,
  where V.7 abbreviates it; the pair is worth pointing at. **TRIMMED before *iuiucunda***, which could
  be *iucunda* or *iniucunda* - opposite senses, so not emendable.
- **Ad Familiares V.15** - to Lucceius in 45. **Built as the deliberate answer to V.12**, same
  correspondent eleven years on; the two cross-reference each other in both analyses.

**THE RULE, SETTLED IN THE v1.8.2 FOLLOW-UP AFTER THE USER CORRECTED ME. The test is whether the
printed form is a Latin word - NOT how many sites print it.**
1. **Not a Latin word -> DEFECT -> emend and declare**, in both languages. *uam*, *que*, *quani*,
   *antiqissimum*, *ferris*, *consulibis*, *iuiucunda*, *ahenum*, *immicus*, *Brundinisorum*: all of
   these are now mended. **The number of websites reproducing a non-word is irrelevant** - two digital
   texts descended from one printed edition are not two witnesses. **I kept *immicus* because Perseus
   had it, and that was simply wrong.**
2. **Which correction?** Usually only one is possible. Where more than one is, **the context decides**
   (*iuiucunda*: the *mediocris quidam est risus consecutus* that follows rules out "not pleasing", so
   *non iniucunda*), and **internal evidence beats everything** (Att. IV.1 prints *Brundisinae*,
   *Brundisi* and *Brundisinis* within a few lines of *Brundinisorum*).
3. **A real Latin form, however odd -> KEEP and flag**: *Illias* (Arch. 24), *inplevit* (Phil. II.63),
   *quom*, *memorabilis* for *memorabiles*, *paullo*. Spelling variants and archaisms, not errors.
4. **TRIM only** where independent editions genuinely disagree and **both readings are real words**, or
   where the text is beyond restoring (Verr. II.2.32-33, the tail of II.3.120). **Exception: if the trim
   would remove an antecedent or a subject, print the damaged text with its daggers `+...+` and explain
   them** - Brut. I.15 and `+neque solum ut Solonis dictum usurpem+`.

**v1.8.1 ADDITIONS (Letters now 21 across 4 works).**
- **Ad Quintum fratrem III.1** (`fratrem3`) - the building sites at Arcanum and the Manilian property.
  Two pieces; the plainest Latin in the section and a technical-vocabulary goldmine (*tectorium*,
  *camerae*, *pavimenta*, *apodyterium*, *vaporarium*). The joke is *Diphilum Diphilo tardiorem*.
- **Ad Quintum fratrem III.5** (`fratrem3`) - the De Re Publica redesigned on Sallustius' advice.
  **THE HARDEST LATIN IN THE LETTERS**: one period, second half in oratio obliqua with five infinitives.
  **EMENDED twice**: *ferris* -> *feriis*, *consulibis* -> *consulibus*.
- **Ad Brutum I.9** (`adbrutum1`) - the consolation for Porcia. Contains the editorial supplement
  `<ita>` in angle brackets, kept as printed. Cross-ref **Att. XII.15**.
- **Ad Brutum I.15** (`adbrutum1`) - sections 3 + 4, two pieces. **TWO EDITORIAL CASES IN ONE FRAGMENT,
  worth remembering:** (1) the clause the editions print **between daggers**,
  `+neque solum ut Solonis dictum usurpem+`, is **PRINTED AS THE SOURCE PRINTS IT** and explained in the
  analysis. It was cut around at first, and that was wrong: **the cut also removed Solon's name, so the
  next sentence opened on a bare *is* with no antecedent left in the excerpt** (the user caught it, and
  the fragment was rebuilt the same day). **RULE: trim around an unrepairable reading only when the trim
  costs nothing the reader needs. If it removes an antecedent or a subject, print the damaged text with
  its daggers and say what they mean.** (2) ***immicus* for *inimicus* at the end is KEPT**, because
  Perseus prints it too, so it is a transmitted reading rather than a source typo (precedent: *Illias*,
  *inplevit*) - and so is ***ahenum* for *alienum***, in the sentence that would otherwise join sections
  3 and 4, which is why the fragment still cuts before [4]. Also *memorabilis Idus* = accusative plural,
  the older i-stem ending, NOT a misprint.
- **Ad Familiares XVI.8** (`fam16`) - **BY QUINTUS, NOT CICERO.** Book XVI keeps incoming letters, and
  this is the counterpart to XVI.1 three months later. **THE MOJIBAKE IS NOW RESOLVED** (the old note
  saying to avoid this letter is superseded): the page cannot set Greek, so both Greek phrases print as
  runs of stray Latin letters and **the Euripides line is printed TWICE**. Emended to
  ἀκίνδυνα μὲν χρονιώτερα δέ and ψῦχος δὲ λεπτῷ χρωτὶ πολεμιώτατον (once), the decoding supplied by the
  user. **The frags.js entry slices its emend anchors out of the extracted passage rather than
  hardcoding them** - retyping a run of replacement characters and control bytes by hand is exactly what
  the pipeline exists to prevent; copy that trick if another mojibake page ever comes up.
  *Q. f. tibi salutem dicit* is **genuinely ambiguous**: *Quintus filius* (the writer's son) or
  *Quintus frater*. Since Quintus is holding the pen the first is much easier, and that is what the
  translations say, with the alternative flagged in the analysis.

**TWO SILENT CACHE FAULTS FIXED IN v1.8.1 - check for these if a page ever looks wrong.**
1. **`fetch_sources.js` decoded every page as latin1.** `cicero/fratrem3` is served as **UTF-16 with a
   BOM**, so its cache file was a page of single letters separated by spaces. Nothing errored. The
   fetcher now checks for a LE or BE BOM first. **If a cached page looks like spaced-out letters, this
   is why.**
2. **`strip.js` left named HTML entities undecoded** (`&ocirc;` and `&ecirc;` fill the transliterated
   Greek of ad Quintum III and ad Brutum I). Accent entities, `&ccedil;`, `&ntilde;` and numeric
   entities are now decoded. All pages were re-fetched with `--force` and the bank re-verified.

**BENCHED CANDIDATE - Tusculanae V.64-66, ARCHIMEDES' TOMB.** Built and shipped in v1.9.1, then removed
the same day when book IV came in, so that the five excerpts cover one book each (the user's call after
asking why book V had two and book IV none). **It is not scrapped.** If the Tusculans are ever expanded
past 5, restore it first - it is the only autobiographical narrative in Cicero's philosophical works and
the sole surviving account of that grave. Everything needed:
- spec: `"tusc.5.64": ["tusc5", "ex eadem urbe humilem homunculum", "nisi ab homine Arpinate didicisset."]`
- prefix `[64] `, citation `(Tusculanae Disputationes V.64-66)`, sorts to 500640 (after V.61-62).
- **emend `[['lnmissi cum falcibus', 'Inmissi cum falcibus']]`** - a capital I scanned as lowercase l.
- The full prose (title, both descriptions, both translations, both analyses) is in the v1.9.1 commit,
  `git show d25a2f7 -- js/fragments.js`, and in the scratchpad batch file for that release.
- Content: *humilem homunculum a pulvere et radio*, the sphere and cylinder on the column, the work
  party with sickles, and the closing *nisi ab homine Arpinate didicisset*.

**DE NATURA DEORUM (3) AND DE DIVINATIONE (3) - v1.9.2, 2026-08-30.** Two works created together by
`create_works.js`; both were already in `PHIL_ORDER` and in `sources.json`, so nothing structural was
needed. Shape settled BEFORE any passage was picked, which is the v1.9.1 lesson: **ND takes one excerpt
per book** (so the Epicurean, the Stoic and the Academic each get their own voice) and **De Div takes
1 + 2** (Quintus's case, then two from Cicero's demolition).
- spec entries, all verified verbatim:
  - `"nd.1.18": ["nd1", "Tum Velleius fidenter sane", "pariendosque sensus?"]`, prefix `[18] `
  - `"nd.2.95": ["nd2", "Praeclare ergo Aristoteles", "deorum esse arbitrarentur.'"]`, prefix `[95] `
  - `"nd.3.5a"` + `"nd.3.6b"` joined by `" [...] [6] "`, prefix `[5] ` - a real trim, the middle of
    section 5 (Laelius, Romulus and Numa) is dropped
  - `"div.1.86": ["divinatione1", "Cur fiat quidque, quaeris.", "et a patribus accepimus."]`
  - `"div.2.52": ["divinatione2", "Quota enim quaeque res evenit", "aut nullos habuerint exitus aut contrarios?"]`
  - `"div.2.148": ["divinatione2", "Explodatur igitur haec quoque somniorum divinatio", "ordoque rerum caelestium cogit confiteri."]`

**THE SOURCE MARKS THE TWO WORKS DIFFERENTLY, AND ONE OF THEM IS A TRAP.** `nd1`-`nd3` print `[n]`, which
`normalise()` strips, so an ND fragment may span two sections - I.18-19 and III.5-6 both do.
`divinatione1`-`divinatione2` print **a roman chapter numeral and then a BARE arabic section number**
(`XXIV  Vetus autem illud...`, ` 52 Quota enim...`), exactly like `tusc1` in v1.9.1, and `normalise()`
cannot strip either. **A De Divinatione fragment must therefore stay inside one printed section run.**
Note that `[...]` is NOT a way round this: `verify.js` splits on `[...]` and would accept the join, but
`[...]` means text was cut, and a section number is not text - using it to paper over a numeral would
lie to the reader. Do not extend `normalise()` to eat bare digits either; it would strip real numbers
out of the Latin.

**KEPT AND FLAGGED, NOT EMENDED (no emendations at all in this release).**
- *rutundum* for *rotundum* (ND I.18) - a genuine older spelling.
- *quibus abundant i, qui beati putantur* (ND II.95) - ***i* is the old nominative plural of *is***
  (beside *ii*, *ei*, *iei*). It looks like a dropped character and is not one. Flagged in the analysis.
- `" Ain tu?"` (Div. II.52) - The Latin Library sets a space after the opening quotation mark;
  `normalise()` already cancels that, and the app prints it as the source has it.
- `inlustribus`, `inmutabiles`, `inmortalium`, `adliciat`, `adtrahat` - unassimilated spellings, real.

**TWO CANDIDATES CUT BACK BY THE BARE-NUMERAL RULE, worth restoring if De Divinatione ever grows.**
Neither can be joined to its neighbour, so each would have to stand alone as its own fragment:
- **Div. I.85** - the run of *Quid enim habet haruspex, cur...? Quid augur, cur...? Quid astrologus,
  cur...?*, the objection that I.86 answers. Superb anaphora and a wall of indirect questions; it was
  dropped only because I.86 (the magnet) is the better single section. Start
  `"Nec vero quicquam aliud adfertur"`, end `"Priamus sapiens hoc idem facere non queat?"`.
- **Div. II.51** - Cato the Elder, *mirari se aiebat, quod non rideret haruspex, haruspicem cum vidisset*.
  The whole of section 51 is that one sentence, about 18 words, which is thin for a fragment on its own;
  it is quoted inside the II.52 analysis instead, with the cross-link to Cato's own entry.

**CROSS-LINKS BUILT INTO THIS BATCH** (the two works cite each other, which is unusual and worth using):
Div. II.148 names *de natura deorum* in its own text; the *superstitio*/*religio* etymology it depends on
is at **ND II.72**; Cotta at **ND III.6** refuses the appeal to the ancestors that Quintus leans on at
**Div. I.86**. Outside Cicero: **Lucretius** DRN II.1023-1039 runs Aristotle's sky experiment and reaches
the opposite conclusion (ND II.95) and DRN VI on the magnet (Div. I.86); **Caesar** and **Cato the Elder**
both appear in Div. II.52; **Tusculanae III.24** is the parallel for Cicero coining Latin philosophical
vocabulary inside a parenthesis (ND I.18, *Pronoeam, quam Latine licet Providentiam dicere*).

# CAESAR AND HIRTIUS

**THE CORPUS CAESARIANUM - structural release v1.11.0, 01/09/2026.** Scaffolding for a 109-excerpt
campaign (target 115 across four works: DBG 40, DBC 30, DBG VIII 20, Bellum Alexandrinum 25). The plan
lives in `~/.claude/plans/let-s-continue-with-caesar-s-snoopy-peacock.md`.

**THE SOURCE PAGES ARE THE FRIENDLIEST THIS PROJECT HAS MET.** All twelve print **bracketed chapter
numbers `[n]` and nothing else**. Spans are free; **no marker `fix` is ever needed**; chapters run
1..N with no gaps; **no mojibake anywhere**.

| Page | Slug | Chapters |
|---|---|---|
| DBG I-VII | `caesar/gallic/gall1` .. `gall7` | 54, 35, 29, 38, 58, 44, 90 |
| DBG VIII (Hirtius) | `caesar/gallic/gall8` | 55 |
| DBC I-III | `caesar/civil/bc1` .. `bc3` | 87, 44, 112 |
| Bellum Alexandrinum | `caesar/incerti/alex` | 78 |

**A PLANNING ASSUMPTION THAT WAS FALSE, recorded so nobody re-derives it.** Reconnaissance reported
bare-digit subsections inside each chapter (`[13] 1 In omni Gallia ... 2 Plerique ...`) on `gall6` and
`gall8`. **There are none.** The raw HTML reads `[<a name="13">13</a>]  In omni Gallia eorum hominum,`
and a scan of all twelve pages finds zero. Two `normalise()` rules and an `apply_batch` flag were
planned for this and **were not needed**. **Do not add a bare-digit rule to `normalise()`** - nothing
in this corpus requires it, and it would be a real loosening of the verifier for no gain.

**CRUCES.** `+...+` daggers mark readings no editor can restore. **`alex` has 13**, `gall8` 2, `gall7`
1. Policy is the README's Ad Brutum I.15 one: **print them and explain them**, do not silently adopt a
conjecture. `(Bellum Alexandrinum 1)` does this and its note can be copied. When picking BA passages,
either avoid the daggered stretches or budget an explanation.

**TOOLING CHANGED IN THIS RELEASE.**
- **`apply_batch.js` and `create_works.js` take `--author=<slug>`**, defaulting to Cicero so every
  older invocation is unaffected. Before this they were hardcoded to Cicero and **could not touch
  Caesar or Hirtius at all**.
- **`reorder_works.js` is still Cicero-only** (`GROUP_ORDER` plus four Cicero ORDER lists). **Do not
  run it for Caesar or Hirtius** - it throws `unknown group`. Their works are created in the right
  order and stay in insertion order.

**STRUCTURE.**
- **Caesar**: `needsSelection`, two top-level groups on the v1.7.5 Verrines pattern -
  `bellum-gallicum` (`bg-i`..`bg-vii`) and `bellum-civile` (`bc-i`..`bc-iii`), labelled "Book I" /
  "Libro I". **The split is not cosmetic**: `firstSection` sorts book-cited citations as
  `book*100000+section*10` and flat ones as plain integers, so one mixed work would silently reorder.
- **Hirtius**: `needsSelection`, **no groups**, Plautus pattern - `bellum-gallicum-viii` and
  `bellum-alexandrinum`. **Ids deliberately distinct from Caesar's**: `sources.json` is keyed by work
  id and shared across authors, so a shared `bellum-gallicum` would hand one of them the wrong pages.

**THE SIX LAUNCH-ERA FRAGMENTS, and what was wrong with them.** Neither author was in `sources.json`,
so `verify.js:74` had silently skipped all six since launch. They were hand-typed from
`caesar_era_draft.md`, not extracted. Re-extracted and migrated in v1.11.0, tags kept at `1.0.0`:

| Fragment | Was | Now |
|---|---|---|
| BG VI.13, VI.14 | clean | `bg-vi` |
| BC I.7 | capitalised *Nulla* | *nulla*, as printed; `bc-i` |
| BG VIII praef. | invented `[Praefatio]` marker **and** invented `1`/`2` subsection numbers | no marker at all, as the source has none; cited `(De Bello Gallico VIII, Praefatio)` |
| BA 1 | dropped the crux `+aptantur+` | restored, daggers explained in both languages |
| BA 2 | clean | `bellum-alexandrinum` |

Citations changed from `(De Bello Alexandrino n)` to **`(Bellum Alexandrinum n)`**, the standard
modern title.

**CHAPTERS USED SO FAR** - keep this list current. `apply_batch`'s duplicate guard is an exact
citation-string match within one work and **will not catch `VI.13` against `VI.13-14`**, so overlap is
the real risk at this volume.
- **BG I**: 1 (sections 1-4 only) · 13 · 29 · 39 · 40 (sections 10-15 only) · 53 (sections 1-7 only)
- **BG II**: 1 · 20-21 · 25 · 27-28
- **BG III**: 13 · 14 · 16
- **BG IV**: 5 · 14-15 · 17 · 25 · 33
- **BG V**: 7 · 14 · 27 · 30 · 37 · 44 · 48
- **BG VI**: 11 · 13 · 14 · 16 · 21 · 28
- **BG VII**: 3 · 4 · 14 · 15 · 28 · 52 · 73 · 77 (sections 12-16 only) · 89
- **BC I**: 4 · 5 · 7 · 9 · 22 · 23 · 28 · 33 · 72 · 74 · 76
- **BC II**: 10 · 14 · 22 · 28 · 38 · 42
- **BC III**: 19 · 48 · 53 · 70 · 83 · 86 · 89 · 91 · 92 · 94 · 96 · 99 · 104
- **DBG VIII (HIRTIUS)**: praefatio · 1 · 3 · 4 · 19 · 22 · 23 · 24 · 34 · 41 · 42 · 43 · 44 · 48 · 49 · 50 · 51 · 53 · 54 · 55
- **BELLUM ALEXANDRINUM**: 1 · 2 · 5 · 6 · 7 · 8 · 15 · 16 · 21 · 24 · 25 · 31 · 32 · 33 · 36 · 40 · 43 · 46 · 48 · 52 · 56 · 64 · 74 · 75 · 77
- Running total **115**. **THE GALLIC WAR IS COMPLETE at its allocated 40**, all seven books closed (6/4/3/5/7/6/9). **BC I IS CLOSED at 11** (10 new in v1.12.0 plus the launch-era I.7). **BC II IS CLOSED at 6** (v1.12.1) and **BC III at 13** (v1.12.2). **EVERYTHING CAESAR HIMSELF WROTE IS NOW IN THE APP** - ten books, seventy excerpts. **DBG VIII IS CLOSED at its allocated 20** (v1.13.0 + v1.13.1), so **the whole Gallic War, Caesar's seven books and the eighth that is not his, stands at 60**. **THE BELLUM ALEXANDRINUM IS CLOSED at 25** (v1.13.2 + v1.13.3) and **HIRTIUS IS CLOSED at 45**. **THE CORPUS CAESARIANUM IS COMPLETE IN THIS PLAN**: Caesar 70, Hirtius 45. The Bellum Africum and Bellum Hispaniense are not planned. What comes next is the user's call - the remaining Caesar's-Age authors are Lucretius, Sallust and Catullus - and the project rule is to ask before starting a new author. **MOVE CONDITION (the user, v1.13.3 follow-up): the closing paragraph of `BA 77` on Hirtius's death at Mutina belongs to `BA 78` if chapter 78 is ever added - move it there, both languages.** **`BA 52` has two men named Quintus Cassius** (the governor Longinus and a legate) - keep them explicitly apart in any future note.

**FIND SOURCE TYPOS BY COMPARING WITH A CRITICAL EDITION, NOT BY GUESSING PATTERNS.** Found in v1.13.3:
a regex scan for likely typos missed all three faults in the batch (`dificultate`, `pefforatae`,
`pecunam`); a word-by-word comparison with Damon's LDLT text - both sides folded (lower case, u/v and
i/j merged, non-letters dropped) and aligned by longest common subsequence - found every one. Each
difference is then one of three things: **spelling** (leave it), a **genuine variant** between
editions (leave it, mention it in the note if it matters), or a **plain typo** (declare an `emend`).
Do this for every chapter picked from a work that has a numbered edition on disk - Perseus for Caesar,
LDLT for the Bellum Alexandrinum.

**THE LATIN LIBRARY MIRROR SILENTLY DROPS THE LETTER-SEQUENCE `xpos`.** Found in v1.13.2 and it is
systematic, not a one-off. The corrupt forms all look like a plausible short word and are not:

| printed | reads | where |
|---|---|---|
| `eceret` | *exposceret* | `BA 15` |
| `euerat` | *exposuerat* | `BA 16`, `BC III` |
| `euit` | *exposuit* | `DBG VII.52`, `BC III`, `De Oratore` x4, `De Officiis` |
| `eita` | *exposita* | `De Natura Deorum` x3, `Orator`, `De Oratore` x2, `De Re Publica` |
| `eitum` | *expositum* | `De Officiis`, `Philippica II`, `In Verrem II.4` |
| `eitus` | *expositus* | `Orator` |
| `euisset` | *exposuisset* | `BC III`, `De Officiis` |
| `euerunt` | *exposuerunt* | `BC III` |

**Twenty-seven instances across the cached Caesar and Cicero.** The `Euit` for `Exposuit` emended at
`DBG VII.52` in v1.11.5 was the first one seen and was written up as an isolated typo; it is not.
**A scan of the 462-fragment bank before this batch found 0 corrupt forms**, so nothing has shipped -
but the grep is worth re-running whenever a new work is cached:
`\b(e(?:ceret|uerat|uit|uerunt|itum|itio|ita|itus|uisset))\b`. **`verify.js` proves the app matches
the source, NOT that the source is right** - that is the whole point of `emend`.

**THE BELLUM ALEXANDRINUM'S SUBSECTIONS COME FROM DAMON'S LDLT EDITION.** Corrected in the
v1.13.2 follow-up, after v1.13.2 shipped twelve chapters with no markers on the claim that no reachable
edition divided the work. **The user found numbered sections by searching the text; the same search
should have been run first.** The source:
- **Library of Digital Latin Texts, *Bellum Alexandrinum*, ed. Cynthia Damon et al.** - CC BY-SA 4.0,
  TEI on GitHub, `Library-of-Digital-Latin-Texts/balex`, file `ldlt-balex.xml`. Chapters are `<p
  n="N">`, sections `<seg n="M">`, the apparatus inline as `<app><lem>` / `<rdg>` / `<note>`. **338
  sections in 78 chapters.** It reproduces BA 1's five PHI-read boundaries exactly.
- **`tools/fetch_sections_ldlt.js`** turns it into `ldlt-balex.<N>.json`, Perseus-shaped, so a marks
  spec is `"sections": "ldlt-balex.<N>.json"` as for any other work.
- **Expect an override wherever the edition's *Alexandria* meets the Latin Library's *Alexandrea*
  inside the first three words of a section** (BA 5.1, 15.8 so far).
- **The apparatus is also the authority for every crux and variant in this book** - who conjectured
  what, and which manuscripts read what. Look there before explaining a dagger.
- Still true: Perseus does not publish the work (the canonical repo carries `phi001` and `phi002`
  only), and PHI is behind a bot challenge. LacusCurtius and Wikisource number chapters only.

**THE BELLUM ALEXANDRINUM IS HIRTIUS'S FOR ALL PRACTICAL PURPOSES** - the user's ruling. Name him in
every note (never "the writer", "this writer", "the continuator", "anonymous"). BA 1 carries the one
caveat paragraph (Suetonius: Hirtius or Oppius; Hirtius's preface to Book VIII; the style). Where a
chapter looks less like him - long Ciceronian periods, moralising asides - say "probably" or "if this
chapter is his"; **chapter 25 is the one flagged as least like him.** And **Book VIII of the Gallic
War is certainly his**: never call its author a continuator.

**AN ABLATIVE ABSOLUTE MUST BE GRAMMATICALLY LINKED IN TRANSLATION, AND THE TWO LANGUAGES NEED
DIFFERENT THINGS.** The user's instruction, v1.13.1, enforced by **`tools/lint_ablatives.js`**.

- **English has to spell the relation with a word.** *Fine proeli facto* is not "the battle over,";
  it is **"with the battle over,"**. *Condicione parendi meliore* is not "the terms of obedience now
  being better."; it is **"with the terms... being better."** The bare phrase is not ungrammatical,
  it just sits beside the sentence instead of hanging off it. Use *with*, *once*, *since*, *after*,
  *now that*, *because*.
- **Italian does NOT need one, and adding the English shape is the fault.** *Finita la battaglia, i
  nostri spengono l'incendio* is correct, ordinary Italian: **the participle comes first, and that
  is what marks the construction.** What is wrong in Italian is the English word order - subject
  first, verb-form second (*la battaglia essendo finita*) - and a heavy *essendo stato...* where
  *dato che* would do. The checker's Italian rules are narrow for exactly this reason, and the three
  rules that were tried and removed are recorded in the file so nobody adds them back.
- **First run over the whole bank found seven**, from four different releases, one of which was a
  syntax error as well: *cum hostium numerus... fuisset* at `DBG IV.14-15.3` is a causal *cum*
  clause, not an absolute, and had been rendered as one.

**RANKS AND PROPER NAMES IN THE TRANSLATIONS** - the user, v1.13.1.
- **Italian puts the rank BEFORE the name, with an article**: *il questore Marco Antonio*, *il legato
  Gaio Fabio*. Never *Marco Antonio questore*.
- **English puts it after the name, in commas**: *Mark Antony, the quaestor,*. Never *Mark Antony the
  quaestor*.
- **A Latin proper name is not translated literally.** *Gallia togata* stays **Gallia Togata**;
  rendering it *toga-wearing Gaul* reads absurdly. Explain it in the analysis instead - it is
  Cisalpine Gaul, against *Gallia comata*, the one being conquered.
- ***Quo facto* is causal, not deictic**: *because of this* / *per questo*, *perciò*. Not *at this* /
  *a questo*. And if the phrase occurs twice in one excerpt, both get the same treatment.

**A BOLD SPAN CANNOT CONTAIN AN ITALIC ONE, AND THIS IS THE COMMONEST FAULT IN A NEW BATCH.**
The bold rule in `js/markdown.js` has an inner group that forbids an asterisk, so `**a *b* c**` leaks
its markers onto the page. It has now recurred in every Caesar and Hirtius batch: five in v1.13.0,
**eight in v1.13.1** (five in the nine new excerpts, three more in the lengthened launch-era notes).
The shapes that keep producing it are a bolded sentence that quotes a Latin term (`**...his own
*dignitas***`, `**That is Roman *virtus* stated as...**`) and a bolded sentence that names a work
(`**the thesis of the entire *Bellum Civile***`). **Restructure, do not merely unbold** - move the
bold to the clause that does not carry the Latin. `lint_markdown.js` catches every one, so run it
before the release paperwork, not after.

**NEVER WRITE A BACKTICK IN AN ANALYSIS.** `js/markdown.js` has **no code-span rule**, so a backtick
reaches the page as a backtick. 306 of them had accumulated across 28 fragments between v1.12.0 and
v1.13.0, all wrapping chapter references that wanted no markup at all. Stripped in the v1.13.0
follow-up, and **`lint_markdown.js` now flags a literal backtick exactly as it flags a leaked
asterisk**. Write chapter references plain, or italicise the work name.

**IN A LIST OF TWO CHAPTER NUMBERS, NAME THE WORK ON BOTH.** `De Bello Civili I.5 and I.9` leaves the
second numeral to resolve against the fragment's own work, which is how three of these shipped in
v1.13.0 after two had already shipped in v1.12.1. Write it twice, or split the sentence.

**THE ROMAN NUMERALS IN THE SOURCE ARE ADDITIVE AND THAT IS CORRECT.** `XXXX`, `XIIII`, `VIIII`:
subtractive notation was not yet standard in the Republic, and **Caesar uses the additive forms as
much as Hirtius does** - `aquilae VIIII` at `BC III.99` is in the app. Do not "fix" them, and do not
treat them as a Hirtius mannerism. Numerals are also the least stable element of any manuscript
tradition, so what is printed reflects the copyists more than the author.

**THE HIRTIUS/CAESAR STYLE COMPARISON IS A STANDING FEATURE OF THIS AUTHOR** - the user's instruction, v1.13.0: make it **where the difference is largest and nowhere else**. The four markers worth using, all evidenced in the batch: (1) **first person singular** - `docui`, `scripsi` (VIII.44), `scio... ego non existimavi... statui` (VIII.48) - where Caesar writes `ut demonstratum est` or the authorial plural and never `I`; (2) **the defence placed before the act** (VIII.44, the hands), where Caesar reports the worst things flat and unexplained; (3) **open eulogy** - `incredibili honore atque amore` (VIII.51) - where Caesar never describes his own reception at all; (4) **explicit motive and evaluative adverbs** - `magnum odium Commi adiungebat`, `pertinacius`, `incautius` (VIII.48), `Caesar unus videret` (VIII.41). The carrying excerpts are VIII.1, VIII.44, VIII.48 and VIII.51.

**v1.13.1 added four more markers and two more carrying excerpts.** (5) **the mechanism stated instead of shown** - *quam quisque poterat maxime insignis, quo notior testatiorque virtus esset eius* (VIII.42): Caesar shows *virtus* happening (the centurions of BG II.25, Pullo and Vorenus at V.44, Scaeva's shield at BC III.53) and lets you infer why; Hirtius writes the why down. (6) **the arithmetic given in the same sentence as the fact** - *neque obscure duae legiones uni detrahuntur* (VIII.54), where Caesar would narrate the decree and let you notice. (7) **reported gossip** - *insolenter adversarii sui gloriarentur* (VIII.50), a whole period subordinated to what the other side was boasting, which Caesar never does about Roman politics. (8) **the calculation placed before the act** again at VIII.24 (*proximum suae dignitatis esse ducebat*), the same shape as VIII.44. **Left alone deliberately at VIII.34, VIII.43 and VIII.49**, where the writing is indistinguishable from Caesar's and saying so would be padding.

**SOURCE FAULTS IN `gall8`:** **VIII.44 prints `Lacterius`** for `Lucterius`, whom the same book spells correctly seven times - and the first draft of the English had silently corrected it, which is exactly the thing an emendation exists to prevent. **The book ends with NO FULL STOP**, on the single word `Contendit`; supplied and declared, as at `BC III.53`. **VIII.19 prints `eum interim nulla calamitate victus Correus`** for `cum interim`, which leaves the sentence with no construction at all - `Correus` is nominative and `eum` governs nothing; emended, and it is also exactly where Perseus cuts section 8. **BOOK VIII NEEDED NO `overrides` AT ALL** - the Latin Library and Perseus agree throughout, against seven overrides for BC Book I.

**BC III CANDIDATES THAT DID NOT MAKE THE THIRTEEN.** **`III.31`-`III.32`** in Book II's sense is not the issue here; for Book III the strongest omissions are **`III.72`** (the Pompeians' overconfidence after Dyrrachium, dropped because `III.83` says it better and harder), **`III.93`** (the charge itself, and the detail that Caesar's men stopped halfway of their own accord to get their breath - summarised at the end of `III.92`'s analysis instead), **`III.82`** (Pompey's contio in Thessaly) and **`III.105`-`III.112`**, the unfinished Alexandrian tail.

**THE BELLUM CIVILE AND THE BELLUM ALEXANDRINUM ARE A SEAM, NOT TWO BOOKS.** `BC III.112` ends on
***Haec initia belli Alexandrini fuerunt***; `BA 1` opens ***Bello Alexandrino conflato***. One work
stops on the phrase the next starts from, which is why the Alexandrinum has no proem and introduces
nobody - the continuator had Caesar's unfinished manuscript in front of him. Noted at both ends
(`III.104` and `Bellum Alexandrinum 1`) in the v1.12.2 follow-up.

**A CORRECTION WORTH KEEPING, because the two get mixed up constantly.** ***Vincere scis, victoria uti
nescis*** - you know how to win but not how to use a victory - is **Maharbal to Hannibal after Cannae,
Livy XXII.51**, and has nothing to do with Pompey. What Plutarch attributes to Caesar about Pompey at
Dyrrachium is the different line: the enemy would have won *if they had had a commander who knew how
to win*. `III.70`'s analysis now says so explicitly.

**THE AUTHORIAL FIRST PERSON IN CAESAR IS COMMON; A FIRST-PERSON JUDGEMENT IS NOT.** Do not write that
`III.92` is the only place he breaks the third person - *ut supra demonstravimus*, *nostri* and even
*reperiebamus* (`III.53`) are everywhere. What is rare is *quod nobis quidem videtur*, an opinion
about a colleague's decision.

**SOURCE FAULTS IN `bc3`:** **III.53 ends with no full stop** after `donavit`, and **III.94 prints `Pornpeiana`** for `Pompeiana` - an rn-for-m misreading of exactly the kind that turns up in scanned text. Both emended and declared.

**PERSEUS SKIPPED A SECTION NUMBER AT III.96 AND `sections` AS AN ARRAY IS THE ANSWER.** Perseus returns that chapter numbered **1, 3, 4 with no 2**, having merged the standard 96.1 and 96.2 into a single div; the editions divide at `At hi miserrimo`. `mark_sections.js` accepts `sections` as an **inline array of anchors** instead of a cache filename, which is what `batch/marks1122.json` uses - the first time that option has been needed, and the reason it exists. **Prefer it to hand-editing the cache**, which is gitignored and gets overwritten by the next fetch.

**`II.28` CARRIES A FOOTNOTE WITH A REMOVAL CONDITION.** Its closing note walks the reader through
**II.31, II.32 and II.33** - Curio telling his officers that an army's troubles must be hidden as one
hides wounds of the body, then telling the men that Caesar *vestrae fidei commisit* Sicily and Africa
(**the same phrase Curio dies on at II.42**), then the soldiers interrupting him, hurt at being
suspected. The three chapters are summarised inline and cleared in `check_context.js`. **If any of
them is ever added as an excerpt, shrink or delete that note and remove the matching CLEARED lines** -
the user's instruction, v1.12.1 follow-up.

**BC II CANDIDATES THAT DID NOT MAKE THE SIX.** **`II.41`** is the strongest omission - the rout at the Bagradas, ending on *plena erant omnia timoris et luctus* and the dying men commending their parents; it was left out only because `II.42` already carries the end and the pathos, and `II.42`'s own opening paragraph now supplies its content. Then **`II.31`**, Curio rejecting both proposals in **direct discourse**, which is rare in Caesar and contains the line about concealing an army's troubles as one conceals wounds of the body; **`II.32`**, his speech to the wavering army; and **`II.6`**, the second sea battle off Massilia.

**SOURCE FAULT IN `bc2`:** **II.10.6 prints `diluere posset Coria autem`**, running two sentences together with no stop. Emended and declared. (`bc2` also prints `L Nasidius` at II.3 with no stop after the praenomen, which is not in any excerpt yet - watch for it if II.3 is ever taken.)

**BOOK II NEEDED ONLY TWO `overrides`, against seven for Book I**, and neither is a variant reading: `II.10.4`, where **PERSEUS ITSELF HAS A TYPO** (`lad extremum` for `ad extremum` - the numbered edition is not automatically right), and `II.28.2`, where Perseus spells `nanctus` for the source's `nactus`.

**AN UNQUALIFIED CHAPTER NUMBER INSIDE A BELLUM CIVILE ANALYSIS READS AS A BELLUM CIVILE CHAPTER.** v1.12.1 shipped three - `VII.73` and `V.37` twice - all meaning the Gallic War. `check_context.js` resolves a bare numeral against the fragment's own work, exactly as a reader would, and caught all three. **Name the work whenever an analysis crosses from one to the other.**

**BC I CANDIDATES THAT DID NOT MAKE THE TEN, parked so they are not lost.** The book has 87 chapters and ten stops cannot hold it. **`I.85`** is the strongest omission by far - Caesar's reply to Afranius after the surrender at Ilerda, 2,367 characters, the fullest statement of his whole case anywhere in his own writing, built on a fourfold anaphora (*in se novi generis imperia... in se iura magistratuum... in se etiam aetatis excusationem... in se uno non servari*). It was left out only because I.9 and I.22 already carry the case twice and the existing I.7 a third time; if BC I is ever topped up, take it first, possibly as a partial chapter on the anaphora alone. Then **`I.32`** (the speech to the rump senate, which overlaps I.9 and I.85), **`I.1`** (the opening, whose first sentence is mutilated - the work has no proem, which is itself worth a note), **`I.75`** (Petreius' first strike, *quos deprendit interficit*, superseded by I.76) and **`I.27`** (Pompey barricading Brundisium, which I.28's analysis summarises instead).

**SOURCE FAULT IN `bc1`:** **I.23.5 prints `Frentranorum`**, which is not a word - the people east of the Marrucini are the **Frentani**. Emended and declared. Two things in `bc1` that are NOT faults and are kept verbatim with a note in the analysis: **`[queritur]`** at I.23.3, an editor's square brackets marking a conjectural supplement, and **`HS |LX|`** at I.23.4, the accountant's notation in which the vertical strokes multiply the numeral by a hundred thousand (so, six million sesterces).

**THE BELLUM CIVILE NEEDS FAR MORE `overrides` THAN THE GALLIC WAR.** v1.12.0 took **seven** across ten chapters, where the whole of Book VII took three: `I.9.2`, `I.9.4` (*delectus*/*dilectus*), `I.22.3` (TLL has an extra *agit*), `I.23.2`, `I.23.4` (`HS |LX|` against Perseus' `HS lx`), `I.74.2` (TLL drops *omnes*) and `I.74.6` (*Afranii*/*Afrani*). **Budget for this in Books II and III.** Two of the seven are not spelling at all:
- **`I.9.2` IS THE FAMOUS CRUX.** TLL prints *Sibi semper primam **rei publicae** fuisse dignitatem vitaque potiorem*; Perseus and most modern editors print it **without** *rei publicae*. The short reading makes it his OWN standing that was dearer than life, which is how the sentence has been quoted for two thousand years as the real cause of the war; the long reading makes it the republic's and means nothing. **The app prints its source and the analysis lays out both**, with the argument from the three following clauses (all about his own position) for the short one.
- **`I.23.2` IS A SUBSTANTIVE VARIANT.** TLL: *Erant quinquaginta; ordinis senatorii...* - there were fifty. Perseus: *erant quinque senatorii ordinis* - there were five of the senatorial order, and exactly five senators are then named. Both are self-consistent and they count different things. Noted in the analysis rather than decided.


**SOURCE FAULTS IN `gall7`:** **VII.52.2 prints `Euit` for `Exposuit`** - the head of the verb has dropped out and `Euit` is not a word; emended. **VII.3.1 and VII.28.2 print `Vbi`**, the ancient capital V for U; the app prints `Ubi`, following the `Vxores` -> `Uxores` precedent, and both are declared emendations so verify still checks the source spelling.

**A THIRD KIND OF `overrides` CASE, worth knowing before the next batch:** it is not only variant readings and respellings. **Perseus divides `Qua re` at VII.73.2 where the Latin Library writes `Quare`.** The matcher folds and compares WHOLE WORDS, so a difference in word division defeats it exactly as a different word would, and the fix is the same - an `overrides` entry giving the source's own wording.

**SOURCE DEFECTS IN `gall5` AND `gall6`:** **V.27.2 prints `apud in servitute`**, dropping a word, emended to `apud se in servitute`. **VI.11.4 prints `contra potentio rem`**, splitting a word across a space, emended to `contra potentiorem`. **V.44.3 prints a space after the opening quotation mark and before the question mark** (`" Vorene? ... exspectas ?`) - source STYLE that `normalise()` cancels, so a `fix`, not an emendation. **V.14.4 prints `Vxores` with a capital V** - the ancient convention (the Roman alphabet had no letter U), not an error, but it reads as a typo, so since the v1.11.4 follow-up the app prints **`Uxores`** as a **declared emendation** and `verify.js` still checks it against the source spelling.

**A CANDIDATE EXCERPT, parked here so it is not lost:** **Cicero, *De Divinatione* I.90**, on **Diviciacus the Aeduan** - Caesar's closest Gallic ally, whom Cicero met in Rome and describes as a druid claiming knowledge of natural philosophy and the power to predict the future. It is the only place in ancient literature where a *named* druid is described by someone who had met him, and it would pair with `(De Bello Gallico VI.13)` and `(VI.14)`. **It is NOT currently in the app** - VI.14's analysis briefly claimed it was, and that claim was withdrawn in the v1.11.4 follow-up. Add it if *De Divinatione* is ever extended past its three.

**ITALIAN: a final clause is `affinche`, and `apparire` takes `di` before an infinitive.** The v1.11.4 follow-up fixed *perche apparisse aver usato misericordia* to ***affinche apparisse di aver usato misericordia*** in II.27-28's translation and in the three analyses quoting it (II.27-28, III.16, IV.14-15), and the identical fault in `(In Catilinam IV.19)`. `perche` alone is ambiguous between final and causal; prefer `affinche` when the Latin has `ut` + subjunctive of purpose.

**`mark_sections.js` HAS `overrides`** - a map from section number to a replacement anchor, for the one case the shortest-prefix rule cannot rescue: the numbered edition and the Latin Library differ on a section's FIRST words, so even a three-word anchor matches nothing. **V.7.3** is the example: Perseus opens it `quod Carus ventus`, TLL `quod Corus ventus`, both real spellings of the north-west wind. **Respell the anchor; do not emend the text.** A variant reading is not a defect, and the boundary still comes from the edition.

**MORE SOURCE DEFECTS, this time in `gall4`:** **IV.17.1 prints `decrevat` for `decreverat`** (not a form), emended in v1.11.3 and recorded on the fragment. **IV.25.3 prints its opening quotation marks with a space after them** - `' desilite', inquit, ' milites` - which is source STYLE, not a defect: `normalise()` already strips whitespace after a quote, so it is reconciled with a `fix` and nothing is recorded. Editorial supplements in `gall3`, printed as the source prints them and explained in the analysis: **`[hae]`** and **`[saevire ventus coepisset et]`** at III.13.

**SUBSECTIONS: THE SOURCE HAS NONE, SO THE APP SUPPLIES THEM.** Agreed with the user and shipped in
the v1.11.0 follow-up. Every Caesar/Hirtius excerpt carries the standard editorial subsection numbers
in bold, `**n.**`, after the chapter marker:

> `[13] **1.** In omni Gallia ... **2.** Plerique ...`

Bold so they cannot be read as numerals inside the sentence; `**1.**` contains no italic, so it does
not trip the nested-emphasis bug. `normalise()` strips `\*\*\d+\.\*\*` - the plan's rule A, and
zero-risk, since a pair of asterisks cannot occur in Latin and the marker is always the app's own.
**Rule B, the bare-digit rule, was never written and is not needed** (see above).

**WHERE THE BOUNDARIES COME FROM.** Never from memory, and never from the Latin Library, which does
not print them. The Latin itself is still the Latin Library's and is still what `verify.js` checks;
the numbered editions are consulted only for the position of a boundary.

| Work | Tool | Source | Precision |
|---|---|---|---|
| Bellum Gallicum I-VIII (preface = `8.0`) | `tools/fetch_sections.js phi0448.phi001 <b.c>` | Perseus CTS | word-exact |
| Bellum Civile I-III | `tools/fetch_sections.js phi0448.phi002 <b.c>` | Perseus CTS | word-exact |
| **Bellum Alexandrinum** | `tools/fetch_sections_phi.js 428 <page>` | PHI / Packard, author 428 | **line, not word** |

**Perseus does not carry the Bellum Alexandrinum.** PHI does, but its citation column marks the LINE a
section begins on, so the exact word has to be read off the printed line - usually the first after a
sentence end, but **not always**: BAlex 1.5 begins mid-sentence at *illud spectans primum*, after
*... ab reliqua parte urbis excluderet,*. For the campaign's remaining 23 BA excerpts, expect to write
the anchors by hand and check each one against the printed line.

**`tools/mark_sections.js`** does the insertion from a spec (`batch/marks1110.json` is the worked
example). It matches on a folded word stream - lowercase, u/v and i/j together, punctuation and
daggers dropped - so the two editions need to agree only on wording, and it uses **the shortest
prefix of each anchor that occurs exactly once**. That last part is what carries it over a variant:
Perseus opens BC I.7.4 `Pompeium, qui amissa restituisse videatur bona`, the Latin Library
`... videatur, dona`, and a six-word anchor matches nothing. **Zero matches, or still ambiguous at
full length, is a hard error - the tool never picks between candidates.** Sections an excerpt stops
short of must be dropped with an explicit `range` (the Gallic War VIII preface is `"range": "1-7"` of
nine), because silently ignoring an unmatched anchor would be the same guess.

**SUBSECTION COUNTS ALREADY MARKED:** BG VI.13 = 12 · BG VI.14 = 6 · BC I.7 = 8 · DBG VIII praef. = 7
(of 9; the excerpt ends at 7, hence the restored citation `Praefatio 1-7`) · BA 1 = 5 · BA 2 = 5.

**THE HAND-WRITTEN BELLUM ALEXANDRINUM ANCHORS**, recorded so they can be re-checked without
re-reading PHI:
- **BA 1**: `Bello Alexandrino conflato` / `Interim munitiones cotidie` / `Nam incendio fere tuta` /
  `Caesar maxime studebat` / `illud spectans primum`
- **BA 2**: `Neque vero Alexandrinis` / `Nec minus in urbe` / `Hac multitudine disposita` /
  `Omnibus viis atque angiportis` / `Praeterea alias ambulatorias`

**THE MARKERS RUN THROUGH THE TRANSLATIONS TOO** - the user's call, so that a drifting translation
is easy to spot. English and Italian carry the same `**n.**` at the same boundaries, and the three
texts are checked to hold the same numbers in the same order. `mark_sections.js` takes `english` and
`italian` anchor arrays next to `sections`; folding is language-aware (NFD diacritic strip for the
modern languages, the u/j fold stays Latin-only), and an anchor list of the wrong length is refused.

**EVERY EXCERPT IS OPENED COLD - SAY WHERE THE READER IS** - the user's rule, v1.12.0 follow-up, and
the single biggest lesson of the Bellum Civile batch. Nobody reads the chapter before; nobody can look
anything up without leaving the page. Book I was the worst case so far because **it is a legal brief
before it is a narrative**: it names a consul without saying he is the consul, besieges a town without
saying why, and argues from institutions a Roman knew from childhood. **Every excerpt now opens with a
`Where we are` paragraph** giving the date, the place, who the named people are and what is at stake.
Do this for every future batch, and assume nothing about the tribunate, the courts, the calendar or
who anybody is.

**`tools/check_context.js` IS STEP 7.** Three passes: a dangling cross-reference (an analysis arguing
from a chapter the bank does not hold), an unglossed name (a proper name in the Latin that the
fragment's own commentary never mentions in either language), and no date anywhere for an author who
narrates datable events. **The trick that makes the name pass usable is worth remembering**: Latin
capitalises every sentence opener, so `Itaque` and `Milites` look exactly like `Domitius`. Rather than
guess, the tool asks the bank - a word is a name if it appears capitalised MID-SENTENCE somewhere and
NEVER appears in lower case anywhere. That one rule removed the whole class of false positives.
**Run it per release, not over the whole bank**: 194 fragments written before it existed still flag,
and clearing that backlog is a separate job nobody has asked for.

**`tools/lint_register.js` IS STEP 8.** The target register for both translations is careful everyday
prose with some formality allowed - **not the language of a statute**. Translating Latin pulls the
other way: an impersonal passive invites *recourse is had*, a gerundive invites *is to be*. The user
found three in ten excerpts by reading (*recourse is had*, *when it grew light*, *to be got ready*).
**Two rules were tried and REMOVED and must not be added back:** `codesto` is not archaic - it is the
second-person demonstrative and the correct Italian for Latin `iste`, and every hit in the bank was
Cicero addressing Verres, Piso or Antony; and `inquire into` is ordinary English.

**A QUOTATION IN AN ANALYSIS MUST BE CHECKED AGAINST THE TEXT, ELLIPSES ESPECIALLY.** v1.12.0's I.9
analysis argued from `ut se... in suam dignitatem restitueret`, as though Caesar had said he left his
province to restore HIMSELF. The Latin of I.22 is `ut tribunos plebis ... in suam dignitatem
restitueret` - the standing is the TRIBUNES'. The ellipsis had carried the `se` of the previous clause
into this one and reversed the subject. **An ellipsis that spans a clause boundary can invent a
sentence; if you cannot quote it whole, quote a shorter piece.**

**APOSTROPHES ARE MIXED IN `js/fragments.js`** - about 6,700 straight against 390 typographic as of
v1.12.0, and the `bc-i` block was normalised to straight in the follow-up. The rest is left alone.
It matters because an exact-match edit script written with one form silently fails against the other.

**A NOTE ON `check_sections.js` AND LATIN DATES.** It counts sentence-terminal stops, so every
Latin abbreviation has to be subtracted or it counts against a translation that spells the thing out.
Praenomina and legion numerals were handled from the start; **`a.d. VII Id. Ian.` was not**, and BC I.5
was flagged on the tool's first real outing for the `d.` of `a.d.` The guard now also skips a single
letter of EITHER case and one preceded by a dot. If a future batch is flagged on a section holding a
date or a formula, check whether it is the abbreviation before assuming it is the translation.

**AND CHECK THAT THE THREE TEXTS DIVIDE IN THE SAME PLACES, NOT MERELY IN THE SAME ORDER** - the
user's rule, v1.11.5 follow-up. The earlier check compared the numbers and their sequence and was
worth very little: **four of the nine Book VII excerpts had every marker in the right order and four
of them in the wrong place**, because the Latin closed a section after two sentences and both
translations closed it after one. That shifts the rest of the excerpt by a period, which is exactly
the fault the numbers exist to prevent. **`tools/check_sections.js` is the check** - it compares each
translated section against its Latin on how it ends (full stop, or mid-period on a comma, semicolon
or colon) and on how many sentences it holds, and between them the two tests found all four, plus two
older ones nobody had ever read for it (`V.27`, `V.48`). Run it on every batch that carries markers.
Latin abbreviations (`ab X. legionis`, `C. Valerius`) are subtracted before counting, since the
translations spell them out. Its `CLEARED` map holds the punctuation-choice false positives together
with the exact set of flags each produced, so an edit that changes a cleared fragment's shape puts it
back on the report rather than leaving it hidden.

**WRITE THE TRANSLATION ANCHORS BY HAND. There is no shortcut.** A numbered edition can say where the
Latin turns a corner; only a person can say where a translation turns it. Two of the six fragments
have a section opening mid-sentence, where the marker lands inside a clause and the translation
anchor has to follow it there: **DBG VIII praef. 5** (Latin `superetur: qui sunt editi` -> EN *which
were published so that...*) and **BAlex 1.5** (`excluderet, illud spectans primum` -> EN *aiming first
that, since...*). **Every future batch needs a marks spec covering all three texts**;
`batch/marks1111.json` is the worked example. Re-running a spec is safe - a field that already
carries markers is skipped.

**Translations carry NO chapter marker**, only the subsection numbers; the citation above the excerpt
already names the chapter. The two Bellum Alexandrinum translations were printing `[1]`/`[2]` from
launch-era hand-typing and no longer do.

**THE CHAPTER MARKER GOES AT THE HEAD OF ALL THREE TEXTS** - the user's call, v1.11.2. Latin,
English and Italian each open with `[n]`, and an excerpt that spans two chapters carries the inner
marker in all three and breaks to a new paragraph at the same place in each. **The one exception is
the Gallic War VIII preface**, which has none anywhere, because the source prints none. A brief
experiment earlier the same day dropped the marker from the translations on the grounds that the
citation already names the chapter; with the subsection numbers running through all three texts it
turned out to be the chapter number that makes them line up at a glance, so it came back.

**SPANNING TWO CHAPTERS.** Use `sectionFiles: [a.json, b.json]` in the marks spec. The subsection
count restarts at 1 after the inner chapter marker, which is how editions cite it (2.21.3), and
`mark_sections.js` is fine with that because its monotonic check compares positions in the text, not
the numbers. `II.20-21` and `II.27-28` are the worked examples.

**A CITATION MUST NAME ITS SUBSECTIONS WHENEVER THE EXCERPT DOES NOT COVER THE WHOLE CHAPTER** - the
user's rule, v1.11.3. `(De Bello Gallico I.1.1-4)`, `(De Bello Gallico I.40.10-15)`,
`(De Bello Gallico I.53.1-7)`. A complete chapter is cited by chapter alone. **Audit it**: compare the
excerpt's first and last subsection markers against the section count in
`tools/.cache/sections/*.json`, which is what the check in the v1.11.3 follow-up did for all 23 Caesar
excerpts.

**THIS BREAKS `firstSection` UNLESS THE THREE-PART RULE IS THERE.** The book-aware rule
(`ROMAN.digits`) cannot match three numeric parts, so `(De Bello Gallico I.40.10-15)` fell through to
the plain-digits rule and sorted on **10**; Book I came out as 1, 53, 40, 13, 29, 39. `apply_batch.js`
now tries a `ROMAN.chapter.sections` rule first, keyed on the chapter with the subsections ignored, so
a chapter sorts to the same place whether or not its citation spells them out. **The rule is guarded
by a comma test and must stay guarded**: a citation naming its own book, chapter and sections never
contains a comma, while a fragment cited from an external source always does and ends in exactly the
same shape - `(Odusia, in Gellius, Noctes Atticae III.16.11)`, `(Plocium, in Gellius, Noctes Atticae
II.23.10)`. Without the guard those two works silently reorder the next time either is touched.
Verified by keying every work in the bank with both functions: **91 of 92 identical**.

**TRANSLATION VOCABULARY: *tela* are "projectiles", never "missiles"** (the user's call, v1.11.3) - a
missile is a guided weapon and *telum* is anything thrown. Fixed in IV.33, II.25, III.13 and III.14.

**COVERING ONLY PART OF A CHAPTER.** Declare it with `range`. Three of the v1.11.2 ten do:
`I.1` "1-4" (sections 5-7 are a river-boundary survey), `I.53` "1-7" (section 8 is a one-line coda
about Metius that would blunt the ending), `I.40` "10-15" (the chapter is 15 sections long and only
the last third is wanted). **No `[...]` cut mark is used for these**, because nothing is removed from
the middle - the visible subsection numbers disclose where the excerpt starts and stops. Reserve
`[...]` for a genuine internal cut.

**SOURCE DEFECTS FOUND IN `gall1`**, recorded so nobody re-derives them:
- **I.40.14 prints `de quarta, vigilia castra moturum`** with a stray comma inside the phrase.
  Emended to `de quarta vigilia` in v1.11.2. The reading is not in doubt, only the pointing.
- **I.40.3 prints `poslulatis` for `postulatis`** and **I.1.5 prints `Eorum una, pars,`** for `Eorum
  una pars,`. Both fall outside the extracted ranges, so neither needed an emendation - but anyone
  extending `(De Bello Gallico I.1)` past section 4 or `(De Bello Gallico I.40)` back past section 10
  will have to emend them.
- Editorial supplements printed as the source prints them and explained in the analysis:
  `[Quarum omnium rerum]` (I.29), `[in hibernis]` (II.1), `[uni]` (II.25).

**A MARKDOWN BUG THAT HAS NOW SHIPPED TWICE, AND IS LINTED FROM HERE ON.** `js/markdown.js` matches
bold with a pattern whose inner group forbids an asterisk, so **a bold span containing an italic one
leaks literal asterisks onto the page**: `***De Bello Gallico*, Book VIII**` renders as
`**<em>De Bello Gallico</em>, Book VIII**`, and the Italian shape `**Il *De Bello Gallico***` renders
worse still, as `*<em>Il </em>De Bello Gallico***`. `***word***` is fine. Four such lines were live
when the user reported the first. **Run `node tools/lint_markdown.js` in every release**, next to
`verify.js` and `lint_translations.js`.

**TOPICA 2 -> 5 - v1.10.3, 01/09/2026. CICERO IS DONE AT 216 ACROSS 38 WORKS.** The user's call:
De Optimo Genere Oratorum stays at 3 because it is a genuinely short pamphlet, while the Topica runs
to a hundred sections and can carry five.
- spec entries, all verified verbatim, no emendations:
  - `"top.26": ["topica", "Et primum de ipsa definitione dicatur.", "quam notionem voco."]`, prefix `[26] `
  - `"top.73": ["topica", "Haec ergo argumentatio, quae dicitur artis expers", "ipsa virtute videntur excellere."]`, prefix `[73] `
  - `"top.100": ["topica", "Nam ne praeterirem aliquid", "non debita accedere."]`, prefix `[100] `

**THE TOPICA MOJIBAKE MAP - done at last, and worth keeping.** The v1.10.1 note said that if Topica
were ever expanded the damage would have to be mapped first. It has been. **17 of the 100 sections are
damaged: 6, 12, 24, 30, 31, 35, 38, 42, 45, 48, 49, 55, 56, 79, 83, 93, 95.** Every one of them carries
a Greek technical term the page cannot set (*dialektikón*, *suzug¤a*, *ét\x9axnouw*, *eýdh*, *¶nnoian*,
*§tumolog¤an*, *sÊmbolon*, *§pagvgó*, *Íperboló*, *sterhtikã*, *épofatikå*, *§nyÊmhma*, *Ípòyesin*
and the rest). **The clean runs are: 1-5, 7-11, 13-23, 25-29, 32-34, 36-37, 39-41, 43-44, 46-47,
50-54, 57-78, 80-82, 84-92, 94, 96-100.** The map is cheap to regenerate - flatten the cached page,
walk the `[n]` markers, and bucket every non-ASCII byte by the section it falls in.

**A SECOND CORRUPTION ON THAT PAGE, UNRELATED TO THE GREEK.** TLL drops letters from *exposui*: section
2 prints ***euissem*** for *exposuissem* and section 26 prints ***quos eui*** for *quos exposui*. Both
are plain non-words and would qualify for `emend` under the standing rule, but neither was needed -
the Topica 1-5 extract stops before section 2's, and the Topica 26-27 extract simply **starts after**
section 26's, at *Et primum*. **Check for it if any further Topica passage is taken.**

**CROSS-LINKS.** **Topica 1-5 and 100 are the two ends of the same joke** - the book exists because
Trebatius asked, and it signs off in his own conveyancing vocabulary (*rutis caesis receptis*,
*mancipio dare*). **Topica 73 repeats the *fidem facere* of Topica 7-8**, which is the tell that this
is a book about persuasion and not about validity. **Topica 26-27's *quam notionem voco*** belongs with
**De Natura Deorum I.18** (*providentia* for *pronoea*) and **Tusculanae III.24** (*perturbatio* for
*pathos*) as Cicero minting abstract vocabulary in an aside, and its *conformatio insignita et impressa*
is the same die-and-impression metaphor as **Orator 8-9**.

**CICERO IS CLOSED.** 216 across 38 works: Speeches 116/19, Letters 26/4, Philosophical 48/10,
Rhetorical 26/5. If he is ever reopened, the leftovers are: the Tusculans past 5 (**restore the benched
Archimedes tomb V.64-66 first** - recipe above); De Oratore II.216-235 and III.177-198; Brutus 191-193;
Orator 234ff. In the Topica specifically, the big clean run 57-78 has plenty left in it.

**DE ORATORE 5 -> 8, BRUTUS 3 -> 5, ORATOR 3 -> 5 - v1.10.2, 2026-08-31. THE RHETORICAL GROUP IS
FINISHED AT 23 ACROSS 5, AND WITH IT CICERO IS COMPLETE AT 213 ACROSS 38 WORKS.**
- spec entries, all verified verbatim:
  - `"do.1.19"` prefix `[19] `, **`fix: [[' [VI] [20] Ac mea', ' [20] Ac mea']]`**
  - `"do.2.62"` prefix `[62] ` · `"do.3.155"` prefix `[155] `
  - `"br.1"` prefix `[1] ` · `"br.330"` prefix `[330] `
  - `"or.8"` prefix `[8] ` · `"or.213"` prefix `[213] `

**SECOND USE OF `fix` TO DELETE A BRACKETED CHAPTER NUMERAL.** `[VI]` falls between sections 19 and 20
of De Oratore I. Same treatment as `[V]` at De Opt. Gen. 13-14 in v1.10.1, and the same reasoning: the
work is cited by section, so a roman chapter numeral mid-fragment would put two numbering systems on
one page. `normalise()` strips it on both sides, so verification is unaffected.

**ORATOR 213-215 AND THE MISPLACED QUOTATION MARK (revised the same day, at the user's prompting).**
The excerpt first stopped at *Quaero nonne id numerus effecerit?*, leaving out the best line in the
book - *"At eadem verba, eadem sententia." Animo istuc satis est, auribus non satis* - because TLL
opens a quotation before `Comprobavit` and does not close it until after `dissentio."`, fourteen words
later, so that **Cicero's own commentary ends up inside the specimen he is quoting**. That first call
was too cautious. The correction is not in doubt - Wilkins' OCT and the Loeb both close the quotation
after *temeritas* - and it is one quotation mark, which is squarely the manifest-punctuation-defect
case that `emend` covers (*navem. suam*, Verr. II.1.46; the full stop for a comma at Att. I.18).
- **`emend: [['temeritas, iam nihil erit', 'temeritas", iam nihil erit'], ['a quo dissentio."', 'a quo dissentio.']]`**
- verify.js reports the fragment as `(2 emended)` and still proves every other character verbatim.
- **The lesson: when the defect is one character and the right reading is unanimous, emend it and
  extend the excerpt. Do not truncate a passage to route around punctuation.**
Also inside this excerpt: *quem Aristoteles ut optimum probat* has **no masculine antecedent in the
sentence** - *quem* points at the metrical foot and the reader supplies *paeana*. That is looseness in
the Latin, all real words, so it is kept and flagged, not emended.

**A CORRELATIVE TO WATCH IN BRUTUS 1.** *et amico amisso **cum** consuetudine iucunda **tum** multorum
officiorum coniunctione me privatum videbam* is a *cum ... tum* correlative, "both ... and", not a
temporal clause. The Italian renders it *sia ... sia* per the standing rule set in the v1.9.4 follow-up.
**Check every new Italian translation for that**; a bare *e ... e* is the calque to avoid.

**CROSS-LINKS BUILT INTO THIS BATCH.** **Brutus 1-2 and Brutus 330 are the two ends of the same book**,
both on the death of **Hortensius**, who is an app author and whose only fragment is Brutus §6 - which
now sits between them. **De Oratore II.62-63 and II.35-36** are a page apart in the same speech and are
the theory and the rules of history; **Sallust** is what they look like in practice. **Orator 8-9 is
the passage Orator 100-101 refers back to** (*illam Platonis formam et speciem*), so the app now has
both halves of that argument. **De Oratore I.19-20 and I.32-33** are the practical and the
philosophical halves of the same claim. Brutus 330 names **Marcus Junius Brutus**, dedicatee of the
Orator, the Paradoxa and De Natura Deorum, all in this app.

**CICERO IS DONE. WHAT IS LEFT IF HE IS EVER REOPENED:** the Tusculans past 5 (restore the benched
Archimedes tomb V.64-66 first - full recipe above); De Oratore II.216-235 (the rest of the wit
programme) and III.177-198 (prose rhythm); Brutus 191-193; Orator 234ff (the clausula). Everything else
worth having is in.

**DE OPTIMO GENERE ORATORUM 3 + TOPICA 2 - v1.10.1, 2026-08-31. ALL FIVE RHETORICAL WORKS NOW EXIST
(16 across 5).** Both were already in `sources.json` and `RHET_ORDER`; `create_works.js` made the two
work objects.
- spec entries, all verified verbatim:
  - `"og.1"` prefix `[1] ` · `"og.5"` prefix `[5] `
  - `"og.13"` prefix `[13] `, **`fix: [[' [V] Sed cum', ' Sed cum']]`**
  - `"top.1"` + `"top.5"` joined by `" [...] [5] "`, prefix `[1] `
  - `"top.7"` prefix `[7] ` - **starts at *Nos autem*, NOT at *Ut igitur*; see the lint note below**

**FIRST USE OF `fix` TO DELETE A CHAPTER NUMERAL.** `optgen` brackets both numerals (`[I] [1]`,
`[V]`), so `normalise()` strips them on both sides and spans are free - but the `[V]` falls in the
MIDDLE of the 13-14 fragment, and printing it would put a second numbering system on a page that is
cited by section. `fix` removes it. **This is legitimate `fix` territory** ("source style that
normalise() already handles"), and it is not recorded on the fragment. The only fragments in the bank
that print a bracketed roman numeral are In Verrem I and In Pisonem, both of which are **cited by
chapter**, where the numeral is the fragment's own marker at the start. Follow that distinction.

**`optgen` IS PURE ASCII. `topica` IS NOT.** The Topica page mangles every Greek term it contains -
*dialektikón*, *suzug¤a*, *ét\x9axnouw*, *eýdh*, *¶nnoian*, *§tumolog¤an*, *sÊmbolon*, *§pagvgó*,
*Íperboló*, *sterhtikã*, *épofatikå*, *§nyÊmhma*, *Ípòyesin* and more. **The clean stretches are
sections 1-5 (up to the first bad byte inside section 6) and 7-8.** Both excerpts are sited there
deliberately. **If Topica is ever expanded, map the mojibake first** - most of the middle of the book
is unusable without `emend`, because the Greek technical terms are the whole point of those sections.

**`lint_translations.js` EARNED ITS KEEP AGAIN - THE THIRD TIME.** The first cut of **Topica 7-8**
extracted from *Ut igitur earum rerum...*, but both translations also rendered the sentence before it
(*Nos autem, quoniam in utraque summa utilitas est...*). EN ratio **1.61**, IT **1.64**, against the
tool's 1.07-1.36 band - flagged immediately, and it is exactly the fault the tool was written for in
the v1.9.0 follow-up. **The Latin was extended to cover the sentence rather than the sentence dropped**,
because it is the sentence that says which of the two subjects the book begins from. Procedure worth
copying: `git checkout js/fragments.js` back to HEAD, re-run `create_works.js`, re-run `apply_batch.js`
with the corrected passages - **rebuild, do not patch in place**, or the work objects and the sort
order drift.

**CROSS-LINKS BUILT INTO THIS BATCH.** **De Optimo Genere 13-14 and De Oratore III.213 are about the
same two speeches** - the Aeschines/Demosthenes crown pair - and neither of Cicero's translations
survives, so the pamphlet is the preface to a lost book. **De Optimo Genere 1-2 names Ennius, Pacuvius
and Caecilius**, all Archaic-era app authors, and the *fortasse* on Caecilius is Cicero declining
Volcacius Sedigitus' ranking. **De Optimo Genere 5 lists the five parts of rhetoric** and **Topica is
the manual for the first of them**. **Topica 1-5 is dated to the voyage Cicero turned back from to
deliver Philippica I**, which the app carries. Outside Cicero: **Jerome** *Ep.* 57 on 13-14, and
**Horace** *Satires* II.1 for Trebatius.

**THE RHETORICAL GROUP - DE ORATORE 5, BRUTUS 3, ORATOR 3 - v1.10.0, 2026-08-31.** All three works
were already in `sources.json` and in `RHET_ORDER`; only the work objects were missing, which is why
the category had been invisible since v1.5.0 built the chooser. `create_works.js` made all three at
once.
- spec entries, all verified verbatim:
  - `"do.1.32"` prefix `[32] `, **emend `[['Vt vero iam','Ut vero iam']]`**
  - `"do.1.150"` prefix `[150] ` · `"do.2.35"` prefix `[35] `
  - `"do.2.236"` prefix `[236] `, **emend `[['deformitate - quadam continetur','deformitate quadam continetur']]`**
  - `"do.3.213"` prefix `[213] `
  - `"br.65"`, `"br.262"`, `"br.316"` - single sections, prefixes `[65] `, `[262] `, `[316] `
  - `"or.69"` prefix `[69] ` · `"or.100"` prefix `[100] ` (spans into 101) · `"or.120"` prefix `[120] `

**MARKER STYLES: `orator` IS THE ONE TO WATCH.** `oratore1`-`oratore3` bracket **both** numerals -
`[LVI] [213]` - and `normalise()` strips both, so a De Oratore fragment may span sections and even
chapters freely. `brut` brackets its arabic sections and has no roman ones in the way. **`orator`
prints its chapter numerals UNBRACKETED with a period** (`XXI. [69]`, `XXIX. Sed inventus`), and those
are not strippable, exactly like De Senectute's `VI.`. **`or.69` and `or.100` both begin immediately
after a chapter numeral for this reason**, and no Orator fragment may cross one. This is now the
fourth distinct marker regime in the project; the full rule is in the plan file's STATUS header.

**ALL FIVE RHETORICAL PAGES ARE PURE ASCII.** No Greek, no mojibake, nothing to route around - a
pleasant change from `paradoxa` and the letters. `optgen` and `topica` were checked at the same time
and are equally clean, so v1.10.1 should be straightforward.

**TWO EMENDATIONS, BOTH DECLARED.**
- **I.33 *Vt* -> *Ut***: The Latin Library sets initial u as capital V on this page as it does in ad
  Brutum, where the same normalisation was made for *Vtinam* -> *Utinam* in v1.8.2. Same treatment.
- **II.236 *deformitate - quadam continetur* -> *deformitate quadam continetur***: a stray dash sitting
  between a noun and the adjective agreeing with it. **The two other dashes in that sentence are a real
  parenthesis** (*- nam id proxime quaeritur -*) and are kept. Do not "fix" those.

**THE `brutus` KEY IS SHARED, AND THAT IS DELIBERATE.** `sources.json` maps one `brutus` entry to
`cicero/brut`, and both Hortensius and Cicero have a work with that id, because **Hortensius' single
fragment IS a passage of Cicero's Brutus** (§6, cited `(Cicero, Brutus 6)`). `verify.js` prints a NOTE
about the sharing on every run - that line is expected, not a warning. The new Cicero fragments are
§§65, 262 and 316, so nothing overlaps; **if Brutus is ever expanded, do not take §6.**

**CROSS-LINKS BUILT INTO THIS BATCH, and there are more than usual.** **Brutus 65 judges Cato the
Elder** and **Brutus 262 judges Caesar**, both app authors, so both verdicts can be checked against
the actual excerpts (De Agri Cultura; De Bello Gallico VI.13). **De Oratore II.36 and Orator 120 are
the grand and the working version of the same claim about history**, nine years apart, and should be
read as a pair. **Orator 69 and Orator 100-101** are the long and the compressed statement of the
three *genera dicendi*. **Orator 100-101 answers the character Antonius of De Oratore**, who had
insisted the perfect orator never existed. **Brutus 316 is Cicero taking the advice of De Oratore
I.150.** Outside Cicero: **Quintilian** *Inst.* X on I.150, **Augustine** *De Doctrina Christiana* IV
on Orator 69, **Pro Caelio** on II.236, and **Sallust** on II.35-36.

**STILL TO BUILD IN THIS GROUP:** De Optimo Genere Oratorum 3 and Topica 2 (v1.10.1), then De Oratore
5 -> 8, Brutus 3 -> 5, Orator 3 -> 5 (v1.10.2, **rhetorical finished at 23 across 5**). Candidates
worth remembering for the top-ups: **De Oratore I.16-20** (the orator must know everything),
**II.216-235** (the rest of the wit programme, and the five questions Strabo sets), **III.177-198**
(prose rhythm); **Brutus 1-9** (the death of Hortensius, but §6 belongs to Hortensius), **Brutus
191-193**; **Orator 8-10** (Phidias and the Platonic form, referred to in the note on 100-101),
**Orator 234ff** (the clausula).

**DE FATO (3, NEW WORK) + DE RE PUBLICA 4 -> 5, SOMNIUM 4 -> 5, PARADOXA 2 -> 3 - v1.9.4,
2026-08-30. THE PHILOSOPHICAL GROUP IS CLOSED AT 48 ACROSS 10 WORKS.** `de-fato` had to be added to
`sources.json` (`cicero/fato`) and to `PHIL_ORDER` in `reorder_works.js`, straight after
`de-divinatione` whose sequel it is; then `create_works.js`.
- spec entries, all verified verbatim:
  - `"rep.2.5"` + `"rep.2.7"` joined by `" [...] [7] "`, prefix `[5] ` - drops the military half at 6
  - `"som.15": ["repub6", "Atque ut ego primum fletu represso", "defugisse videamini."]`, prefix `[15] `
  - `"par.42": ["paradoxa", "Quae est ista in commemoranda pecunia tua", "non hominum sermo neque possessiones tuae."]`
  - `"fat.10"`, `"fat.28"` + `"fat.30"` joined by `" [...] [30] "`, `"fat.42"`

**`fato` IS THE EASIEST SOURCE PAGE IN THE PROJECT SO FAR.** It contains **no non-ASCII characters at
all** - it transliterates its Greek into Latin letters (*Peri Dynaton*, *Logike*, *Argos Logos*) - so
there is nothing to emend and nothing to route around, and it marks sections `[n]`, so fragments may
span freely. Contrast `paradoxa`, on the same shelf, which cannot set Greek and produces mojibake.

**WHAT IS NOT ON THE LATIN LIBRARY FOR DE RE PUBLICA, and why the fifth excerpt is from book II.**
The page prints **only what the Vatican palimpsest preserves**. Everything transmitted instead by
quotation is simply absent, including the two most famous passages of the work outside the Somnium:
**III.33, the natural law** (*est quidem vera lex recta ratio naturae congruens*), which survives via
Lactantius, and **V.1, Ennius' *moribus antiquis res stat Romana virisque*** with Cicero's lament,
which survives via Augustine. `repub3`'s own section list jumps 28 -> 41 and `repub5` has only 3, 5, 6
and 7. **Do not go looking for them again.** If either is ever wanted, it needs a different host and a
`sources.json` entry pointing at it, which the pipeline does not currently support.

**MOJIBAKE STILL AVOIDED IN `paradoxa`, by where the extract starts.** The Greek running head of
Paradox VI prints as *ÜOti mÒnow ... ploÊsiow* immediately before `[42]`; the extract begins at
*Quae est ista* and never touches it. Sections 44-52 also carry a `~Danaum` crux and two `<...>`
supplements, so if Paradoxa is ever expanded past 3, start from 44 with care.

**KEPT AND FLAGGED, NOT EMENDED (no emendations in this release):** *quoi* for *cui* (Parad. 42),
*inprimet* for *imprimet* (Fat. 43), *inportantur* (Rep. II.7), and **the source's unclosed dash** at
*-obstructas eas partes* (Fat. 10), where TLL opens a parenthesis with a single hyphen and never
closes it. That is punctuation, not a non-word, so it stays.

**CROSS-LINKS BUILT INTO THIS BATCH.** **De Re Publica VI.15 and Tusculanae I.74 are the same
doctrine twelve years apart** and should always be read together. De Fato 10-11 names **Aulus
Hirtius**, an app author, as the dialogue's interlocutor, and its Socrates sequel is at *Tusc.* IV.80.
De Fato 28-30 carries the **Machiavelli** note (*Principe* XXV), the app's second after De Re Publica
I.45; the analysis is careful to say the two are not the same doctrine - Chrysippus defends total
determinism and only denies that it licenses inaction, Machiavelli denies that fortune is total - and
supports the "Machiavelli read Cicero" claim with *Principe* XVIII against *De Officiis* I.41.
De Re Publica II.5-7 points at **Cato the Elder**; Paradoxa 42-43 pairs with Paradoxa 34.

**PARADOXA STOICORUM (2, NEW WORK), DE AMICITIA 5 -> 8, DE SENECTUTE 5 -> 8 - v1.9.3, 2026-08-30.
THE PHILOSOPHICAL GROUP IS FINISHED AT 42 ACROSS 9 WORKS.** All three works were already mapped in
`sources.json`; only `paradoxa-stoicorum` needed `create_works.js`.
- spec entries, all verified verbatim:
  - `"par.1": ["paradoxa", "Animadverti, Brute, saepe Catonem", "ludens conieci in communes locos."]`, prefix `[1] `
  - `"par.34": ["paradoxa", "Quid est enim libertas?", "nihil faciat invitus, nihil dolens, nihil coactus."]`, prefix `[34] `
  - `"amic.44"`, `"amic.88"`, `"amic.89"` - single sections, prefixes `[44] `, `[88] `, `[89] `
  - `"sen.15"`, `"sen.39"` (+ `fix` for `40.` and `41.`), `"sen.62"` (+ `fix` for `63.`)

**MARKER STYLES - THE SENECTUTE CASE IS THE INTERESTING ONE.** `paradoxa` and `amic` print `[n]`:
nothing to do, spans are free. `senectute` prints **a bare arabic section number FOLLOWED BY A
PERIOD** - `40. Hinc patriae` - and `normalise()`'s `/\b\d+\. /` rule **does** strip that, so a
senectute fragment MAY span sections and still verify. What it must not do is print the source's own
numbering in the app, so each crossed marker needs a `fix` pair rewriting `' 40. Hinc'` to
`' [40] Hinc'`. **This is the opposite of De Divinatione** (v1.9.2), whose numbers have no period and
cannot be stripped at all. The distinction is exactly one character; check for the period before
deciding whether a fragment may span.
**What senectute fragments may NOT cross is a roman chapter numeral** - `VI.`, `XVIII.` - which is
unbracketed and unstrippable. Sen. 15 stops at `videamus.` precisely because `VI. A rebus gerendis`
follows, and Sen. 62 starts after `XVIII. 62.`.

**`apply_batch.js` CHANGED: `fix` now takes one pair or an array of pairs.** Sen. 39-41 spans three
printed sections and needs two rewrites. `fix: ['a','b']` still works; `fix: [['a','b'],['c','d']]` is
the new form. Backwards compatible - it branches on `Array.isArray(item.fix[0])`.

**MOJIBAKE IN `paradoxa`, AVOIDED RATHER THAN EMENDED.** The page cannot set Greek: section 4 prints
*parãdoja* where the text has παράδοξα, and section 41 prints *ploÊsiow* for
πλούσιος. The preface excerpt therefore stops at the end of section 3, and paradox VI (on wealth,
sections 42-52) was not used - it also carries a `~Danaum` crux and two `<...>` supplements. **If
Paradoxa is ever expanded, sections 42-44 are the obvious next pick** (*Animus hominis dives, non
arca*), and the Greek would have to be supplied by `emend` the way Ad Familiares XVI.8 does.

**KEPT AND FLAGGED, NOT EMENDED (no emendations in this release):** *volt* for *vult* (Parad. 34),
*volgus* and *inmortalibus* (Parad. 1-3), *ecfrenate* for *effrenate* and *inlecebris* for
*illecebris* (Sen. 39-41), *quoi* for *cui* (in the unused Parad. 42).

**CROSS-LINKS BUILT INTO THIS BATCH.** **Archytas of Tarentum appears in both De Amicitia 88 and De
Senectute 39-41**, which is why they were picked together. De Amicitia 88 is the **Somnium Scipionis
(De Re Publica VI.16) run backwards** and should be read against it. De Amicitia 89 quotes
**Terence** (*Andria*) and nods at the rumour that Laelius and Scipio wrote his plays. De Senectute 15
is the **index to the other five De Senectute excerpts**, one per charge. Parad. 1-3 cross-links to
**Tusculanae I.74** (Cato's death) and Parad. 34 to **Appius Claudius Caecus**, who is in De Senectute
16. Sen. 39-41 is aimed at Epicureanism, so it points at **Lucretius** and at **Tusculanae IV.68-69**.

**ACCURACY PASS FINDING (the standing pass over every fragment of a touched work).** De Senectute 32's
translations read "Milo of Croton" / "Milone di Crotone" where the Latin has only *Milo*. True, and
useful, but it is a gloss and the analysis already gives it - together with the good point that
Pythagoras was the other famous man of Croton. Removed from both translations. Nothing else in the
eighteen fragments needed changing.

**FORMATTING RULE: A BOLD SPAN CANNOT CONTAIN AN ITALIC ONE** (learned the hard way, 30/08/2026).
`js/markdown.js` renders bold with `/\*\*([^*]+?)\*\*/` and the character class **excludes `*`**, so:
- `***word***` is FINE and is the house style for a headline quotation - the bold rule matches the
  inner pair and the italic rule then wraps the whole thing.
- `**a *b* c**` **matches nothing at all** and leaks a literal `*` onto the page. This is easy to miss,
  because the text looks right in the source and only the rendered page is wrong.
- Write them side by side instead: `**Ennius**` next to `*Medea Exul*`, not `***Medea Exul* of Ennius**`.

Three fragments had it before anyone noticed - De Re Publica I.45 (v1.9.0), Tusculanae IV.68-69
(v1.9.1) and De Divinatione II.148 (v1.9.2) - all now rephrased. **The check is cheap, so run it after
any batch:** apply the two regexes from `js/markdown.js` to every `analysis`/`analysisIt`/`description`/
`descriptionIt`/`title`/`titleIt`/`english`/`italian` field and assert that no `*` survives.

**KEEP THE FILES NFC.** The same day, the v1.9.2 entry went into `js/changelog.js` with **decomposed
(NFD) accents** - `o` + combining grave instead of `ò` - 28 of them, where the rest of the file and
every other file in the repo is NFC. It renders identically and is invisible in a diff, and it was
only found because a later `str.count()` against the file returned 0 for text that was plainly there.
When generating Italian prose through a scratch script, either write `\uXXXX` escapes or normalise to
NFC before writing.

**POLICY CHANGE, v1.8.0 FOLLOW-UP (the user's instruction): MEND FIRST, TRIM LAST.** Where the source has
a plain defect and the right reading is not in doubt, check it against a second text and **correct it in
the app, saying so in the analysis** - do not throw away a sentence over a one-letter misprint. Poesia
Latina is the first place to look, but it was unreachable during this release (connection refused, http
and https), so the readings were checked against other texts of the letters instead; if no second text
can be found, the correction may still be made and flagged as unconfirmed. **Several defects in one
passage are fine when each is separately certain** - Att. I.18 carries three. Trimming is now only for
readings that are genuinely open (Verr. II.2.32-33, the tail of II.3.120, the *lictor* MSS note in
Q.fr. I.1.13). `emend` also now covers **a declared orthographic normalisation** (*Vtinam* -> *Utinam*).
It still never covers variant readings.

**TRANSLATION-ACCURACY PASS (new in v1.7.1, at the user's request).** Every fragment of both speeches,
new and old, re-read clause by clause against the Latin - mood and type of subjunctive, tense, voice,
ellipsis, negation scope, pronoun reference, idiom - checking for additions and omissions and for
EN/IT agreement. **Done by re-parsing, never by consulting a published translation**, so the renderings
stay original. Corrections to v1.7.0 fragments (**tags deliberately not bumped**): I.1-2 EN dropped an
added possessive in *all memory of **our** discords*, and its opening clause was restructured in both
languages; IV.1-2 IT turned *maximis senatus laudibus ornatus est* from an agent back into an ablative
of means (*onorato **con** le più alte lodi*).
**v1.7.2 findings** (six, tags again not bumped): XIV.12 EN+IT had *me ovantem et prope triumphantem* as
"almost in ovation and almost in triumph" - *prope* governs only *triumphantem*, and doubling it flattens
a deliberate gradation; XIV.31 EN+IT read *pro patria ... reddita* as a dative ("paid to one's country");
XIV.32 EN gave *impii* as "traitors", losing the *impii* / *piorum sedem* pair the paragraph turns on;
II.1 EN had dropped the noun from *impios civis* and rendered *poenas dare* unidiomatically;
II.118-119 softened *parturit* to "carrying" / "porta in grembo" in a sentence built on the labour
metaphor, and had one ungrammatical Italian clause at *de te tu videris*. One finding in this release's
own new work: II.28-29 supplied a first-person plural for the verbless third-person *omnes ergo in culpa*.
**Two source defects were found and handled rather than corrected** - see the II.118-119 and XIV.23
entries above.
**v1.7.3 findings: none in the existing fragments.** Pro Caelio 32, 33-34 and 42 (all v1.7.0) were
checked clause by clause and needed no corrections, which is worth recording - the v1.7.0 work was
done to a higher standard than the v1.5.0 Philippica II fragments. Four tightenings were made to
v1.7.3's own new excerpts before shipping (*liceat esse otiosis* had lost its infinitive at 1;
*nostras domus* had its noun left implied at 18; *facis ut nequiquam velim* was loose at 37).
**The pass is now a standing part of every release.**

**v1.7.0 passages, for the record.** Pro Caelio (`cael`): **32** the *fratre volui dicere* slip +
*amicam omnium*; **33-34** Appius Claudius Caecus (the blind-so-he-won't-see-her joke; closes on
*pacem Pyrrhi / aquam adduxi / viam munivi*); **42** *detur aliquid aetati* + the list of limits.
**§36 deliberately excluded (explicit).** In Pisonem (`piso`): **ch. I** the face + smoke-blackened
*imagines*; **ch. X** Gabinius dancing / *fortunae rotam*, then *rei publicae consulendo* etymology;
**ch. XXVIII** the *admissarius* who *adhinnivit*, the lame man with the ball. Philippica I (`phil1`):
**1-2** the Tellus amnesty (Athenian Greek word) + imperfects for the Antony who behaved; **33-34**
*libertate esse parem ceteris, principem dignitate* + *oderint dum metuant* (**cross-ref: the Accius
Atreus fragment in the Archaic era**); **38** *mihi fere satis est*. Philippica IV (`phil4`): **1-2**
*verbo* vs *re* + Octavian's private army; **8** the chiasmus (**shortest fragment in the app, 250
chars**); **15** *scelere par, industria inferior*. Philippica XIV (`phil14`): **1-2** saga/toga;
**12** *hostium dico; ita, inquam, hostium*; **31-32** the Martian legion monument, *O fortunata
mors*, *brevis a natura vita... memoria sempiterna*.

- **In Pisonem** (`in-pisonem`) - 55 BC, published not delivered. **8 fragments**; +5 in v1.7.4,
  order I · VI · X · XI · XIX · XXVI · XXVIII · XLI, spread over all 41 chapters.
  **Cited BY CHAPTER** (see the exception note below). **`apply_batch.js` now sorts these correctly** -
  it parses the Roman numeral when there is no Arabic one - so the old "reorder by hand" warning is
  obsolete.
  - **VI (v1.7.4)** the morning call: *Meministine, caenum ...*, the *gurgustium* at the fifth hour,
    *involuto capite soleatum*, the *popina* breathed over them, *vinulenta medicamina*, and
    *turpissime ructando eiecisti*. Three words for a dive in five lines (*gurgustium*, *popina*,
    *ganea*). **Shortest in the work, 493 chars**; one single question; closes on a *cum ... tum* pair.
    **Starts mid-chapter** at *Meministine*.
  - **XI (v1.7.4)** the Seplasia of Capua rejecting a *Campanus consul*; opening tetracolon *magnum
    nomen est, magna species, magna dignitas, magna maiestas consulis* knocked down by **five**
    negative clauses sharing three verbs; Gabinius's *madentes cincinnorum fimbriae* +
    *purpurissatae buccae*; then the swerve into flattering present-day Capua. **Trimmed** at
    *multitudine redundat*, before the chapter turns to Cicero's burnt house.
  - **XIX (v1.7.4)** **the one serious page.** *Fortunae enim ista tela sunt non culpae; supplicium
    autem est poena peccati*, proved on Regulus, Marius, Marcellus. Quotes **Ennius's *Thyestes***
    and disowns it in the same breath as moving *volgi animos non sapientium* (**cross-ref: Ennius,
    Archaic era - as Pro Caelio 18 also does**). *Quae est igitur poena ...?* answered with a job
    description, not a torture. **Trimmed** at *litteram mittere ausus*, before the Torquatus list.
  - **XXVI (v1.7.4)** ***O tenebrae, o lutum, o sordes, o paterni generis oblite, materni vix memor!***
    Four vocatives, no verb, first three things not people. The Milan *praeco* grandfather; Crassus
    and Cotta hunting the Alps for a triumph (*specillis* = surgical probes, **not** a lens); the
    grecism *idiotae* in quotation marks, Piso's own Epicurean word handed back. **Trimmed** at
    *praeclara duxerunt*.
  - **XLI (v1.7.4)** the close. *Non eventis sed factis cuiusque fortunam ponderari* / *neque in
    tabellis paucorum iudicum sed in sententiis omnium civium* - the speech needs this, because Piso
    was never prosecuted. **Ten** groups already condemning him; four *qui* clauses ending on *qui se
    ipse condemnet*; **eleven** participles with four *sine* phrases among them; one word to close,
    *vidi*; the *sordidum* / *sordidatum* pun. **Trimmed** before the FRAGMENTA section.
  - v1.7.0 base: **ch. I** the *frons* and the smoke-blackened *imagines*; **ch. X** Gabinius dancing
    naked / *fortunae rotam*, then *rei publicae consulendo*; **ch. XXVIII** the *admissarius* who
    *adhinnivit* and the lame man with the ball. **All three re-checked in v1.7.4**; ch. I and ch.
    XXVIII needed the *frons* rendering made consistent ("brow", not "face" then "forehead").

**CITATION EXCEPTION - In Pisonem.** TLL prints this speech with **chapter divisions only, no section
numbers** (unlike every other Cicero speech here), so the app cites it as `(In Pisonem, ch. I)` and
the first fragment's analysis explains why. If a section-numbered text is sourced later, these three
citations can be converted. `verify.js` now strips `[IVXLC]`-style chapter markers so they stay
machine-checked.

**Structural note for the Verrines - RESOLVED 25/08/2026.** `in-verrem` was one work by the user's
decision of 2026-08-20, with a standing instruction to ask before splitting. Asked and answered: the
user chose **all seven parts as sibling works** inside the Speeches group, done in v1.7.5. Ids:
`in-verrem-divinatio`, `in-verrem-i`, `in-verrem-ii-1` ... `in-verrem-ii-5`. The three pre-split
fragments were routed by citation into II.4 and II.5 and **keep their `1.5.0` tags**, exactly as the
In Catilinam split did in v1.6.0. Citations were already book-qualified (`(In Verrem II.4.77)`) so
none of them changed. **Works with zero fragments are hidden by `PracticeBank.works()`**, so the five
empty ones do not appear in the chooser until v1.7.6 fills them.

### Still to build
**v1.7.0, agreed with the user 2026-08-20:** more speeches, still 3 fragments per work.
- **Pro Caelio** (`cicero/cael.shtml` - confirmed 200): the Appius Claudius Caecus prosopopoeia scolding
  Clodia (33-34), the "young men need some latitude" defence, and the Palatine Medea. 3 fragments.
- **In Pisonem** (`cicero/piso.shtml` - confirmed 200; NB the speech's opening is fragmentary in the
  transmission): the brow-and-face invective, the Epicurean dinners, one provincial-misgovernment stretch.
- **Philippics I, IV and XIV** (`phil1`, `phil4`, `phil14` - all confirmed 200), 3 each: the opening of the
  series (still conciliatory), the short one delivered to the people, and the last speech Cicero ever gave.
- Deliberately NOT split: **In Verrem** stays one work (user's call, 2026-08-20).
- Deliberately skipped: **Philippica II.44** (Antony's youth) - explicitly sexual invective; II.63 carries
  the same register. Add only if the user asks.

**AFTER the speeches:**
- ~~**Letters**~~ **DONE in v1.8.0** (16 across 4 works - see the Letters section above).
- **Philosophical works** (`philosophical`): De Amicitia (existing 20 + 2), De Senectute, Somnium Scipionis,
  Tusculanae (Damocles), De Officiis (Regulus).
- **Rhetorical works** (`rhetorical`): De Oratore (I.16-18, II.216-219 on wit), Brutus (313-316 - NOT §6, which
  is Hortensius's fragment), Orator (69), De Optimo Genere Oratorum (14, *non verbum pro verbo*).
