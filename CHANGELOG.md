# Changelog

All notable changes to this project are documented in this file.

The format is loosely based on [Keep a Changelog](https://keepachangelog.com/),
with simple date-based entries. The app is plain HTML/CSS/vanilla JavaScript with
no build step and no dependencies.

## [2.1.6] - 2026-11-30

**VIRGIL, AENEID IV BROUGHT FORWARD (the user, urgent request): DIDO.** 6 new excerpts; bank 750 -> **756**; Aeneis
7 -> **13** (I 6, III 1, IV 6). Aeneid V's Palinurus (same planned release) not included. Cache `?v=290`.

### Added - Aeneis IV (6)
vv. 1-29 (*agnosco veteris vestigia flammae*; Lucretius IV.1058-1078; Dante Purg. XXX.48), 173-197 (*Fama*), 305-330
(*perfide*; Catullus 64 vv. 132-153), 607-629 (the curse; Catullus 64 vv. 186-201; Hannibal), **642-671** (the suicide;
the plan had 642-666, extended at the user's request to the end of the simile), 688-705 (Iris). No emends.

### Fixed - the scansion tool
- **`readHyp` read only `<div class="line">`** and silently skipped verses tagged `line hypermetric`, `line halfline`
  and `line selected`. That was the cause of "Book III ~6 lines off" in [2.1.5], and the statement there that hypotactic
  drops *nexaeque* (Aen. I.448) is **WRONG**: it was read from output cut at 70 characters. The override for I.448 and
  the +-10 window are gone. Georg. IV.563 really is absent from the page and stays the only hand-scanned verse.
- The counts in [2.1.4] and [2.1.5] ("833/833", "970/970 agree") included 2 and 3 hand-scanned verses. The tool now
  prints compared / by hand / to settle separately, and lists every match with a different spelling (20, all read: none
  affects the scansion). Now: **1121 verses, 1120 compared and agreeing, 1 by hand**; 0 earlier codes changed.
- Georg. I.332 and Aen. IV.667 (hiatus without a flag) are in `HIATUS` and compared; hypermetric last syllables accepted.
- **New `tools/audit_scansion.js`**: checks every verse as drawn (feet, one main caesura at a word end, the exact letters
  every elision drops, *h*, prodelision). 472 elisions, 0 problems.
- `js/scansion.js`: in-hi-ans, ad-huc, per-hi-bent, post-hac; ad-lo-, sub-li-, ob-la-; Coe-o; I-ar-bas.

- `js/advanced.js`: a caesura next to an opening quote is drawn before it (*ait. | 'sic*, Aen. IV.660), and the readings
  drop single quotes like double ones. Browser: the six excerpts with every option on, EN and IT, desktop and
  375px, console read (no errors).

### Fixed - notes and translations
- 47 replacements by `batch/verg2106_fix_notes.js` (Ecl. 6-7, Georgics I, Aeneid I, EN + IT): wrong figures (chiasmus
  for synchysis / anaphora / polyptoton), *terra tremit* called spondaic, Corydon "swearing" by Hybla's thyme, Varro
  as Virgil's "old friend", unsupported manuscript claims, a "Perseus slip" that was our own comparison, Lucretius's
  words overstated, the Trojans "in sight of Italy".
- The translation-accuracy pass skipped in 2.1.4 and 2.1.5 done: 5 lines changed (Georg. I.464, 466 EN + IT; Aen.
  I.628-629 EN).
- The hypotactic pages of 2.1.4 and 2.1.5 had been fetched with a browser User-Agent; fetch them with plain curl.

### Verification
- verify 608/0 (6/6 new); check_verses 128/0; check_numbering 298/0; check_metres 307/307; lint_markdown,
  lint_register, lint_ablatives 0; check_context 0 for 2.1.3-2.1.6; lint_translations: only the 4 older flags.

## [2.1.5] - 2026-11-29

**VIRGIL, "RELEASE 8" BROUGHT FORWARD (the user, urgent): THE AENEID BEGINS, BOOK I.** 6 new excerpts; bank 744
-> **750**; Aeneis 1 -> **7** (I 6, III 1). R5, R6 (Georgics II-III, the bees) and the owed Eclogue top-up are still
to come. The What's New says once that the Aeneid books are covered unevenly on purpose. Cache `?v=289`.

### Added - Aeneis I (6)
| excerpt | what it is |
|---|---|
| vv. 1-11 | the proem: *Arma virumque*, Troy to Rome in one period, *Tantaene animis caelestibus irae?* (the grand style; Ecl. 6's refused "kings and battles") |
| vv. 12-33 | *Urbs antiqua fuit*: Carthage (Sallust Cat. 10), Juno's grudges, *Tantae molis erat* |
| vv. 81-101 | the storm and *O terque quaterque beati* (Odyssey V; Georg. I.311-334) |
| vv. 254-282 | Jupiter's prophecy, 3-30-300, Ilus > Iulus, *imperium sine fine*, *gentem togatam* (Ennius's Ilia; Suetonius on Augustus) |
| vv. 441-465 | the paintings in Juno's temple, *sunt lacrimae rerum* (ekphrasis; Catullus 64 vv. 50-70) |
| vv. 613-630 | Dido's welcome, *non ignara mali* (*iactatam* answers the proem's *iactatus*; Catullus 64 vv. 132-153; Hannibal) |

- Range adjusted: 254-279 -> **254-282** (v. 279 ends on *Quin aspera Iuno,*).
- **Macrons:** the Latin Library prints Aen. I.1-33 macronised. The app prints no vowel lengths, so they are stripped
  from the passages, and `tools/strip.js` `normalise()` and `tools/check_verses.js` now ignore U+0304 (a diaeresis
  is kept). Said in the notes.
- **Emends** (dashes -> brackets, the Eclogue precedent): I.24-28 *Argis-- necdum ... honores.* -> *Argis / (necdum
  ... honores).*; I.267-268 *additur,--Ilus ... regno,--* -> *additur (Ilus ... regno),*.

### Changed - Advanced settings on the Aeneid
- `tools/build_scansion.js`: `aeneis-i..xii` -> hypotactic `aen1..aen12`; match window +-4 -> +-10 verses (Book III
  is ~6 lines off around v. 655); one OVERRIDE, **Aen. I.448**, hypermetric (*nexaeque* elides into v. 449's
  *aere*; hypotactic's text merges vv. 447-448 and drops the word). **970/970** verses agree (533 Ecl. + 300 Georg.
  + 137 Aen.); earlier data unchanged.
- `js/scansion.js`: **half-lines** (fewer than 12 syllables) are read as whole feet plus an incomplete one, type
  `P`, with no caesurae (Aen. III.661 *solamenque mali*); `.ft-P` grey like the last foot. New rules: *ru-unt*
  (uu after l/r is v only after a vowel); *Da-na-um* (no *au* before final m); *a-e-nis* (bronze, not *Aeneas*);
  *Si-mo-en-tis*; *Teucri* with *eu*; *La-vin-ja-que* (consonantal i, Aen. I.2); *dehinc* one syllable (synizesis
  across h, SYNIZ now takes a length).

### Verification
- verify 602/0 (6/6 new); check_verses 122/0; check_numbering 292/0; check_metres 301/301; lint_markdown,
  lint_register, lint_ablatives 0; check_context 0 for 2.1.5; lint_translations: only the 4 older flags.

## [2.1.4] - 2026-11-25

**VIRGIL, RELEASE 4 OF 13: GEORGICS I.** 7 new excerpts; bank 737 -> **744**; Georgica 7 -> **14** (Book I 7,
Book IV 7). Advanced settings extended to every Georgics excerpt. Cache `?v=286`.

### Added - Georgica I (7)
| excerpt | what it is |
|---|---|
| vv. 1-23 | the proem: the plan in four lines, Maecenas, the litany of country gods (vs Varro RR I.1's twelve gods) |
| vv. 24-42 | Octavian as the last god: land, sea or a new star (the Scorpion's claws = Libra), *ignaros viae* |
| vv. 43-70 | *Vere novo*; each land's gifts; Deucalion's stones and the *durum genus* (Lucretius V.925-944) |
| vv. 118-146 | the theodicy of labour, *labor omnia vicit improbus* (Hesiod; Lucretius V.1448-1457; Ecl. 10's *amor*) |
| vv. 311-334 | the storm, *boum labores* washed away; Jupiter's bolt vs Lucretius V.1218-1240 and VI.387-399 |
| vv. 463-488 | the portents at Caesar's death (Varro's *quid vesper serus vehat*; the *sidus Iulium*, Ecl. 9) |
| vv. 489-514 | Philippi, the future ploughman, the prayer, Laomedon, sickles into swords (Tibullus I.10; Res Gestae 2), the runaway chariot |

- Ranges adjusted from the plan so each excerpt holds whole sentences: 43-63 -> **43-70** (v. 63 ends on *ergo
  age, terrae*), 121-146 -> **118-146** (v. 121 opens on the tail of a sentence).
- **Emend:** Georg. I.55 *inussa* -> *iniussa* (not a word; every edition has *iniussa*). Kept as variants or
  spellings: *ac prius* (I.50, Perseus *at*), *lammina* (I.143), *Atho* (I.332), *vulgo*, *apparere*, *sepulcris*.
  Perseus brackets I.135 as suspect; kept, and said so in the note.
- Notes written with the user's theses from the start: the civil wars under the idyll, peace granted by power,
  *amor* vs *labor*, the *Georgics* as an answer to ruined farming, Virgil leaving things open (the chariot), the
  three styles (the middle style opens in vv. 1-23).

### Changed - Advanced settings on the Georgics
- `tools/build_scansion.js` maps `georgica-i..iv` to hypotactic's `geo1..geo4` (empty works skipped) and now
  accepts a long syllable left short in a *semihiatus* (*Rhodopeiae arces*, IV.461). Two verses hand-settled in
  OVERRIDES with reasons: I.332 (*Atho aut*, correptio) and IV.563 (*Illo Vergilium...*, missing from hypotactic's
  text). **833/833** verses agree (533 Eclogues + 300 Georgics); the Eclogue data is unchanged.
- `js/scansion.js` rules added: ë/ï/ü are vowels (*aëria*); Greek intervocalic i is a vowel (*Acheloia*, *Peneia*,
  *Rhodopeiae*, *Pleiadas*); prefix + consonantal i in *per-iuria* and *-iec-* (*obiectam*); *luo/ruo* compounds keep
  u vocalic (*diluit*, *proluit*, *erue*), while *uoluere* is *vol-ve-re*; *quam-vis*; *ad-suesce*; initial Greek
  *eu* (*Eurydice*, *Euphrates*, *Eumenides*) and *Deucalion*, *Orpheu*; *coercet* and *aerii* without diphthong;
  synizesis *fluviorum*; *eodem* synizesis narrowed to *eodemque* (Ecl. 8.81; Georg. I.483 has e-o-dem).
- Caesurae: when a line has no main pause at a clean word end, a word end swallowed by a synaloepha right after
  the position counts (*cursum atque* I.40, *caeruleosque implexae* IV.482), the mark set after the elided word;
  5 lines, all now with a main caesura (701 penthemimeral, 100 trochaic, 32 hephthemimeral).

### Follow-up (2026-11-28, no version bump, cache `?v=287`): caesuras in the readings
- Both reading panels (accentual and quantitative) now mark the caesurae computed for the Latin: ‖ main, | secondary,
  with the same hover names, after the word (and before the tie when the pause falls in a synaloepha).
  `renderReading` in `js/advanced.js`; `.rd-caes` in `css/styles.css`; both reading notes (EN + IT) say where to pause.

### Follow-up (2026-11-28, no version bump, cache `?v=288`): synaloephas drop only the vowel (+ m)
- The user's report: an elided syllable was marked whole (red in the Latin, struck through in the readings), as if
  *que* or *cum* vanished entirely. Now only the dropped letters are marked, from the nucleus to the end of the
  syllable (*atqu-e*, *curs-um*, *equid-em*; *h* does not block it: *mal-um hoc*), and the onset is still read with
  the next word. **Prodelision** before *est*/*es* (11 cases in the scanned verses: *causa est*, *certum est*,
  *me est*...): the word keeps its vowel and takes over the merged syllable's ictus and length, and the *e* of *est*
  is the dropped letter. New in `js/scansion.js`: `prodelision()` and `droppedLetters()`; used by `renderVerse` and
  `renderReading` in `js/advanced.js`; `.syn-drop` replaces `.sc-syl.syn`; the synaloepha hint, legend and both
  reading notes (EN + IT) explain it.

### Verification
- verify 596/0 (7/7 new); check_verses 116/0; check_numbering 286/0; check_metres 295/295; lint_markdown,
  lint_register, lint_ablatives 0; check_context 0 for 2.1.4; lint_translations: only the 4 older flags.

## [2.1.3] - 2026-11-24

**VIRGIL, RELEASE 3 OF 13 (Eclogues 6-10): THE BUCOLICA COMPLETE AT 30.** 12 new excerpts; bank 725 -> **737**;
every eclogue now has its own work in the nested chooser. Cache `?v=283`. Notes written with the user's theses from
the start (civil-war anguish, Tityrus before / Meliboeus after as a reading, love as madness, *amor* vs *labor*,
Virgil leaving things open, the snake, self-quotation as a signature, the central eclogues rising above pastoral).

### Added - Bucolica (12)
| excerpt | what it is |
|---|---|
| Ecl. 6 vv. 1-12 | the *recusatio* (Callimachus's *Aetia* prologue), *deductum carmen*, Apollo calls Virgil Tityrus (Ecl. 1.2 self-quoted); Varus |
| Ecl. 6 vv. 64-73 | Gallus on Helicon (Hesiod's *Theogony*), Linus and Hesiod's reed, the Grynean grove (Euphorion); Orpheus link |
| Ecl. 7 vv. 1-20 | Meliboeus's frame, *Arcades ambo*, Arcadia meets the Mincius (Sannazaro), *posthabui ... seria ludo* |
| Ecl. 7 vv. 61-70 | the last quatrains, *Corydon Corydon est*: a winner with no reasons given (vs Ecl. 3's draw) |
| Ecl. 8 vv. 37-50 | Damon: *ut vidi, ut perii* (Theocritus *Id.* 2 and 11), Love born of rocks, Medea; the refrain (Catullus 64) |
| Ecl. 8 vv. 64-84 | Alphesiboeus's spell (Theocritus *Id.* 2): *carmina* = charms, the snake (Ecl. 3.93), *Daphnis* / *daphne* |
| Ecl. 9 vv. 1-25 | *Haec mea sunt; veteres migrate coloni*, doves and the eagle, the broken beeches, Ecl. 5.40 self-quoted |
| Ecl. 9 vv. 26-50 | Varus and *superet modo Mantua*, Varius and Cinna, the *anser* pun, Galatea, the *sidus Iulium*, Ecl. 1.73 echoed |
| Ecl. 9 vv. 51-67 | *omnia fert aetas*, the wolf (Pliny, Plato), Bianor's tomb, the song postponed |
| Ecl. 10 vv. 1-15 | Arethusa, Lycoris = Cytheris, the nymphs' absence (Theocritus *Id.* 1), Gallus as Daphnis; *laborem* ... *Amor* |
| Ecl. 10 vv. 50-69 | *Omnia vincit Amor* vs *labor omnia vicit*; *Amores* as Gallus's book; Propertius I.18, Ariosto XIX and XXIII |
| Ecl. 10 vv. 70-77 | *Surgamus*: the basket (*texit*), the heavy shade, *frugibus* pointing to the Georgics; Ecl. 1 and Catullus 61 |

### Changed
- `sources.json` `_speakerTags`: Ecl. 7 (Meliboeus ME., Corydon CO., Thyrsis TH.) and Ecl. 9 (Lycidas LY., Moeris MO.).
- Ecl. 8's spell runs to v. 84 (planned 64-80) so that it ends on the refrain, not mid-sentence.
- `js/version-list.js`: the What's New list sorts its subjects numerically, so Eclogue 10 follows Eclogue 9 instead of
  coming before Eclogue 6.
- Declared corrections: Ecl. 7.5 *repondere* -> *respondere*; Ecl. 8.70 *caminibus* -> *carminibus* and *Vlixi* ->
  *Ulixi*; Ecl. 9.39 *Galarea* -> *Galatea*. Variants kept and explained: Ecl. 10.12 *Aonie* (Perseus *Aoniae*),
  Ecl. 10.61 *aut* (Perseus *ut*), and the page's old spellings (*saluos*, *saeuos*, *tuos*, *tuom*, *litis*,
  *fontis*, *frondis*). The page writes consonantal v as u throughout Ecl. 6-10 (kept).

### Follow-up (2026-11-24, no version bump, cache `?v=284`): Advanced settings for verse excerpts
- **New "Advanced settings" menu** on every Eclogue excerpt (all 30, 533 verses), in `js/advanced.js` (hooked from
  `js/practice.js`, which calls it for every excerpt; it shows only where every verse has scansion data). METRE: syllable
  quantities (– / ˘ above each syllable, dactyls blue, spondees gold, last foot grey, a dashed line opening each
  foot), caesurae (‖ main, | secondary: penthemimeral, trochaic of the 3rd foot, trihemimeral, hephthemimeral,
  bucolic diaeresis; no caesura after a monosyllabic preposition or inside a synaloepha), synaloephas in red with
  a tie. The three switches are remembered (localStorage `latinapp_adv`). READING: accentual (ictus on the first
  long of each foot, capitals + acute) and quantitative (long syllables with a doubled vowel; the last syllable
  counts long) panels below the Latin; ecclesiastical ae/oe = e; consonantal u written v; elided syllables struck
  through and tied. EN + IT strings `adv.*` in `js/i18n.js`; CSS in `css/styles.css` ("Advanced settings").
- **`js/scansion.js`** (engine: syllables, consonantal i/u, muta cum liquida, synaloepha, position, feet,
  caesurae, readings) and **`js/scansion-data.js`** (GENERATED: one code per syllable, L/S/E) by
  **`tools/build_scansion.js`**, which cross-checks every verse against the scanned Eclogues at hypotactic.com
  (syllable counts word by word, position/diphthong never short, codes make a hexameter). 533/533 agree.
- **Ecl. 5.57 mended**: *sub pedibus uidet* -> *sub pedibusque uidet* (Perseus; the page dropped *-que*, and the
  verse does not scan without it). Declared emend; the note's "On the text" now says so (EN + IT).

### Follow-up (2026-11-25, no version bump, cache `?v=285`): the user's notes on Eclogues 6 and 7
- Folded in place, EN + IT, into the four excerpts (analysis only; Latin, translations and scansion untouched;
  synced by `batch/verg2103_sync_notes.js`). **Ecl. 6.1-12:** Thalia, Muse of comedy, consecrated as the Muse of
  pastoral (her name = the *tenuis*/*humilis* style); Apollo's "Tityrus" + the same shepherds across the book ->
  Virgil kept his land (Ecl. 6 probably after Ecl. 9); the recusatio refuses kings and battles only, so Silenus's
  Lucretian cosmogony is no contradiction (pastoral rising above pastoral, unlike Ecl. 4); the dedication as Varus's
  celebration. **Ecl. 6.64-73:** new paragraph "Why so much praise": Gallus above the dedicatee, the land debt
  repaid in immortality, the closest friend until the fall, the lost poetry (ten lines; the Grynean poem), Servius's
  *laudes Galli* (doubted). **Ecl. 7.1-20:** Corydon = the Corydon of Ecl. 2 (Alexis, v. 55); Meliboeus perhaps
  the exile of Ecl. 1 remembering (left open); Arcadia as a fusion of Greece, Mantua and Sicily (Hybla, v. 37), a
  refuge from the civil wars, unlike Theocritus's real Sicily; its afterlife (Sannazaro, Tasso's *Aminta*, Poussin,
  the Arcadia academy of 1690); pleasure vs duty, nearly tragic in the *Aminta*. **Ecl. 7.61-70:** Corydon's myths
  explained by *brevitas*; Thyrsis blunter, and his roughness and irreverence (Priapus, vv. 33-36) as the likeliest
  reason he loses; what the poem leaves out compared with Ecl. 3 (prizes, friends or rivals, quatrains); "Corydon
  Corydon" answering Ecl. 2.69's *Corydon, Corydon, quae te dementia cepit!*
- One factual fix on the way: Arcadia is in the Peloponnese, not "central Greece".

### Verification
- verify 589/0 (12/12 new); check_verses 109/0; check_numbering 279/0; check_metres 288/288; lint_markdown,
  lint_register, lint_ablatives 0; check_context 0 for 2.1.3; lint_translations: only the 4 older flags.

## [2.1.2] - 2026-11-24

**VIRGIL, "RELEASE 7" BROUGHT FORWARD (the user needs it for class): Georgics IV, Aristaeus, Orpheus and Eurydice,
the signature.** 6 new excerpts; bank 719 -> **725**; Georgica 7 of 30 (all in Book IV). R3-R6 (the rest of the
Eclogues, Georgics I-III and the bees) are still to come, in their order. Cache `?v=281`.

### Added - Georgica IV (6)
| excerpt | what it is |
|---|---|
| Georg. IV vv. 315-332 | Aristaeus's complaint to Cyrene (Achilles and Thetis, *Iliad* I); the *bugonia*; the frame story |
| Georg. IV vv. 453-466 | Proteus: Eurydice and the snake in the grass (Ecl. 3.93); *te ... te ... te* |
| Georg. IV vv. 467-484 | the descent; the bird simile and the dead (reused in *Aen.* VI.306-308); Hell stands still |
| Georg. IV vv. 485-506 | *respexit*; *dementia*, *furor*, *omnis effusus labor*; Eurydice's only words; Ovid *Met.* X, Gluck |
| Georg. IV vv. 507-527 | the nightingale (Philomela, Procne's sister) and the *durus arator*; *Eurydicen vox ipsa* |
| Georg. IV vv. 559-566 | the *sphragis*: *Vergilium me*, Parthenope, *ignobile otium*, Ecl. 1.1 quoted; Atella 29 BC; the epitaph |

### Follow-up (2026-11-24, no version bump, cache `?v=282`)
- **The user's owed notes on Eclogues 4 and 5 folded in place** (EN + IT) into the seven v2.1.1 excerpts via
  `batch/verg2101_sync_notes.js` (analysis only). Ecl. 4: *False modesty, and the central eclogues*; *The great year
  and the ages of man* (Stoic cycles, Hesiod's five ages, Catullus 64 vv. 1-21 and 384-408, Aratus's Justice); *What
  the golden age brings, and why the ships go last* (the Argo, self-sufficiency); *A child, and the hope of 40 BC*
  (Octavian at 23 as a hope, not the baby; Brundisium); *Destiny, a boast, and a circle* (metaphor reading, the new
  innocent generation). Ecl. 5: *Friendship, the Epicurean good*; *Daphnis and Caesar* (funeral mourning, the chain to
  the confiscations, Ecl. 10's Gallus); *From grief to joy, and a protector for ever* (point by point, not word for
  word); *A signature, a handover and a date* (Georg. IV 559-566, relative dating). Nothing owed now on Ecl. 1-5.

### Verification
- verify 577/0 (6/6 new); check_verses 97/0; check_numbering 267/0; check_metres 276/276; lint_markdown,
  lint_register, lint_ablatives 0; check_context 0 for 2.1.2.

## [2.1.1] - 2026-11-23

**VIRGIL, RELEASE 2 OF 13 (end of Ecl. 3, Ecl. 4, Ecl. 5).** 9 new excerpts; bank 710 -> **719**; Bucolica 18 of 30.
Cache `?v=279`. Notes written with the user's Release 1 theses from the start.

### Added - Bucolica (9)
| excerpt | what it is |
|---|---|
| Ecl. 3 vv. 84-99 | the contest: Pollio, Bavius and Mevius (Horace's Epode 10), *latet anguis in herba* (Dante, Inf. VII.84) |
| Ecl. 3 vv. 100-111 | the two riddles (Servius: Caelius's grave; the hyacinth's AI), Palaemon's draw, *sat prata biberunt* |
| Ecl. 4 vv. 1-17 | *paulo maiora canamus* (Pascoli's *Myricae*), the Sibyl, Justice returns; the child (Antony and Octavia? Pollio?) |
| Ecl. 4 vv. 18-39 | the golden age grows with the child; the second Argo and Achilles; Catullus 64's lost age reversed |
| Ecl. 4 vv. 40-63 | the Fates' *currite* (Catullus 64), *incipe, parve puer*; Constantine and Dante (Purg. XXII); *qui non risere parenti* |
| Ecl. 5 vv. 1-19 | Menalcas and Mopsus: courtesy, no contest; Theocritus *Id.* 1 |
| Ecl. 5 vv. 20-44 | Daphnis's death: pathetic fallacy, the land dies (Georg. I.154), Caesar in Servius |
| Ecl. 5 vv. 56-80 | the apotheosis (25 lines answering 25), *deus, deus ille* (Lucretius V.8), *otia* (Ecl. 1), *Divus Iulius* |
| Ecl. 5 vv. 81-90 | the gifts: the pipe that taught Ecl. 2 and 3 (self-quotation, *sphragis*), Lycidas's crook (Theocritus *Id.* 7) |

### Changed
- `sources.json` `_speakerTags`: Ecl. 5 (Menalcas ME., Mopsus MO.).
- Declared corrections: dashes -> round brackets at Ecl. 3.93, 3.102, 3.104, 4.48; Ecl. 5.79 *Vt* -> *Ut* (the page
  writes consonantal v as u throughout Ecl. 5, kept). Variants kept and explained: Ecl. 4.62 *qui non risere parenti*
  (Perseus *cui ... parentes*), Ecl. 4.52 *laetantur*, 4.55 *vincat*, Ecl. 5.28 *silvaque*.

### Follow-up (2026-11-24, no version bump, cache `?v=280`)
- **The user's notes on the two Eclogue 3 excerpts folded in place** (EN + IT; `batch/verg2101_sync_notes.js`,
  analysis only). Ecl. 3.84-99: the snake hidden by the word order, *callida iunctura* (Horace, *AP* 47-48, given
  with the nuance that Horace means a joining of words, here it is placement); *A poet's thanks, and a snake that
  returns* (Pollio three times in five lines, the farm in the *Lives*, Ecl. 4 and 8; *occidet et serpens*, Ecl. 1 and
  9). Ecl. 3.100-111: the closing line as literal and metaphor, echoing Catullus 61 *claudite ostia ... lusimus satis*
  (vv. 231-232 in the app's numbering); *Two riddles, no answers, no winner*; *Full circle*. The user's notes on
  Ecl. 4 and 5 are deferred (they had no time). verify 571/0, check_context 0.

### Verification
- verify 571/0 (9/9 new); check_verses 91/0; check_numbering 261/0; check_metres 270/270; lint_markdown,
  lint_register, lint_ablatives 0; check_context 0 for 2.1.1 (names glossed in the notes).

## [2.1.0] - 2026-11-20

**VIRGIL, RELEASE 1 OF 13: THE TOP-UP BEGINS (Eclogues 1-3).** First step of the plan to bring Virgil to 100
(Bucolica 30, Georgica 30, Aeneid 40). 8 new excerpts + Ecl. 2 rebuilt; bank 702 -> **710**. Cache `?v=277`.

### Added - Bucolica (8 new + 1 rebuilt)
| excerpt | what it is |
|---|---|
| Ecl. 1 vv. 1-18 | *Tityre, tu patulae*: Tityrus at ease, Meliboeus in exile; the humble style |
| Ecl. 1 vv. 19-39 | Rome seen by a slave; *Libertas*; Galatea and Amaryllis |
| Ecl. 1 vv. 40-63 | the *iuvenis* (Octavian); *fortunate senex*; the *adynata* |
| Ecl. 1 vv. 64-83 | exile to Africa, Scythia, Britain; *impius miles*; the evening close |
| Ecl. 2 vv. 1-18 | **rebuilt** from the launch vv. 6-18 (keeps 2.0.0): the narrator's frame added; Theocritus *Id.* 11 |
| Ecl. 2 vv. 56-73 | *Corydon, Corydon, quae te dementia cepit*; the cure is work |
| Ecl. 3 vv. 1-15 | *cuium pecus* (Numitorius's parody); Theocritus *Id.* 4 and 5; aposiopesis |
| Ecl. 3 vv. 16-31 | the stolen goat; *stridenti stipula* (Milton's "scrannel pipes"); the heifer staked |
| Ecl. 3 vv. 44-59 | Alcimedon's cups with Orpheus; Palaemon judges; *amant alterna Camenae* |

### Changed
- **Virgil restructured** (`batch/verg2100_restructure.js`): three chooser groups on the Caesar pattern, one work per
  eclogue (`bucolica-1..10`) and per book (`georgica-i..iv`, `aeneis-i..xii`). Georg. IV 1-24 -> `georgica-iv`, Aen.
  III 655-665 -> `aeneis-iii` (both 2.0.0). `sources.json`: one key per eclogue/book.
- **The user's two jobs on the launch excerpts**: Georg. IV 1-24 and Aen. III 655-665 get short new descriptions,
  and their old long contexts are folded into new notes in the house shape (`batch/verg2100_old.js`,
  `batch/verg2100_sync.js`; Latin and translations untouched). Ecl. 2 got the same in its rebuild (Theocritus,
  Pollio's Alexander, *informis*). Translation fix: Ecl. 2 v. 16 *quamvis ... esses* "however fair you **were**".
- **Tooling**: `fetch_sections_perseus_verse.js` now splits Virgil's Perseus editions too (phi0690.phi001/002/003),
  dropping the interpolated Ecl. 1.17a so the numbering is the standard one (83 verses). `extract_verse.js` maps any
  page to its edition, reads Virgil's doubled page title and footer, and numbers a final verse with a variant.
  **Speaker tags**: `sources.json` `_speakerTags` + `strip.js` `applySpeakerTags` turn the page's speaker names
  (glued to the verse in Ecl. 1, on their own line in Ecl. 3) into Terence-style tags (ME., TI., DA., PA.) when a
  page is read by `extract_verse`, `verify` and `check_verses`.
- **Declared corrections**: Ecl. 1 v. 18 space (*Tityre, nobis*) and a doubled space in v. 17; Ecl. 2 v. 59
  *inmissi* -> *inmisi*; Ecl. 3 vv. 9 and 54 dashes -> round brackets.

### Follow-up (2026-11-23, no version bump, cache `?v=278`)
- **The user's notes on Release 1 folded in place** (EN + IT) in all nine new excerpts, via the part files and
  `batch/verg2100_sync_notes.js` (analysis only; Latin, translations and versions untouched). New paragraphs:
  Ecl. 1.1 *Tityrus before, Meliboeus after?* (with the evidence: the *Lives* vs Eclogue 9) and the Mantuan setting,
  the goat image, *nos* for all the dispossessed; Ecl. 1.19 Rome measured by a shepherd, Galatea like Catullus and
  Lesbia, the Mantua/Rome allegory as a statement, the open question of Amaryllis's fruit; Ecl. 1.40 *An Epicurean
  peace, granted from above* (Siro), the Theocritean bees (*Id.* 1.1, 7); Ecl. 1.64 Virgil's own verdict and the
  *Georgics* as an answer, *An open ending* with Tasso's Erminia (*Ger. lib.* VII, XIX); Ecl. 2.1 *Love as madness*
  (Ecl. 10's Gallus; Ariosto, *Furioso* XXIII); Ecl. 2.56 *A madman who sees his own madness* (*omnia vincit amor*
  vs Georg. I.145-146 *labor omnia vicit*); Ecl. 3.1 *How fast it escalates*; Ecl. 3.16 *Who attacks, who strikes*;
  Ecl. 3.44 *Coincidences, and the wrong reasons to sing* (the heifer stays the stake: vv. 108-111).
- Checked and nuanced: whether Virgil kept his farm is uncertain (ancient *Lives* say yes, Ecl. 9 suggests not), so
  "Tityrus before, Meliboeus after" is given as a reading; the *Georgics* "as an answer" to ruined farming is given as
  a common reading. verify 562/0, check_verses 82/0, check_numbering 252/0, lint_markdown 0.

### Verification
- verify 562/0; check_verses 82/0; check_numbering 252/0; check_metres 261/261; check_metre_quotes 54/0; lint_markdown,
  lint_register, lint_ablatives 0; check_context 2 prompts (false positives: *Musam*, *Aspice*); check_sections lists
  the new excerpts with the known line-for-line artefact.

## [2.0.0] - 2026-11-20

### Follow-up (same day, no version bump, cache `?v=275`)
- **Hyginus portrait added**: the user found a clean (no watermark) copy of the Pope Hyginus medallion; cropped to the
  square inside the circle (198 px) as `images_augustus/gaius-julius-hyginus.jpg`. The Alamy file stays uncommitted.
- **Gallus fr. 2 proofread by the user** against the lines on Wikipedia: they match, no change.
- **New metre page `iambic-strophe`** (EN + IT), named by the user: trimeter + dimeter, Archilochus -> Horace,
  Epodes 1-10; examples Epode 10 vv. 1-2 (all ancipites short) and vv. 15-16 (all long). ASSIGN `horace-epodi`;
  `check_metre_quotes.js` SHAPE `iambic-strophe` (IAMB / IAMB_END). check_metre_quotes 54/0, check_metres 253/253.
- **Stale metre-page lines fixed** (`batch/aug200_metre_stale.js`, 9 EN + 9 IT): hexameter, Sapphic, greater
  asclepiad, glyconic and elegiac pages no longer say Horace or the elegists are "not in this app yet". Their
  scanned examples are still to be added.
- Sitemap 66 URLs.

### Follow-up 2 (same day, no version bump, cache `?v=276`)
- **Virgil: "The Three Styles: Virgil's Wheel"** (the user's request), a `###` inside Writing Style in
  `augustan_era_draft.md` and a bold line in `italian_translations_augustan.md` (a heading there would switch
  `build_content_it.js` out of the style section). Servius's preface to the *Bucolics* (*tres enim sunt characteres,
  humilis, medius, grandiloquus*); the *ille ego* lines; Spenser; John of Garland's *rota Vergilii* (described
  without its item list, which could not be confirmed); style is not difficulty (the *Georgics* are middle style but
  the hardest); Dante (Inf. I.85-87, DVE II.4, Inf. XXXII.1, Par. I.70-71, *comedìa* at Inf. XVI.128, XXI.2), with the
  canticles-as-three-registers reading framed as an interpretation.
- Plan for the Virgil top-up to 100 agreed (R1-R13); recorded in PROGRESS.md and the reference sheet as releases
  land.

**AUGUSTUS' AGE IS LIVE: THE THIRD ERA, AND THE BIGGEST RELEASE SO FAR.** The Golden Age of Latin literature goes
from "coming soon" to fourteen authors with full profiles, portraits, difficulty charts and **29 practice excerpts**,
all taken from `augustan_era_draft.md` and `italian_translations_augustan.md` (complete since 31/10/2026).
Bank 673 -> **702**. Cache `?v=274`.

### Added - authors (draft order: Augustus opens the era, Gallus before Virgil)
| author | tier (app evaluation) | excerpts | works |
|---|---|---|---|
| Augustus | D (Good Exercise) | 2 | Res Gestae 1-3, 20-21 |
| Vitruvius | C (Manageable) | 3 | De Architectura I.3.1-2, III.1.2-3, IX praef. 9-10 |
| Gallus | NC (Not Assessable) | 1 | fr. 2, the Qasr Ibrim papyrus |
| Virgil | A (Very Difficult) | 3 | Bucolica 2 vv. 6-18, Georgica IV vv. 1-24, Aeneis III vv. 655-665 (chooser) |
| Horace | S (Start Praying) | 3 | Carmina II.10, Epodi 10, Sermones I.5 vv. 1-26 (chooser) |
| Livy | B (Difficult) | 3 | AUC XXV.31.4-11, XXXIX.8.3-8, CXX (Seneca, Suas. 6.17, 6.22) |
| Tibullus | C | 2 | Elegiae I.3 vv. 1-10 + 53-58, I.10 vv. 1-14 |
| Sulpicia | C | 2 | Corpus Tibullianum III.13, III.18 |
| Propertius | A | 2 | Elegiae IV.7 vv. 1-18, IV.8 vv. 49-70 |
| Ovid | B | 3 | Amores I.9 vv. 1-20, Ars I vv. 135-162, Met. VIII vv. 823-842 + 875-878 (chooser) |
| Hyginus | D | 1 | Fabulae 220 (Cura) |
| Grattius | B | 1 | Cynegetica vv. 171-181 |
| Pompeius Trogus | C | 1 | Justin, Epitome XXXVIII.6.7-8 |
| Manilius | S | 2 | Astronomica IV vv. 1-16, V vv. 567-576 |

### Added - wiring
- `js/data.js`: era `augustus` available; `ERA_CONFIG.augustus` (images_augustus/, `__AUGUSTAN_MD__`); Italian names;
  `AUTHOR_DATES_IT` for dates that carry words; `datesFromText` accepts a floruit with no digit ("fl. late I century BC").
- Portrait notes (the user's classification): Augustus and Gallus are real sculptures (no note); Vitruvius, Virgil,
  Horace, Livy, Tibullus, Propertius, Ovid get `NOTE_ILLUSTRATION`; Sulpicia (the Pompeii "Sappho" fresco), Grattius
  (an anonymous marble head) and Hyginus (Pope Hyginus, his namesake) are `notLikeness`; Trogus `NOTE_NO_BUST`;
  Manilius is Dürer's "M. Manlius Romanus" (star chart, 1515).
- Images: Augustus cropped to head and shoulders (490x540); Manilius cropped to the figure; large files resized to
  640 px wide; `sextus-propertius.jpeg` -> `.jpg`. **Hyginus has no image yet**: the watermarked stock picture was
  not used, and Wikimedia Commons (public-domain copy, Artaud de Montor) rate-limited the download; the card shows
  the placeholder until `images_augustus/gaius-julius-hyginus.jpg` is added.
- `js/ratings.js`: 13 bar sets from the draft's per-criterion notes; Gallus Not Assessable. `js/home.js` MAINSTREAM:
  the nine mainstream authors of CLAUDE.md.
- `build_content.js` / `build_content_it.js`: Augustan key and anchors (the Italian file calls Grattius *Grazio*).
- `js/metres.js` ASSIGN: hexameter (Virgil, Sermones, Met., Grattius, Manilius), elegiac couplets (Gallus, Tibullus,
  Sulpicia, Propertius, Amores, Ars), Sapphic stanza (Carmina II.10). **Epodi 10 unlabelled**: the first iambic
  strophe has no page yet.
- `js/version-list.js` reads every live era (it had archaic and caesar hard-coded). Sitemap rebuilt: 65 URLs.

### Added - tooling
- `batch/aug200_parse.js` + `batch/aug200_build.js`: the 29 excerpts straight from the two draft files, verse
  line-for-line (first verse + every fifth, `[...]` at a gap with the count resuming), prose by `[n]` paragraph.
- `tools/sources.json`: 20 Augustan work ids (prefixed where two authors would share one) and an `_external` map for
  pages outside the Latin Library; `tools/fetch_sources.js` fetches those; `tools/strip.js`: `VERSE_PAGE` covers the
  Augustan verse pages, and a bare `&nbsp` (no semicolon, the Tibullus pages) is now read as a space.

### Declared corrections (each explained in an "About the text" paragraph, EN + IT)
- Vitruvius I.3.1-2: comma restored in *aedificatio, gnomonice*; *turrimque* -> *turriumque*; *distrtbutio venustatis*
  -> *distributio; venustatis*. Vitruvius III.1.2-3: *vertices* -> *verticem*, *ReIiqua* -> *Reliqua*,
  *conlocantum* -> *conlocatum*. Epodi 10: *ilics* -> *ilices*, full stop after *ruperit*.
- Typesetting: Georgica IV dashes -> brackets; Amores I.9 dash -> colon; Propertius *Lygdame,nil*; Met. VIII the
  narrator's opening quote and closing dash; Justin's bare section number 8. Vitruvius IX keeps Krohn's lower-case
  sentence openings (LacusCurtius), as the Livy excerpts keep their page's.
- **Gallus fr. 2 is not machine-verified**: Living Poets prints its apparatus inline in the text. Checked by hand.

### Verification
- verify 554/0 (28 of 29 new; Gallus by hand); check_verses 74/0; check_numbering 244/0; check_metres 0 failed;
  check_metre_quotes 50/0; lint_markdown, lint_register, lint_ablatives 0; lint_translations: 1 look (Sulpicia III.13
  IT, natural length); check_context: 16 name prompts for 2.0.0 (translation names the place; backlog item).

## [1.17.7] - 2026-11-19

**CATULLUS, RELEASE 8 OF 8: THE LIBER IS COMPLETE AT 60.** The last five *carmina docta*, written with every recorded
thesis built in (a *Translating it* paragraph, figures named and periphrases decoded in every note). *Carmina docta*
**20 of 20**; polymetra 20, epigrams 20: **Catullus 60, the plan finished.**

### Added - Carmina docta (5)
| excerpt | what it is |
|---|---|
| Carmen 66, vv. 39-50 | *invita, o regina*: mock-epic (Athos, the Chalybes); Virgil Aen. VI 460; Pope's *Rape of the Lock* |
| Carmen 67 | the gossiping door of Verona: **explicit banner**; *fides* in a comic key; Brescia and the Cidneo |
| Carmen 68, vv. 1-24 | the letter to Manius: shipwreck, *dulcem amaritiem* (Sappho), *multa satis lusi*, the brother |
| Carmen 68, vv. 41-72 | thanks to Allius: Muses, the double simile, Lesbia on the threshold (v. 47 lost, two pieces) |
| Carmen 68, vv. 89-104 | Troy, *commune sepulcrum*: the lament repeated word for word; the close of the run |

### Changed
- **Carmen 68 numbering**: Perseus prints vv. 41-160 as a separate poem numbered from 1 (`catullus.68a.json`, offset
  40); the app keeps the standard continuous numbering. V. 47 lost: two pieces (41-46, 48-72) joined by [...].
- **Declared corrections**: 68 v. 56, a stray full stop mid-sentence (*cessarent. tristique*) removed; 68 v. 101
  *simul* restored from Perseus (the page drops it and the line will not scan).
- **Cross-references, added in place**: Carmen 101 (-> 68); Carmen 65's note now says both parts of 68 are in the app,
  and glosses *Musarum ... fetus*.
- ASSIGN: all five elegiac couplets.

Notes on the text (explained in the notes): 66 *iuventus*, *stringere*; 67 v. 12 corrupt, *gnato*, *ut quaerendum*,
*Cycneae ... speculae*; 68 *Mani* (Perseus *Manli*), *torruerit*, *prona*, *ei*, *Graecae*.

Verification: **526 verbatim, 0 mismatched**; check_numbering 225/0; check_verses 60/0; check_metres 234 labelled, 0
failed; check_metre_quotes 50/0; check_context 0 for 1.17.7 (153 bank-wide); lint_register, lint_ablatives,
lint_markdown clean; check_sections: the line-for-line artefact only (67 v. 21 and 68 vv. 19-20, 89 aligned to the
Latin's sentence breaks). Bank **673**. Cache-bust: `?v=270` -> `?v=272` (271, then 272 for the release time, 19/11/2026 02:39 CET).

### Follow-up 2026-11-20 - the user's notes on Release 8 (the last)
- **Fix**: 68 vv. 89-104 said "a war over a broken marriage killed his brother", which reads as if the brother died in
  the Trojan War. Rewritten: Troy became a grave through a war over an adulteress, and the brother, dead there
  centuries later and not in any war, lies in that ground; the place, not the fighting, joins the stories.
- **New paragraphs**, English and Italian, next to the paragraph on the same theme:
  - 66 vv. 39-50: *Why the lock protests* (it speaks from the sky, cut to pay the vow, longing for the queen's head)
    and *Iron, in Lucretius and in the lock* (DRN V, about vv. 1281-1307, iron for the plough and for war; not in the
    app, cited without a link).
  - 67: *A rapid-fire dialogue* (Carmen 10's snatches vs a full dialogue; Horace's *Sermones*) and *Learned in
    manner, and a blameless door* (Carmen 16's rule; adultery comes in with people, not doors).
  - 68 vv. 1-24: *Grief that heals slowly* and *Three letters about poetry* (116, 65, 68).
  - 68 vv. 41-72: *Putting up with her* (68 belongs to the affair's middle years, 11/72/76/85 to the end; *era* and
    63) and *A debt, and a test* (Roman *officium*; Cicero, De Amicitia 79, in the app).
  - 68 vv. 89-104: *An open wound* (68 as a synthesis) and *Foscolo, the other way round*.
- **Foscolo in Carmen 101**: *An echo in Foscolo* (*In morte del fratello Giovanni*, 1803; *di gente in gente* = *multas
  per gentes*; checked, quoting only the stable opening, since the last tercet varies between printed versions).
- Verification: 526/0 verbatim; check_context 0 for 1.17.7 (153 bank-wide, unchanged); check_metres 0 failed;
  lint_markdown, lint_register, lint_ablatives clean. Cache-bust: `?v=272` -> `?v=273`.

## [1.17.6] - 2026-11-16

**CATULLUS, RELEASE 7 OF 8: THE END OF CARMEN 64, CARMEN 65, AND THE LOCK OF BERENICE.** Five excerpts, written with
the user's Release 5-6 theses built in (a *Translating it* paragraph and the figures of speech named in every note;
Aegeus as the innocent who pays; Bacchus as Ariadne's happier ending; the epilogue as the lost golden age).
*Carmina docta* now 15 of 20; the *Liber* is at **55 of 60**.

### Added - Carmina docta (5)
| excerpt | what it is |
|---|---|
| Carmen 64, vv. 238-253 | the forgotten sail, Aegeus's death, *qualem ... luctum ... talem*; Bacchus arrives for Ariadne |
| Carmen 64, vv. 323-337 | the Parcae's song: the refrain *currite ... fusi* (Virgil Ecl. 4 vv. 46-47), *nullus amor tali ... foedere* |
| Carmen 64, vv. 384-408 | the epilogue: the gods leave a world of crime (Aratus's Justice; Sallust Cat. 10 and 15) |
| Carmen 65 | to Hortalus: one 24-line sentence broken by a parenthesis of grief; v. 9 lost, built in two pieces; the apple |
| Carmen 66, vv. 1-14 | the Lock of Berenice: Conon, Endymion, the wedding night in the language of war |

### Changed
- **Carmen 64 by page line**: the page prints v. 23b and a row of asterisks after v. 253, but has no line where
  Perseus prints v. 378, so vv. 238-253 = page 239-254, vv. 323-337 = page 325-339, vv. 384-408 = page 385-409
  (recorded in `batch/cat1706_spec.json`).
- **Carmen 65**: v. 9 is lost; two pieces (1-8, 10-24) joined by [...], numbering resumes at 10, as for Carmen 51.
- **Declared correction**: 64 v. 395 *Amarunsia* (not a word) -> *Rhamnusia* (Perseus).
- **Cross-references, added in place**: Sallust *Cat.* 10 (-> 64 epilogue) and 15 (Catiline's son -> 64 vv. 401-402),
  Carmen 101 and the Hortensius entry (-> 65), Carmen 116 (*carmina Battiadae*, -> 65 and 66).
- ASSIGN: 64 dactylic hexameter; 65 and 66 elegiac couplets.

Notes on the text (all explained in the notes): 64 *infecti* (Perseus *inflati*) kept, *aereum*, *luctum*; *penates*
(Perseus *parentes*) kept; 65 *confectum* (Perseus *defectum*), *Ortale*, the question mark in v. 11; 66 *multis
... dearum* (Perseus *cunctis ... deorum*), *limine* (Perseus *lumine*), *Beroniceo*.

Verification: **521 verbatim, 0 mismatched**; check_numbering 220/0; check_verses 60/0; check_metres 229 labelled, 0
failed; check_metre_quotes 50/0; check_context 0 for 1.17.6 (153 bank-wide, unchanged); lint_register, lint_ablatives,
lint_markdown clean; check_sections 162 (the line-for-line artefact on the new excerpts; 65's v. 14 full stop fixed to
follow the Latin's dash). Bank **668**. Cache-bust: `?v=267` -> `?v=269` (268, then 269 for the release time, 16/11/2026 23:53 CET).

### Follow-up 2026-11-19 - the user's notes on Release 7
New paragraphs, English and Italian, next to the paragraph on the same theme (`batch/cat1706_frags_{a,b}.js`, copied
with `batch/cat17_sync.js`):
- 64 vv. 238-253: *Two fates, inverted* (peripeteia and poetic justice; the poem shows Bacchus arriving, not the
  marriage, which the existing paragraph already says).
- 64 vv. 323-337: *From broken promises to a perfect pact* (jarring and relieving; with 61 and 87).
- 64 vv. 384-408: *No ships needed* (corruption without ships; brevitas; the one hint, *cupida de mente*, -> Sallust
  Cat. 10's *avaritia*) and *Hard to understand, not just to translate* (every periphrasis and rare name decoded).
- 65: *Not an anacoluthon, and not exactly a hyperbaton* (a period with a parenthesis; the real hyperbaton of v. 7;
  Ciceronian for an orator) and *A letter that introduces a poem* (65 as 66's prelude; 68 may be another case; 116 as
  its mirror).
- 66: *Dense, then compressed* and *Vertere: translation as art* (Livius Andronicus, Plautus's *vortit barbare*; the
  speaking lock is Callimachus's own device, from the dedicatory epigram).
- Verification: 521/0 verbatim; check_context 0 for 1.17.6; check_metres 0 failed; lint_markdown, lint_register,
  lint_ablatives clean. Cache-bust: `?v=269` -> `?v=270`.

## [1.17.5] - 2026-11-16

**CATULLUS, RELEASE 6 OF 8: CARMEN 64, THE OPENING AND ARIADNE.** Five excerpts from the mini-epic, written with the
user's Release 5 theses built in (a translation-difficulty paragraph in every note; the broken foedus; furor).
*Carmina docta* now 10 of 20; the *Liber* is at **50 of 60**.

### Added - Carmina docta (5, one of them a rebuild)
| excerpt | what it is |
|---|---|
| Carmen 64, vv. 1-21 | the Argo and the Nereids, Peleus and Thetis: **rebuilt** from the launch vv. 1-7 (keeps tag 1.0.0), new note (Euripides/Ennius *Medea*, Pro Caelio 18) |
| Carmen 64, vv. 50-70 | the coverlet: Ariadne on Dia watching Theseus sail, *immemor*, *irrita ... promissa* |
| Carmen 64, vv. 132-153 | the lament, part 1: *perfide*, Carmen 70 reversed, the brother she gave up, Virgil's Dido (Aen. IV 305, 316, 366) |
| Carmen 64, vv. 186-201 | the lament, end: the Eumenides, *caelestum fidem*, *quali ... tali mente* |
| Carmen 64, vv. 215-237 | Aegeus's farewell: the black sails and the white, *memori ... corde* |

### Changed
- **Ranges by page line**: the page prints v. 23b (*progenies, salvete iter...*) as its own line, so after v. 23 page
  line N = v. N-1 (spec in `batch/cat1705_spec.json`, `from` in the builder).
- **Declared corrections**: v. 16 *atque alia* -> *siqua alia* (a word lost on the page; Perseus's reading), v. 142
  *aereii* -> *aerii*, v. 153 *iniacta* -> *iniecta* (misprints).
- **The launch excerpt** removed with `batch/cat1705_remove64.js` (saved to `batch/cat1705_old64.json`) before the
  rebuild; ASSIGN updated for all five (dactylic hexameter).
- **Cross-references, added in place**: Pro Caelio 18 (the Ennian *Medea*, -> 64 vv. 1-21), Carmen 30 (*immemor*,
  *irrita* words on the wind, -> 64), Carmen 70 (a lover's promises, -> 64 vv. 132-153).
- `tools/check_context.js` clears *Diae* on 64 vv. 50-70 (Dia is named in the nominative).

Notes on the text (all explained in the notes): *Aeetaeos*, *incanuit*; *utpote ... quae tum*, *alludebant*, *sed
neque*; *metuere* (manuscripts) kept against Perseus's *meminere*, *dessem*; *querellas*, *vae misera*; *longa* (Perseus
*longe*), *Erecthei*, *annuit*.

Verification: **516 verbatim, 0 mismatched**; check_numbering 215/0; check_verses 60/0; check_metres 224 labelled, 0
failed; check_metre_quotes 50/0 (the hexameter page's Carmen 64 examples still match the rebuilt excerpt); check_context
0 for 1.17.5; lint_register, lint_ablatives, lint_markdown clean; check_sections 158 (the line-for-line artefact on the
new excerpts; the one real slip, v. 135's *a!*, fixed). Bank **663**. Cache-bust: `?v=264` -> `?v=266` (265, then 266 for the release time, 16/11/2026 01:02 CET).

### Follow-up 2026-11-16 - the user's notes on Release 6
- **Fix**: v. 1 of 64 vv. 1-21 lacked its article: EN "The pines born ...", IT "I pini nati ...".
- **New paragraphs**, English and Italian, next to the paragraph on the same theme (inserted into
  `batch/cat1705_frags_{a,b}.js`, copied with `batch/cat17_sync.js`):
  - 64 vv. 1-21: *Figures in twenty-one lines, and a famous pine* (Ovid Met. I vv. 94-95, Tasso, *Aminta* Act I chorus
    *o guerra o merce ... il pino*, both checked; the three-line brevity), *The Callimachean poet, at full stretch*,
    *A golden age, lost* (the user's reading of the innocent first ship, set against the tradition in which the
    first ship is already part of the fall).
  - 64 vv. 50-70: *Shock, then lament, then anger*; *A story that keeps the wedding waiting* (vv. 50-264);
    *One theme, many variations* (61 ends well, 62 debates, 64 abandons).
  - 64 vv. 132-153: *Catullus in Ariadne's place* (85; the unburied soul, Aen. VI); *Ingratitude, and a cautionary
    lesson* (Ariosto, OF XXIII: Angelica never promised, Theseus did); Dido overshadowing Ariadne (one sentence).
  - 64 vv. 186-201: *A prayer that becomes a prophecy*; *Why we feel for her*; *Many endings* (Od. XI vv. 321-325,
    Hesiod Theog. vv. 947-949, Bacchus at vv. 251-264).
  - 64 vv. 215-237: *The innocent who pays* - the scapegoat reading weighed: Romeo and Juliet fits the strict sense
    (the prologue: *with their death bury their parents' strife*, checked), Aegeus only half (innocent, but his death
    reconciles nothing; closer to a curse on a house).
- Verification: 516/0 verbatim; check_context 0 for 1.17.5; check_metres 0 failed; lint_markdown, lint_register,
  lint_ablatives clean. Cache-bust: `?v=266` -> `?v=267`.

## [1.17.4] - 2026-11-15

**CATULLUS, RELEASE 5 OF 8: THE FIRST CARMINA DOCTA.** Five excerpts from the learned poems, five per release from
now on: the two wedding songs (61, 62) and the Attis (63). Two new metre pages. *Carmina docta* now 6 of 20; the
*Liber* is at **46 of 60**.

### Added - Carmina docta (5)
| excerpt | what it is |
|---|---|
| Carmen 61, vv. 1-35 | the invocation of Hymen: Helicon, the saffron veil, Junia like Venus, the bride bound like ivy |
| Carmen 61, vv. 211-235 | the end: *Torquatus volo parvulus*, Penelope and Telemachus, *claudite ostia* |
| Carmen 62, vv. 39-58 | girls against boys: the plucked flower and the vine married to the elm (page lines 41-60) |
| Carmen 63, vv. 1-26 | the Attis: the self-castration, the switch to the feminine at *citata*, the song to the Gallae |
| Carmen 63, vv. 50-73 | Attis wakes: *patria o mei creatrix*, *ego* fifteen times, *iam iam dolet quod egi* |

### Added - metre pages
- **Glyconic stanza** (`glyconic-stanza`): four glyconics and a pherecratean; examples 61 vv. 11-15 and vv. 216-219.
- **Galliambic** (`galliambic`): two halves of eight in the basic form; examples 63 v. 1 and v. 50.
- `tools/check_metre_quotes.js` SHAPE entries (GLYC, PHER, galliambic halves); `tools/check_metres.js` WORDS for both
  (EN/IT); ASSIGN for all five excerpts; `sitemap.xml` rebuilt (+2 URLs).

### Changed
- **Declared corrections** in Carmen 63: v. 5 *de volsit* -> *devolsit* (the page splits the word; Perseus *devolvit*),
  v. 60 *gyminasiis* -> *gymnasiis* (misprint).
- **Cross-references, added in place**: Carmen 11 (the flower, now -> 62), Carmen 101 (*vectus* over the sea, -> 63),
  DRN II vv. 646-659, 680 (Cybele's procession, -> 63).
- `batch/cat17_sync.js` also syncs translations, titles and descriptions; `tools/check_context.js` clears *Idae* on
  63 vv. 50-73 (Mount Ida is named in the nominative).

Notes on the text (all explained in the notes): 61 *Iunia* / Vinia, *roscido* / rosido, *lubet*, *approbet*,
*assiduo*; 62 *coluere* / accoluere, and the page's two asterisk rows after v. 32 (so page lines 41-60 = vv. 39-58);
63 *typanum tuum, Cybebe* / typanum, tubam Cybelles, *Cybebes*, *a* / ah, *figurast*, *tetuli*.

Verification: **512 verbatim, 0 mismatched** (two emendations in 63); check_numbering 211/0; check_verses 60/0;
check_metres 220 labelled, 0 failed; check_metre_quotes 50/0; check_context 0 for 1.17.4 (1 cleared); lint_register,
lint_ablatives, lint_markdown clean; check_sections 154 (the five new excerpts show the usual line-for-line artefact).
Bank **659**. Cache-bust: `?v=261` -> `?v=263` (262, then 263 for the release time, 15/11/2026 22:38 CET).

### Follow-up 2026-11-16 - the user's notes on Release 5
New paragraphs, English and Italian, each next to the paragraph on the same theme (inserted with
`batch/cat1704_frags_{a,b}.js`, copied into the bank with `batch/cat17_sync.js`): 61 vv. 1-35 *Dense, but short*
(short lines, little room for hyperbaton; the one long sentence, vv. 16-25) and *What Catullus could not have* (the
lawful, blessed, lasting marriage vs a secret affair; the pang as a hypothesis, since the dating is uncertain); 61 vv.
211-235 *Tenderness, even in competition* and *An echo in Virgil* (*claudite iam rivos, pueri; sat prata biberunt*,
Eclogues 3 v. 111, checked); 62 *A longer line, a little more work* (interlocked word order, vv. 43 and 51) and *Two
endings* (the general case ends well, Catullus's badly; the flower of 11 is *tactus*, touched, not trampled - the
trampling is Sappho's); 63 vv. 1-26 *A metre saved by one poem* (and Catullus's Attis as a Greek exile, against Ovid's
Phrygian boy in the Fasti), *A slave to a mistress: the elegists' theme* (the Attis-Catullus allegory as a reading;
Tibullus II.4 v. 1 and Propertius I.1 v. 7, checked) and *The lesson: furor*; 63 vv. 50-73 *Furor: two faces of one
word* (madness and divine inspiration; the closing prayer vv. 92-93 quoted from the page, *tuos*). Verification:
512/0 verbatim; check_context 0 for 1.17.4; check_metres 0 failed; lint_markdown, lint_register, lint_ablatives clean.
Cache-bust: `?v=263` -> `?v=264`.

## [1.17.3] - 2026-11-15

**CATULLUS, RELEASE 4 OF 8: THE EPIGRAMS ARE COMPLETE AT 20.** The last ten epigrams, and with them the second of
the three parts of the *Liber*. They answer the descent of Release 3: the *foedus* named outright (87, 109), the one
bright moment of Lesbia's return (107), and the book's last word, a declaration of war on Gellius (116).

### Added - Epigrammata (10)
| excerpt | what it is |
|---|---|
| Carmen 86 | Quintia is beautiful, Lesbia is beauty: *venustas* and *sal* against correct parts |
| Carmen 87 | no faith ever as great as mine: *fides*, *foedus*, *vere* in perfect symmetry |
| Carmen 92 | she curses me, so she loves me: Carmen 83 turned on Catullus himself |
| Carmen 93 | to Caesar: white or black, I do not care (Suetonius on the reconciliation) |
| Carmen 95, vv. 1-8 | Cinna's *Zmyrna*, nine years in the making, against Volusius (lost v. 4 marked [...]) |
| Carmen 96 | to Calvus, on the death of Quintilia: a consolation in a "perhaps" |
| Carmen 101 | the brother's grave: rebuilt from the launch excerpt (keeps tag 1.0.0), full new note |
| Carmen 107 | you came back, unhoped for: a day for the whitest mark |
| Carmen 109 | *aeternum hoc sanctae foedus amicitiae*: the ideal, named at last |
| Carmen 116, vv. 1-8 | the last poem: Callimachus offered to Gellius, refused, and war |

### Changed
- **Declared corrections**: Carmen 96 *Qvintiliae* -> *Quintiliae* (spelling); Carmen 116 v. 4 *mihi* restored (the
  page drops it and the line will not scan; from Perseus) and v. 7 the manuscripts' corrupt *evitabimus amitha*
  (*amitha* is not a word) -> *evitamus amictu* (Perseus and the standard editions).
- **Carmen 101** rebuilt through `batch/cat1703_remove101.js` (launch fragment saved to `batch/cat1703_old101.json`).
- **Cross-references to the new poems**, added in place: *De Bello Gallico IV.17* (Carmen 93) and Hortensius's
  *Brutus 6* (Carmen 95).

Notes on the text (all explained in the notes): 86 *pulcerrima*, *surripuit*; 87 *amata mea est* (Perseus *es*), no
*in* before *foedere*; 95 v. 4 lost, the Antimachus couplet printed apart as XCVb (quoted in the note), *pervoluent*;
96 *acceptumque*; 101 the page's punctuation; 107 *si quicquam ... optigit* (the manuscripts), *hac est optandus*.

Verification: **507 verbatim, 0 mismatched** (95 in two pieces, 96 one and 116 two emendations); check_numbering
206/0; check_verses 60/0; check_metres 215 labelled, 0 failed; check_metre_quotes 39/0; check_context 0 for 1.17.3
(154 bank-wide); lint_register, lint_ablatives, lint_markdown clean; check_sections 149 (+1: the line-for-line artefact
on 95 and 116, 107's boundary fixed). Bank **654**. Cache-bust: `?v=258` -> `?v=260` (259, then 260 for the release time).

### Follow-up 2026-11-15 - the user's notes on Release 4
One new paragraph in each of the ten notes (two in 116), English and Italian, next to the paragraph on the same theme:
*Beauty from within* (86: Quintia a statue, Lesbia an ideal); *Political words, a private soul* (87); *Both love,
neither wishes well* (92); *Freedom, and the recusatio* (93: no excuse needed, unlike the Augustan poets); *Polish, not
size, and an irony of history* (95: the labor limae taken further by Virgil and Horace; the lost Zmyrna; Volusius from
cacata carta to mackerel); *A perhaps, and a test passed* (96); *No "perhaps" here* (101: duty, and the Roman rite used
in earnest); *Hope, the last to fade* (107); *Under the protection of Fides* (109: the treaty tablets on the Capitol);
*A war in miniature* and *Who arranged the book?* (116). Verification: 507/0 verbatim; check_context 0 for 1.17.3;
lint_markdown 0; check_metres 0 failed. Cache-bust: `?v=260` -> `?v=261`.

## [1.17.2] - 2026-11-13

**CATULLUS, RELEASE 3 OF 8: THE FIRST TEN EPIGRAMS.** The elegiac poems where the *foedus* thesis is spelled out:
promises written on water, *amare* against *bene velle*, the prayer to be cured, and *odi et amo*. Written with the
user's theses from both rounds of notes built in (love as a pact kept by *fides*; one failure reveals a character;
the many faces of Lesbia; invective craft; weighing the evidence; turmoil made into poetry).

### Added - Epigrammata (10)
| excerpt | what it is |
|---|---|
| Carmen 70 | Lesbia's promise, written on the wind and running water (after Callimachus) |
| Carmen 72 | *amare magis, sed bene velle minus*: the key text of the lexicon; love as a father's love |
| Carmen 73 | everything is thankless: a friend's betrayal and the economy of gratitude |
| Carmen 75 | neither able to wish her well nor to stop loving her: ruined by his own *officium* |
| Carmen 76 | the prayer to be cured: *pietas*, *fides*, *foedus*; love as disease (Sappho's *torpor* again) |
| Carmen 77 | Rufus, almost certainly Caelius, poison of their friendship |
| Carmen 79 | "Lesbius" is *pulcer*: Clodius Pulcher and the incest rumour, as in Cicero |
| Carmen 83 | she insults me in front of her husband (before 59 BC): *uritur et loquitur* |
| Carmen 84 | Arrius and his aspirates: hypercorrection, social climbing, the Hionian Sea |
| Carmen 85 | *Odi et amo*: fourteen words, eight verbs, ending on *excrucior* |

### Changed
- **Cross-references to the new poems**, added in place: *Pro Caelio 32* (Carmen 79) and *Pro Caelio 1* (Carmen 77).
- **The elegiac couplets page** no longer says that one poem in the app is in elegiacs: it now points to the epigrams.

Notes on the text (all real variants, kept and explained): 73.4 *prodest* (a supplement; Perseus repeats *taedet*); 75.3
*optima*; 76.1 *siqua*, 76.3 *nec foedere nullo* (the manuscripts; editors *in ullo*), 76.10 word order, 76.21 *quae
mihi* (Perseus *hei mihi*), 76.23 *contra me ut*; 77 *ei*, *heu heu*; 79 *pulcer*, *natorum suavia* (Perseus
*notorum savia*); 84.1 *commoda* (Perseus *commode*), *affertur*. Two translation boundaries matched to the Latin full
stops (76 v. 15, 84 v. 5).

Verification: **498 verbatim, 0 mismatched**; check_numbering 197/0; check_verses 60/0; check_metres 206 labelled, 0
failed; check_metre_quotes 39/0; check_context 0 for 1.17.2 (154 bank-wide, -1); lint_register, lint_ablatives,
lint_markdown clean; lint_translations 3 (old); check_sections 148 (unchanged). Bank **645**. Cache-bust: `?v=255` -> `?v=257` (256, then 257 for the release time).

### Follow-up 2026-11-15 - the user's notes on Release 3
Folded in place into all ten notes, English and Italian (`batch/cat1702_frags_[a-c].js`, then
`batch/cat17_sync.js batch/cat1702_frags.js`). External references checked before adding them:
- **Carmen 70**: the compression that Martial will push to its limit; *Not a rule about women* (promises made in
  passion; the first cracks noticed at once).
- **Carmen 72**: *Together, then apart* (amare and bene velle united inside the foedus, split when it breaks; why he
  cannot let go, Carmen 8; why it ends in *odi et amo*; the Jupiter promise of 70 broken).
- **Carmen 73**: *A dark, almost nihilistic poem* (the friend turned enemy, unlike Alfenus).
- **Carmen 75**: *Two culprits* (her fault and his own misplaced devotion; the darkening sequence).
- **Carmen 76**: *A crescendo, and a battle* (innocence claimed outright, unlike 75; the vocabulary of war; help "at
  the very point of death"); love as disease linked to Lucretius *De Rerum Natura IV, vv. 1058-1078* (*ulcus*); no
  memory of the good days, unlike 8; the gloomiest poem in the book.
- **Carmen 77**: the snake of *subrepsti*, with Virgil *Eclogues* 3.93 *latet anguis in herba*; betrayal from inside a
  friendship in good times; the hyperbole as a measure of pain; the order of the book.
- **Carmen 79**: *A common enemy, and a hidden name* (Cicero and Catullus against Clodius; the code as game and as
  prudence; the savage last line).
- **Carmen 83**: *If he is right, and if he is not* (both burning; or love's self-deception), with Ariosto's
  *Orlando Furioso* canto XXIII (Orlando's excuses about Medoro).
- **Carmen 84**: *A break from the gloom* (a comedy in twelve lines; unlike Suffenus, no lesson).
- **Carmen 85**: *The natural conclusion* (bene velle turned to hate, love persisting; the opposites side by side);
  Petrarch's *Pace non trovo* (*Canzoniere* 134); *Why it is a cliché*; the first poem to try reading aloud in metre.
Also: *De Rerum Natura IV, vv. 1058-1078* now points to Carmen 76. Verification: 498/0 verbatim; check_context 0 for
1.17.2 (154 bank-wide); lint_markdown 0. Cache-bust: `?v=257` -> `?v=258`.

## [1.17.1] - 2026-11-11

**CATULLUS, RELEASE 2 OF 8: THE POLYMETRA ARE COMPLETE AT 20.** The second ten short poems, written with the
user's theses from the Release 1 notes built in from the start (small subjects worth epic care; epic and colloquial
words as one engine; Lesbia's portrait against Cicero's; love and friendship as a *foedus* kept by *fides*; *otium*
and self-control; the man and the work judged apart).

### Added - Polymetra (10)
| excerpt | what it is |
|---|---|
| Carmen 22 | Suffenus: charming in life, a bumpkin on the page; luxury books against *labor limae*; the bag on our back |
| Carmen 30 | to Alfenus, the friend who broke faith: *Fides* as a goddess; the only greater asclepiad poem |
| Carmen 31 | home at Sirmio after Bithynia (56 BC): *ocelle* for a peninsula; the good *otium* |
| Carmen 32 | to Ipsitilla (**explicit**): the tenderest words for the crudest request; a finite number against 5 and 7 |
| Carmen 36 | Volusius's Annals into the fire (**explicit** frame): Lesbia's witty vow, a mock-hymn to Venus |
| Carmen 41 | Ameana and her ten thousand (**explicit**): invective, a legal parody, Mamurra behind her |
| Carmen 46 | spring, and time to leave Bithynia: *iam* four times, joy in the body |
| Carmen 49 | to Cicero, best of advocates from the worst of poets: sincere or ironic |
| Carmen 50 | to Calvus after an evening of verse: love's symptoms for a friend; paired with 51 |
| Carmen 51 | Sappho translated, with the lost v. 8 marked [...] and the *otium* stanza |

### Added - other
- **Metre page: Greater Asclepiad** (English and Italian), scanned on Carmen 30 vv. 1 and 11; `check_metre_quotes.js`
  knows its shape, `check_metres.js` its name; metre labels for 22 and 31 (choliambic), 30, 51 (Sapphic). Sitemap
  regenerated (12 metre pages).
- `tools/extract_poem.js` reads the page's misprinted heading for Carmen 49 (*IL.* for *XLIX.*).
- `batch/cat1701_frags.js` builds an excerpt with a manuscript lacuna (Carmen 51: two pieces, `from` [1, 9], `nums`
  with a null on the [...] line), and `batch/cat17_sync.js` copies notes from any Catullus builder into the bank.
- **Declared normalisation**: Carmen 36 v. 12 *Vriosque* -> *Uriosque* (`emend`).

### Changed
- **Cross-references to the new poems**, added in place: *De Coniuratione Catilinae 10* (Carmen 51, *otium*),
  *De Amicitia 64* (Carmen 30, the friend who deserts *in malis*), *Pro Caelio 1* (Carmen 49), *De Rerum Natura
  III, vv. 152-160* (Carmen 51, Sappho's symptoms).

Verification: **488 verbatim, 0 mismatched** (Carmen 51 in 2 pieces, Carmen 36 1 emended); check_numbering 187/0;
check_verses 60/0; check_metres 196 labelled, 0 failed; check_metre_quotes 39/0; check_context 0 for 1.17.1 (155
bank-wide); lint_register, lint_ablatives, lint_markdown clean; lint_translations 3 (old). check_sections 148 (+1,
Carmen 36, the line-for-line artefact). Bank **635**. Cache-bust: `?v=252` -> `?v=254` (253, then 254 for the release time).

### Follow-up 2026-11-13 - the user's notes on Release 2
Folded in place into all ten notes, English and Italian (`batch/cat1701_frags_[a-c].js`, then
`batch/cat17_sync.js batch/cat1701_frags.js`):
- **Carmen 22**: *A lesson for today, with a nuance* (fast fashion and churned-out videos; quality first, but sometimes
  quantity, best of all both); the jab that becomes a reflection, faults seen only with others' help.
- **Carmen 30**: *The irony, and what one failure tells you* (*iubebas*, again and again; one failure at the testing
  moment can reveal character, against and alongside Carmen 16).
- **Carmen 31**: the sweetness of familiarity and the safe place; those who have no home to return to.
- **Carmen 32**: *The rhythm of the crash* (seven lines of build, one line of collapse, the last image explained);
  *Why it is worth reading, not skimming*.
- **Carmen 36**: Lesbia's active, teasing role and the ambiguity Catullus exploits; *Many Lesbias* (the facets across
  2, 3, 5, 7, 36, 11; almost everything we know comes from Catullus and Cicero).
- **Carmen 41**: *Short and sharp, like Martial* (and the sneering diminutive *turpiculo*); the irony of Mamurra's
  spent fortune; *defututa* (prostitute or plain insult), the real target behind her, and why it is worth reading.
- **Carmen 46**: *Companions, and the parting*; *The personal as a subject worth everything* (31 and 46 together;
  Catullus as the first Latin poet whose personal poetry survives; his line to the elegists, Petrarch, Foscolo,
  Leopardi). Worded so that he rejects long old-style epic, not epic as such (Carmen 64), and Lucilius comes first.
- **Carmen 49**: *Weighing the evidence* (the hints and the style lean to irony; the gaps keep it open).
- **Carmen 50**: *The portrait of Calvus* (the most vivid we have; a few fragments and Cicero's Brutus aside).
- **Carmen 51**: *A Latin poet measuring himself against Sappho* (the refined poet; a preview of the carmina docta); the
  pity of the lost v. 8; *A stanza added later?* (a hypothesis: the otium stanza added after the break-up).
Verification: 488/0 verbatim; check_context 0 for 1.17.1; lint_markdown 0; check_metres 0 failed. Cache-bust:
`?v=254` -> `?v=255`.

## [1.17.0] - 2026-11-08

**THE CATULLUS EXPANSION BEGINS.** Release 1 of 8 (plan agreed with the user on 08/11/2026: 60 excerpts, 20 in
each part of the *Liber*, 10 per release for the short poems and 5 for the carmina docta). Catullus becomes a
chooser author with three works, and the first ten polymetra arrive.

### Added - Polymetra (10)
| excerpt | what it is |
|---|---|
| Carmen 1 | the dedication to Cornelius Nepos: *lepidum novum libellum*, the neoteric programme in adjectives |
| Carmen 2, vv. 1-10 | Lesbia's sparrow, addressed like a god; vv. 11-13 (2b) not taken |
| Carmen 3 | the sparrow's funeral (launch excerpt, rebuilt, keeps tag 1.0.0) |
| Carmen 5 | *Vivamus, mea Lesbia*: the old men priced at a penny, the kisses as an account book |
| Carmen 7 | as many kisses as Libyan sands: the hidden homage to Callimachus (Battus, Cyrene) |
| Carmen 8 | *Miser Catulle*: the break-up, in choliambics |
| Carmen 10 | caught boasting about Bithynia: Varus's girlfriend, the eight litter-bearers, Memmius |
| Carmen 11 | the message to Lesbia carried to the ends of the earth, in Sapphics (55 BC) |
| Carmen 13 | the dinner invitation: bring the dinner |
| Carmen 16 | the manifesto: chaste poet, shameless verses (**explicit**, carries the new warning banner) |

### Added - other
- **Three works** replace the launch catch-all `catullus-carmina` (`batch/cat1700_migrate.js`):
  `catullus-polymetra`, `catullus-carmina-docta`, `catullus-epigrammata`; Catullus now routes through
  practice-select.html. The launch excerpts Carmen 101 and Carmen 64 vv. 1-7 move into their works with the new
  citations and keep their notes until Releases 4 and 6 rebuild them.
- **Content warning** (`explicit: true` on a fragment): a banner above the Latin in `js/practice.js`, strings
  `practice.explicitTitle`/`practice.explicitText` in both languages, `.content-warning` in the stylesheet. A notice
  only, by the user's choice: nothing is hidden or skipped. `apply_batch.js` copies the field.
- **Metre pages: Choliambic and Sapphic Stanza**, English and Italian, two scanned examples each (Carmen 8 vv. 1
  and 19; Carmen 11 v. 1 and vv. 15-16). `check_metre_quotes.js` knows their shapes, `check_metres.js` their names.
  Sitemap regenerated (11 metre pages).
- **Author page**: a new section "The Lexicon of Love: fides, foedus, amare, bene velle" in Writing Style (Italian:
  "Il lessico dell'amore"), a biography paragraph on the affair as a broken *foedus*, and the tier text updated.
- **Tools**: `tools/fetch_sections_catullus.js` (Perseus phi0472.phi001 split per poem) and
  `tools/extract_poem.js` (cuts a poem or verse range from the Latin Library page, which has no line numbers, and
  diffs every verse against Perseus). sources.json maps the three works to `catullus`.

### Changed
- **Lexicon bar 2.4 -> 3.0** (Challenging) in `js/ratings.js`; the tier stays C (Manageable). The user's call.
- **Carmen 101's Latin** now comes verified from the page: v. 7 reads *prisco quae more parentum*, not the launch
  text's *prout ea consuetudo*; the translations of vv. 5-9 corrected to match and their `--` dashes removed. The
  three launch excerpts had never been checked: the old work had no sources.json entry.
- **Cross-references to Catullus** added in place: Nepos *Praefatio 1-3* (Carmen 1), *De Rerum Natura I, vv.
  21-43* (Carmen 10, Memmius), *Pro Caelio 33-34* (Carmen 5, the stern old men).
- The hendecasyllable page's Carmen 1 example now quotes the bank instead of the cached page.
- `apply_batch.js` sorts `(Carmen N, vv. a-b)` on poem then verse.

Verification: **478 verbatim, 0 mismatched** (+12: the three launch excerpts are now checked too);
check_numbering 177/0; check_verses 60/0; check_metres 0 failed; check_metre_quotes 37/0; check_context 0 to look at
for 1.17.0; lint_register, lint_ablatives, lint_markdown clean; lint_translations 3 (old). check_sections 147 to look
at (+6 Catullus: line-for-line markers against sentence blocks, the same artefact as the 59 Lucretius items).
Bank **625**. Cache-bust: `?v=248` -> `?v=251` (250, then 251 for the release time).

### Follow-up 2026-11-11 - the user's notes on Release 1
Folded in place into all ten notes, English and Italian (`batch/cat1700_frags_[a-d].js`, then
`batch/cat1700_sync.js`, which copies only `analysis`/`analysisIt` into the bank). New paragraphs and sentences:
- **Carmen 1**: why praying for the book to last is not a contradiction (small poems can match epic in value, a key
  for reading all of Catullus); the book was new for its variety of themes and metres and for its *labor limae*.
- **Carmen 2**: the hymn point cut down to a pointer to Carmen 3; *Harder than it looks* (one sentence, *Passer* in
  v. 1 waiting for *possem* in v. 9); *A different Lesbia* (against Cicero's Medea, *Pro Caelio 18*); *The sparrow
  matters to Catullus too*.
- **Carmen 3**: *Why a hymn for a sparrow?* (the full argument); *Two languages, one engine* (epic and colloquial
  words need each other); *Another Lesbia* (Pro Caelio 18 and 62).
- **Carmen 5**: carpe diem is calm and moderate, *Vivamus* urgent; *A poem built on opposites*; *The most famous
  poem in the book*, with Tasso's *Aminta*, end of the Act I chorus, translating vv. 4-6.
- **Carmen 7**: *Why so many?* (an uncountable number cannot be bewitched, as in Carmen 5); the Callimachus homage
  shows a learned poet.
- **Carmen 8**: jealousy; *The ring: back where he started*; *A slave of love, against the code of the ancestors*
  (servitium amoris in Tibullus and Propertius; self-control and the mos maiorum); *Turmoil turned into poetry*
  (Petrarch, some fourteen centuries later).
- **Carmen 10**: *A scene straight from Plautus* (the braggart caught out, Miles Gloriosus); *Peak Catullus* (the
  mosquito temperament; Horace would have written a satire and opened the Falernian).
- **Carmen 11**: the hyperbaton of more than a dozen lines and the crash; Carmen 58 (*glubit magnanimi Remi
  nepotes*); what the flower tells; the theme rewritten on *foedus*/*fides* and *amare* against *bene velle* (betrayal
  keeps the desire and kills the esteem, Carmen 72); "On the text" now its own paragraph.
- **Carmen 13**: *A poem built on a contrast: money measures nothing*.
- **Carmen 16**: the threat proves the manliness in dispute; *Judge the work, judge the person: not one by the
  other*; why cutting the first and last lines ruins the poem, and why it is worth reading whole.

Also: *Pro Caelio 18* now points to Carmina 2 and 3. **Fix**: four bold spans on the new choliambic and Sapphic
pages wrapped italics and leaked asterisks (`lint_markdown` had been run before the pages were written); rewritten.
Verification: 478/0 verbatim; check_context 0 for 1.17.0 (155 bank-wide, unchanged); lint_markdown 0;
check_metre_quotes 37/0; check_metres 0 failed. Cache-bust: `?v=251` -> `?v=252`.

## [1.16.14] - 2026-11-08

**SALLUST IN HIS OWN SPELLING, AND THE NOTES PUT IN ORDER.** Two jobs on the 70 Sallust excerpts, at the user's
request: the Latin now comes from Perseus with Sallust's archaic spellings, and every paragraph or sentence added
to a Sallust note after its release has been moved to where it belongs.

### Changed - the Latin (job 2)
- **Both monographs now come from Perseus** (perseus-lat3, Ahlberg's Teubner text, 1919), not the Latin Library,
  whose Iugurtha modernised the spelling. The app now prints what a school edition prints: *maxumus*, *lubido*,
  *vortere*, *quom*, *quoius*, *vostra*, *existumo*, *-undus*. All 70 excerpts rebuilt section by section from the
  XML (`batch/perseus1174.js`), never retyped.
- **New tool `tools/perseus_page.js`** builds a text page from the Perseus XML for `verify.js`; sources.json lists
  it as `perseus/<work>`, `fetch_sources.js` skips that prefix, and `verify.js` compares these pages case-blind
  (`_caseFree`), since Perseus prints sentences in lower case and the app capitalises them.
  `tools/xml_sections.js` now keeps editorial `<add>` text joined to its word (*ten⟨er⟩et*, *postulabant⟨ur⟩*).
- **Typos of the digitised text corrected with `emend`** on 19 excerpts (*neccessitudinem*, *postestas*, *quon*,
  *victora*, *mulieries*, *malls*, *surit*, *Iurgurthae*, *maistas*, *popolus*, *dementia*, *ventus*, *Cracchus*,
  *multitude*, *tribune*, *accident*, *necesariis*, plus *moram* and *agitabatur* in Iug. 29), so every other
  character is still proved verbatim.
- **Readings that differ from the Latin Library page**, translations adjusted where the sense changes: Cat. 10.3
  *primo pecuniae, deinde imperi* (money first, then power); Cat. 22.2 *ita* for †*dictitare*†; Cat. 55.2 *quae ad
  supplicium postulabantur*; Iug. 14.24 *neu iure contemptus*; Iug. 18.7 *Nomadas*; Iug. 35.10 *o urbem venalem*;
  Iug. 63.4 no *facile*; Iug. 67.1 *arcem ... obsidebat ... fugam*; Iug. 71.5 no *[ex perfugis]*; Iug. 93.3 *animum
  adorta*; Iug. 95.3 no *[atque doctissume]*; Iug. 101.6 *ostendere*; Iug. 102.6 *inopi*; Iug. 113.3 *voltu et
  oculis*; Iug. 114.1 *M. Manlio*. Cat. 31.4-9 runs on to *incendium meum ruina restinguam*, which Perseus prints as
  32.1. Unmatched speech quotes at excerpt edges dropped.
- **Section boundaries now follow Perseus**: the translations' markers moved in 11 Catilina excerpts (3.5, 10.4,
  13.5, 20.4, 20.10, 37.8, 38.3, 51.26, 55.3, 58.10, 58.14); Cat. 22 has three sections, not four. Seven harmless
  punctuation flags (Perseus colon or semicolon against a translation full stop) cleared in `check_sections.js`.
- **Notes**: every remark about "the page" - its modernised spellings, brackets, slips and readings - rewritten for
  the new text (about 50 places, English and Italian), the "warning about spelling" paragraphs turned into
  "Sallust's spelling", and 558 Latin words quoted in the notes respelled to match the excerpts
  (`batch/respell1174.js`, only inside italics, never in a sentence about spelling or readings).

### Changed - the order of the notes (job 1)
- **78 paragraphs moved** in 63 Sallust notes, each to sit after the paragraph on the same part of the text instead
  of piling up before the Grammar notes; **16 cross-reference sentences moved** into the paragraph they comment on,
  including two in other authors' notes (De Bello Civili I.7, Pro Caelio 49-50). English and Italian keep the same
  order. Nothing rewritten: every note has exactly the same words as before (checked).

Verification: **466 verbatim, 0 mismatched**; check_context 156 and check_sections 141 to look at, both unchanged;
lint_register, lint_ablatives, lint_markdown clean; check_numbering 168/0, check_verses 60/0. Bank **616**.
Cache-bust: `?v=246` -> `?v=248` (247, then 248 for the release time).

## [1.16.13] - 2026-11-08

**THE END OF THE WAR, AND OF THE SALLUST EXPANSION.** Four excerpts of the *Bellum Iugurthinum* - 101, 102, 113,
114 - close the Iugurtha at 40 and **Sallust at 70 (Catilina 30, Iugurtha 40), the same as Caesar**, as planned on
11/10/2026 across v1.16.0-v1.16.13.

### Added - Bellum Iugurthinum (4)
| excerpt | what it is |
|---|---|
| 101 | the second battle near Cirta: Jugurtha's lie in the Latin he learned at Numantia, Sulla's flank charge, *sequi fugere, occidi capi*, and the field *humus infecta sanguine* |
| 102 | Sulla to Bocchus: *amicos quam servos*, *numquam populum Romanum beneficiis victum esse*; Bocchus's answer, and Jugurtha's gifts to his advisers |
| 113 | Bocchus between two buyers; the night when his face betrays him; the ambush, and *Iugurtha Sullae vinctus traditur* |
| 114 | the ending: Arausio, *pro salute, non pro gloria*, Marius consul in his absence, the triumph, and *spes atque opes civitatis in illo sitae* |

- **114 (84 words) stands alone on purpose**: it is the book's ending, and its brevity is the point.
- **The user's theses close the book**: Jugurtha not innocent, taken by the method he taught everyone else (113);
  the bought peace does not last, the bought war ends only when someone pays more (102, 113); the nobility's
  *superbia* and *avaritia* still at work at Arausio (114); Sulla's portrait in action (101, 102, 113); the hope
  of the state resting on one general, the end of the road that began with the *capite censi* (114, 86).
- **Cross-references, wired both ways**: Iug. 101 <-> Cat. 61 and Iug. 8; Iug. 102 <-> Iug. 26-27; Iug. 113 <-> Cat.
  15 and Iug. 12; Iug. 114 <-> Cat. 55 (Jugurtha in the Tullianum), Cat. 61, Iug. 5 (the bookend), 8, 63, 86;
  Iug. 95-96 now points to 101, 102 and 113.
- **Page quirks**, kept as printed and explained in the notes: 101.6 *ostentans* (Perseus *ostendere*); 102.6
  *imperi* (Perseus *inopi*); 102.8 *perpessus es[ses]*; 113.3 *vultu colore motu corporis* (Perseus *voltu et
  oculis*); 114.1 *Cn. Manlio* (Perseus *M.*); 114.2 *Illincque [et inde]* (Perseus *illique et inde*).

Translation pass over the touched work: the five v1.16.12 Iugurtha excerpts re-read clause by clause, unchanged.

Verification: **466 verbatim, 0 mismatched** (462 + 4); check_context, lint_register, lint_ablatives and
lint_translations report 0 for 1.16.13, check_sections nothing new; check_numbering 168/0, check_verses 60/0;
`lint_markdown` clean. Bank **616**. Cache-bust: `?v=243` -> `?v=245` (244, then 245 for the release time).

### Follow-up, 2026-11-08: the user's notes on Iugurtha 101-114 - the last of the Sallust expansion

The user's notes on this release are folded into the four analyses, English and Italian; no excerpt or
translation changes.

- **Iug. 101** - *The two battles near Cirta*: the first saved by a dawn counter-attack, the second by Sulla's
  return; the war decided by courage and discipline, the alliance of the kings starting to come apart.
- **Iug. 102** - *Friends, not slaves - what Sulla meant* (*amicitia*, *socii et amici populi Romani*, Cicero's
  "patronage rather than empire" in De Officiis II, and its limits: Carthage, Corinth, Numantia) and *Decided in
  battle, ended by a sale*. **101 and 102 now cite each other.**
- **Iug. 113** - *The seller sold*: the man who bought Rome sold like merchandise; Sulla learns the lesson.
  **Wired both ways with Cat. 11.**
- **Iug. 114** - *A dark ending*: the silence, and what every reader knew came next - 88, 87, 86, 83, Sulla's
  dictatorship, then Caesar.

Verification: **466 verbatim, 0 mismatched**; check_context unchanged at 156 (0 for 1.16.13); lint_register and
`lint_markdown` clean. Cache-bust: `?v=245` -> `?v=246`.

## [1.16.12] - 2026-11-06

**SCARS AS MASKS, THE MEN WITH NOTHING TO LOSE, CAPSA, A SNAIL-HUNTING SOLDIER, AND SULLA.** Five excerpts of the
*Bellum Iugurthinum* - 85.29-37, 86, 91, 93, 95-96. Sallust is at 66 of 70 (Catilina 30, Iugurtha 36).

### Added - Bellum Iugurthinum (5)
| excerpt | what it is |
|---|---|
| 85.29-37 | the second half of Marius's speech: *hae sunt meae imagines*, no Greek, a soldier's curriculum, *dominum, non imperatorem*, honours claimed *quasi debitos* |
| 86 | the *capite censi* enrolled, *non more maiorum*; to a man seeking power the neediest are the most useful, *omnia cum pretio honesta*; Metellus avoids his successor |
| 91 | Capsa: water-skins from the cattle hides, three night marches, the gates seized - and the surrendered town burned, *contra ius belli*, with Sallust's excuse |
| 93 | the fortress by the Muluccha: a Ligurian auxiliary gathering snails climbs to the top, *cupido difficilia faciendi*, and offers to lead the way |
| 95-96 | Sulla's portrait: patrician of a faded house, *cupidus voluptatum sed gloriae cupidior*, *ad simulanda negotia altitudo ingeni incredibilis*, *fortior an felicior*, *pudeat an pigeat* - and how he won the soldiers |

- **The user's notes are in from the start**: 85.29-37 builds on *the right order and the wrong one* and *the man
  behind the speech* without repeating them; portraits as types (95-96); the soldiers bought by favours and
  plunder (86, 96); Sallust not neutral, even when he excuses (91).
- **Cross-references, wired both ways**: Iug. 85.29-37 <-> Pro Archia 14 (two new men from Arpinum, opposite
  answers to the same snobbery), Cat. 5 and Iug. 4; Iug. 86 <-> De Bello Civili I.7; Iug. 91 <-> De Bello Gallico
  VIII.44 (a historian excusing his general) and Iug. 66-67; Iug. 93 <-> Iug. 1 (fortune and virtue) and 63;
  Iug. 95-96 <-> Cat. 5, Cat. 11 and Iug. 64 (the dig at Marius); Iug. 85.10-17 now points to its second half.
- **Page quirks**, kept as printed and explained in the notes: 85.31 the speech's paragraph-opening quote removed
  with `fix`; 85.37 *ipsa* (Perseus *ipse*); 93.3 *animum alio vertit* (Perseus *adorta*); 95.3 *[atque
  doctissime]* and *luxuriose*. 86 (117 words) stands alone.

Translation pass over the touched work: the five v1.16.11 Iugurtha excerpts re-read clause by clause, unchanged.

Verification: **462 verbatim, 0 mismatched** (457 + 5); check_context, lint_register, lint_ablatives and
lint_translations report 0 for 1.16.12, check_sections nothing new; check_numbering 168/0, check_verses 60/0;
`lint_markdown` clean. Bank **612**. Cache-bust: `?v=240` -> `?v=242` (241, then 242 for the release time).

### Follow-up, 2026-11-08: the user's notes on Iugurtha 85.29-37 to 95-96

The user's notes on this release are folded into the five analyses, English and Italian; no excerpt or
translation changes.

- **Iug. 85.29-37** - *Nobility earned, then inherited* (every plebeian noble house founded by a new man; the
  forum road and the army road, Cicero and Marius; the right order spelled out in section 33) and *A jab that does
  not land* (Marius's own loose discipline in 64; Metellus restored his army by prevention, not punishment, 44-45).
- **Iug. 86** - *Armies of generals*: soldiers with nothing to go home to follow the man who pays them; Marius, Sulla,
  Pompey, Caesar, Octavian.
- **Iug. 91** - *Plunder forbidden, then shared*: control, not contradiction; the excuse on two legs, strategy and a
  slander on a whole people. **Wired both ways with Bellum Alexandrinum 7.**
- **Iug. 93** - *Mind first, then luck*: the chapter refines Iug. 1 rather than refuting it; Machiavelli, The
  Prince 25, fortune as a river and the dykes built in quiet times (checked: the passage says exactly this).
- **Iug. 95-96** - *Catiline, had he won*: the family likeness of the two portraits; *post dominationem L. Sullae*
  (Cat. 5) and the memory of Sulla's victory (Cat. 37). **Wired both ways with Cat. 37.**

Verification: **462 verbatim, 0 mismatched**; check_context unchanged at 156 (0 for 1.16.12); lint_register and
`lint_markdown` clean. Cache-bust: `?v=242` -> `?v=243`.

## [1.16.11] - 2026-11-04

**METELLUS'S SNEER, A MASSACRE AT VAGA, A LETTER ON A PILLOW, MARIUS ELECTED, AND THE PHILAENI.** Five
excerpts of the *Bellum Iugurthinum* - 64, 66-67, 71-72, 73, 79. Sallust is at 61 of 70 (Catilina 30, Iugurtha 31).

### Added - Bellum Iugurthinum (5)
| excerpt | what it is |
|---|---|
| 64 | Marius asks for leave; Metellus, *contemptor animus et superbia, commune nobilitatis malum*, tells him to stand *cum filio suo*; Marius slanders him to the traders of Utica |
| 66-67 | Jugurtha rebuilds his war; the feast-day massacre at Vaga, stones from the roofs, *iuxta boni malique ... inulti obtruncari*; Turpilius alone escapes, *improbus intestabilisque* |
| 71-72 | Bomilcar's letter read on a sleeping man's pillow; Jugurtha kills the plotters and never again has a quiet day or night - *formidine quasi vecordia exagitari* |
| 73 | Marius sent home; *imperatori nobilitas ... invidiae esse*, partisanship decides; craftsmen and farmers leave their work; a new man consul, and the war voted to him by the people |
| 79 | the Altars of the Philaeni: a boundary race, a sandstorm, the Greeks cry foul, and two Carthaginians buried alive for their country |

- **Two short chapters run with their neighbours**, as 26-27 and 33-34: 67 (105 words) with 66, 72 (78 words) with
  71 (`sectionFiles`).
- **The user's theses are in from the start**: the nobility's contempt as a class vice even in its best man (64);
  Marius's ambition coming true (64, 73); the pattern of new men (64, 73); money turning against Jugurtha (71-72);
  partisanship deciding, not merit (73); Carthaginians giving the virtue Rome has lost (79).
- **Cross-references, wired both ways**: Iug. 71-72 <-> Cat. 15 (the sleepless mind); Iug. 66-67 <-> Cat. 61 and In
  Verrem II.5.162-163 (flogged because he was only a Latin); Iug. 79 <-> Iug. 19 (*Philaenon arae*) and 42 (the
  closing formula); internal 44 -> 64 (the discipline relaxed) and 63 -> 64, 73.
- **Page quirks**, kept as printed and explained in the notes: 64.4 a stray full stop before *Annos*
  (`check_sections` cleared); 67.1 *Arce ... fuga* (Perseus *arcem ... obsidebat ... fugam*); 71.5 *[ex perfugis]*;
  73.3 *qua* for *quae*; 79.4 *attriveret* for *attriverant*. **73 stops before its damaged last sentence** (*Sed
  paulo . . . decreverat*), which the note quotes and explains.
- **`tools/mark_sections.js`**: with `sectionFiles`, an override can now name its chapter (`"67.1"`), since the
  section numbers repeat; a bare number still works as before.

Translation pass over the touched work: the five v1.16.10 Iugurtha excerpts re-read clause by clause, unchanged.

Verification: **457 verbatim, 0 mismatched** (452 + 5); check_context, lint_register, lint_ablatives and
lint_translations report 0 for 1.16.11, check_sections nothing new; check_numbering 168/0, check_verses 60/0;
`lint_markdown` clean. Bank **607**. Cache-bust: `?v=237` -> `?v=239` (238, then 239 for the release time).

### Follow-up, 2026-11-06: the user's notes on Iugurtha 64-79, and Iug. 85.10-17

The user's notes on this release are folded into the five analyses, English and Italian; no excerpt or
translation changes.

- **Iug. 64** - *Desire, anger and a joke*: two motives, the lecture and then the joke that set Marius on fire; no
  scruple about the means, as Catiline in Cat. 5; the exile of Metellus in 100 BC. **Wired both ways with Cat. 5.**
- **Iug. 66-67** - *Hospitality betrayed, a whole town in arms*: *hospitium* broken on a feast day; Sallust's
  verdict on the Numidians beside the Bellum Alexandrinum's on the Alexandrians. **Wired both ways with BA 7.**
- **Iug. 71-72** - *A scene from Plautus*: the letter story as comedy; Jugurtha nearly beaten by his own weapon.
  **Wired both ways with Bacchides IV.9** (Chrysalus's sealed tablets as the wooden horse).
- **Iug. 73** - *The tables turned*: the slander worked; not the nobility's first defeat (the Mamilian law) but its
  first loss of the consulship; the precedent is hindsight, with Caesar's *omnia mala exempla* (Cat. 51.27).
  **Wired both ways with Cat. 51.20-31 and Iug. 85.10-17.**
- **Iug. 79** - *A hidden moral*: the one example of dying for one's country comes from Carthage; every major
  figure has his flaw, Memmius coming closest to a clean portrait. **Wired both ways with Iug. 41.**
- **Iug. 85.10-17** (the launch excerpt, rebuilt in v1.16.0) - two new paragraphs at the user's request: *The right
  order and the wrong one* (*praeposteri homines*; Marius learned *militando*, from his service, not his class) and
  *The man behind the speech* (the speech hides what chapters 63, 64 and 73 have shown). It now cites 64 and 73.

Verification: **457 verbatim, 0 mismatched**; check_context unchanged at 156 (no new flags); lint_register and
`lint_markdown` clean. Cache-bust: `?v=239` -> `?v=240`.

## [1.16.10] - 2026-11-04

**THE PARTIES, THE GRACCHI, A ROTTEN ARMY, THE MUTHUL, AND MARIUS.** Five excerpts of the *Bellum Iugurthinum* -
41, 42, 44, 51, 63, all whole chapters. Sallust is at 56 of 70 (Catilina 30, Iugurtha 26).

### Added - Bellum Iugurthinum (5)
| excerpt | what it is |
|---|---|
| 41 | the digression on the parties: *metus hostilis* while Carthage stood, then *nobilitas dignitatem, populus libertatem in libidinem vertere*, the state torn in two, and civil strife *quasi permixtio terrae* |
| 42 | the Gracchi: *vindicare plebem in libertatem*, killed by a guilty nobility - *bono vinci satius est quam malo more iniuriam vincere*, and a victory that bought more fear than power |
| 44 | Metellus inherits Albinus's army: *praedator ex sociis et ipse praeda hostium*, no ramparts, no watches, the state's grain sold and bread bought by the day |
| 51 | the Muthul: *facies totius negoti varia, incerta, foeda atque miserabilis*, *arma tela, equi viri, hostes atque cives permixti*, *fors omnia regere* |
| 63 | Marius at Utica: the haruspex, the portrait, Arpinum *non Graeca facundia*, *nam postea ambitione praeceps datus est*, and the new man *quasi pollutus* |

- **The user's theses are in from the start**: the nobility as the stronger and guiltier party, but both sides
  to blame (41, and the partisan Mamilian court of 109 in its Where we are, as carried forward); the Gracchi as
  nobles who preferred true glory (42); Metellus as the first Roman the book shows who cannot be bought (44, 51);
  Marius as a type, the honest new man shut out by a closed nobility (63).
- **Cross-references, wired both ways**: Iug. 41 <-> Cat. 10 (*metus hostilis*) and Cat. 38; Iug. 42 <-> In
  Catilinam I.3 (Cicero's opposite view of the Gracchi); Iug. 44 <-> Cat. 5 (Catiline's endurance and its negative)
  and Cat. 11 (the army's decline); Iug. 51 <-> Cat. 60 (the other battle) and Cat. 58.8-21 (*in armis omnia
  sita*); Iug. 63 <-> Iug. 85.10-17 and In Pisonem XIX (Marius at Minturnae).
- **Page quirks**: 44.1 *[ei]* kept as printed; 44.5 the page's *muniebatur* (Perseus *muniebantur*) given as a
  section override; 63.4 the page's *facile*, not in Perseus, kept. `check_context` clears *Auli* in Iug. 38, a
  name only since 44 glossed it.

Translation pass over the touched work: the five v1.16.9 Iugurtha excerpts re-read clause by clause; one change,
38.2 *ita delicta occultiora fuere* now "so the wrongdoing stayed better hidden" (indicative, and not only
Jugurtha's), English and Italian.

Verification: **452 verbatim, 0 mismatched** (447 + 5); check_context, lint_register, lint_ablatives and
lint_translations report 0 for 1.16.10, check_sections nothing new; check_numbering 168/0, check_verses 60/0;
`lint_markdown` clean. Bank **602**. Cache-bust: `?v=234` -> `?v=236` (235, then 236 for the release time).

### Follow-up, 2026-11-04: the user's notes on Iugurtha 41-63

The user's notes on this release are folded into the five analyses, English and Italian; no excerpt or
translation changes.

- **Iug. 41** - *The road to oligarchy*: the extinction mechanism of Cat. 10; section 7 as the description of an
  oligarchy; both sides to blame, the stronger nobility more.
- **Iug. 42** - *Honest men edged out*: the Gracchi as the case of "honest political participation is
  impossible" (the line from Sallust's biography); and *ad inceptum redeo* as in Iug. 4, for the opposite reason -
  there he had said too much, here he could never say enough. **Wired both ways with Iug. 4.**
- **Iug. 44** - *Virtues turned into vices*: the army that should have been corrupted least; the moral low point
  (the yoke of 38 the military one); the cure is work (ch. 45).
- **Iug. 51** - *Brevity at its peak* and *The first real fight*: the first pitched battle Jugurtha cannot buy; and
  he did not only nearly lose - Metellus won the battle (52-53), not the war.
- **Iug. 63** - *A pattern of new men*: Marius, Cicero (Arpinum, consul 63) and Sallust (Amiternum, praetor, first
  governor of Africa Nova in 46); Catiline's *inquilinus civis* in Cat. 31; the barrier was *nobilitas*, not patrician
  birth. **Wired both ways with Cat. 23 (*quasi pollui*) and Cat. 31.4-9.**

Verification: **452 verbatim, 0 mismatched**; check_context and lint_register clean; `lint_markdown` clean.
Cache-bust: `?v=236` -> `?v=237`.

## [1.16.9] - 2026-11-02

**MEMMIUS, A BOUGHT TRIBUNE, A CITY FOR SALE, AND THE YOKE.** Five excerpts of the *Bellum Iugurthinum* -
31.9-16, 31.21-29, 33-34, 35, 38. Sallust is at 51 of 70 (Catilina 30, Iugurtha 21).

### Added - Bellum Iugurthinum (5)
| excerpt | what it is |
|---|---|
| 31.9-16 | Memmius to the people: the treasury plundered, offices as plunder, *servi aere parati*, *eadem cupere, eadem odisse, eadem metuere* - *inter bonos amicitia, inter malos factio est* |
| 31.21-29 | no mercy: *dominari illi volunt, vos liberi esse*, *res publica venalis fuit*, *impune quae libet facere, id est regem esse* |
| 33-34 | Jugurtha in Rome in a suppliant's rags, the tribune Baebius bought, Memmius keeps the public pledge - and *vicit tamen impudentia* |
| 35 | Massiva murdered in Rome, Bomilcar smuggled home, and *urbem venalem et mature perituram, si emptorem invenerit* |
| 38 | Aulus at Suthul, the army bought from within, a night of panic, a chief centurion opens the rampart, and *sub iugum* |

- **Memmius's speech (772 words) is taken as its two strongest stretches**, 198 and 218 words; **34 (67 words) runs
  with 33** (two chapters, `sectionFiles`).
- **The user's theses are in from the start**: Memmius as a hero against the nobility (31, 33-34); the tribunate
  itself bought (33-34); Rome for sale, the sentence of 8 come full circle (35); the bribes reaching the soldiers (38).
- **Cross-references, wired both ways**: Iug. 31.9-16 <-> Cat. 20.2-8 (*idem velle*) and De Amicitia 20; Iug.
  31.21-29 <-> Cat. 52.7-12 (Memmius and Cato use the same words against mercy); Iug. 35 <-> 8; Iug. 38 <-> De
  Bello Civili II.42 (Aulus's yoke against Curio's death). Iug. 26-27 now points to 33-34.
- **Page quirks**: the quotes opening 31.21 and 31.25 and closing 31.29 removed with `fix`; 35.10's real
  quotation kept; 31.29 *haut* kept.

Translation pass over the touched work: the five v1.16.8 Iugurtha excerpts re-read clause by clause, unchanged.

Verification: **447 verbatim, 0 mismatched** (442 + 5); check_context, lint_register, lint_ablatives and
lint_translations report 0 for 1.16.9, check_sections nothing new; check_numbering 168/0, check_verses 60/0;
`lint_markdown` clean. Bank **597**. Cache-bust: `?v=232` -> `?v=233`.

### Follow-up, 2026-11-04: the user's notes on Iugurtha 31-38

The user's notes on this release are folded into the five analyses, English and Italian; no excerpt or
translation changes.

- **Iug. 31.9-16** - *Sallust and Cicero agree*: friendship only among good men (De Amicitia 18) and rare in
  politics; **wired both ways with De Amicitia 64**.
- **Iug. 31.21-29** - *Why it has to be stopped now*: *consuetudine iam pro nihilo*, the logic of impunity, and the
  law failing - then the Mamilian court of 109, run *aspere violenterque* (40.5).
- **Iug. 33-34** - *Memmius was right*: it happened in his own assembly; the guilty grow bolder.
- **Iug. 35** - *The one time money fails*; and, at the user's question, the cryptic "Seventy years later,
  Sallust's readers had watched the bidding" rewritten to say what it meant: the great men of the civil wars
  bought armies, voters and courts, and the Republic did perish.
- **Iug. 38** - *Even the army*: Sulla's army in Cat. 11, the bribed auxiliaries and the chief centurion, the
  vain legate.

Verification: **447 verbatim, 0 mismatched**; check_context clean for 1.16.9; `lint_markdown` clean.
Cache-bust: `?v=233` -> `?v=234`.

## [1.16.8] - 2026-11-02

**AFRICA, CIRTA, AND A BOUGHT PEACE.** Five excerpts of the *Bellum Iugurthinum* - the African excursus (17,
18, 19), the fall of Cirta and Rome's reaction (26-27), and the consul and Scaurus bought (29). Sallust is at
46 of 70 (Catilina 30, Iugurtha 16).

### Added - Bellum Iugurthinum (5)
| excerpt | what it is |
|---|---|
| 17 | the excursus opens: *res postulare videtur*, a landscape in verbless lists, the Punic books of Hiempsal II, *fides eius rei penes auctores erit* - by the first governor of Africa Nova |
| 18 | origins: the lawless Gaetulians and Libyans, Hercules' army, upturned hulls and *mapalia*, Nomades and Mauri |
| 19 | the coast from Egypt west, *de Carthagine silere melius*, and the map of the war - Rome, Jugurtha, and an unknown king, Bocchus |
| 26-27 | Cirta surrenders trusting Rome's greatness; Adherbal *excruciatum necat*; Memmius, and the senate moved only by *delicti conscientia* |
| 29 | *animus aeger avaritia*, Scaurus *in pravum abstractus*, the sham council *quasi per saturam*, thirty elephants and *parvo argenti pondere* |

- **26 alone is 80 words, so the excerpt runs on through 27** (190 words, two chapters, two paragraphs), using the
  `sectionFiles` option already in `tools/mark_sections.js`, so the numbers restart at 1 in chapter 27.
- **The user's theses are in from the start**: *fides* failing (26), the senate moved only by fear (27), Scaurus's
  refusal of chapter 15 undone (29), corruption as a disease (29 <-> Cat. 11); I re-read chapters 16, 20-25 and
  27-28 before writing the "Where we are" paragraphs.
- **Cross-references**: Iug. 17 <-> De Bello Gallico VI.11 (the same formula opening an ethnographic excursus),
  both ways; Iug. 15 -> 29 and Iug. 14.20-25 -> 26-27 inside the Iugurtha.
- **Page quirks**: 18.11 *Carthagine[m]* and 19.4 *Hispania[m]* (editorial brackets) kept; 18.12 *bellicose* where
  the editions have *bellicosi*, and 18.7 *Numidas* where they have *Nomadas*, kept and explained; one override
  in batch/marks1168.json for the page's *saevum* at 17.5. check_context asked for the proper names of the
  Latin and a year in 18 and 19: added.

Translation pass over the touched work: the five v1.16.7 Iugurtha excerpts re-read clause by clause, unchanged.

Verification: **442 verbatim, 0 mismatched** (437 + 5); check_context, lint_register, lint_ablatives and
lint_translations report 0 for 1.16.8, check_sections nothing new; check_numbering 168/0, check_verses 60/0;
`lint_markdown` clean. Bank **592**. Cache-bust: `?v=229` -> `?v=231` (230 for the release, 231 for the time fix).

### Follow-up, 2026-11-02: the user's notes on Iugurtha 17-29

The user's notes on this release are folded into the five analyses, English and Italian; no excerpt or
translation changes.

- **Iug. 17** - *Dying of old age*: the Africans die by the sword or by wild beasts, not by disease (the user had
  it the other way round); Herodotus IV.187; ancient life expectancy and the survivor of childhood.
- **Iug. 18** - *Not only a Roman disease*: the general law of Cat. 2, and the Roman cause of Numidia's decline.
- **Iug. 19** - *Why the map matters*: the territories the war and the corruption move across.
- **Iug. 26-27** - *Memmius, one of the heroes*: *acer* and *infestus potentiae nobilitatis*; blocked by a bought
  tribune (34), killed in 100 BC.
- **Iug. 29** - *Two payments, one public and one secret*: the elephants and silver were the official surrender
  price paid to the quaestor as treasurer, not a bribe to him (the user's reading, corrected); the bribes went to
  Bestia and Scaurus; a bought peace does not last.

Verification: **442 verbatim, 0 mismatched**; check_context clean for 1.16.8; `lint_markdown` clean.
Cache-bust: `?v=231` -> `?v=232`.

## [1.16.7] - 2026-10-26

**MICIPSA, HIEMPSAL, ADHERBAL, AND A BOUGHT SENATE.** Five excerpts of the *Bellum Iugurthinum* - 10, 12,
14.1-6, 14.20-25, 15. Sallust is at 41 of 70 (Catilina 30, Iugurtha 11).

### Added - Bellum Iugurthinum (5)
| excerpt | what it is |
|---|---|
| 10 | Micipsa's deathbed speech: friends cannot be bought with gold, *concordia parvae res crescunt, discordia maximae dilabuntur* - and Jugurtha knew he did not mean it (11.1) |
| 12 | the murder of Hiempsal: false keys, a night raid in historic infinitives, the king found in a slave woman's hut, the head carried to Jugurtha |
| 14.1-6 | Adherbal before the senate, the opening: Numidia as Rome's *procuratio*, *fides* not fortune, Masinissa's grandson asking in vain |
| 14.20-25 | the close: *privata amicitia* and senators worked on one by one, the apostrophe to the dead brother, *neque vivere libet neque mori licet* |
| 15 | the bought reply: *largitione magis quam causa freti*, *gratia depravata*, the few against the many, and Scaurus *vitia sua callide occultans* |

- **Adherbal's speech (929 words) is taken as its opening and its close**, 212 and 227 words, so the second half
  can sit next to Scipio's warning in 8 and the senate's reply in 15.
- **The user's theses are in from the start**: Jugurtha NOT innocent (12, his first crime); the speech to be weighed
  (10, *ficta locutum*); eloquence and justice losing to money (14, 15); Cicero's other, admiring Scaurus (15).
- **Cross-references, wired both ways**: Iug. 10 <-> De Amicitia 64; Iug. 15 <-> Cat. 54 (Cato *esse quam
  videri* against Scaurus); Iug. 6 -> 12 and Iug. 8 -> 10, 14.20-25, 15 inside the Iugurtha.
- **Page quirks**: the speeches in 10 and 14 open paragraphs with quotes, removed with `fix`; 14.24 prints *neu
  vivere* where the editions read *neu iure* (kept, explained); overrides for the page's *Parvum* (10.1) and
  *Quae cum* (14.2) in batch/marks1167.json. check_sections caught a sentence split in the English of 14.21,
  rejoined on the Latin's colon.

Translation pass over the touched work: the five v1.16.6 Iugurtha excerpts re-read clause by clause, unchanged.

Verification: **437 verbatim, 0 mismatched** (432 + 5); check_context, lint_register, lint_ablatives and
lint_translations report 0 for 1.16.7, check_sections nothing new; check_numbering 168/0, check_verses 60/0;
`lint_markdown` clean. Bank **587**. Cache-bust: `?v=226` -> `?v=228` (227 for the release, 228 for the time fix).

### Follow-up, 2026-11-02: the user's notes on Iugurtha 10-15

The user's notes on this release are folded into the five analyses, English and Italian; no excerpt or
translation changes.

- **Iug. 10** - *The advice, and why it stands*: keep faith with your own before binding strangers - not "keep
  away from Rome" (Micipsa's policy was Roman friendship), but the private bond against the public one.
- **Iug. 12** - *How fast it went wrong*: the user's question (did Jugurtha read the king's insincerity as licence?)
  answered from 11.1, *et ipse longe aliter animo agitabat*, and 11.7. **Correction of my own note**, caught
  re-reading chapter 11: it was Jugurtha, not Hiempsal, who proposed annulling five years of decrees; Hiempsal's
  retort - that would cancel Jugurtha's adoption - was the insult.
- **Iug. 14.1-6** - *No money in a city where everything is for sale*, and the distance from the portrait of 6.
- **Iug. 14.20-25** - *Public friendship and private friendship*; *A prophecy, of a kind*: Jugurtha did pay, eight
  years later, through Marius and Bocchus's betrayal, and died in the Tullianum (linked to Cat. 55).
- **Iug. 15** - *Money against loyalty*: twenty-five sections against a few lines, and Scaurus's refusal that does
  not last (chapter 29).

Verification: **437 verbatim, 0 mismatched**; check_context clean for 1.16.7; `lint_markdown` clean.
Cache-bust: `?v=228` -> `?v=229`.

## [1.16.6] - 2026-10-26

**THE IUGURTHA BEGINS.** Five excerpts of the *Bellum Iugurthinum* - 1, 4, 5, 6, 8: the preface, the subject, and
young Jugurtha from the Numidian court to Numantia. Sallust is at 36 of 70 (Catilina 30, Iugurtha 6).

### Added - Bellum Iugurthinum (5)
| excerpt | what it is |
|---|---|
| 1 | the preface: *falso queritur*, the mind as *dux atque imperator vitae*, virtue beyond fortune's reach, *diffluxere*, *regerentur magis quam regerent casus* |
| 4 | the defence of history and the ancestor masks: *salutare plebem*, *non ceram illam neque figuram*, new men climbing *per latrocinia*, *piget taedetque* |
| 5 | the subject: *magnum et atrox variaque victoria*, *superbiae nobilitatis obviam itum est*, the forecast of civil war, Masinissa to Jugurtha |
| 6 | young Jugurtha, Catiline's portrait turned the other way: *plurimum facere, minimum ipse de se loqui*, and Micipsa's fear |
| 8 | Numantia: *clari magis quam honesti*, *Romae omnia venalia esse*, Scipio's warning *periculose a paucis emi quod multorum esset* |

- **The user's theses are in from the start**: history as the honest way to serve a corrupt state, Sallust not
  neutral (4.9), the monograph built on an emblematic episode (5), the portrait as a type (6), the corruption
  coming from Rome (8); and a "warning about spelling" in 1 and 4, since the page modernises the Iugurtha heavily.
- **Cross-references, wired both ways**: Iug. 1 <-> Cat. 1 and De Rerum Natura III, vv. 830-842; Iug. 4 <-> Cat.
  3.3-4.5, Pro Archia 14 and Iug. 85.10-17; Iug. 5 <-> Cat. 3.3-4.5; Iug. 6 <-> Cat. 5; Iug. 8 <-> Cat. 10 and De
  Amicitia 102 (Scipio). One way: Iug. 5 -> Cat. 38; Iug. 6 -> Cat. 7.
- **New tool, `tools/xml_sections.js`**: builds the Perseus section files from the PerseusDL XML on GitHub. In the
  perseus-lat3 XML of both monographs many chapters are a `<milestone unit="chapter"/>` inside the previous
  chapter's `<div>` (47 in the Iugurtha), so the CTS API answers 500 for them (Iug. 4, 5; Cat. 54) and, for the
  chapter before, returns a file that runs on into the next one (Iug. 6 came back with chapter 7 attached, 8
  with 9). Use it for every Sallust chapter. It also confirms the hand comparison of Cat. 54 in v1.16.5.
- **Page quirks**: 4.4 prints *adeptus sum* where the editions have *sim* (kept, explained); one `overrides` entry
  in batch/marks1166.json for the page's *Cuius* at 4.2.

Translation pass over the touched work: Iug. 85.10-17 re-read clause by clause, unchanged.

Verification: **432 verbatim, 0 mismatched** (427 + 5); check_context, lint_register, lint_ablatives and
lint_translations report 0 for 1.16.6, check_sections nothing new; check_numbering 168/0, check_verses 60/0;
`lint_markdown` clean. Bank **582**. Cache-bust: `?v=223` -> `?v=225` (224 for the release, 225 for the time fix).

### Follow-up, 2026-10-26: the user's notes on Iugurtha 1-8

The user's notes on this release are folded into the five analyses, English and Italian; no excerpt or
translation changes.

- **Iug. 1** - *Body over mind, and what it costs*: the consequences of choosing the body, and blaming bad luck as
  an ancient and modern way of not blaming yourself.
- **Iug. 4** - *Irony, and the first person*: the idle accusing Sallust of idleness; history as the one way left
  to serve by merit; 4.9 as Sallust's bluntest first-person verdict (with Cat. 36.4 and 3.3-4.5 noted as the
  other first-person passages).
- **Iug. 5** - *Divina et humana*: from one man *contra ius fasque* to a whole war; **wired both ways with Cat. 15**.
- **Iug. 6** - *The real culprit*: the war as the occasion that exposes the disease, with the caveat that Sallust
  does not make Jugurtha innocent.
- **Iug. 8** - *Ambition turned upside down*: Scipio's noble warning that could not beat corruption, the
  corruption reaching an allied kingdom, and the return of the sentence at 35.10. **Corrected at the user's
  prompting**: the three phrases of 8.1 grow LONGER (two, three, four words); the note had said shorter.

Verification: **432 verbatim, 0 mismatched**; check_context clean for 1.16.6; `lint_markdown` clean.
Cache-bust: `?v=225` -> `?v=226`.

## [1.16.5] - 2026-10-23

**THE CATILINA IS COMPLETE, AND SO IS THE CICERO NOTE PASS.** Five excerpts of the *De Coniuratione
Catilinae* - 54, 55, 58.8-21, 60, 61 - bring the work to its planned **30**; the last three short Philippica XIV
notes finish the long-running pass over Cicero's speeches. Sallust is at 31 of 70; the Iugurtha starts in v1.16.6.

### Added - De Coniuratione Catilinae (5)
| excerpt | what it is |
|---|---|
| 54 | Sallust's own *synkrisis* of Caesar and Cato: *dando, sublevando, ignoscundo* against *nihil largiundo*, the *bellum novum* Caesar longed for, *esse quam videri bonus malebat* |
| 55 | the Tullianum: the *ekphrasis* of the cell, *laqueo gulam fregere*, Lentulus's end *dignum moribus factisque suis* - and the consul never named |
| 58.8-21 | Catiline's last speech, at Pistoria: *divitias, decus, gloriam, praeterea libertatem*, *pro potentia paucorum*, *audacia pro muro habetur*, *cruentam atque luctuosam victoriam* |
| 60 | the battle: *gladiis res geritur*, Catiline *strenui militis et boni imperatoris*, Manlius falls, Catiline *memor generis atque pristinae suae dignitatis* |
| 61 | the field: wounds in front, Catiline still breathing among the enemy dead, no freeborn rebel taken alive, *laetitia, maeror, luctus atque gaudia* |

- **58 is cut at 8-21** (the whole speech is 365 words), so that Catiline's last order - leave the enemy a
  bloody and grievous victory - can be read against its fulfilment in 61.7.
- **Compared with Cicero**: Cicero's *vixerunt*, the torchlight and "father of his country", none of which
  Sallust gives (55); Cicero's Cato, the Plato's-Republic letter and the Pro Murena teasing, against Sallust's
  (54); Cicero's own late portrait of Catiline as a monster of opposites (61).
- **Cross-references, wired both ways**: Cat. 61 <-> Pro Caelio 12; Cat. 60 <-> De Bello Civili I.76 (Petreius,
  the man who beat Catiline) and Philippica XIV.12 (Antonius hailed *imperator* below the five-thousand rule).
  Inside the Catilina, 5, 20.9-17, 33 and 37 now point forward to 58, 60 and 61.
- **Page quirks**: chapter 54 cannot be fetched from the Perseus CTS API (HTTP 500 - in the perseus-lat3 XML its
  chapter marker is a milestone inside div 53); compared by hand against the same edition's XML on GitHub, one
  difference (*novom/novum*). 55.1 prints *quae supplicium postulabat* (Perseus *quae ad supplicium
  postulabantur*), kept and explained. 58.18's unclosed quote and 58.21's closing one are removed with `fix`;
  55.3, 58.10 and 58.14 boundaries follow the page; 61 stops before the page's footer links. `check_context`
  clears one reference (Ad Atticum II.1, summarised where it is cited).

### Cicero - the note pass is finished
**Philippica XIV.23, 27, 31-32** lengthened, 3,070-3,310 characters in English: Servilius Isauricus and the
civil wars without thanksgivings, Zela and the four triumphs of 46; Hirtius's counter-attack at Forum Gallorum
and his death a week later; the Martian legion, Alba Fucens and the monument nobody knows was built. **No short
notes remain in Cicero's speeches.**

Translation pass over the touched work: the five v1.16.4 Catilina excerpts re-read clause by clause, unchanged.

Verification: **427 verbatim, 0 mismatched** (422 + 5); check_context, lint_register, lint_ablatives and
lint_translations report 0 for 1.16.5, check_sections nothing new; check_numbering 168/0, check_verses 60/0;
`lint_markdown` clean. Bank **577**. Cache-bust: `?v=220` -> `?v=222` (221 for the release, 222 for the time fix).

### Follow-up, 2026-10-26: the user's notes on Catilina 54-61

The user's notes on this release are folded into the five analyses, English and Italian; no excerpt,
translation or tag changes.

- **Cat. 54** - *A portrait by a man who owed Caesar everything*: *clementia* and friends before self, Sallust's
  expulsion from the senate in 50 BC, Caesar's patronage and the extortion charge after Africa; Cato's severity
  as the Censor's family trait (great-grandfather, linked to De Agri Cultura, Praefatio).
- **Cat. 55** - *Cicero's due, without the boasting*: the act, not the celebration; *luculentam atque utilem rei
  publicae* (31.6); the death told with Sallust's *brevitas*.
- **Cat. 58.8-21** - *Catiline and Sallust*: Catiline as he claimed to be; *veluti pecora* (1.1) against *sicuti
  pecora* (58.21); the parallel and its limit (5.2) - corruption cannot be fought head on.
- **Cat. 60** - *The reckoning*: tools for good used for evil, a hero for one page, praise for the soldier not the
  cause; **linked to 58.8-21**.
- **Cat. 61** - *The toll, and the difference from Cicero*: a war of Romans against Romans, a near-Pyrrhic
  victory, Cicero's hope in the *concordia* of the *boni* (In Catilinam IV.15-16) against Sallust's realism, the
  ending that looks to the civil wars (Sallust died before Actium).

Verification: **427 verbatim, 0 mismatched**; check_context clean for 1.16.5; `lint_markdown` clean.
Cache-bust: `?v=222` -> `?v=223`.

## [1.16.4] - 2026-10-21

**THE TRIBUNES AND THE NOBLES, AND THE GREAT DEBATE.** Five excerpts of the *De Coniuratione Catilinae* -
38, 51.1-8, 51.20-31, 52.7-12, 52.19-23 - and four of the seven Philippica XIV notes. Sallust is at 26 of 70.

### Added - De Coniuratione Catilinae (5)
| excerpt | what it is |
|---|---|
| 38 | the parties after 70 BC: *honestis nominibus*, *bonum publicum simulantes*, Thucydides on Corcyra, and Sallust himself a tribune in 52 BC |
| 51.1-8 | Caesar's opening, 5 December 63 BC: reason against *lubido*, the Rhodians and Carthage (both examples bent), *dignitas*, the *novum consilium* |
| 51.20-31 | death as a rest (Epicurus), the Porcian-law dilemma, *omnia mala exempla ex rebus bonis orta sunt*, the Thirty at Athens |
| 52.7-12 | Cato: *opulentia neglegentiam tolerabat*, *vera vocabula rerum amisimus*, *sint sane* |
| 52.19-23 | not by arms: *domi industria, foris iustum imperium*, *publice egestatem, privatim opulentiam*, *in vacuam rem publicam* |

- **The second Caesar excerpt is 51.20-31, not the planned 51.20-29**, so the Thirty Tyrants example ends
  where Caesar ends it (228 words, inside the range of the earlier excerpts).
- **Compared with Cicero's own account**, the user's standing request: Caesar's death-as-rest against
  Cicero's report of it (In Catilinam IV.7); Sallust leaving the Fourth Catilinarian out of the debate;
  Cato's divided senate against Cicero's united one (In Catilinam IV.15-16); Cicero's letter to Atticus on
  why Cato's motion carried.
- **Cross-references, all wired both ways**: Cat. 51.20-31 <-> De Rerum Natura III, vv. 830-842 and In
  Catilinam IV.7; Cat. 51.1-8 <-> In Catilinam IV.7 and De Bello Civili I.23 (Corfinium); Cat. 52.19-23 <->
  In Catilinam IV.15-16 and De Agri Cultura, Praefatio (which now points back to Cat. 7 as well). The forward
  pointers in Cat. 9, 11 and 20.2-8 now name the excerpts they point at.
- **In Catilinam IV.7** now calls the book *De Coniuratione Catilinae* in English as in Italian, and no longer
  says that Sallust's Caesar calls imprisonment the heavier penalty (Cicero says it; Sallust's Caesar does not).
- **Page quirks**: the speeches open paragraphs with a quote that is never closed (51.1, 51.25, 52.7, 52.19),
  removed with `fix`; 51.24 *neglegeris* (Perseus *neglexeris*) is kept and explained in the grammar notes;
  the 38.3 and 51.26 boundaries follow the page. `check_context` clears one reference (Ad Atticum XII.21,
  summarised in the sentence that cites it).

### Cicero - Philippica XIV, 4 of 7
**Philippica XIV.1-2, 6, 10, 12** lengthened, 2,860-3,100 characters in English: the last surviving speech,
21 April 43 BC, and the battle of Forum Gallorum taken apart; why Antony was still not a *hostis*; the rumour
of the fasces and Decidius Saxa's end in Syria; the fifty-day thanksgiving and Valerius Maximus's
five-thousand rule. Left: Philippica XIV.23, 27, 31-32 (3), for v1.16.5.

Translation pass over the touched work: the five v1.16.3 Catilina excerpts re-read clause by clause, unchanged
(the fifteen before them were re-read in the follow-ups of 12, 15 and 17 October).

Verification: **422 verbatim, 0 mismatched** (417 + 5); check_context, lint_register, lint_ablatives and
lint_translations report 0 for 1.16.4, check_sections nothing new; check_numbering 168/0, check_verses 60/0;
`lint_markdown` clean. Bank **572**. Cache-bust: `?v=216` -> `?v=218` (217 for the release, 218 for the time fix).

### Follow-up, 2026-10-23: italics in excerpt descriptions

The practice page set each fragment's `description` / `descriptionIt` as `textContent`, so the 33 descriptions
that italicise a title (`*Odusia*`, `*Bellum Poenicum*`, `*Mostellaria*`...) showed their asterisks. They now go
through `Markdown.renderInline`, like the title above them: inline only, HTML escaped first, no data changed.
`lint_markdown` gains a guard: if `js/practice.js` ever goes back to plain text, every description carrying
markdown is reported (tested: 33 reported with the old line, 0 with the new). Cache-bust: `?v=218` -> `?v=219`.

### Follow-up, 2026-10-23: the user's notes on Catilina 38-52

The user's notes on this release are folded into the five analyses, English and Italian; no excerpt,
translation or tag changes.

- **Cat. 38** - *From shared values to private gain*: the hypocrisy of the fine names, one of the lowest points
  of Sallust's Rome, and the conspiracy as one frame of a longer story.
- **Cat. 51.1-8** - *Decide with a cool head*: the maxim on passion and judgement as real psychology (with the
  caveat that it is a Greek commonplace, Aristotle and the Stoics, not Caesar's invention); **linked to 51.20-31
  as cause and effect**. *The consequence came*: Clodius's law and Cicero's exile in 58 BC.
- **Cat. 51.20-31** - *Why the questions to Silanus matter*: the flogging questions are a trap, not a plea for
  flogging; *quid in alios statuatis*; **linked back to 51.1-8**. *So what does Caesar propose?*: confiscation
  and life in chains (51.43), answering both objections.
- **Cat. 52.7-12** - *The contrast could not be greater*: mercy as dangerous talk, with Cato's own 52.4, 52.18
  and *vigilando, agundo, bene consulundo* (52.29).
- **Cat. 52.19-23** - *Back to the ancestors, and so to the death penalty*: Torquatus (52.30) and *more maiorum*
  (52.36), and the irony that Caesar had argued the ancestors' custom was superseded by the laws.

Verification: **422 verbatim, 0 mismatched**; check_context clean for 1.16.4; `lint_markdown` clean.
Cache-bust: `?v=219` -> `?v=220`.

## [1.16.3] - 2026-10-17

**SEMPRONIA, THE SENATE SCENE, TWO DOCUMENTS AND THE PLEBS.** Five excerpts of the *De Coniuratione
Catilinae* - 25, 31.4-9, 33, 35, 37 - and the five Philippica IV notes, which finishes the Fourth Philippic.
Sallust is at 21 of 70.

### Added - De Coniuratione Catilinae (5)
| excerpt | what it is |
|---|---|
| 25 | Sempronia: Catiline's pattern on the human side - every gift, no restraint, and admiration at the end |
| 31.4-9 | 8 November 63 BC: the First Catilinarian in two adjectives, *inquilinus civis urbis Romae*, *incendium meum ruina restinguam* |
| 33 | Manlius's message: debt, the moneylenders and the praetor, and *non imperium neque divitias ... sed libertatem* (the sentence the Declaration of Arbroath borrowed) |
| 35 | Catiline's letter to Catulus, probably a real document: *dignitas*, the cause of the wretched, and Orestilla |
| 37 | Why the plebs sided with him: the poor with nothing to lose, the city as a bilge, Sulla's veterans, party strife returned |

- **The user's theses are in from the start**: Sempronia as the same disease one degree lower than Catiline
  (human law only), told without spoiling more than chapter 15's pointer promised; Sallust's coolness to
  Cicero (31.6); the real grievance and the wrong cure (33, 35); the whole city sick, Catiline its most
  prominent symptom (37).
- **Cross-references, all wired both ways**: Cat. 25 <-> Pro Caelio 49-50 (Sempronia and Clodia); Cat. 31.4-9
  <-> In Catilinam I.1-2 (the same session); Cat. 37 <-> In Catilinam II.7 (*sentina*); Cat. 35 <-> De Bello
  Civili I.7 (*dignitas* and the public cause, fourteen years apart); Cat. 33 <-> Philippica IV.15 (the army
  Catiline forged). One way: Cat. 35 -> De Oratore II.51-54 (Catulus's father).
- **Page quirks**: the Latin Library prints no number for 25.5; `fix` adds the marker. The real quotations of
  31.9, 33 and 35 are kept. 37.8's boundary follows the page.

### Cicero - the Fourth Philippic is finished (7 short notes left)
**Philippica IV.1-2, 5, 8, 12, 15** lengthened, 2,830-3,230 characters in English: Cicero's return on 20
December 44 BC and the *tollendum* joke about Octavian; the executions at Brundisium that cost Antony the
Martian and Fourth legions; Decimus Brutus on the Ides and the legal tangle over Cisalpine Gaul; the new
consuls Hirtius (an author in this app) and Pansa, Mutina, and what came after; Spartacus and Antony's boast.
The note on IV.1-2 now flags *num vero* as the source's probable misprint for *nunc vero*. Left: Philippica
XIV (7).

Translation pass over the touched work: the fifteen earlier Catilina excerpts were re-read in the follow-ups
of 12, 15 and 17 October and are unchanged.

Verification: **417 verbatim, 0 mismatched** (412 + 5); check_sections, check_context, lint_register,
lint_ablatives and lint_translations report 0 for 1.16.3; check_numbering 168/0, check_verses 60/0;
`lint_markdown` clean. Bank **567**. Cache-bust: `?v=214` -> `?v=215`.

### Follow-up, 2026-10-21: the user's notes on Catilina 25-37

The user's notes on this release are folded into the five analyses, English and Italian; no excerpt,
translation or tag changes.

- **Cat. 25** - *A type more than a person*: Sempronia as the conspiracy's women given a face, a matron whose
  gifts exceed the role and whose vices are men's; the female counterpart of Catiline on a smaller scale,
  with *nimis alta* (chapter 5) as the link.
- **Cat. 31.4-9** - *Attack the man, not the charge*: Catiline answers Cicero's class, not the accusations, and
  the threat to bring everything down is the *nimis alta* of chapter 5 at the last. And, at the user's
  request, *Two accounts of the same morning*: Cicero's version the next day (Catiline greeted by nobody, the
  benches emptied, falling silent *conscientia convictus*) against Sallust's (a reply, an insult, a threat),
  and why each author told it his way. **Wired both ways with In Catilinam II.12-13.**
- **Cat. 33** - *Good men with the wrong method?*: the rebels as Catiline on a smaller scale, and why a
  rebellion with a case is the dangerous kind.
- **Cat. 35** - *Catiline as he saw himself*: wounded pride, the *homo novus* he cannot stand (linked to
  *inquilinus* in 31.4-9), the hero of his own letter; "noble intent, monstrous method".
- **Cat. 37** - *Sulla's long shadow, and a city far gone*: Sulla in chapters 5, 11 and 37, and what it means
  that nobody deserted Catiline.

Verification: **417 verbatim, 0 mismatched**; check_context clean for 1.16.3; `lint_markdown` clean.
Cache-bust: `?v=215` -> `?v=216`.

## [1.16.2] - 2026-10-15

**CATILINE'S CRIMES, HIS SPEECH, THE OATH AND THE LEAK.** Five excerpts of the *De Coniuratione Catilinae* -
chapter 15, the speech of chapter 20 in two halves, chapters 22 and 23 - and the last four Philippica II
notes, which finishes the Second Philippic. Sallust is at 16 of 70.

### Added - De Coniuratione Catilinae (5)
| excerpt | what it is |
|---|---|
| 15 | His crimes *contra ius fasque*, the son killed for Aurelia Orestilla, and a guilty conscience written on a body |
| 20.2-8 | The speech, first half: *idem velle atque idem nolle*, and the grievance - a powerful few own the state |
| 20.9-17 | Second half: *Quae quousque tandem patiemini?*, the rich described in Sallust's own words, *vel imperatore vel milite me utimini* |
| 22 | The blood-and-wine oath, reported, doubted, and left unconfirmed in the first person |
| 23 | Curius promises Fulvia *maria montisque*, she talks, and fear gets the new man Cicero elected |

- **The user's theses are in from the start**: *contra ius fasque* tied back to chapter 13 (against nature) and
  Catiline as the extreme case of a corrupt society (15); Sallust's first-person verdicts and how he marks a
  rumour (15, 22); the symptom speaking the diagnosis - the speech is built out of the digression (20).
- **Cross-references, all wired both ways**: Cat. 20.9-17 <-> In Catilinam I.1-2 (*quousque tandem*, given to
  Catiline first); Cat. 20.2-8 <-> De Amicitia 20 (friendship with the virtue taken out); Cat. 15 <-> De Rerum
  Natura III, vv. 152-160 (the mind written on the body); Cat. 23 <-> Bellum Iugurthinum 85.10-17 (contempt for
  new men); Cat. 13 <-> Cat. 20.9-17 (the mountains and seas come back in Catiline's mouth).
- **Page quirks, all handled and declared**: the Latin Library numbers both of 15.4 and 15.5 "4" (`fix`
  renumbers the marker; the words are untouched); the speech of chapter 20 opens each paragraph with an
  unclosed quotation mark, so **sall.1 joins `_paragraphQuotes`** and the marks go with `fix`, as in
  Iug. 85; the daggers round the corrupt *dictitare* (22.2) are printed as plus signs and restored by
  `emend`. Boundaries that differ from Perseus by a clause (20.4, 20.10, 22.4) follow the page.

### Cicero - the Second Philippic is finished (12 short notes left)
**Philippica II.67, 85-86, 104, 118-119** lengthened, 3,440-3,850 characters in English: Pompey's house in the
Carinae and the actress Cytheris (Gallus's Lycoris); the Lupercalia, Plutarch and Shakespeare's Casca, the
refusal entered in the calendar; Varro's library, proscription and escape; and *hoc ipso in templo* - the
temple of Concord, where Cicero spoke on 5 December 63, quoting his own Fourth Catilinarian (wired both
ways with In Catilinam IV.3). Left: Philippica IV (5) and XIV (7).

### Tooling
- `tools/extend_notes.js` also recognises *One note on the source text* as a closing footnote.
- `tools/check_context.js` knows *In Catilinam* as a title: without it the pointer to In Catilinam IV.3 in a
  Philippic note read as "Philippica IV.3".

Translation pass over the touched work: the ten earlier Catilina excerpts were re-read against the Latin in the
two follow-ups of the last four days and are unchanged.

Verification: **412 verbatim, 0 mismatched** (407 + 5); check_sections, check_context, lint_register,
lint_ablatives and lint_translations report 0 for 1.16.2; check_numbering 168/0, check_verses 60/0;
`lint_markdown` clean. Bank **562**. Cache-bust: `?v=212` -> `?v=213`.

### Follow-up, 2026-10-17: the user's notes on Catilina 15-23

The user's notes on this release are folded into the five analyses, English and Italian; no excerpt,
translation or tag changes. One new paragraph each, after the corruption theme:

- **Cat. 15** - *The most prominent symptom*: the only portrait in which one man breaks human and divine law
  at once; the Vestal as sacrilege, not gossip, and the indignation Sallust wants; a pointer to chapter 25
  that does not give it away.
- **Cat. 20.2-8** - *Why he calls them friends, and why that should frighten us*: the definition fits men he
  treats as equals in virtue and vice; the speech is grounded, appealing, and therefore the measure of how
  dangerous he was. **Wired both ways with Cat. 5** (*magis magisque in dies animus* / *mihi in dies magis animus
  accenditur*), and pointed at the second half.
- **Cat. 20.9-17** - *The saviour's speech*: the contrasts (rich and poor, free and not) that make the plot look
  like the state's only cure; "the right diagnosis and the wrong cure", with Sallust's harsher verdict beside it.
- **Cat. 22** - *An initiation, in the right order*: speech, cup, plan - a rite with no way back; and the
  usefulness of the story to Cicero.
- **Cat. 23** - *Why the nobles voted for him*, from the other sources: the Catiline-Antonius pact and the
  bribery, Crassus in the background, the speech in the white toga, the campaign handbook attributed to
  Quintus, and the result (first, by every voting unit, in his first eligible year). And on Sallust and Cicero:
  the forged pair of invectives shows what antiquity assumed; in the book the hostility is coolness.

Verification: **412 verbatim, 0 mismatched**; check_context clean for 1.16.2; `lint_markdown` clean.
Cache-bust: `?v=213` -> `?v=214`.

## [1.16.1] - 2026-10-12

**THE DARK HALF OF THE DIGRESSION, AND CATILINE'S FOLLOWING.** Five whole chapters of the *De Coniuratione
Catilinae*, 10 to 14, which closes the "archaeology" at the six the plan gave it (7, 9, 10-13) and takes the
story back to Catiline. Four more Philippica II notes go to the long form. Sallust is at 11 of 70.

### Added - De Coniuratione Catilinae (5)
| excerpt | what it is |
|---|---|
| 10 | The turning point: Carthage falls in 146 BC, *saevire fortuna ac miscere omnia coepit*, greed and ambition |
| 11 | Ambition the better vice, greed the worse; Sulla's army in Asia learns *amare, potare ... mirari* |
| 12 | *Postquam divitiae honori esse coepere*; villas like cities against the temples of the ancestors |
| 13 | Mountains levelled and seas built over; appetite before need; the bridge back to Catiline |
| 14 | The roll-call of his following, the young bought one by one, and the rumour Sallust will not vouch for |

- **Chapter 14 is whole, crude word included** (*manu, ventre, pene*, 14.2): the user's decision. The note
  explains why Sallust names the three parts of the body.
- **The notes carry the user's theses from the start** instead of having them added afterwards: the end of the
  fear of Carthage and wealth by sea (10), the redefinition of what is competed for (12), Catiline as the
  biggest symptom and not the cause (10, 13, 14). Each is tied to its neighbours - 10 reverses 9 line by line,
  12 is the negative of 9 and the explanation of the portrait in 5, 13 returns the belly of chapter 1, 14
  inverts the *scorta* and horses of 7.
- **Style, on the actual phrases**: the five-clause *ubi* period that collapses into one short main clause
  (10.1), the double chiasmus of *rapere omnes, omnes trahere, domum alius, alius agros* (11.4), the runs of
  historic infinitives (11, 12, 13), *variatio* inside a single list (10.4), and the one near-Ciceronian
  period in the book so far, spent on a list of criminals (14.2-3).
- **Two readings where the Latin Library and the manuscripts part**, both explained in the notes and both
  found by `tools/diff_edition.js`: 10.3 *primo imperi, deinde pecuniae* (the manuscripts have the reverse;
  editors swap it to agree with 11.1) and 14.5 *molles etiam* (others *aetate*). Two section boundaries
  differ from Perseus by a clause (10.4, 13.5); the page is followed.

### Cross-references to other authors
- **Cicero, In Catilinam II.7** <-> Cat. 14: the same crowd listed by an orator and by an analyst. Wired both ways.
- **Cicero, In Verrem II.4.1-2** <-> Cat. 11: the soldier who learns to admire art and then to steal it, and
  Verres as the finished type. Wired both ways.
- Cat. 12 -> the Verrines and the In Pisonem (provincials plundered); Cat. 14 -> Pro Caelio 12 (Caelius among
  the young men); Cat. 13 -> De Rerum Natura V, vv. 1011-1027 (desire outrunning need); Cat. 10 -> Cato, and
  the Scipio Nasica story.

### Cicero - four Philippica II notes at length (16 left)
**Philippica II.1, 28-29, 44, 63**, each with a history paragraph and a `Grammar notes.` paragraph, 3,140 to
3,800 characters in English. New material: the speech was never delivered, went to Atticus in draft, and
Juvenal's "divine Philippic"; Cicero left out of the plot, *tibi gratulor, mihi gaudeo*, and the joke about
the leftovers of the Ides; Antony's bankrupt father, Curio's six million and his death in Africa (-> De
Bello Civili II.42), the stepfather Cicero executed; Hippias the mime, Antony's Hercules, the riots of 47 BC,
and Quintilian taking the sentence apart. Left: Philippica II (4), IV (5), XIV (7).

### Tooling
- `tools/check_context.js`: *Institutio Oratoria* and *Annals* / *Annali* join the titles a cross-reference
  may name. Without them `Institutio Oratoria VIII.4.8` inside a Philippic note was read as "Philippica
  VIII.4" and reported as a dangling reference.

Translation pass over the touched work: the five earlier Catilina excerpts were re-read against the Latin in
the v1.16.0 follow-up two days ago and are unchanged. One rendering to know about: *virtus* is "virtue" in
11.1 and 12.1, where it stands against *vitium* and beside *innocentia*, and "excellence" in the proem; the
Grammar notes of 12 say so.

Verification: **403 verbatim, 0 mismatched** (398 + 5); check_sections, check_context, lint_register,
lint_ablatives and lint_translations all report 0 to look at for 1.16.1; check_numbering 168/0, check_verses
60/0; `lint_markdown` clean. Bank **553**. Cache-bust: `?v=209` -> `?v=210`.

### Follow-up, 2026-10-13: Cicero for school - Pro Caelio 47-50 and De Oratore I.30-34

An unplanned addition at the user's request, kept inside 1.16.1: the passages are being read at school.
**Three new excerpts and one rebuilt**, each with a long note (5,700 to 7,400 characters): setting, argument,
rhetoric, history, textual note, grammar.

| excerpt | status | what it is |
|---|---|---|
| Pro Caelio 47-48 | new (my pick) | Caelius's working day, what Baiae shouts, and the premise: *quando ... fuit, ut, quod licet, non liceret?* |
| Pro Caelio 49-50 | new (the user's) | The one-sentence portrait of the unnamed woman, *adulter an amator*, and the dilemma put to Clodia by name |
| De Oratore I.30-31 | new | Crassus opens the praise of eloquence: *tenere hominum mentis*, and the three *quid est tam ... quam* |
| De Oratore I.32-34 | **rebuilt**, tag stays 1.10.0 | The rest of the speech: the orator as protector, *sermo facetus*, what sets us above the beasts, the founding of cities, *pergite, adulescentes* |

- **Why 47-48 as the free choice**: it is the first half of the argument that 49-50 completes (prostitutes were
  never forbidden; this woman lives like one), and it ends on *mulierem nullam nominabo*, which 50 breaks in
  its first line. The two read as one continuous passage.
- **De Oratore I.32-33 was already in the bank** (v1.10.0), starting half-way through section 32. The user
  asked for I.30-34 in two parts, so it was taken out (`batch/remove1161b.js`) and put back through the
  pipeline as **I.32-34**: the whole of section 32 in front, section 34 behind. Its translation of 32b-33 is
  unchanged and its five paragraphs of analysis are kept inside the new note. Two things in the old note were
  corrected: "in the year of the conference of Luca" (Luca was 56 BC, the book is 55) and "Orator 120, in this
  release". The pointer in the note on I.19-20 now says I.32-34.
- **Emendations, declared on the fragment and in the note**: Pro Caelio 47 `nihihne` -> `nihilne` (not a
  word) and the missing space in `solum,verum`; De Oratore I.33 `Vt` -> `Ut` as before. Left as the source
  prints them and explained: *ipse inspectante* (most editions *ipso*), *provocare integer* (others
  *improbos*), the bracketed *[coetus]*, and the opening quotation mark in I.30 that the excerpt never closes
  because Crassus is still speaking.
- **Cross-references**: Pro Caelio 47-48 <-> Sallust Cat. 13 (Baiae and the villas on the bay) and De Oratore
  I.32-34 <-> Sallust Cat. 1 (what sets us above the animals: speech for the orator, mind for the historian),
  both wired both ways. One way: 49-50 -> Ad Familiares XIV.4 and Catullus; I.30-31 -> I.19-20 and the Sallust
  excerpts (*concinnitas* against *inconcinnitas*); I.32-34 -> De Rerum Natura V, vv. 1011-1027 and Orator 120.
- **Not done**: the standing re-read of every OLDER translation in the two touched works (eight in the Pro
  Caelio, seven in the De Oratore). The automatic checks pass for all of them; the clause-by-clause pass is
  owed and is flagged to the user.
- Cicero is at **219** (Pro Caelio 10, De Oratore 9). Bank **556**.

Verification: **406 verbatim, 0 mismatched** (403 + 4 new or rebuilt - 1 removed); check_context,
lint_register and lint_ablatives report nothing for the four; lint_translations unchanged at 3 old flags;
check_numbering 168/0, check_verses 60/0; `lint_markdown` clean. Cache-bust: `?v=210` -> `?v=211`.

### Follow-up, 2026-10-15: the user's notes on Catilina 10-14, and a tenth De Oratore excerpt

The user's notes on the five chapters of this release are folded into the analyses, English and Italian; no
excerpt, translation or tag changes. One new paragraph or more per chapter, placed after its corruption theme:

- **Cat. 10** - *Sallust described extinction before it had a name*: the decline as what psychology calls
  extinction, a learned behaviour fading once what sustained it is gone, and for Sallust that was *metus
  hostilis*; section 6 (*primo paulatim*) describes exactly the slow fading.
- **Cat. 11** - three paragraphs. Caesar in Pompey's camp at Pharsalus, moralist for once (**De Bello Civili
  III.96**, wired both ways); luxury in an army as the one luxury Rome could not forgive, *contra morem
  maiorum*. *What is wrong is not the admiring*: admiring art is ordinary, looting it is not, least of all from
  Romans - the army has turned on the people. And Lucretius on greed with no ceiling (**De Rerum Natura III,
  vv. 59-73**, *avarities et honorum caeca cupido*, wired both ways).
- **Cat. 12** - *This is not neutral, and it is not meant to be*: section 5 and the last clause are Sallust's
  own verdicts; the insider's precision (as the author page says) is not detachment, and he wants the reader
  indignant.
- **Cat. 13** - *Twice in the first person* (*memorem*, *mihi videntur*); luxury against their own nature and
  against nature itself; forward to *contra ius fasque* in chapter 15. Catiline the extreme case, not an
  isolated one.
- **Cat. 14** - *Two kinds of follower*: the worst a corrupt city could supply, and the young, the easiest to
  deceive.

**De Oratore II.51-54 added, so the work has ten excerpts** (the user: "10 of them, better than 9"). Chosen
because it is Cicero on how Romans wrote history - the pontiff's whitened board and the *annales maximi*, Cato,
Pictor and Piso compared with the Greek chroniclers before Herodotus, *unam dicendi laudem putant esse
brevitatem*, and Coelius Antipater - which is the background to the Sallust excerpts. Long note in the plain
Cicero shape (about 6,900 characters), with the line from this page to Sallust (who made Cato's brevity an art)
and Livy. **Wired both ways** with Cat. 1 (where Sallust's brevity comes from) and Cat. 3.3-4.5 (Coelius and
the monograph); one way to De Oratore II.62-63.

Verification: **407 verbatim, 0 mismatched**; check_context, lint_register, lint_ablatives clean for the
touched fragments; check_numbering 168/0, check_verses 60/0; `lint_markdown` clean. Cicero **220**, bank
**557**. Cache-bust: `?v=211` -> `?v=212`.

## [1.16.0] - 2026-10-11

**SALLUST BEGINS.** The author leaves the launch catch-all and gets what Caesar has: a work per monograph,
a chooser, the Latin Library's text proved verbatim, and arabic subsection numbers in the Latin and in both
translations. **The plan is 70 excerpts, Caesar's count: De Coniuratione Catilinae 30, Bellum Iugurthinum
40**, five per release from here to v1.16.13, the Catilina first. This release adds **four new excerpts**,
**rebuilds the two v1.0.0 ones** on the new standard, and takes **five more Cicero notes** to the long form.

### Added - De Coniuratione Catilinae (4 new)
| excerpt | what it is |
|---|---|
| 1 | The proem: mind over body, and a life without memory is the life of cattle |
| 3.3-4.5 | Sallust on himself - corrupted by ambition, retired, and why he writes history; the thesis of the book |
| 7 | The archaeology, bright half: liberty releases the competition for glory |
| 9 | The archaeology, last good page: *concordia maxuma, minuma avaritia* |

### Rebuilt - the two launch excerpts (tags stay 1.0.0)
- **De Coniuratione Catilinae 5** was `5.1-8` from LacusCurtius, unnumbered, with a paragraph break after
  section 5. It is now the **whole chapter from the Latin Library**: section 9 added (the sentence that
  announces the digression on Rome's past), the break removed, sections numbered 1-9 in all three texts.
  Three readings changed with the source: *fuere ibique* (no comma), *adpetens*, *inmoderata*. Both
  translations were re-made against the Latin: section 4 is one sentence again, *L. Sullae* keeps its
  praenomen, *lubido ... invaserat* no longer "seized him to seize". The description said the portrait
  "arrives right after the digression on Rome's decay"; it comes BEFORE it, and now says so.
- **Bellum Iugurthinum 85** stitched sections 1, 4 and 10-13 from Splash Latino, with one cut marked and one
  not, under the bare citation `85`. It is now the unbroken run **85.10-17** from the Latin Library, numbered
  from Perseus. The opening of the speech (85.1-4) is no longer in the bank, by the user's choice; the second
  Marius excerpt, 85.29-37, comes in v1.16.12.
- Both notes were rewritten in the new shape. The old analyses are kept inside them with three errors
  corrected: the *animus* sentence has three phrases after *simulator ac dissimulator*, not "four
  participial phrases" and no relative clause; *satis eloquentiae, sapientiae parum* are partitive
  genitives in chiasmus, not "genitives of quality"; and the note on Marius discussed 85.1 and 85.4,
  which the excerpt no longer holds.

### The notes
Every Sallust note now runs `Where we are` -> what the passage does -> the style -> `The corruption theme`
-> `Grammar notes`, 4,500 to 7,000 characters in each language. The two threads the user asked for:
- **Style**: the archaising forms as the page prints them (*omnis* accusative plural, *maxume*, *lubido*,
  *-undus*, perfects in *-ere*, *tempestas* for *tempus*, *supplicium* = worship, *prosapia*), asyndeton,
  *variatio* and *inconcinnitas* shown on the actual phrases (*in suppliciis deorum magnifici, domi parci,
  in amicos fideles*), first-position *igitur*, the verbless portrait, Quintilian's two verdicts.
- **Corruption**: the proem as a yardstick (*ventri oboedientia* is cattle in ch. 1 and Romans by ch. 13);
  Sallust as his own first exhibit; Catiline as the product of *luxuria atque avaritia* and not their cause;
  ch. 7 and 9 as the "before" picture whose value words (*lubido*, *audacia*, *concordia*) change sign later;
  and in the Iugurtha the disease of birth, with Albinus and Bestia identified.
- **A warning about spelling** in Iug. 85.10-17: the Latin Library modernises this chapter (*aegerrime,
  vestris, existimate, fortissimum, optimos*) where a critical edition prints the *-umus* forms. The note says
  so, so that a reader with a school edition is not puzzled.
- Cat. 9 says outright that the picture of early harmony is a postcard, and that Sallust withdrew it in the
  *Histories*.

### Cicero - five more notes at length (20 left)
The five stragglers, which closes three speeches: **Pro Caelio 12, 18 and 37-38**, **In Pisonem ch. XLI**,
**Philippica I.11-12**. Each keeps its analysis and gains a history paragraph and a `Grammar notes.` paragraph
(3,650-4,030 EN). New material: Cicero's own plan to defend Catiline in 65 BC (Ad Atticum I.2) and Sallust's
portrait as the heir of this one; Ptolemy the Flute-player, the murdered envoy Dio and Atratinus's "pretty
little Jason"; the Megalesia as a THEATRE festival, four of Terence's six comedies; Piso's Macedonia, the
schoolboys learning the *In Pisonem* like a dictation, and Cicero praising the same Piso in the First
Philippic; and the real business of 1 September 44, a day of thanksgiving for the dead Caesar.
- The first grammar paragraphs came out at 1,300-1,900 characters and took the notes to 4,450-5,100. They
  were cut back to the usual size before release (`batch/cic1160_grammar.json`).
- **Corrected in Pro Caelio 12**: the textual note ended "This is the only emended word in the whole practice
  bank." That was true in v1.7.x; 42 fragments carry an emendation now. The sentence is gone, both languages.
- `extend_notes.js` now also recognises `A note on the text` / `Una nota sul testo` as a closing source
  footnote, so the history paragraph went in front of it.
- **Cross-link wired both ways**: Pro Caelio 12 <-> De Coniuratione Catilinae 5.
- Left: Philippica II (8), IV (5), XIV (7).

### Tooling
- **`sources.json`**: `de-coniuratione-catilinae` -> `sall.1.html`, `bellum-iugurthinum` -> `sall.2.html`,
  plus two new page lists, `_bareSections` and `_paragraphQuotes`.
- **`strip.js`**: `&#150;` and `&ndash;` become `-`, `&mdash;` becomes `--` (the Catilina's en dashes were
  landing in the cache as the invisible control character U+0096, the Iugurtha's em dashes as the literal
  entity). New `stripBareSections` / `markBareSections` for a page that prints subsection numbers as bare
  digits, and `cacheName`, the one place a page name becomes a cache file.
- **`verify.js` and `check_verses.js` mapped `sall.1.html` to `sall.1.html.txt`**, a file `fetch_sources.js`
  never writes. Latent since Terence's `.html` pages arrived, because no WORK pointed at one until now.
- **`extract.js`** marks the bare digits as `**n.**`; **`verify.js`** strips them, and on a
  `_paragraphQuotes` page drops the typesetter's unclosed `"` from both sides.
- **`fetch_sections.js`** takes an edition (Sallust is `perseus-lat3` only; `lat2` answers HTTP 500) and
  reads `<milestone unit="section">` as well as `<div subtype="section">`.
- **`apply_batch.js` sorted `(… 5.1-8)` on the SECTION**, so 51.20-29 would have landed at 20. An arabic
  `chapter.section` citation now sorts as chapter + section/1000; no other citation in the bank reaches the
  rule.
- **`check_context.js`**: Sallust joins the dated authors, and his titles the cross-reference list.
- **New `tools/diff_edition.js`**: word-diff of a page chapter against the numbered edition, with section
  boundaries compared on a bare-digit page. It found the one boundary the two editions disagree on (Cat.
  3.5, two words apart; the page is followed) and every modernised spelling in Iug. 85.
- **New `tools/patch_fields.js`**: guarded find-and-replace for a correction made after a batch is applied.
  It retries the write, because on this machine the open failed twice with `UNKNOWN` while something else
  held `js/fragments.js`; nothing had been written either time.
- `create_works.js` holds the Sallust pair; `batch/migrate1160.js` is the one-off that removed
  `sallust-excerpts` and made him a chooser author.

### Changed
- **Sallust is a chooser author** (`needsSelection`, "Choose a work by Sallust"). A bookmarked
  `practice.html?...&frag=N` from before the split carries no `work`, so it still opens, on the flat run of
  all six: `frag=1` was the portrait of Catiline and is now chapter 1. Checked in the preview; nothing throws.
- `sitemap.xml` gains his `practice-select.html` URL (41 URLs).

Verification: **398 verbatim, 0 mismatched** (392 + 6); **check_sections** 266 checked, nothing flagged in
Sallust; **check_context** clean for 1.16.0 and for the two rebuilt 1.0.0 excerpts; check_numbering 168/0,
check_verses 60/0; `lint_markdown`, `lint_register`, `lint_ablatives`, `lint_translations` clean. Bank
**548** (544 + 4). Cache-bust: `?v=206` -> `?v=208` (207 was spent on the preview check, before a wording fix in
`js/changelog.js`; the token moves after the last JS edit).

### Follow-up, 2026-10-12: the user's notes on the first Sallust batch

The user read the five Catilina excerpts and sent a note on each. All five are folded into the analyses,
English and Italian; no excerpt, translation or tag changes, and the release stays 1.16.0.

- **Cat. 1** - a new paragraph, *Why a history book opens like this*: the chapter is the foundation for the
  decision to leave politics. Power and riches do not last, so politics is not the best use of a life; what
  the mind produces does, and for Sallust that is history, done with the intellect and, on his account, the
  one way left to serve a corrupt state dutifully. Also the Aristotelian side of the mind-and-body sentence,
  man as the animal that has reason.
- **Cat. 3.3-4.5** - the confession is read the user's way: it neither denies nor justifies, it presents
  **the man who tasted corruption and backed away from it**, which almost nobody else in the book does
  (Cassius Dio's objection stays, as a qualification). **Sallust brought the monograph to Rome** as the
  alternative to the annals, and his two episodes are chosen because they show Rome's corruption at work.
  The last clause hands over to chapter 5. One caveat is mine and is stated in the note: Coelius Antipater
  had written a single-war history some seventy years earlier.
- **Cat. 5** - Catiline had everything he could have used for good and spent it for evil, pushed by the
  vices of his time and by his own debts and conscience. New paragraph, *And yet the chapter can be read*:
  for all the *brevitas*, *inconcinnitas* and asyndeton a prepared reader gets through it, which would not
  be true of Tacitus, who takes the same style to its limit.
- **Cat. 7** - two new paragraphs. *When did this Rome end?*: with the Punic wars won, Rome a sea power,
  Carthage gone in 146 BC, the fear of an enemy over and wealth arriving by trade; glory replaced by money
  and power as the thing competed for; Cato's line between farmer and trader (De Agri Cultura, Praefatio).
  *Lucretius tells the same story the other way up*: De Rerum Natura V, vv. 925-944 and 1011-1027, strength
  then softening, a good bargain for Lucretius and pure loss for Sallust.
- **Cat. 9** - the page that stands immediately before everything goes wrong and lists each good quality so
  that chapters 10-13 can reverse it; a new paragraph tying it to chapter 7, with the same Lucretius
  reference.
- **Cross-links wired both ways**: Cat. 7 <-> Cat. 9; Cat. 7 and 9 <-> De Rerum Natura V, vv. 1011-1027
  (one sentence added to that note, tag untouched at 1.14.7); Cat. 3.3-4.5 and Cat. 7 -> Cato's preface.
- Applied with `tools/patch_fields.js` from `batch/patch1160c.js`, which also keeps `batch/frags1160a.js`
  and `frags1160b.js` in step. The five notes now run 5,700-6,800 characters.

Verification: **398 verbatim, 0 mismatched**; check_context clean for 1.16.0; check_verses 60/0,
check_numbering 168/0; `lint_markdown` clean. Cache-bust: `?v=208` -> `?v=209`.

## [1.15.15] - 2026-10-10

**LUCRETIUS BOOK VI, AND PHILIPPICA I. THE LINE-FOR-LINE PROJECT IS FINISHED.** The last of the six books
moves onto the standard - **200 verses, 402 lines of translation rewritten** - which puts **all 60 Lucretius
excerpts and all 1,018 of their verses** on the same footing as Catullus, Plautus and Terence. The Cicero
pass takes six of the seven remaining short notes in *Philippica I*.

### Converted - De Rerum Natura VI (10 excerpts, 200 verses)
| excerpt | verses | markers |
|---|---|---|
| vv. 9-23 | 15 | 9, 10, 15, 20 |
| vv. 387-399 | 13 | 387, 390, 395 |
| vv. 647-669 | 23 | 647, 650, 655, 660, 665 |
| vv. 738-755, 760-766 | 25 **+ a lacuna** | 738, 740, 745, 750, 755, 760, 765 |
| vv. 906-916 | 11 | 906, 910, 915 |
| vv. 1138-1162 | 25 | 1138, 1140, 1145, 1150, 1155, 1160 |
| vv. 1163-1181 | 19 | 1163, 1165, 1170, 1175, 1180 |
| vv. 1205-1229 | 25 | 1205, 1210, 1215, 1220, 1225 |
| vv. 1230-1253 | 24 | 1230, 1235, 1240, 1245, 1250 |
| vv. 1267-1286 | 20 | 1267, 1270, 1275, 1280, 1285 |

- **Sixty of sixty converted, 1,018 verses.** `check_verses` reports every one of the 60 as
  `line-for-line`; no Lucretius excerpt is on the old block standard any more.

### The excerpt that needed its numbers by hand
- **vv. 738-755, 760-766** is the only excerpt in the whole poem that is *both* trimmed *and* carries a
  lacuna. Counting up from the first verse would have run 18 short of 760; counting lines would have run one
  late after the gap. Either way the markers land on the wrong verses.
- `lucr_apply.js` already took an optional `nums` array for transposed verses, so the fix was to supply one
  with a `null` where the gap falls:
  `[738, ..., 755, null, 760, ..., 766]`. The `null` line takes no marker and does not advance the count.
- Result: **738, 740, 745, 750, 755, 760, 765**, with the two translations carrying the gap in the same
  position. `check_verses` reads it as 25 verses, line-for-line.

### The two checkers now divide by rule, not by author
- `check_verses.js` owns the sentence-block standard, `check_numbering.js` the line-for-line one. While
  Lucretius was half converted the risk was an excerpt belonging to neither. Both now decide from the text
  in front of them - whether the translations carry one line per verse - so every excerpt is owned by
  exactly one of them: **60 verse excerpts, 168 numbered excerpts, 0 failed**.

### Changed - Cicero, Philippica I (6 notes)
| excerpt | the new history paragraph |
|---|---|
| I.1-2 | the Athenian oath of 403 BC behind *amnestia*, and what the Tellus deal actually traded - the killers' lives for Caesar's acts, including the papers Antony held; the imperfects that never say the good behaviour has stopped |
| I.7 | the news at Leucopetra, not just the south wind; Brutus at Velia, the last time they met; Cicero reaching Rome on 31 August, missing the session of the first, and Antony threatening in the Senate to pull his house down |
| I.18 | the forged *chirographa* - Deiotarus's kingdom, Latin rights for Sicily; Cicero to Atticus on what was being done in Caesar's name; and the trap, since Antony's own two laws of June 44 overturned Caesarian ones |
| I.26 | Cicero named these speeches the *Philippics* himself, in a letter to Brutus, as a joke; the bronze formula he takes apart; Antony's reply of 19 September, the undelivered *Second*, and 1 January 43 |
| I.33-34 | M. Antonius the orator hunted down in 87 BC with his head set on the rostra - which is all *acerbissimum eius supremum diem* has to say; the same platform fourteen months later; and the *De Oratore*, where that grandfather speaks |
| I.38 | 43 BC, the proscription, Formiae on 7 December and Plutarch's neck out of the litter; then Plutarch again, on Augustus and the grandson caught reading Cicero |

- Grammar paragraphs on `antequam` + subjunctive for anticipated action, the gerundive of obligation with a
  dative of agent, the **connecting relative** (`quae` opening a sentence is a demonstrative), relatives of
  characteristic, a conditional nested inside a conditional (`si quaereres ... si dedisset`), the **genitive
  of characteristic** (`est amicorum ... dicere`), `hocine` with `-ne` welded inside the word, infinitives
  as subjects with a neuter predicate, `memini` + genitive, and `quod` of fact.
- Lengths 1,042-1,520 characters to 2,984-3,274 EN / 2,992-3,404 IT. **25 Cicero notes in the speeches
  still carry the short early form**: the last of *Philippica I*, then II, IV and XIV, three in the
  *Pro Caelio* and one in the *In Pisonem*.

Verification: **392 verbatim, 0 mismatched**; **check_verses 60/0** (all 60 line-for-line);
**check_numbering 168/0**; `check_metres` 177/0, `check_metre_quotes` 32/0; `lint_markdown`,
`lint_register`, `lint_ablatives` all clean. Cache-bust: `?v=205` -> `?v=206`.

## [1.15.14] - 2026-10-10

**LUCRETIUS BOOK V, AND THE IN PISONEM.** The fifth of six books moves onto the line-for-line standard -
**173 verses, 346 lines of translation rewritten** - and the Cicero pass finishes the *In Pisonem*, its
seven remaining short notes.

### Converted - De Rerum Natura V (10 excerpts, 173 verses)
| excerpt | verses | markers |
|---|---|---|
| vv. 1-12 | 12 | 1, 5, 10 |
| vv. 222-234 | 13 | 222, 225, 230 |
| vv. 837-854 | 18 | 837, 840, 845, 850 |
| vv. 925-944 | 20 | 925, 930, 935, 940 |
| vv. 1011-1027 | 17 **+ a lacuna** | 1011, 1015, 1020, 1025 |
| vv. 1120-1135 | 16 | 1120, 1125, 1130, 1135 |
| vv. 1161-1182 | 22 | 1161, 1165, 1170, 1175, 1180 |
| vv. 1183-1203 | 21 | 1183, 1185, 1190, 1195, 1200 |
| vv. 1218-1240 | 23 | 1218, 1220, 1225, 1230, 1235, 1240 |
| vv. 1448-1457 | 10 | 1448, 1450, 1455 |

- **Fifty of sixty converted**, 819 verses of 1,020. Book VI alone remains.

### The lacuna
- **vv. 1011-1027 prints 18 lines for 17 verses.** The Latin Library marks the gap the manuscripts leave
  between vv. 1012 and 1013, and the app has carried it as a `[...]` on a line of its own since v1.14.7. A
  line of dots is not a verse, so counting lines would have numbered everything after it one verse late.
- `lucr_apply.js` now detects a gap line, gives it **no marker**, does **not advance the count**, and
  **asserts that both translations carry the gap in the same position** - so the three columns cannot drift
  apart.
- `check_verses.js` already stripped `[...]` from its Latin line list but not from the translations, so its
  line-for-line test saw 17 against 18 and fell back to the old block rule. It now counts all three the
  same way, and reports the excerpt as **17 verses, line-for-line**.

### Changed - Cicero, In Pisonem (7 notes)
| excerpt | the new history paragraph |
|---|---|
| ch. I | Piso as Caesar's father-in-law, so no prosecution was possible; what a published invective is for when a trial is not; *vituperatio* as a school exercise with fixed headings |
| ch. VI | the Roman hour, and *soleae* as indoor dinner shoes - the charge is being dressed for dinner at eleven; and the C. Piso brought along as witness, who had died two years before |
| ch. X | Gabinius condemned for extortion in 54 BC, with Cicero forced by Pompey to defend him; the ancient derivation of *consul* from *consulere*, still disputed |
| ch. XI | Capua punished in 211 BC and refounded by Caesar's land law in 59, four years earlier - which is why the insult is withdrawn mid-paragraph; Decius Magius and Taurea Vibellius |
| ch. XIX | Regulus's torture absent from Polybius; Marius at Minturnae; Marcellus drowned in 148 - all three honoured, which is what makes the distinction hold; Ennius's lost *Thyestes* |
| ch. XXVI | the Milanese auctioneer grandfather as a half-truth that works; Crassus and Cotta, both in the *De Oratore* Cicero was writing that same year, hunting the Alps for a triumph |
| ch. XXVIII | the Greek is Philodemus of Gadara, and the Villa of the Papyri at Herculaneum is thought to be Piso's house - its carbonised rolls are the only ancient library to survive, and are still being read |

- Grammar paragraphs on the locatives `militiae ... domi`, virtual oratio obliqua again (`quod diceres`),
  `consulo` taking the accusative to consult and the **dative** to take thought for - the whole etymology
  turns on the case - the personal construction of `videor`, comparative + `quam ut` for "too X to Y", and
  **five historic infinitives** in the last paragraph, the same construction as `dicere omnes` in the fifth
  Verrine.
- Lengths 1,075-1,355 characters to 3,099-3,451. **29 Cicero notes still carry the short early form**, and
  they are nearly all Philippics now.

Verification: **392 verbatim, 0 mismatched**; **check_verses 60/0** (50 line-for-line); **check_numbering
158/0**; `lint_markdown`, `lint_register`, `lint_ablatives` all clean. Cache-bust: `?v=204` -> `?v=205`.

## [1.15.13] - 2026-10-10

**LUCRETIUS BOOK IV, AND THE PRO CAELIO.** The fourth of six books moves onto the line-for-line standard -
**166 verses, 332 lines of translation rewritten** - and the Cicero pass leaves the Verrines for the
*Pro Caelio*, taking its five remaining short notes.

### Converted - De Rerum Natura IV (10 excerpts, 166 verses)
| excerpt | verses | markers |
|---|---|---|
| vv. 353-363 | 11 | 353, 355, 360 |
| vv. 436-446 | 11 | 436, 440, 445 |
| vv. 469-477 | 9 | 469, 470, 475 |
| vv. 823-842 | 20 | 823, 825, 830, 835, 840 |
| vv. 962-986 | 25 | 962, 965, 970, 975, 980, 985 |
| vv. 1058-1078 | 21 | 1058, 1060, 1065, 1070, 1075 |
| vv. 1121-1140 | 20 | 1121, 1125, 1130, 1135, 1140 |
| vv. 1149-1170 | 22 | 1149, 1150, 1155, 1160, 1165, 1170 |
| vv. 1192-1208 | 17 | 1192, 1195, 1200, 1205 |
| vv. 1278-1287 | 10 | 1278, 1280, 1285 |

- **Forty of sixty converted**, 646 verses of 1,020.
- **The conversion cleared three standing translation-length warnings.** `lint_translations` had been
  flagging vv. 436-446, 469-477 and 1149-1170 for months as English or Italian running about half as long
  again as the Latin - the sort of slack a prose block hides and a line-for-line layout cannot. The count
  went from 6 flags to 3, and the three that remain are in Cato, Pro Milone and Philippica I.
- `lint_register` caught one new "in order that" in the English of vv. 823-842, now "so that";
  `lint_ablatives` was clean for the first time in three books.

### Changed - Cicero, Pro Caelio (5 notes)
| excerpt | the new history paragraph |
|---|---|
| Pro Caelio 1 | what became of everyone: Caelius acquitted, tribune, praetor, dead in 48 BC; Atratinus consul in 34 BC and alive under Augustus; Clodia vanishing from the record; the *ludi Megalenses* and the Great Mother's temple above the court |
| Pro Caelio 32 | Metellus Celer's sudden death in 59 BC and the poisoning rumour; the Bona Dea trial of 61 BC, Cicero's testimony, the bought acquittal and the exile that followed |
| Pro Caelio 33-34 | Appius Claudius Caecus as the oldest voice in Latin oratory (the *Brutus* says his Pyrrhus speech was still readable); Quinta Claudia and the Great Mother's ship, invoked during the Great Mother's own festival |
| Pro Caelio 42 | why a character defence answers nothing in a charge *de vi*, and why that did not matter in a Roman court; the Stoic line Cicero walks round, and the sterner version he wrote for his own son in the *De Officiis* twelve years later |
| Pro Caelio 62 | the *quadrans* as the real entry fee at the baths; Quintilian preserving *quadrantaria Clytaemnestra*, the nickname Caelius coined and Cicero never repeats |

- Grammar paragraphs on the seven potential subjunctives hanging from a single `si` in section 1, `quin`
  after a negated verb of doubting, the anacoluthon that ends section 32, relatives of PURPOSE against a
  future indicative in the same sentence, the `dum modo` proviso that turns a permission into a limit, and
  a deliberate switch to the indicative for sarcasm at the end of section 62.
- Lengths 1,192-1,377 characters to 3,220-3,377. **36 Cicero notes still carry the short early form.**

### Still to do
- **Lucretius V-VI: 20 excerpts, 374 verses.**

Verification: **392 verbatim, 0 mismatched**; **check_verses 60/0** (40 line-for-line); **check_numbering
148/0**; `lint_markdown`, `lint_register`, `lint_ablatives` all clean; `lint_translations` 6 flags -> 3.
Cache-bust: `?v=203` -> `?v=204`.

## [1.15.12] - 2026-10-10

**LUCRETIUS BOOK III, AND THE VERRINES FINISHED.** The third of six books moves onto the line-for-line
standard - **163 verses, 326 lines of translation rewritten** - and the Cicero pass completes the Verrines
with all five notes of *De suppliciis*, the twenty-first to twenty-fifth of twenty-five.

### Converted - De Rerum Natura III (10 excerpts, 163 verses)
| excerpt | verses | markers |
|---|---|---|
| vv. 1-13 | 13 | 1, 5, 10 |
| vv. 14-30 | 17 | 14, 15, 20, 25, 30 |
| vv. 59-73 | 15 | 59, 60, 65, 70 |
| vv. 152-160 | 9 | 152, 155, 160 |
| vv. 830-842 | 13 | 830, 835, 840 |
| vv. 894-911 | 18 | 894, 895, 900, 905, 910 |
| vv. 931-951 | 21 | 931, 935, 940, 945, 950 |
| vv. 952-977 | 26 | 952, 955, 960, 965, 970, 975 |
| vv. 995-1002 | 8 | 995, 1000 |
| vv. 1053-1075 | 23 | 1053, 1055, 1060, 1065, 1070, 1075 |

- **Thirty of the sixty Lucretius excerpts are now converted**, 480 verses of 1,020.
- Two long speeches in this book (Nature's rebuke at 931-951 and 952-977) run as quoted direct speech across
  twenty verses; the line-for-line layout keeps the opening and closing quotation marks on the verses that
  carry them, which the old prose blocks could not show.
- `lint_ablatives` again caught one new English line rendering a Latin ablative absolute as a dangling
  English one ("their life once done"); attached as "when their life is done".

### Changed - Cicero, the Verrines complete (5 notes, De suppliciis)
| excerpt | the new history paragraph |
|---|---|
| In Verrem II.5.26-27 | the slave war of 73-71 BC and Verres's real claim to have kept Spartacus off Sicily; the eight-bearer litter as eastern royalty rather than Roman office |
| In Verrem II.5.100 | the *lex Gabinia* three years later and Pompey clearing the sea in three months; the Great Harbour as the water where the Athenian expedition died in 413 BC, which Cicero never mentions |
| In Verrem II.5.118-119 | the Lautumiae, the Athenian prison of 413 BC and still the provincial jail; the captains as allies and not citizens, which is the first step of the book's climb |
| In Verrem II.5.162-163 | the *leges Porciae* and the *lex Sempronia* as the actual content of citizenship; *civis Romanus sum* in Acts, and Palmerston quoting it to the Commons in 1850 |
| In Verrem II.5.169-170 | the six thousand crosses from Capua to Rome in 71 BC, two years before the trial, which is the register of *servitutis extremum summumque supplicium* |

- Grammar paragraphs on the **iterative pluperfect-plus-imperfect** (whenever), the **historic infinitive**,
  three stacked ablative absolutes, `quin` after a negative, the double dative with a person added,
  **virtual oratio obliqua** (`quoniam se civem Romanum esse diceret` - Verres's reason, therefore
  subjunctive), and `post conditam Messanam`.
- **All 25 Verrine notes now carry the history and grammar paragraphs.** 41 Cicero notes still have the short
  early form: the Philippics, the In Pisonem, the Pro Caelio and a few singles.

### Still to do
- **Lucretius IV-VI: 30 excerpts, 540 verses.** One book per release.

Verification: **392 verbatim, 0 mismatched**; **check_verses 60/0** (30 line-for-line); **check_numbering
138/0**; `lint_markdown`, `lint_register`, `lint_ablatives` clean. No em dashes, backticks or fake accents.
Cache-bust: `?v=202` -> `?v=203`.

## [1.15.11] - 2026-10-10

**LUCRETIUS BOOK II, AND ALL FIVE NOTES OF DE SIGNIS.** The second of six books moves onto the line-for-line
standard: 10 excerpts, **147 verses, 294 lines of translation rewritten**. Twenty of the sixty Lucretius
excerpts are now on the standard the rest of the app uses.

### Converted - De Rerum Natura II (10 excerpts, 147 verses)
| excerpt | verses | markers |
|---|---|---|
| vv. 1-13 | 13 | 1, 5, 10 |
| vv. 14-33 | 20 | 14, 15, 20, 25, 30 |
| vv. 112-124 | 13 | 112, 115, 120 |
| vv. 216-224 | 9 | 216, 220 |
| vv. 251-262 | 12 | 251, 255, 260 |
| vv. 352-366 | 15 | 352, 355, 360, 365 |
| vv. 646-659, 680 | 15 | **646, 650, 655, 680** |
| vv. 991-1012 | 22 | 991, 995, 1000, 1005, 1010 |
| vv. 1023-1039 | 17 | 1023, 1025, 1030, 1035 |
| vv. 1164-1174 | 11 | 1164, 1165, 1170 |

### The transposed verse
- **vv. 646-659, 680** prints fourteen consecutive verses and then one carried in from thirty-one lines
  later. Counting upward from the first verse would have numbered the last line **660**, which is wrong.
- The converter now accepts an explicit `nums` list per excerpt and asserts it starts at the cited first
  verse, so a transposed line keeps its own number. The standing rule (a verse moved in from far away keeps
  its number) was already in the citation and the old block marker `**655-659, 680.**`; now it is in the
  text too.
- `check_numbering` handles it without changes: its line-count rule is gated on the citation span matching
  the line count, which it does not here, so only the first-marker and multiple-of-five rules apply, and
  both hold.

### Changed - Cicero, the Verrines (5 notes, De signis)
| excerpt | the new history paragraph |
|---|---|
| In Verrem II.4.1-2 | Cicero writing to Atticus in the same years for Greek statues for his Tusculan villa - the line he defends is buying against taking, not knowing against not knowing |
| In Verrem II.4.4-5 | Heius on the Messana deputation that came to speak FOR Verres, called as a witness anyway; and Praxiteles's Eros, spared by Mummius, taken by Caligula, returned by Claudius, taken by Nero and burned |
| In Verrem II.4.77 | Segesta's Elymians as Trojan kin rather than allies, which is what Scipio's restitution meant; the inscription still legible, which is why the empty pedestal is an exhibit |
| In Verrem II.4.106-107 | the delegation Rome sent to Henna after the prodigies of 133 BC; and Eunus's slave kingdom there from 135 BC, which the jury knew and Cicero leaves outside the frame |
| In Verrem II.4.115 | Livy and Plutarch on Marcellus as the man who taught Rome to admire and loot Greek art - so the model of restraint started the fashion; and the distinction that saves the comparison, enemy city at the end of a siege against allied city in a year of peace |

- Grammar paragraphs on the future imperative in `-tote`, `quin` + subjunctive after a negative (twice, doing
  two different jobs), iterative `ut` + indicative, the impersonal passive of `persuadeo`, the personal
  construction of `dicor`, the double dative, and the chiasmus of `conditas` and `captas`.
- Lengths 1,055-1,306 characters to 2,880-3,246, both languages. **46 Cicero notes still carry the short
  early form.**

### Still to do
- **Lucretius III-VI: 40 excerpts, 703 verses.** One book per release.

Verification: **392 verbatim, 0 mismatched**; **check_verses 60/0** (20 now reported line-for-line);
**check_numbering 128/0**; **check_metres 177/177/0**; `lint_markdown`, `lint_register` and `lint_ablatives`
all clean. No em dashes, backticks or fake accents in the new text. Cache-bust: `?v=201` -> `?v=202`.

## [1.15.10] - 2026-10-10

**LUCRETIUS MOVES ONTO THE LINE-FOR-LINE STANDARD, BOOK I FIRST, AND THE VERRINES REACH DE FRUMENTO.**
Lucretius was the last author in the bank on a standard of his own. The Latin was numbered at each SENTENCE
opening and the translations were prose paragraphs carrying a verse range (`**1-9.**`), so a reader could
not look down from a Latin verse and find the line that renders it. Book I now matches Catullus, Plautus
and Terence: **first verse, then every fifth**, with both translations one line per verse and the same
markers on the same lines.

### Converted - De Rerum Natura I (10 excerpts, 170 verses)
| excerpt | verses | markers |
|---|---|---|
| vv. 1-20 | 20 | 1, 5, 10, 15, 20 |
| vv. 21-43 | 23 | 21, 25, 30, 35, 40 |
| vv. 50-61 | 12 | 50, 55, 60 |
| vv. 62-79 | 18 | 62, 65, 70, 75 |
| vv. 80-101 | 22 | 80, 85, 90, 95, 100 |
| vv. 136-145 | 10 | 136, 140, 145 |
| vv. 146-158 | 13 | 146, 150, 155 |
| vv. 311-321 | 11 | 311, 315, 320 |
| vv. 926-950 | 25 | 926, 930, 935, 940, 945, 950 |
| vv. 968-983 | 16 | 968, 970, 975, 980 |

- **340 lines of translation rewritten**, not re-split. Hexameter word order cannot be carried into English
  or Italian, so each line had to be made to render its own verse AND to read on into the next; the old
  paragraphs supplied the content, not the line breaks.
- **The Latin was not retyped and did not move.** Only the markers did. `verify` still reports 392 verbatim
  and `check_verses` still proves every Lucretius line against the cached source page, letter by letter.
- One line of the new English rendered a Latin ablative absolute as a dangling English one ("the solemn rite
  once done"); `lint_ablatives` caught it and it is attached now ("when the solemn rite was done").

### Changed - the two checkers divide the work
- `tools/check_verses.js` keeps rules 1-3 for every Lucretius excerpt in either standard: the right number
  of lines, every `**n.**` on verse n, and every line verbatim against the source. Rule 4, the translation
  ranges, now **stands aside when it finds the translations running line-for-line**, because
  `tools/check_numbering.js` already owns that form for Catullus, Plautus, Terence, Caecilius and Lucilius.
  The OK line says which standard each excerpt is in.
- No excerpt can fall between the two: `check_numbering` detects the line-for-line form by line count, so a
  converted excerpt leaves one tool's remit and enters the other's in the same move. 60 verse excerpts
  checked, 0 failed; 118 numbered excerpts checked, 0 failed (up from 108: the ten converted).

### Still to do
- **Books II to VI, 50 excerpts and 850 verses**, remain on the sentence-block standard. One book per
  release.

### Changed - Cicero, the Verrines (3 notes, De frumento)
| excerpt | the new history paragraph |
|---|---|
| In Verrem II.3.47 | Apronius, who bought the tithe; the *decumae* as a century-old system whose only broken part was that the winning bidder could not be argued with; Cicero home from Sicily in 74 BC to find nobody had noticed, as he tells it in the *Pro Plancio* |
| In Verrem II.3.120 | the registers as among the oldest agricultural statistics from the Roman world, surviving only inside a speech; the fifty days of evidence-gathering; Sicily and Sardinia feeding Rome until Egypt in 30 BC |
| In Verrem II.3.207 | the family the sentence belongs to - Sallust's Mithridates, Tacitus's *solitudinem faciunt* - and why this one is different; Caesar's *lex Iulia de repetundis* eleven years later |

- Grammar paragraphs on `curare` + gerundive, the relative-correlative with the relative clause first,
  `vererere` for `vererēris` (which students read as an infinitive), `si qui` for `si aliqui`, the relative
  of characteristic after a negative antecedent, and `deerunt` against `deerit`.
- **51 Cicero notes still carry the short early form.**

Verification: **392 verbatim, 0 mismatched**; **check_verses 60/0**; **check_numbering 118/0**;
**check_metres 177/177/0**; **check_metre_quotes 32/0**; `lint_markdown` 0 leaking; `lint_register` and
`lint_ablatives` 0 to look at. No em dashes, backticks or fake accents in the new text. Read in the browser
in both languages. Cache-bust: `?v=200` -> `?v=201`.

## [1.15.9] - 2026-10-09

### Follow-up, 2026-10-09: a language button inside the welcome panel
- **The panel covers the banner and the app opens in English**, so a reader without English met instructions
  they could not read and could not reach the control that would translate them. The panel now carries one
  in its top corner, beside the title.
- **It is the same control, not a second one.** `renderToggle` in `js/i18n.js` takes a host element now and
  is exported as `I18n.renderLangControl(host)`; `welcome.js` calls it for a `.lang-toggle.is-inline` div in
  the panel header. Both write the same key through the same `setLang`, so there is no state to keep in step.
- **The reload lands back on the panel, translated.** `setLang` reloads, and `boot()` only skips the panel
  when `sessionStorage` says it was SEEN - which is written on close, not on open. So the panel reappears in
  the language just chosen. That fell out of the existing design rather than needing anything new.
- `.lang-toggle.is-inline` drops the absolute positioning and becomes a positioning context for its own menu;
  the button is redrawn in the panel's ink and gold, since the header's translucent white would be invisible
  on papyrus. Measured: the menu stays inside the panel's box, so the panel's `overflow-y: auto` cannot clip
  it.
- **Escape now has two levels.** The panel's key handler is a capture listener, so it ran before the menu's;
  it now stands aside while a language menu is open, and the first Escape closes the menu while the second
  closes the panel.
- The focus trap filters to elements that are actually on screen. With the menu folded away its options are
  `display: none`, and a hidden element cannot take focus, so including them would have broken the Tab wrap.
- Cache-bust: `?v=199` -> `?v=200`.

### Follow-up, 2026-10-09: one square button for the language
- The two side-by-side flag buttons became **one 42x42 button** carrying the flag of the language in use with
  its initials under it, plus a drop-down listing both languages by name. Picking one closes the menu; picking
  the language already in use closes it without reloading, because `setLang` returns early.
- **The reason was the phone header.** Two pills at 20px from the right reached back far enough that the
  title wrapped around them; the title text now ends at x=277 with the button starting at x=319, so
  `.site-title`'s reserved padding drops from 84px to 62px and "Latin Authors: Explore" fits on one line.
- The menu is anchored to the **right** edge (`right: 0`) so it cannot push past the side of a narrow screen -
  measured at 211-361 within a 375px viewport. It closes on **Escape**, on a click outside, and on choosing.
- **The Union Flag's `clipPath` id is now unique per call.** The flag is drawn twice on a page (the button and
  the menu row), and the old hard-coded `id="uk-clip"` would have been defined twice in one document.
- **English stays the default and nothing about that changed:** `readLang()` falls back to `'en'` and never
  looks at `navigator.language`.
- Cache-bust: `?v=198` -> `?v=199`.

**FOUR THINGS FROM READER FEEDBACK, AND THE SECOND INSTALMENT OF THE VERRINES.** A welcome panel that
explains what to click, a hamburger that folds the banner away, a way back up to the practice button, and
the fix for a metre tablet that ran off a phone screen.

### Added - the welcome panel (`js/welcome.js`)
- A papyrus sheet over the whole page on first open, holding the four instructions the user supplied, a red
  **OK** and a **Never show me this again** tick box beside it.
- **Once per SESSION, not per page.** Six separate HTML pages means a visit walks through three of them in a
  minute; `sessionStorage` shows it on the first load and keeps quiet after, `localStorage` turns it off for
  good. Both reads and writes are wrapped, so a privacy mode that throws just shows the panel again.
- **z-index 200, above the consent bar's 60**, so a first-time visitor reads this and finds the cookie
  question waiting underneath. Neither feature knows about the other. `body.welcome-open` locks page scroll.
- Closed by **OK or Escape only**. Scrim-click was written first and removed: a stray click outside the panel
  dismissing the one thing that explains the app is a bad trade, and it fired by accident during testing.
- Tab is trapped inside the panel while it is open; focus returns to where it was on close.
- The papyrus is three layers of CSS - horizontal fibres, vertical fibres, and a sheet gradient - with no
  image file, so it costs nothing to load.
- Not on `404.html`, which deliberately carries none of the app's scripts.

### Added - the banner hamburger (`js/menu.js`, `.era-bar`)
- The era menu is now wrapped in `.era-bar` with the button at its left, which is the bottom-left of the red
  banner. Collapsed, `.site-header.is-collapsed` hides the era buttons and the subtitle.
- **279px -> 152px on a 375px phone**, 208px -> 119px on a desktop. The header is `position: sticky`, so that
  height was being paid on every screen of every page.
- Remembered in `localStorage` across pages: a banner that sprang open again on every navigation would be
  worse than no control. `aria-expanded` and the label flip with the state.

### Added - back up to the practice button (`js/author.js`)
- A `.btn-to-practice` at the foot of every author page, arrow first, which scrolls to the real button and
  focuses it.
- **Order matters and cost a bug.** `scrollIntoView({behavior:'smooth'})` followed immediately by `focus()`
  has the focus cancel the scroll that is still running - even with `preventScroll: true` - so the first
  version left the reader exactly where they were with the button focused off screen. Focus first, scroll
  second.

### Changed - two metres on a narrow screen
- The tablet is `white-space: nowrap` and hard right, so the Hecyra V.1 excerpt (Iambic Octonarius +
  Trochaic Septenarius) ran **224px past the right edge of its own card on a 375px screen**. Measured before
  and after on the live page.
- Below 560px, `.excerpt-metre.is-multi` becomes a column: label on its own line, then one metre per line.
  **The rule is general** - any excerpt with more than one metre, on any narrow screen. Four excerpts have
  two metres today (Caecilius *Plocium*, Terence *Andria* and *Hecyra*, Pomponius *Fullones*).
- `buildMetreNote` now wraps each metre and its verses in one `.em-group`, because the stacking unit has to
  be the whole group or a name would be parted from the verses it covers.

### Changed - Cicero, the Verrines (6 more notes)
Same pattern as v1.15.8. 1,222-1,597 characters to 3,125-3,572, both languages.

| excerpt | the new history paragraph |
|---|---|
| In Verrem II.1.46-47 | Dolabella condemned in 78 BC on the evidence of Verres, his own legate; Delos after Mithridates's admiral, and the pirates who came a decade after Verres |
| In Verrem II.1.53-54 | Pamphylia; Artemis Pergaia, whose gold survives only on the city's coins because the temple has never been found; why the harpist joke needs a jury that reads Greek |
| In Verrem II.1.104-105 | Chelidon, who left Verres her estate; the *lex Voconia* of 169 BC as a trap for the unadvised; the praetor's edict fixed permanently under Hadrian, which ended this kind of sale |
| In Verrem II.2.2-3 | the two slave wars of 135-132 and 104-100 BC that "Sicily never revolted" quietly does not count, and why; the grain tithe inherited from Hiero II |
| In Verrem II.2.86 | 409, 146, the 70s: looted, restored and looted again over three centuries, and Scipio's inscriptions on the statue bases that let Cicero prove ownership at Segesta |
| In Verrem II.2.192 | Hortensius consul the next year, then increasingly Cicero's colleague; the *Brutus*; and the lost *Hortensius*, the book Augustine read at nineteen |

- **54 Cicero notes still carry the short early form.** See `cicero-note-lengthening` in memory.

### Strings
- 11 new i18n keys in each language: `welcome.*`, `aria.welcome`, `aria.collapseMenu`, `aria.expandMenu`,
  `btn.backToPractice`.
- The user's English wording is kept verbatim, including "difficulty metre". The Italian says *misuratore di
  difficoltà*, because *metro* there would collide with the nine metre pages.

Verification: **392 verbatim, 0 mismatched**; **check_numbering 108/0**; **check_metres 177/177/0**;
**check_verses 60/0**; **check_metre_quotes 32/0**; `lint_markdown` 0 leaking; `lint_register` and
`lint_ablatives` 0. All four UI changes exercised in the browser at 375px and desktop, in both languages,
console clean. Cache-bust: `?v=197` -> `?v=198`.

## [1.15.8] - 2026-10-07

**THE LAST OF THE VERSE NUMBERING, AND THE VERRINES BEGUN.** 12 more excerpts print verse numbers, which
completes the project started in v1.15.5: **every multi-verse poem in the bank now carries them**. And the
Cicero note-lengthening pass resumes after v1.14.7, with the first six of the Verrines.

### Numbered (12)
| author | excerpt | numerals |
|---|---|---|
| Naevius | Bellum Poenicum I, fr. 8 | I |
| Naevius | Bellum Poenicum, fr. 40 | I |
| Naevius | Epitaphium, fr. 67 | I |
| Ennius | Annales I, in Cicero, De Divinatione I.40-41 | I, V, X, XV |
| Ennius | Annales IX | I |
| Pacuvius | Niptra, Tusculanae II.50 | I |
| Pacuvius | Chryses, De Divinatione I.131 (both) | I |
| Accius | Brutus, De Divinatione I.44 | I, V, X |
| Accius | Brutus, De Divinatione I.45 | I, V, X |
| Pomponius | Fullones, fr. 48-50 Ribbeck | **48, 50 (Arabic)** |
| Novius | Maccus Exul, fr. 48-50 Ribbeck | **48, 50 (Arabic)** |

- **Ten are editorial**, by the v1.15.6 rule: first verse I, then every fifth, with the analysis saying in
  both languages that the numerals are the app's. The Epitaphium gets its own wording, because it is a
  complete four-line poem and not a scrap of a longer one.
- **Two are not.** `fr. 48-50 Ribbeck` + exactly three printed lines means each line **is** a numbered
  fragment: 48, 49, 50. Those numbers are Ribbeck's, the metre labels have cited them since v1.15.4
  (`[{ m: 'iambic-senarius', from: 48, to: 49 }, ...]`), and the Maccus analysis already said "Line 48".
  Printing Roman numerals over them would have replaced a real citation with an invented one. Their note
  says whose numbers they are.
- **Found on the way:** the Fullones note numbered its own lines **1, 2, 3** while the label above it said
  vv. 48-49. Now 48, 49, 50.

### Changed - the metre pages
- Two `where:` citations still counted in Arabic after the excerpts beside them went Roman in v1.15.6:
  `Saturae, Book 26, vv. 1-2` -> `vv. I-II`, and `Epitaphium, fr. 67, v. 1` -> `v. I` (the latter in
  `js/metres.js` and `js/metres-it.js` both).

### Changed - the numbering checker
- `tools/check_numbering.js` now reads a **`fr. N-M`** citation as a span, as it already read `vv. N-M`, so
  the two Ribbeck excerpts get the full check rather than falling through it: first marker equals the cited
  first number, and the lines between two markers account for the difference. **Negative-tested** by moving
  the Fullones first marker from 48 to 49, which produced four failures, including the two translations.

### Changed - Cicero, the Verrines (6 notes)
Resuming the pass of v1.14.5-v1.14.7 (In Catilinam I, II, III), on the same pattern: the existing analysis
kept whole, **a paragraph of history or aftermath** inserted, and **a closing paragraph of grammar**. Lengths
went from 1,323-1,612 characters to 3,373-3,758, in both languages.

| excerpt | the new history paragraph |
|---|---|
| Divinatio in Caecilium 1-2 | the 110 days granted and the 50 taken; Messana as the one hostile town; *praevaricatio*, and the quaestor-governor bond Cicero keeps hinting at |
| Divinatio in Caecilium 19-20 | the *lex Calpurnia* of 149 BC and the first standing court; 80 years of fighting over who sat on it; the 100 million as a claim against the ~3 million actually assessed |
| Divinatio in Caecilium 40-43 | Cicero at 36, with the aedileship being voted on during the trial; Crassus on stage fright in the *De Oratore*, and Quintilian approving of it; Caecilius leaving the record on the spot |
| In Verrem I, ch. I | the Oppianicus scandal of 74 BC, the prosecuted juror and the censors' purge; the *lex Aurelia* months later; Pompey and Crassus unpicking Sulla in the same year |
| In Verrem I, ch. XI | the actual calendar - 5 August, Pompey's 15 days of votive games, the *ludi Romani*; *comperendinatio* as a feature of the court; Massilia, and Antony, the proscription and the Corinthian bronzes |
| In Verrem I, ch. XIV | the three Metelli: Quintus consul for 69, Marcus drawing the praetorship over this court, Lucius already governing Sicily and leaning on the witnesses |

- The grammar paragraphs stay on what the excerpt actually does: the delayed `id` of the first Verrine
  sentence, `fore uti` for a verb with no future passive, `ne` after a noun of fearing, `quo` + comparative
  for purpose, the oath formula `ita mihi deos velim propitios ut ...`, and the imperfect subjunctives that
  carry Verres's own words through 15 lines of *oratio obliqua*.
- Where a note ended on a remark about the SOURCE (the lost decorated initial, the chapter numeral), the
  history paragraph goes **in front of** it so the footnote stays a footnote; the grammar paragraph always
  ends the note, as it does in every note extended so far.
- **59 Cicero notes still carry the short early form**, concentrated in the rest of the Verrines, the
  Philippics and the In Pisonem.

Verification: **check_numbering 108 checked (22 editorial), 0 failed**; **392 verbatim, 0 mismatched**;
**check_metres 177/177/0**; **check_verses 60/0**; **check_metre_quotes 32/0**; `lint_markdown` 0 leaking;
`lint_register` and `lint_ablatives` 0 to look at; `lint_translations` unchanged at 6 pre-existing flags.
No em dashes, no backticks and no fake accents in the new prose. Cache-bust: `?v=196` -> `?v=197`.

## [1.15.7] - 2026-10-02

### Follow-up, 2026-10-07: a properly gold favicon
- `favicon.svg`: the L (`#fbf6ec`, parchment) and the border (`#b8893b`, 51% saturation) are now one saturated
  gold, **`#e2ac22`** (77%). The red field, the shape and every coordinate are unchanged. Checked side by side
  at 16, 32, 64 and 128 px and in a dark tab strip: at 16 px the old icon read as red-and-white, the new one
  as red-and-gold.
- The favicon link on all seven pages (the six plus `404.html`) now carries the cache-bust,
  `favicon.svg?v=196`. Browsers keep favicons in a cache of their own for a long time, so without a new URL
  returning visitors would go on seeing the white L.
- Cache-bust: `?v=195` -> `?v=196`.

### Follow-up, 2026-10-02: the nightly daily-log job, and why it kept leaving .git locks
- **Symptom:** stale `.git/HEAD.lock`, `index.lock` and `next-index-N.lock` blocking the morning's first
  commit (18/09, 25/09, 26/09 noticed). **Not a crash.** On each of those nights the daily-log commit had
  *succeeded* at the very minute of the lock (14c601e 23:59:50, dc8ea47 23:53:00, 5761c59 23:55:02).
- **Root cause:** two jobs wrote the log. Besides the Claude Code task `daily-log-updater` (23:45), an old
  Cowork task `daily-log-compliling` - auto-migrated on 25/09 to a cloud routine bound to this PC - ran git
  **inside the Cowork Linux VM over a Plan 9 share of this folder, where unlink() is refused**. The VM log
  shows it on every commit: `warning: unable to unlink '.git/HEAD.lock': Operation not permitted`. Git only
  warns, so the job reported success and left its locks: **12 times since July**, one of them
  (`objects/maintenance.lock`, 24/08) still in `.git`. Its commits are the ones stamped `+0000` and/or
  authored `Claude <noreply@anthropic.com>`. It also had no format spec, and on 01/10 it appended an entry
  without committing it, which the v1.15.6 follow-up's `git add -A` then swept into d2b553b.
- **Second cause:** `daily-log-updater` itself could not run unattended. Every night its first git or edit
  command stopped at a permission prompt ("Not auto-approving Bash in scheduled task"), which is why its runs
  lasted ~5 seconds and only completed on days the user happened to be at the machine.
- **Fixed:** the cloud routine is paused (not deleted). New **`tools/daily_log_git.js`** does every git step
  of the task - `preflight` (clears ONLY the lock files git's own commit/pull/maintenance create, ONLY when no
  `git.exe` is running, ONLY when older than 5 minutes; a younger one is left alone and reported), `plan`,
  `log <day>`, and `commit` (snapshots the locks, runs `git commit --only -- daily_log.md` with a timeout,
  and on any failure removes only the locks its own run created). Git runs with `GIT_TERMINAL_PROMPT=0` and a
  120 s timeout, so a credential prompt or a hung push can no longer stall the night. Every step logs to
  `logs/daily-log-task.log` (git-ignored); a failure also raises a Windows notification and exits non-zero.
  The task's prompt now routes all git work through the script, so one narrow allow rule covers it. **The
  entry format is unchanged.**
- **Tested** on a scratch origin + clone: stale locks of 30 min and 39 days removed; a fresh one left alone
  with a loud failure; a commit killed mid-flight by a hanging hook left `index.lock` + `next-index-N.lock`
  (the exact symptom) and both were cleaned, HEAD untouched, the edit kept; the next run committed and pushed;
  unrelated staged and modified files never rode along.

### Follow-up, 2026-10-02: sitemap investigation, and the generator hardened
- **Search Console showed the sitemap as "Couldn't fetch", 0 discovered pages.** Investigated end to end and
  **the sitemap itself is not at fault**: the live file is byte-identical to the generator's output (4,334
  bytes, ASCII, LF, no BOM), is served `200 application/xml` with no `X-Robots-Tag`, **validates against the
  official sitemaps.org 0.9 XSD with zero errors**, and all 40 `<loc>`s answer 200 directly on
  `https://latinsuperapp.com` with no redirects and no duplicates. `robots.txt` allows it and advertises it.
  With *Last read* empty and *Type* "Unknown", Search Console has not completed its first fetch; that status
  is routinely shown for a just-submitted sitemap on a new property.
- **Found on the way, not the cause:** `http://` URLs answer 200 instead of redirecting to `https://`, so
  GitHub Pages' *Enforce HTTPS* is off and the whole site exists twice. Canonicals already point at https;
  the setting needs switching on in the repo's Pages settings (not something the code can do).
- **Latent generator bug fixed** in `tools/build_sitemap.js`: author slugs were read from `ERA_CONFIG` with
  `/'([a-z0-9-]+)': \[/`, so a future slug outside that pattern would have been **silently left out** of the
  sitemap. It now reads any quoted key, and **fails hard if any practice-bank author belongs to no era**.
  Query values are now `encodeURIComponent`-ed the way `js/home.js` builds its own links, and the generator
  refuses to write a sitemap with URLs off the origin, of 2048+ characters, with unencoded characters, or over
  the 50,000-URL / 50 MB limits. Both guards were negative-tested on a scratch copy (an underscore slug is now
  included; an author removed from its era stops the build). Current output is byte-identical: 40 URLs.

### Follow-up, 2026-10-02: the portraits are 83% lighter
- The 22 portraits went from **11.18 MB to 1.88 MB**. Every image whose short side was over 640 px was
  resized to 640 px on that side - twice the largest size any portrait is drawn at (a ~323 px home-page card
  at mid width; 150 px on an author page), so they stay sharp on high-density screens - and saved as JPEG at
  quality 85 with high-quality bicubic resampling. Done with System.Drawing (no new dependency).
- **The five PNGs became JPEGs** (Nepos, Hortensius, Lucretius, Sallust, Catullus), so `ERA_CONFIG`'s
  `imageLookup` in `js/data.js` now names `.jpg`. None of them used transparency: every sampled pixel was
  fully opaque, and they were flattened onto `--stone-deep` (`#e8dcc8`), the `.portrait` box colour, anyway.
  `.png` names were referenced nowhere else.
- Biggest wins: Lucretius 2,137 KB -> 317 KB, Cicero 2,050 KB -> 105 KB, Hortensius 1,598 KB -> 175 KB,
  Nepos 1,486 KB -> 176 KB. **Caesar was left alone**: 100 KB -> 97 KB was not worth a second JPEG
  generation. The ten small archaic portraits (all under 640 px) were untouched.
- No image carried an EXIF orientation, so none could come out rotated.
- Noted, not changed: the Lucretius source has a Google Lens-style button baked into its top-right corner,
  from however it was originally saved. The square crop on both pages cuts it off, so it never shows.
- Cache-bust: `?v=194` -> `?v=195`.

**SEO FOUNDATION AND PER-PAGE TUNING.** The site was effectively unindexable: `robots.txt` returned 404,
there was no sitemap, no `rel=canonical`, no structured data and no favicon anywhere in the repo, and all
six pages shipped the same `meta description` and the same `<h1>`. Nothing here changes what a reader sees,
apart from the new 404 page and the favicon.

### Added
- **`robots.txt`** - allows everything except `/batch/` and `/tools/` (authoring artefacts that happen to be
  served), and points at the sitemap. `js/`, `css/` and the `*.md` era drafts are deliberately left
  crawlable: `js/data.js` fetches `archaic_era_draft.md` / `caesar_era_draft.md` at runtime, so blocking
  them would leave Googlebot with an empty shell.
- **`sitemap.xml`** + **`tools/build_sitemap.js`** that generates it. 40 URLs: the home page,
  `index.html?era=caesar`, 20 author pages, 8 work choosers, the metre index and 9 metre pages. The
  generator reuses the `global.window = {}` + `eval` loading pattern from `tools/check_metres.js`;
  era membership is read out of `ERA_CONFIG`'s `imageLookup` tables in `js/data.js`, which exports nothing.
- **`.nojekyll`** - nothing in the repo starts with `_` today, but a future one would silently vanish.
- **`404.html`** - site-styled, `noindex`, and deliberately carrying none of the data scripts, so a mistyped
  URL does not pull the 4.8 MB practice bank just to say "not found".
- **`favicon.svg`** - a gold-edged L on deep red, declared on all six pages plus the 404.
- **`UI.setMeta()` and `UI.absoluteUrl()`** in `js/ui.js`, plus a `BreadcrumbList` JSON-LD emitted from the
  existing `UI.renderBreadcrumb()` - so all five breadcrumbed pages get it with no call-site change.
- A static `WebSite` JSON-LD block on `index.html`.
- i18n keys `meta.author`, `meta.select`, `meta.practice`, `meta.metre` and `alt.portrait`, in both languages.

### Changed
- **Per-page `meta description`** on all six pages, replacing the one shared sentence, and a per-entity
  description written at runtime by `UI.setMeta` on the author, practice, select and metre pages.
- **The `<h1>` is now the page's subject.** `index.html` keeps the site title as its `h1`; on the other five
  the site title becomes `<div class="site-title">` and the page's own heading is promoted to `h1`
  (`js/author.js:71`, `js/select.js:113`, `js/metre-page.js:66` and `:131`, `js/practice.js:317`,
  `js/version-list.js:117`). `css/styles.css` had no `h1` element rules, but three heading rules keyed on
  `h2` without setting a `font-size`, so they gained `font-size: 1.5em` - the UA default for `h2` - and the
  `h2` selectors now also match `h1`. Verified identical at 24px.
- **Canonicals.** `index.html` ships a static one; the five parameterised pages deliberately ship none,
  because a canonical of the bare path would tell Google that all 20 authors are the same page. They get a
  per-entity canonical and `og:url` from `UI.setMeta` instead. `metre.html?m=X` canonicalises away the
  `era/id/work/frag` parameters it only carries to rebuild its back-link, and `index.html?era=archaic`
  canonicalises to `/`, archaic being the era the home page opens on.
- `og:locale`, `theme-color` and the favicon link added to every page.
- `version.html` is now `noindex,follow`: a per-release excerpt listing, near-identical across `?v=` values.
- **Portrait `alt` text** now reads "Portrait of X" (`UI.portraitAlt`) instead of the bare name. The Nigidius
  Figulus image is Pythagoras, so `IMAGE_NOTE` gained a `notLikeness` flag, surfaced as `imageNotLikeness`
  on the author object; where it is set, the note itself is the alt, because naming Figulus as the sitter
  would be false.
- Cache-bust: `?v=193` -> `?v=194`.

### Known limits, deliberately left for later
- The page bodies are still built entirely in the browser, and `author.html` loads ~5.9 MB of blocking JS
  (`js/fragments.js` alone is 4.86 MB) before any text paints. This is why the ~544 `practice.html?frag=`
  URLs are **not** in the sitemap: 544 thin, JS-rendered URLs from a domain with no crawl history tends to
  produce "Crawled - currently not indexed" rather than rankings. Add them once the 40 index cleanly.
- No `hreflang`, because there is no Italian URL to point one at: language comes from `localStorage` and
  switching reloads the same address. The Italian half of the site therefore remains unindexable.
- ~~11.2 MB of unoptimised portraits, six over 1 MB.~~ Done in the follow-up above: 1.88 MB.

## [1.15.6] - 2026-10-02

### Follow-up, 2026-10-02: the counter says Excerpt too
- The counter read **"Fragment 1 of 5"** above a button reading **"Next excerpt"**. It reads **"Excerpt 1 of
  5"** now, and with it the three other strings that meant the same thing: `select.fragmentsCount` (the
  "5 excerpts" on each work card), `select.lead` and `footer.select` (the lines above them), and
  `practice.noFragment`. The Italian `footer.select` had said *estratti* all along, which is what settled
  the word.
- **`fragment.caveat` and `eval.scaledNote` keep the word**: there it means what survives of a lost
  author, not a numbered passage to practise on, and *excerpt* would be wrong. The key NAMES are unchanged.
- Cache-bust: `?v=192` -> `?v=193`.

**EDITORIAL VERSE NUMBERS FOR CAECILIUS AND LUCILIUS, AND A PREVIOUS EXCERPT BUTTON.** 11 more excerpts
print verse numbers, in **Roman numerals**, because neither poet has verse numbers of his own: both survive
only in quotation, and no one can say which verse of which comedy or which book any of these lines once was.
The numerals are the app's own count of the verses printed, on the first and then every fifth.

### The rule at a gap
- These excerpts are **strings of clusters with lost verses between them**, and the user's rule is that the
  count **runs straight through the gaps**: I, II, III, then after the jump IV, V. The numerals therefore
  describe the verses actually printed rather than implying a figure for what is missing.
- A `[...]` line **takes no numeral and does not advance the count**. A single-line excerpt is left alone.

### Numbered (11)
| author | excerpt | markers |
|---|---|---|
| Caecilius | Plocium, Gellius II.23.10 | I, V, X, XV |
| Caecilius | Plocium, Gellius II.23.13 | I, V |
| Caecilius | Plocium, Gellius II.23.21 | I |
| Caecilius | Incertae fabulae, De Senectute 25 | I, V |
| Lucilius | Book 26; Nonius 351,6 | I |
| Lucilius | Book 1, Concilium Deorum | I, V, X |
| Lucilius | Book 3, Iter Siculum | I, V, X |
| Lucilius | Book 3; De Finibus I.9 | I, V |
| Lucilius | Book 15, frr. 520-529 Warmington | I, V, X |
| Lucilius | frr. 1145-1151 Warmington | I, V |
| Lucilius | frr. 1342-1354 Krenkel | I, V, X |

- The Plocium monologue was **already numbered I-XV on every line** (v1.15.3, to place the metre change at
  IX); it now follows the same first-and-every-fifth rule as everything else, and its analysis says how to
  find IX by counting on from V.
- **Two translations were not line-for-line** and had to be re-divided first: the Plocium monologue (15
  verses, 14 lines of translation) and frr. 1342-1354 Krenkel (one prose block for 13 verses).
- Each of the 11 analyses now **states that the numerals are editorial**, in both languages, placed before
  the proofread flag rather than after it where one exists.
- frr. 1342-1354 refers to its own verses; those references were Arabic and are now **vv. I-V, vv. VI-VIII,
  vv. IX-XIII**, and *patriai* at **v. XII**.

### Changed - the numbering checker
- `tools/check_numbering.js` **reads Roman numerals**: they must start at I, run in multiples of five, and
  the verses between two markers must account for the difference exactly, gaps excluded from the count.
  Editorial numbering gets a check Arabic numbering cannot have - **nothing missing off the end**, since
  five or more verses after the last marker means a marker was dropped.
- It found that **Pomponius, Galli Transalpini** (numbered in v1.15.4) carried its numerals on the Latin
  only; the English and the Italian now carry them too.
- Two cases it used to refuse, both correct: an excerpt may **open with a gap**, so the first numeral belongs
  on the first VERSE and not the first line (Iter Siculum); and a **short editorial excerpt may number every
  verse**, since with two verses "first and every fifth" says nothing and the analysis needs to name the
  second one (Pomponius: the metre label covers v. I because v. II is only the four syllables Macrobius
  kept).

### Added - Previous excerpt
- A **Previous excerpt** button on every practice page, left of the next one and mirrored: arrow first, then
  the text. Both **wrap around**, back from the first to the last and forward from the last to the first.
- `buildFragment` took an `onAnother` callback and now takes **`onStep(delta)`**; the index is
  `((i + delta) % n + n) % n`, written that way so that stepping back from 0 lands on n-1 rather than -1.
- **"Next fragment" is now "Next excerpt"**, in both languages (`practice.next`, and the new
  `practice.prev`). The CSS rule `.try-another` became `.step-row`, a flex row with wrapping.

Verification: **check_numbering 96 checked (12 editorial), 0 failed, 0 waiting**; **392 verbatim, 0
mismatched**; **check_metres 177/177/0**; **check_verses 60/0**; **check_metre_quotes 32/0**;
`lint_markdown` 0 leaking; both wrap-arounds exercised in the browser in both languages, console clean.
Cache-bust: `?v=191` -> `?v=192`.

## [1.15.5] - 2026-10-01

**VERSE NUMBERS ON THE EXCERPTS.** 77 excerpts now print them - 74 of the 80 comic ones and all 3 of
Catullus - on the first verse and then every fifth, with the same numbers on the same lines of the English
and the Italian. The metre labels have pointed at verses since v1.15.3; now the verses can be found.

### Why counting lines would not do
- A comic text **splits a verse between speakers** wherever the speaker changes, **prints two half-verses as
  one line**, and sometimes **skips verses**. Sixteen of the eighty comic excerpts are not simply their nth
  line being their nth verse.
- So: where the line count matches the citation span, the numbers come **straight from the citation**, which
  was taken from the same page as the Latin. Where it does not, every line is matched against the **Perseus
  TEI edition of the play**, which numbers each verse explicitly, and the shape is read off that.
- The two editions differ in spelling (*saeuos* / *saevus*) and sometimes in numbering, so the match is on
  folded letters with a longest-common-subsequence score, and the edition supplies **the shape, never the
  numbers**: those always come from the citation.

### Added - tools
- `tools/fetch_plays_perseus.js`: the sixteen comedies and Catullus from the Perseus TEI, cached as
  { n, text } per verse. The Latin Library, where the Latin itself comes from, prints a number only every
  fifth verse and wraps long verses onto a second physical line; on the Terence pages barely one line in
  thirty carries a number that can be trusted by counting.
- `tools/number_excerpts.js`: matches each line of the bank to its verse. It reports whether a line is a
  whole verse, half of one, or two run together, and **refuses to place a line it cannot match**.
- `tools/check_numbering.js`: the standing check. First number equals the cited first verse; the rest are
  multiples of five in order; the lines between two numbers account for the difference where one line is one
  verse; and the translations carry the same numbers on the same lines, which also proves they are still
  line-for-line.
- `fetch_sources.js` accepts a page that carries its own extension, because Terence is published as
  ter.<play>.html rather than .shtml. The sixteen play pages are recorded in `sources.json` under a key
  verify ignores.

### Fixed
- **Four translations had drifted out of line-for-line alignment**: in each, one line had come to carry two
  verses. Asinaria I.3 and III.3, Menaechmi prologue and Heauton I.1 are re-divided, in both languages.
  The fault is invisible until you try to put a number on the line and find there is nowhere to put it.
- **Two excerpts carried a citation line inside the Latin itself** (Pseudolus I.1, Cato De Agri Cultura),
  which the app already prints above the text. Removed.

### Known, and deliberately left - seven excerpts whose citation and text disagree
Each needs its citation corrected before it can be numbered, because the number printed on the first line
would otherwise contradict the citation above it. What the alignment says:
- **Amphitruo, Prologue, vv. 50-63** prints twelve verses, which are 52-63.
- **Amphitruo I.1, vv. 342-350** begins at 343.
- **Andria V.3, vv. 889-905** ends at 903.
- **Hecyra IV.2, vv. 585-595** ends at 594.
- **Bacchides V.2, vv. 1121-1151** is two passages, 1121-1126 and 1145-1152, with the cut unrecorded.
- **Menaechmi V.2, vv. 829-852** skips verses in the middle.
- **Pseudolus I.1, vv. 22-36** is fine in itself: its lines are 22, 22b, 23, 24, 24b ... and the sub-lettered
  half-verses need the numbering to know that a letter is not a new verse.

Verification: **check_numbering 77 checked, 0 failed**; **392 verbatim, 0 mismatched** (the Latin is untouched
apart from the markers); **check_verses 60/0**; **check_metres 177/177/0**; **check_metre_quotes 32/0**;
`lint_markdown` 0 leaking; read in the browser in both languages, console clean. Cache-bust: `?v=189` -> `?v=190`.

### Follow-up, 2026-10-02: the seven, fixed

**Every excerpt that can carry verse numbers now does: 84, with nothing left waiting.** Six of the seven were
citation errors; the seventh was not.

| excerpt | was | is |
|---|---|---|
| Amphitruo, Prologue | vv. 50-63 | **vv. 52-63** |
| Amphitruo I.1 | vv. 342-350 | **vv. 343-350** |
| Bacchides V.2 | vv. 1121-1151 | **vv. 1121-1126, 1145-1152** |
| Menaechmi V.2 | vv. 829-852 | **vv. 828-837, 840-842, 844-852** |
| Andria V.3 | vv. 889-905 | **vv. 889-903** |
| Hecyra IV.2 | vv. 585-595 | **vv. 585-594** |
| Pseudolus I.1 | vv. 22-36 | unchanged, and correct |

### How the last one was settled
- **The Latin Library prints the numbers of this play on lines of their own**, not at the end of a verse,
  which is why reading the page by machine had failed and why this excerpt held out longest. Read properly it
  gives everything: 828 for the first line, a line marked **829-830** which holds two verses, then 831, 835,
  840, 845 and 850 exactly where the excerpt reaches them.
- It also shows **two cuts, only one of which was marked**: the excerpt drops 838-839, where it already
  carried a `[...]`, and 843, a verse the editors bracket as spurious, which was dropped silently. Both are
  marked now, each on a line of its own.

### The rest
- **Pseudolus I.1 needed no correction at all.** Its citation was right; what it needed was for the numbering
  to understand that its lines are 22, 22b, 23, 24, 24b and so on, and that **a letter is not a new verse**. A
  sub-lettered line carries no number and does not advance the count.
- **Bacchides V.2 marked its cut by appending `[...]` to the end of a verse.** A lacuna is not part of a
  verse: it is on a line of its own now, which is also what lets the numbering restart cleanly at 1145.
- A citation is a key as well as a label - `js/metres.js` looks a metre up by it - so all six moved in both
  files, and the Andria label's own verse ranges moved with it (its second run now ends at 903, not 905).

Verification: **check_numbering 84 checked, 0 failed, 0 waiting**; **392 verbatim, 0 mismatched**;
**check_metres 177/177/0**; **check_verses 60/0**; **check_metre_quotes 32/0**; `lint_markdown` 0 leaking;
read in the browser, console clean. Cache-bust: `?v=190` -> `?v=191`.

## [1.15.4] - 2026-09-29

**THE TRAGIC AND ATELLAN METRES.** Ten more excerpts labelled - Pacuvius 3, Accius 2, Pomponius 3, Novius 2 -
which is nearly all the tragedy and farce in the app. **167 -> 177 labelled, all linked.**

### How these were deduced, since nothing could be looked up
- Plautus and Terence have a database because their plays survive whole. **These four poets survive only as
  quotations**, a few lines at a time in Cicero, Macrobius and Nonius, and nobody has compiled them.
- So each label came from the verses: `tools/scan_drama.js` rules out what a line cannot be, and then the
  vowel quantities it deliberately leaves open were supplied by hand until one metre was left. Four excerpts
  needed no hand work at all (the scanner left exactly one metre); five needed the quantities; one needed both
  and the ictus marks below.
- **Two fragments corroborate themselves.** Ribbeck prints Novius with the beat marked on the vowel
  (*Límen superum, quód mei misero saépe confregít caput*), and all four marks fall on long positions of the
  trochaic septenarius the scanner had reached independently - including *confregít*, where the mark is on a
  syllable the Latin word accent would never take, which is how you can tell the marks are metrical and not
  orthographic. The same verse also needs *mei* read as one syllable, and with that it scans exactly.
- **Two fragments stay unlabelled**, as they should: *oderint, dum metuant* is seven syllables and
  *sapiens si algebis, tremes* is eight. Neither is a whole verse of anything.

### Added
- **Pacuvius**: Niptra trochaic septenarii; Chryses iambic senarii and, in the cosmological passage, trochaic
  septenarii. **Accius**: Brutus iambic senarii for the dream, trochaic septenarii for its interpretation.
- **Pomponius**: Fullones `Iambic Senarius (vv. 48-49), Trochaic Septenarius (v. 50)`; Galli Transalpini
  senarius, with editorial numerals I-II on the Latin because Macrobius cut the second verse after four
  syllables; Kalendae Martiae trochaic septenarius. **Novius**: Maccus Exul `Iambic Senarius (v. 48),
  Trochaic Septenarius (vv. 49-50)`; the De Oratore fragment a trochaic septenarius.
- **A label may be keyed by position** (`byIndex`), which Pacuvius needs: Cicero quotes two passages of the
  Chryses from one section of the *De Divinatione*, in two different metres, under the same citation string.
- **Two tragic examples on the metre pages**, each placed to be read against the comic ones: Accius, a senarius
  of twelve syllables in twelve positions with nothing resolved, against a Plautus that needed three
  resolutions in fifteen; and Pacuvius, a septenarius with two shorts in fifteen, at half the comic pace.

### Fixed
- **Three more analyses named the wrong metre**: Niptra (senarii -> septenarii), Chryses (hedged between the
  long lines -> septenarii), Brutus I.45 (iambic and trochaic -> trochaic throughout).
- **The Iambic Senarius page said its excerpts were the largest single group in the bank.** They are not: the
  hexameter has 70 and the senarius 46. It now says the largest group after the hexameter.
- The Trochaic Septenarius page no longer says all but two of its excerpts are comic, which stopped being
  true in this release.

### Changed - the tools
- `scan_drama.js` **reads only the blockquote lines**. Four Atellan excerpts carry an editorial source note in
  the same field - they are on neither of the two usual sites - and a paragraph of English was being scanned
  as a 108-syllable verse.
- `scan_drama.js` **strips an acute accent before scanning**, since Ribbeck marks the ictus on the vowel; a
  vowel wearing an editorial mark is still a vowel, and *díxin itúrum* was coming out four syllables short.
- `check_metres.js` judges "does this read as prose?" on the verses alone, for the same reason.
- `check_metre_quotes.js` knows that the *u* of *-ngu-* is a glide, and reads the letters before it across a
  foot bar, because *lan|guidos* is still one -ngu-.

Verification: **177 labelled, 177 linked, 0 failed**; **check_metre_quotes 27/0**; **392 verbatim, 0
mismatched**; **check_verses 60/0**; `lint_markdown` 0 leaking; EN and IT in step on all nine pages; both
languages read in the browser, console clean. Cache-bust: `?v=186` -> `?v=187`.

### Follow-up

- **Two labels were invisible and one was wrong**, all from one bug. `byIndex` keyed a label by the
  fragment's position **in its work**, and `js/practice.js` passed its position **in the author's pool**.
  For an author with `needsSelection: false` - which both of the authors using byIndex are, since each
  shares a page with a second poet - those are different numbers. Pacuvius' second Chryses fragment and
  Novius' De Oratore fragment lost their labels, and **the first Chryses fragment, which is senarii, was
  shown its neighbour's septenarii**.
- **The lookup no longer takes a number.** `forFragment` now receives the fragment object and finds it in
  the bank by identity, which settles both the work and the position. That also removes the reason byIndex
  existed: two fragments with the same citation can no longer be confused, because nothing is matched by
  citation when the object is in hand.
- **A latent bug the rewrite exposed**: `js/metres.js` read `PracticeBank` as a bare global, which resolves
  in a browser and not in Node. The old code only reached that line when no work was given, which the tools
  never did, so it had never run outside the browser. It is `global.PracticeBank` now.

### Added
- **Accius and Pomponius on the Trochaic Septenarius page.** It now shows the metre doing all four of its
  jobs: satire (Lucilius), comedy (Plautus, Terence), tragedy (Pacuvius, Accius) and Atellan farce
  (Pomponius). Accius' prophecy line is twelve longs out of fifteen; Pomponius' has two resolutions back to
  back, and its note explains how that excerpt's label was arrived at, since no other long line fits it.
- `scan_drama.js` documents a **known limitation** the Atellan texts exposed: a text that prints
  consonantal u as *u* rather than *v* is mis-syllabified. *Salueto* is salve-to and *conuenit* is con-ve-nit,
  and the tool reads a vowel where there is a consonant, so those lines come out one or two syllables long.
  Both Fullones labels were re-checked by hand against that: the first line is a senarius of exactly twelve
  positions with nothing resolved, and the second is one with a single elision.

### Fixed
- **My own scansion of the Pomponius line was wrong in its resolutions**, though not in its metre. The *e* of
  *mulieris* is short, and I had put the two resolutions a syllable early. `--verify` accepted it because the
  tool leaves that vowel open, which is exactly the class of error the tool cannot catch: it checks a scansion
  against what the spelling FIXES, and a vowel whose length only the dictionary knows is not fixed.

Verification: **177 labelled, 177 linked, 0 failed** and every label now resolves the same way with and
without a work in the URL; **check_metre_quotes 29/0**; **392 verbatim, 0 mismatched**; `lint_markdown` 0
leaking; both languages read in the browser, console clean. Cache-bust: `?v=187` -> `?v=188`.

### Follow-up, 2026-10-01: the rest of the poets on the pages, and one label withdrawn

- **Pacuvius and Pomponius on the Iambic Senarius page; Novius on the Trochaic Septenarius page.** Both pages
  now show every author in the app who writes in that metre. Pacuvius gives a line that resolves at the head
  and then runs on four spondees; Pomponius resolves three times in fifteen syllables, which is Plautine
  freedom two generations after Plautus.
- **The Novius verse is the best example on either page.** Ribbeck printed *Límen superum, quód mei misero
  saépe confregít caput* with the beat marked on the vowel, and all four marks fall on long positions of the
  septenarius. You can tell the marks are metrical rather than accentual from *confregít*, which Latin would
  stress on its first syllable. It also needs *mei* read as one syllable: with two it has eighteen and fits
  nothing at all.

### Fixed - a label withdrawn
- **Maccus Exul v. 48 is no longer called an iambic senarius.** Asked to put Novius on the senarius page, I
  scanned his only candidate properly instead of trusting yesterday's fit, and **it does not scan**: an
  exhaustive search over every legal senarius shows no assignment of its thirteen syllables to twelve
  positions with the quantities its words actually have, with or without the elision, and thirteen syllables
  is far too few for any longer line.
- **What made it look safe was Ribbeck's ictus mark on the second syllable**, which does show the line is
  iambic. Being iambic is not the same as being scannable. The label now covers vv. 49-50 only, and the
  analysis says in as many words that the first verse will not scan and the text may be damaged.
- **The lesson, recorded because it generalises**: `scan_drama` leaves a vowel open when only the dictionary
  knows its length, so a fit it reports can rest entirely on vowels nobody has checked. A fit is a candidate.
  **Before a label ships, the quantities have to be supplied and the fit re-tested.**

### Changed
- `check_metre_quotes.js` compares the scansion with the verse **unmarked on both sides**, because the source
  itself can carry editorial marks: a macron where Ribbeck prints an acute is the same letter underneath. The
  verbatim check still uses the line exactly as the bank holds it, acutes and all.
- Two more bold-around-italic leaks, one per language.

Verification: **177 labelled, 177 linked, 0 failed**; **check_metre_quotes 32/0**; **392 verbatim, 0
mismatched**; **check_verses 60/0**; `lint_markdown` 0 leaking; EN and IT in step on all nine pages; both
pages read in the browser, console clean. Cache-bust: `?v=188` -> `?v=189`.

## [1.15.3] - 2026-09-29

**THE COMIC METRES.** Every excerpt of Plautus, Terence and Caecilius now carries a metre label: **86 newly
labelled excerpts, and the app total goes 80 -> 166**. Four new pages, two excerpts labelled verse by verse,
seven wrong statements in the bank corrected, and two new tools.

### Why this one needed a source
- Comedy is the hard case. A scene moves between spoken senarii, the long recited lines and the sung cantica,
  so the metre cannot be read off the author, and **it cannot honestly be guessed from the text either**:
  Plautine metre is a field, not a rule.
- The labels therefore come from **Timothy J. Moore, *The Meters of Roman Comedy*** (Washington University,
  built on Cesare Questa), which records the metre of every metrical unit in both playwrights and publishes
  itself as a TSV. `tools/comic_metres.js` reads it, maps each excerpt's verse range onto it and writes the
  ASSIGN entries.
- **Caecilius is not in the database** (he survives only in quotations), so his six labels come from this
  app's own scanner and agree with what Gellius says he is doing. Two fragments stay unlabelled on purpose:
  Plocium II.23.10 turns from trochaic septenarii into senarii partway and has no verse numbers to mark the
  turn by, and the single line in Tusculanae III.56 fits four metres.

### Added - `tools/scan_drama.js`, the second opinion
- A scansion engine that works from the spelling alone: syllables, elisions, and every weight that is FIXED
  by position or by a diphthong, with everything that depends on vowel length left UNKNOWN. It then asks, of
  each candidate metre, whether any assignment of those syllables exists. **A metre it refuses is refuted; a
  metre it allows is only possible**, and the tool says so.
- Every uncertainty is resolved towards allowing more: final -s need not make position, mute-plus-liquid is
  left open, hiatus is tried when nothing else fits, and iambic shortening is available behind `--lax`.
- **The corroboration, which is the point of having it**: of the 58 single-metre excerpts printed one verse
  to a line, the scanner allows the database's metre outright in **31**, and in **48** once iambic shortening
  is permitted. The remainder need synizesis or a licence it does not model. It has never seen the database.
- `--verify` checks a scansion written by hand against the syllables and against the metre's rules. Every
  new example on every page went through it before being written down.

### Added - four pages
- **Iambic Senarius** (41 excerpts): the spoken line, and the one place Latin verse sounds like talk. Aristotle
  on why; the Greek trimeter against the Latin senarius, and what Rome did by freeing the ancipitia; the
  eleventh position as the only fixed point. Examples from all three playwrights, including a Caecilius line
  that is **ten longs and then the one short the metre insists on**.
- **Iambic Septenarius** (3): the metre of good news, and of the songs sung at triumphs.
- **Iambic Octonarius** (9): the longest regular line, and Terence's answer to not writing songs.
- **Canticum** (7): what a canticum is, the three feet it is built from, why Plautus' removal of the chorus
  changed what comedy was, and why these excerpts get no metre name.
- **Trochaic Septenarius** gains its two comic examples at last, and loses the closing paragraph that said
  Plautus and Terence carried no labels.

### Added - more than one metre on one excerpt
- A label may now be a list of verse ranges, and two excerpts need it: **Andria V.3** turns from senarii to
  trochaic septenarii at v. 896, and **Hecyra V.1** alternates four times in eleven verses. The tablet reads
  `Iambic Octonarius (v. 750), Trochaic Septenarius (v. 751), ...`
- The ranges are **the play's own verse numbers, not the lines on the page**. The text splits a verse between
  speakers at every change of speaker, so line 5 of an excerpt is very often not verse 5 of the scene.

### Fixed - seven analyses that named the wrong metre
- **Miles Gloriosus III.1** called iambic senarii; it is trochaic septenarii, the accompanied line. The scene
  reads differently once you know Periplectomenus is performing rather than chatting.
- **Andria I.2** and **Heauton II.1**, called senarii, are iambic octonarii.
- **Hecyra V.3** and **Eunuchus IV.7**, called trochaic septenarii, are iambic septenarii and octonarii.
- **Heauton IV.2**, called trochaic septenarii, is octonarii, with a last verse the editors set out as two
  shorter lines; that verse is left out of the label rather than called something it is not.
- **Phormio II.1**, called senarii, is trochaic septenarii.

### Changed
- `check_metres.js` understands a label that is a list of verse ranges.
- The metre lookup returns `parts` when an excerpt has more than one metre, and `js/practice.js` renders them
  with their verse ranges. A single label still lines its right edge up with the papyrus badge, as before.
- Four scansion errors of my own, all caught by `check_metre_quotes.js` rather than by a reader: two
  syllables long by position marked short, one foot division written with a space in it, and one pattern that
  was possible but not true.

Verification: **check_metre_quotes 25 verses, 0 failed**; **check_metres 166 labelled, 166 linked, 0 failed**;
**392 verbatim, 0 mismatched**; `lint_markdown` **0 leaking**; EN and IT in step across all nine pages; both
languages read in the browser, console clean. Cache-bust: `?v=184` -> `?v=185`.

### Follow-up

- **One name per metre on the tablet**, with all of its verses after it, instead of one entry per run.
  Hecyra V.1 alternates four times in eleven verses and used to print four labels; it now reads
  `Iambic Octonarius (v. 750, vv. 752-754), Trochaic Septenarius (v. 751, vv. 755-760)` and fits on one line.
  **This is the rule for every future multi-metre label.**
- **Caecilius' long Plocium monologue is labelled after all**, with editorial numerals. It turns from
  trochaic septenarii into spoken senarii at its ninth line, and had no way of saying where, because a poet
  who survives only in quotation has no verse numbers. The fifteen lines now carry **I to XV printed on the
  Latin**, the label reads `Trochaic Septenarius (vv. I-VIII), Iambic Senarius (vv. IX-XV)`, and the analysis
  states plainly that the numbers are the app's and not the play's. The change of metre is where it is
  because lines III, IV and VII cannot be senarii and lines IX to XIV cannot be septenarii.
- **Every marker-stripping regex in the toolchain now accepts a Roman numeral** (`\*\*[\dIVXLCDM]+\.\*\*`),
  in strip.js and the six checkers that had their own copy. A pair of asterisks still cannot occur in Latin,
  so nothing else changes, and `verify` proves it: 392 verbatim, 0 mismatched, with the numerals in place.
- **Fixed: the note on the Terence octonarius counted four short syllables, evenly spaced.** There are five,
  and they are not evenly spaced. Feet 1, 3 and 5 are spondees with iambs between them, so the line alternates
  for five feet; then feet 6, 7 and 8 are all iambs and it hurries into its close. **The scansion was right
  and the sentence describing it was wrong**, which is a failure mode no checker catches: the marks and the
  pattern agreed with each other, and the prose disagreed with both.
- **An eighth wrong metre statement**, found while editing that excerpt: the Plocium analysis said the
  trochaic septenarius ran from beginning to end.
- The single line of Caecilius in *Tusculanae* III.56 stays unlabelled, as the user asked: it fits four metres.

Verification: **167 labelled, 167 linked, 0 failed**; **check_metre_quotes 25/0**; **392 verbatim, 0
mismatched**; **check_verses 60/0**; `lint_markdown` 0 leaking; both languages read in the browser, console
clean. Cache-bust: `?v=185` -> `?v=186`.

## [1.15.2] - 2026-09-28

**THE THREE NEW METRE PAGES REWORKED**, after the user checked them. Two of the three had been written round a
refusal to scan; one carried two errors of fact. All three are corrected.

### Fixed - Elegiac Couplets
- **"You do not meet either half on its own" was simply wrong.** The hexameter is met on its own everywhere.
  **It is the pentameter that never stands alone** - no Latin poem is written in pentameters - and that is now
  what the page says.
- **"Pentameter" is not a misleading name, and the page no longer says it is.** Put the two half-feet back
  together, the long before the break and the long at the line-end, and they are **one spondee split by the
  caesura** and set at the two ends. Two whole feet, two whole feet, and that divided fifth: five feet, which
  is what the name claims. Both ways of reading the line are now given, and the page notes the construction is
  unchanged through Tibullus, Propertius and Ovid.

### Fixed - Trochaic Septenarius
- **It now scans.** The previous page declined to, generalising from one fragment that would not fit. The
  Nonius fragment (Book 26, vv. 1-2) scans cleanly and is now the example, fully marked: quantities, elisions
  and the fourth-foot break, with a pattern line per verse. Both lines have exactly one resolution each.
- The page now **teaches the procedure** - look the vowels up, apply position, strike out the elisions, fit the
  remainder to the fifteen positions - and keeps only the true residual difficulty: resolution means you cannot
  count your way in, and a heavily resolved line can occasionally be laid out more than one way.
- The Pliny fragment (*Manium Persium ... Iunium Congum volo*) is **kept for its content in the prose and
  dropped as a metrical example**. It survives inside the preface of the *Natural History* rather than as
  transmitted verse; the page makes no claim about its metre either way.
- The reason Plautus and Terence carry no label is now stated as what it actually is - **a scene changes metre
  partway** - and not as an inability to scan a line.

### Added - Saturnian
- **Each of the two lines is now given twice**, once read by quantity and once by stress, so the rival theories
  meet on the same verse. The comparison is the argument: by stress Livius gives 3 ‖ 2, which the accentual
  theory predicts, and Naevius gives 2 ‖ 3, which it does not; by quantity Naevius gives **seven long syllables
  in a row**, which no Greek or Latin metre produces. The page still takes no side, but now it shows rather
  than asserts.

### Changed
- **An example may carry `readings`**, the same verse analysed more than one way, each with its own label,
  marked verse, pattern and comment. `check_metre_quotes.js` requires **every reading to spell the same
  verse**, which proves the markings differ only in their marks; `unmark` now strips the acute accent as well
  as the macron and breve.
- **Bug: the Italian overlay replaced the whole `readings` array** instead of merging it entry by entry, so the
  Saturnian page rendered with empty labels and empty verses in Italian. Found in the browser, not by a test.
- A verse may now carry no foot bars while its pattern does, which is what the septenarius needs: its foot
  joins fall inside elided clusters, where bars on the verse would mislead.
- Four more bold-around-italic leaks, two per language.
- Housekeeping: the 1.9.4 and 1.10.2 sections had been sitting at the TOP of this file, above releases
  five months newer. Both are moved back into date order. Nothing in them was changed.

Verification: **check_metre_quotes 15 verses, 0 failed**; **check_metres 80 labelled, 80 linked, 0 failed**;
**392 verbatim, 0 mismatched**; `lint_markdown` **0 leaking**; EN and IT in step across all five pages,
readings included. Checked in the browser in both languages. Cache-bust: `?v=180` -> `?v=183`.

### Follow-up - the Saturnian scansion corrected

The user checked the new page against the stress reading and found the quantitative one wrong in two places.
Both were right where they said.

- **Two syllables were marked short although their own pattern called them long**, and both are long by
  **position**: the *-um* of *virum*, closed by the *m* of *mihi*, and the *-ret* of *foret*, closed before
  the *f* of *fas*.
- **The cause was two conventions inside one project.** The hexameter and hendecasyllable pages mark the
  SYLLABLE - long by nature or by position alike, which is what a school edition prints and what the pattern
  line records - while the septenarius page, written later, marked the VOWEL and left position to the prose.
  Everything now marks the syllable (`pūblĭcānūs` and `ūt` included), a diphthong is left bare because it is
  always long, and a new line of the legend states the convention on every page in both languages.
- **The Livius colon changes shape, and for the better.** With *virum* corrected and the final *-i* of *mihi*
  taken long (long by origin, short by the iambic shortening already at work in Plautus), the first half is
  ⏑ – ⏑ – ⏑ – ⏑: three iambs and a syllable over, a textbook quantitative colon. The line now comes out well
  formed on BOTH readings while the Naevius line comes out well formed on neither, which is a sharper form of
  the same argument - and the note says where the result rests, on a syllable the theory would like to be
  able to choose.
- **Naevius' seven longs survived the recount and are now explained**: four long by nature (*-ā-* and *-ēs*,
  twice), three by position (*im-*, and each *mor-*). The note also flags *-ret*, which is the one a reader
  will miss.
- **A third error, found by the new checker rather than by a reader**: the accentual note counts *fas* as one
  of its three beats and the verse had left the monosyllable unmarked. It is *fás* now, with *si* left
  unstressed as the proclitic it is, and the note admits what that means - the accentual theory has to rule
  on monosyllables before it can count at all.

### Changed - `tools/check_metre_quotes.js`
- **Marks against pattern, syllable by syllable.** A diphthong is long and bare, a bracketed syllable is
  elided and takes no position, an anceps matches either, and a *u* after *q* is not a vowel. Anything else
  unmarked is an omission and fails.
- **Beats against beats, colon by colon**, for a reading marked with accents rather than quantities.
- Both were proved by re-introducing the two bugs and watching them fail, then restoring.
- The lesson, recorded because it generalises: **the marked verse and the pattern were two independent
  statements of the same fact, and nothing compared them.** Two statements of one fact always deserve a
  checker.

Verification: **check_metre_quotes 15 verses, 0 failed** (with the two new checks); **check_metres 80/80/0**;
**392 verbatim, 0 mismatched**; `lint_markdown` **0 leaking**; both languages read in the browser, console
clean. Cache-bust: `?v=183` -> `?v=184`.

## [1.15.1] - 2026-09-28

**THE LAST THREE METRES GET PAGES.** Saturnian, Elegiac Couplets and Trochaic Septenarius. Every metre named
on an excerpt now links to a page: **80 labelled excerpts, 80 of them linked**, and `STUBS` is empty.

### Added
- **Saturnian** - Rome's native verse, the metre of the *Odusia*, the *Bellum Poenicum* and the epitaphs of
  the Scipios. The page sets out the quantitative and accentual theories, says why neither settles it, and
  **deliberately prints no foot-by-foot scansion**: the examples (Livius Andronicus, Naevius) carry the break
  and the syllable count (7 ‖ 6 in both) and nothing else, because marking quantities would mean choosing a
  theory and presenting it as fact.
- **Elegiac Couplets** - shown as a pair, because the pair is the unit. Why "pentameter" is a bad name; the
  obligatory central break; and the rule that the second half never contracts, which is why every couplet ends
  on the same six syllables. Example: Catullus 101, vv. 1-2, both lines scanned.
- **Trochaic Septenarius** - the recited metre of Roman comedy and of Lucilius' earliest satire. Seven and a
  half trochees, substitution almost everywhere, the fourth-foot break. **Also printed without a full
  scansion**, and the page explains that this is the metre behaving normally - and that it is exactly why
  Plautus, Terence and the other dramatists carry no metre label in this app.

### Changed
- **A metre example may now be several lines** (`marked` / `pattern` / `plain` accept arrays), which an elegiac
  couplet has to be, and `pattern` may be omitted entirely for a metre this project declines to scan. The
  scheme block stacks for a multi-line metre, and a couplet's second line is indented the way an edition
  prints it.
- `tools/check_metre_quotes.js` handles both, and validates an elegiac pentameter against the four legal
  shapes of the line (the central break falls on a foot join, so enumerating them is exact where a
  foot-by-foot rule would not be).
- Four more bold-around-italic leaks caught by `lint_markdown.js`, two per language.

Verification: **check_metre_quotes 13 verses, 0 failed**; **check_metres 80 labelled, 80 linked, 0 failed**;
**392 verbatim, 0 mismatched**; **check_verses 60, 0**; `lint_markdown` **0 leaking**. Checked in the browser
in both languages: the index lists five metres, the couplet renders as two lines with two patterns, the
Saturnian and septenarius examples render without one, and the Naevius, Catullus 101 and Lucilius tablets are
now links. Cache-bust: `?v=177` -> `?v=180`.

## [1.15.0] - 2026-09-28

**METRE.** Verse excerpts now name the metre they are written in, and the name links to a reference page
for that metre. **No excerpt content changed**: no Latin, no translation, no analysis.

### Added
- **A metre tablet on the excerpt**, on the title row, in the space the version badge's clearance already
  reserved. Small caps `METRE`, a hairline divider, then the name in serif. The name is a link where a page
  exists and plain text where it does not, so a reader can see at a glance which names lead somewhere.
- **`metre.html`**, a new page, plus `js/metres.js` (English + the assignment table), `js/metres-it.js` and
  `js/metre-page.js`. Two metres are written up: **Dactylic Hexameter** and **Phalaecian Hendecasyllable**.
  Each page has four sections - where the metre comes from, how it is built, how it sounds, and where it is
  used - plus the scheme, a legend for the notation, and one scanned line per poet.
- **Scansion**, marked the way a school edition marks it: macrons and breves on the vowels, `|` between feet,
  `‖` at the caesura, brackets round an elided syllable, and a pattern line underneath.
- **Per-poet comparison**, which is the point of the last section: what Ennius, Lucilius, Lucretius and Catullus
  each do differently with the same six feet - the three spondees that make the Fabius line enact its own
  delay, Lucretius' heavier and more elided verse and his habit of writing in sentences rather than lines,
  Lucilius putting plain vocabulary in the epic slots, and Catullus' *spondeiazon*.
- **An index** at `metre.html` with no metre named, so the page is not a dead end.

### Which excerpts are labelled
**80 excerpts, 71 of them linked.** The rule is: label it only where the metre is **certain** and the **whole
excerpt is in one metre**.

| Metre | Excerpts | Page |
|---|---|---|
| Dactylic Hexameter | Lucretius 60, Ennius 3, Lucilius 6, Catullus 64 | yes |
| Saturnian | Livius 3, Naevius 3 | not yet |
| Trochaic Septenarius | Lucilius, Book 26 (2) | not yet |
| Elegiac Couplets | Catullus 101 | not yet |
| Phalaecian Hendecasyllable | Catullus 3 | yes |

Plautus, Terence, Caecilius, Pacuvius/Accius and Pomponius/Novius are **deliberately unlabelled**: a scene can
change metre partway through, so a single label would sometimes be false. They will get a list of metres with
the verses each one covers.

### Two rules this release established
- **A metre page shows only example authors who are in the bank** (the user). Virgil, Horace, Ovid and Martial
  stay out until they are added as authors, however canonical they are; the history sections say where the
  metre goes next and that the examples will follow.
- **Latin is never retyped here either.** Every quoted verse is verbatim: five from the bank, and Catullus 1
  from the cached Latin Library page. `tools/check_metre_quotes.js` strips the editorial marks back off and
  proves each one against its source, and checks the foot count on the verse against the foot count in the
  pattern line.

### Changed
- **The metre data lives in a lookup table, not on the fragment.** `js/fragments.js` is 4.8 MB and is
  rewritten wholesale by `apply_batch.js`, which builds new fragments from an explicit literal and would
  silently drop an unknown key. A table is also the shape the playwrights will need. `tools/check_metres.js`
  keeps the two in step.
- **The badge clearance moved from the `h2` to a new `.excerpt-headline` flex row**, so the title and the
  tablet share a line and both stop short of the badge. On a narrow screen, or after a long title, the tablet
  wraps underneath.
- `tools/fetch_sources.js` **now decodes UTF-8 pages correctly.** Almost all of the Latin Library is
  single-byte, but some pages are UTF-8 with no BOM and were being read as latin1, turning every two-byte
  character into a pair of junk characters - silently. Found while fetching a macronised Virgil page, where
  every long vowel was corrupt. The whole cache was rebuilt with `--force` afterwards: **392 verbatim, 0
  mismatched**, unchanged.
- `tools/lint_markdown.js` now covers `js/metres.js` and `js/metres-it.js` as well.

Verification: **check_metres 80 labelled, 0 failed**; **check_metre_quotes 6, 0 failed**; **verify 392, 0
mismatched**; **check_verses 60, 0**; `lint_markdown` **0 leaking**; `lint_register` / `lint_ablatives`
**544, 0**. Checked in the browser at desktop and 375px, in both languages, with the papyrus badge and with
the 108px VIP banner. Cache-bust: `?v=172` -> `?v=174`, now across **six** pages. (173 was spent mid-release: the token
was bumped before js/changelog.js was edited, so a browser that loaded 173 in between cached the old
changelog. Bump the token AFTER the last JS/CSS edit, not before.)

### Follow-up, 2026-09-28: the tablet aligned, and two errors of fact

Same version, no new metre pages.

- **The tablet now lines up with the papyrus.** Its right edge sits exactly on the papyrus's right edge,
  directly below it. The badge clearance moved off the whole title row and back onto the `h2` alone, so
  that only the title has to stop short of the badge while the tablet, which sits lower on the same row,
  runs out to meet it; a -6px margin covers the gap between the card's content box and the badge's own
  right edge. **Not applied in the VIP case**: that banner is 108px tall and the tablet would end up inside
  it, so there it still stops short. Also fixed a `margin-left: auto` that a later `margin` shorthand on the
  same selector was resetting, which had stopped the tablet right-aligning when it wraps onto its own line.
- **The Catullus hexameter example claimed the spondaic fifth foot under a line that has a dactyl there**
  (the user). The claim has moved to a new example, **Carmen 64, v. 3** - *Phasidos ad fluctus et fines
  Aeetaeos* - which really is a *spondeiazon*, and the note on v. 1 now says plainly that its own fifth foot
  is an ordinary dactyl.
- **Two more errors of fact, found by auditing every claim on both pages** after that one: *lepidum* and
  *novum* are not diminutives (only *libellum* is), and Lucilius' early books are **26 to 29**, since Book
  30 is already in hexameters.
- **`tools/check_metre_quotes.js` now catches this class of error.** It validates each pattern against the
  metre's own rules foot by foot, and cross-checks the one prose claim that is mechanically checkable: an
  example whose note mentions the *spondeiazon* must have a spondee in the fifth foot. Re-introducing the
  original bug makes it fail, which is how it was tested.

**7 quoted verses checked, 0 failed**; `check_metres` **80 labelled, 0 failed**; **392 verbatim, 0
mismatched**; `lint_markdown` **0 leaking**. Measured in the browser at 1100px and at 375px, with the
papyrus badge and with the VIP banner. Cache-bust: `?v=174` -> `?v=177`.

## [1.14.10] - 2026-09-27

**LUCRETIUS IS FINISHED (+5): THE PLAGUE OF ATHENS.** The last five excerpts of `drn-vi`, and the end of
the poem. Lucretius **55 -> 60**; bank **539 -> 544**. **The sixty-excerpt plan is complete.**

### Added
- **VI, vv. 1138-1162** the arrival: the disease rising at the borders of Egypt, crossing the *campi natantes*,
  settling on the people of Pandion; then the symptoms downwards through the body, head to heart, with the tongue
  as *animi interpres* and the *vitai claustra* giving way. *Anxius angor* is listed among them as though anguish
  were a symptom, which for this poem it is. Thucydides II.47-54 behind every line.
- **VI, vv. 1163-1181** the paradox and the silence: skin cool to the touch over a core like a furnace (a real
  clinical sign), the sufferers in the rivers and head-first down the wells, and *mussabat tacito medicina timore*.
  With what the disease may actually have been, including the 2006 Kerameikos dental-pulp result.
- **VI, vv. 1205-1229** the survivors, and the thematic centre of the whole set: *usque adeo mortis metus iis
  incesserat acer*, after men who lived on without genitals, hands, feet or eyes. **Thucydides has the disease
  take those parts; Lucretius makes it a choice and supplies the motive**, which converts a clinical detail into
  the argument of Book III. Then the amnesia cutting the other way, the corpses nothing would eat, and
  *nec ratio remedii communis certa dabatur*.
- **VI, vv. 1230-1253** despair as a cause of death, contagion described with no theory and the right shape
  (with Fracastoro's *seminaria contagionum* of 1546 as the sequel), and the trap: keep away and die of neglect,
  attend and catch it, so *optimus hoc leti genus ergo quisque subibat*. Ends on parents over children and
  children over parents, the *retro* doing the work.
- **VI, vv. 1267-1286** the last twenty verses: corpses in the shrines, *nec iam religio divom ... pendebantur*
  (and the reason is *praesens dolor*, not enlightenment), the burial custom breaking while the rite outlasts the
  belief, and then no conclusion at all. The note sets out both readings of the ending, the editorial supplements
  *[cognatum]* and *[res]* that show how damaged the text is here, the genre the passage founded, and why
  Jerome's love-philtre story is not evidence.

### Changed - the Cicero pass
- **All eight Pro Milone notes extended** (the sixth instalment): the burnt Senate House and Pompey as
  *consul sine collega*; the water-clock; Asconius against Cicero on what happened at Bovillae; Cassius Ravilla
  and what *cui bono* is actually asking; the two Roman rules on slave evidence that made the manumission work;
  the Bona Dea scandal; the argument from design that Cicero would dismantle in the *De Natura Deorum*; and the
  verdict, Massilia and Cosa.
- Two old `check_context` flags closed in passing (*Graecis* at 28-29, *Appia* at 57).
- **52 old short notes remain** by the measured criterion (under 1,600 characters AND three paragraphs or fewer).
  Next by size: In Pisonem 8.

Verification: **check_verses 60, 0**; **392 verbatim, 0 mismatched**; `check_sections.js` **175, 3 to look at**
(all pre-existing); `check_context.js` **0 on the release**; `lint_register.js` / `lint_ablatives.js` **544, 0**;
`lint_markdown.js` **0 leaking**. Cache-bust: `?v=169` -> `?v=170`.

### Follow-up, 2026-09-27: the user's notes on the plague, and two fixes

No new excerpts, no version bump. **Lucretius stays at 60 and the plan stays closed.**

**Fixed.**

- **Every block now opens a verse.** Three markers sat inside a line, where a sentence began mid-verse:
  `**1179.**` after *corpora.*, and `**1221.**` and `**1222.**` in the third excerpt. Each has been merged into
  the block before it, and the translation ranges merged with them (1178-1181 and 1219-1224). **The seven older
  excerpts in Books I to III were then done as well**, at the user's request, so that no verse excerpt anywhere in
  the bank now carries a marker inside a line: I, vv. 80-101 (80-81 + 82-83 -> 80-83), 311-321 (311-315 + 316-318
  -> 311-318) and 926-950 (926 + 927-930 -> 926-930); II, vv. 14-33 (14-15 + 16-19 -> 14-19); III, vv. 1-13 (1-5 +
  6-8 -> 1-8), 14-30 (14-16 + 17 -> 14-17) and 152-160, which becomes a single block. Six of the seven put the
  absorbed block on its own paragraph; I, vv. 311-321 kept it inline after a semicolon, mirroring its Latin, so
  there only the marker was dropped.
- **The batch files that built those seven were deliberately NOT touched.** `batch/frags1140.js`,
  `frags1141.js` and `frags1143.js` predate the v1.14.0 follow-up that gave the translations verse RANGES, and
  their translation markers are still single numbers, so they have not matched the bank since then. They are a
  record of what was applied at the time, not a source anything is rebuilt from; the rule that a batch file is kept
  in step with the bank applies to the release being worked on.
- **Italian: *edere vitam* is not *rendere la vita*.** It is to give life up, not to give it back. Fixed in the
  translation of VI, vv. 1230-1253 in both places, in its grammar note, and in the two other Lucretian deaths that
  used the same verb. No occurrence is left anywhere in the bank.

**Notes added, in both languages.**

- **VI, vv. 1138-1162**: **why this plague and not a mythical one** - the *Iliad* and the *Oedipus Tyrannus* both
  come with a god attached, and Athens came with an eyewitness instead, so the choice of example is already the
  argument. Plus what the clinical accuracy is for (a fixed sequence is what matter produces and a decision does
  not), and the open question about why the poem ends in this register, flagged here and picked up at the end.
- **VI, vv. 1163-1181**: the hopelessness is **built, not felt** - every remedy an Athenian had is named and then
  shown to fail - and this is where the city starts coming apart, **from the specialist inwards**: medicine here,
  the household at vv. 1230-1253, the rites and the gods at vv. 1267-1286.
- **VI, vv. 1205-1229**: fear of death **plus plain ignorance**, which is the same pair Book I blames for
  *religio* (I, vv. 146-158), and why that combination makes the collapse so fast. And that avoiding the bodies
  was the one correct thing anybody did, since the animals that tasted them died - epidemiology without the word,
  which is also where the end-of-the-world register comes from.
- **VI, vv. 1230-1253**: **the dilemma has an Epicurean answer the poem never supplies** - survive and the pain
  stops; die and death is nothing to us (III, vv. 830-842); and the stretch between is exactly what the fourth
  Principal Doctrine covers. So the plague reads as a final examination, with the awkward fact that the text never
  says so and never points at the answer. Plus the reminder that it was not only Athens.
- **VI, vv. 1267-1286**: why the rites outlast the belief and why the brawling at the pyres was rational, and then
  **the ring** - Venus and the spring at one end, corpses and men fighting over fire at the other, Love and Strife,
  which is Empedocles, the predecessor Lucretius praises by name in Book I. Closing with how little stands behind
  any of it: one sentence of Cicero, one hostile chronicle entry, and the poem.

Verification, all clean on the first run after the rebuild: **check_verses 60, 0**; **392 verbatim, 0 mismatched**;
`check_sections.js` **175, 3 to look at** (all pre-existing); `check_context.js` **0 on the release**;
`lint_register.js` / `lint_ablatives.js` **544, 0**; `lint_markdown.js` **0 leaking**. The five fragments were
rebuilt through `apply_batch.js` from `batch/frags11410.js`, so the batch file is still the source for the release.
Cache-bust: `?v=170` -> `?v=171`.

## [1.14.9] - 2026-09-25

**LUCRETIUS BOOK VI, PART 1 (+5), AND PRO ARCHIA.** New work `drn-vi` ("Book VI" / "Libro VI"), the last of the
six. Lucretius **50 -> 55**; bank **534 -> 539**. Five excerpts left in the plan.

### Added
- **VI, vv. 9-23** the leaky vessel: the evidence chosen so that circumstances cannot explain it (rich, honoured,
  praised, wretched), the fault moved from contents to container, the two defects (it never fills, and it sours
  what it holds), Plato behind the image, Nature using it at III, vv. 931-951, and hedonic adaptation as the
  modern name for a vessel with a hole in it.
- **VI, vv. 387-399** the case against Jupiter: a statistical argument - the guilty unhit, the innocent burned,
  most bolts in empty country - aimed at a working state institution, since the *haruspices* read every strike and
  the ground was buried as a *bidental*. With Franklin's rod and the burning church towers as the afterlife.
- **VI, vv. 647-652** the instruction to look wide and deep: the sky a smaller fraction of the whole than one man
  is of the earth, and the therapeutic purpose - *mirari multa relinquas*, since amazement is what superstition
  runs on.
- **VI, vv. 738-748** the Avernian places: the etymology (*aornos*, birdless), the oarage-and-sails of the wings,
  and the real explanation - volcanic carbon dioxide pooling in hollows, the Grotta del Cane, and Lake Nyos in
  1986. The passage takes apart the entrance to the underworld that Virgil would use a generation later.
- **VI, vv. 906-916** the magnet: the chain of rings as the fact a theory must explain, the refusal to leave it as
  a marvel, and the wrong mechanism that obeys the right constraint - no action at a distance. Cross-linked both
  ways with *De Divinatione* I.86, where Cicero's speaker uses the same stone to argue the opposite.

### Changed - the Cicero pass
- **All eight Pro Archia notes extended** (the fifth instalment, and the first speech outside the Catilinarians):
  the real charge and the burnt registers of Heraclea; the *imagines* Cicero did not have; the working poet's
  trade; Sulla at the proscription auction; the *Consulatus* Archias began; Quintus on the bench; and Petrarch's
  rediscovery in 1333, which turned a lost case into the founding text of the *studia humanitatis*.
- **60 old short notes remain** by the measured criterion (under 1,600 characters AND three paragraphs or fewer).
  Next by size: Pro Milone 8 or In Pisonem 8.

Verification, all clean on the first run for the Lucretius batch: **check_verses 55, 0**; **387 verbatim, 0
mismatched**; `check_sections.js` **170, 3 to look at** (all pre-existing); `check_context.js` **0 on the release**;
`lint_register.js` / `lint_ablatives.js` **539, 0**; `lint_markdown.js` **0 leaking**. Cache-bust: `?v=167` -> `?v=168`.

### Follow-up, 2026-09-26: two Book VI excerpts extended, and the user's notes

No new excerpts, no version bump. Two of the five were lengthened at the user's request; all five carry the notes.

**Extended.**

- **VI, vv. 647-652 -> 647-669.** Six verses were too few for an argument that only lands two sentences later.
  The excerpt now runs to the end of it: the payoff line *mirari multa relinquas*; the fever, the toothache and the
  *sacer ignis*, which nobody reads as a portent because everybody already grants that the earth holds seeds enough
  for them; and then the same inference scaled up - enough matter out of the infinite to shake the ground, drive a
  whirlwind, make Etna overflow and set the sky alight, which is **the table of contents of Book VI**. The passage
  is the licence for every explanation in the book, not a pause in it.
- **VI, vv. 738-748 -> 738-755, 760-766.** Extended to where Lucretius says it outright. It now adds the crows that
  will not land on the Athenian acropolis, with the myth named, credited to the Greek poets and set down in favour
  of *natura loci*; and, after a cut, the conclusion - it all happens by natural law, **so no door of Orcus may be
  believed to be there** and nobody is being hauled down to Acheron. This is **the first trimmed verse excerpt in
  the bank** (the Syrian example, 756-759, is cut), which needed the pipeline taught the difference between a cut
  and a lacuna.

**Notes added, in both languages.**

- **VI, vv. 9-23**: named as **the fourth and last eulogy of Epicurus**, with the other three lined up beside it
  (I, vv. 62-79; III, vv. 1-13; V, vv. 1-12) and the difference stated - those praise a liberator, this one reports
  a diagnosis. The vessel is said to be **the mind**, and its two defects are both defects of wanting: it leaks
  because desire has no ceiling, and it sours because fear and passion will not let the mind keep still. Then the
  cure in two halves, moderation and self-sufficiency, and **the physics** - which is why the diagnosis opens the
  last book, since everything after it is the cure being administered.
- **VI, vv. 387-399**: **the form is the argument.** Every sentence is a question and none is answered, which is
  the manner of the diatribe: hand the opponent their own premise and let them carry it. The bolt in empty country
  is unpacked as a closed trap - practising means an imperfect aim and so no god; not practising means a perfect
  aim that keeps hitting the wrong people. And it is named as the collection of the dilemma Book V left open
  (V, vv. 1218-1240), with a record of strikes in place of a single storm.
- **VI, vv. 906-916**: wrong by modern magnetism, **very nearly forced by Epicurean physics**, with a footnote
  setting out the premises that make it so - nothing from nothing, bodies and void only, atoms always in motion,
  surfaces always shedding *simulacra*, and no action except by contact. Also the oldest sustained theory of
  magnetism we have (Thales gave the stone a soul; Plato used the same chain of rings as a metaphor for poetic
  inspiration), and a short account of what the poem gets right, to answer why it is still worth reading as science.

**Tooling: a trimmed VERSE excerpt.** `[...]` already meant two different things - a lacuna the source prints, and
a cut the app makes - and verse numbering has to treat them oppositely. `apply_batch.js` now takes `from` as an
ARRAY, one start per piece, and restarts the count after each cut; a single number keeps the old behaviour and
numbers straight through a lacuna. `check_verses.js` accepts a citation with several ranges
(`, vv. 738-755, 760-766)`) and works out where a translation block ends from the verses the excerpt actually
contains, not from the next start minus one.

Verification: **check_verses 55, 0**; **387 verbatim, 0 mismatched** (one now reported as two pieces, trimmed);
`check_sections.js` **170, 3 to look at** (all pre-existing); `check_context.js` **0 on the release**;
`lint_register.js` / `lint_ablatives.js` **539, 0**; `lint_markdown.js` **0 leaking**. `batch/frags1149.js` rebuilt
from the bank and `batch/frags1149b.js` checked against it, field by field. Cache-bust: `?v=168` -> `?v=169`.

## [1.14.8] - 2026-09-22

**LUCRETIUS BOOK V IS COMPLETE AT TEN (+5), AND THE CATILINARIANS ARE FINISHED.** Lucretius **45 -> 50**;
bank **529 -> 534**. One book of the poem left.

### Added
- **V, vv. 1120-1135** ambition: the climb for security is what destroys it, envy burns the summit as lightning
  does (Horace would rework it), *in Tartara taetra* as the destination, and *sapiunt alieno ex ore* - ambition as
  a borrowed appetite with no natural stopping place.
- **V, vv. 1161-1182** the origin of belief, in four inferences from dream-images: faces, then sensation, then
  immortality, then perfect happiness. The *simulacra* are real and the theology is added by *opinio*, exactly as
  with the square tower (IV, vv. 353-363). Named as the ancestor of Hume, Feuerbach, Freud and the modern
  cognitive science of religion.
- **V, vv. 1183-1203** *perfugium*: gods as the place you run to when you cannot explain the seasons, the sky
  chosen because that is where the unexplained happens, the cost counted over three generations, and **piety
  redefined** - five Roman ritual acts named and refused, against *pacata posse omnia mente tueri*. Cross-linked
  both ways with *De Divinatione* II.148, where Cicero does the same operation with the labels swapped.
- **V, vv. 1218-1240** the fear now: thunder and the crawling skin, proud kings, the admiral who prays and drowns,
  and the hidden force that tramples *fascis* and *secures* - the same emblems Sisyphus begs for (III, vv. 995-1002).
  Lucretius concedes the inference is reasonable, which is what makes the explanation corrosive.
- **V, vv. 1448-1457** the close of the book: *usus* and *experientia*, *paulatim* and *pedetemptim*, inventions
  born *in luminis oras* like the newborn of V, vv. 222-234 - and the peak of the arts read against the summits
  that envy burns, with Book VI opening in Athens and ending in the plague.

### Changed - the Cicero pass
- **All six short In Catilinam IV notes extended**, and **IV.7 and IV.10 given the grammar paragraph they lacked**,
  so the work is closed. **All four Catilinarians are now done: 30 notes across v1.14.5 to v1.14.8.**
- **68 old short notes remain**, and the criterion is now written down rather than estimated: **under 1,600
  characters AND three paragraphs or fewer**. By work: Pro Archia 8, Pro Milone 8, In Pisonem 8, Pro Caelio 5,
  the Verrines 14, the Philippics 21, Ad Atticum 3, De Amicitia 1. Catullus and Sallust stay excluded (the user).

Verification: **check_verses 50, 0**; **382 verbatim, 0 mismatched**; `check_sections.js` **165, 3 to look at**
(all pre-existing); `check_context.js` **0 on the release**; `lint_register.js` / `lint_ablatives.js` **534, 0**;
`lint_markdown.js` **0 leaking** (two caught and fixed before commit). Cache-bust: `?v=165` -> `?v=166`.


### Follow-up, 2026-09-25: the user's notes on Book V, part 2

No new excerpts, no version bump. Notes added in both languages:

- **V, vv. 1120-1135**: **cross-linked to Sisyphus** (III, vv. 995-1002) - the same hill, the same fall, the same
  candidate - and the two mistakes separated: a security tied to a desire with no ceiling, which is what the sage
  does not need, and a competition in which the envy earned on the way up is what throws you off the top. The sage
  is outside that economy because a man who has what he needs has nothing to envy.
- **V, vv. 1161-1182**: a forward pointer to the verses immediately after, which are the next excerpt - the same
  people then handed the gods the weather, out of ignorance of the causes and fear of the lightning. **That second
  step is where superstition starts**, and the note separates it from the harmless first one.
- **V, vv. 1183-1203**: **read against the opening of Book II** (vv. 1-13), where the sheltered mind watches the
  storm - the same vocabulary of steady looking, *despicere* and *spectare* there against *tueri* here - with the
  difference that what can now be looked at calmly includes *religio* itself. Hence piety as an act of looking, and
  the modern-sounding claim that the cure for superstition is knowledge, which Book VI then fills.
- **V, vv. 1218-1240**: the drowning commander set out as a **dilemma** - either the gods were not behind the storm,
  or they drowned an innocent man for nothing, and a being that does that cannot be the untroubled god of
  *Principal Doctrine* I, so both horns end in the same place. Also named as the ancient form of the problem of
  evil, answered with physics rather than theodicy.
- **V, vv. 1448-1457**: the list read twice - as proof that not one item was a gift, so nobody was helping; and as
  a warning, since the same arts produced bronze then iron, iron then swords, property then rank, and the altars.
  **Progress weighed rather than judged**, on whether an invention answers a need or invents one.

Verification: **check_verses 50, 0**; **382 verbatim, 0 mismatched**; `check_context.js` **0 on the release**;
`lint_register.js` / `lint_ablatives.js` **534, 0**; `lint_markdown.js` **0 leaking** (one bold-around-italic caught in
the draft). `batch/frags1148.js` kept in step with the bank. Cache-bust: `?v=166` -> `?v=167`.

## [1.14.7] - 2026-09-18

**LUCRETIUS BOOK V, PART 1 (+5), AND THE THIRD CICERO PASS.** New work `drn-v` ("Book V" / "Libro V").
Lucretius **40 -> 45**; bank **524 -> 529**.

### Added
- **V, vv. 1-12** the third eulogy: *deus ille fuit, deus*, with godhood redefined as a state rather than a power,
  and the storm-to-calm image joined to I, vv. 62-79, II, vv. 1-13 and III, vv. 1-13. Memmius gets the paragraph he
  has been owed since Book I, including the fact that he later nearly built over Epicurus's house in Athens.
- **V, vv. 222-234** the newborn cast ashore: the argument from imperfection, *crepitacillis* (a double diminutive
  found nowhere else), and the modern answer - human helplessness is the price of the brain.
- **V, vv. 837-854** the failed creatures, with Empedocles behind them, and the list of what it takes to keep a
  line going (food, seed, mating). **Stated plainly as NOT natural selection**: no inheritance, no variation, no
  gradual accumulation.
- **V, vv. 925-944** the first humans, tougher and poorer, with neither a golden age nor a fall; the acorns and the
  arbutus, and the skeletal evidence that pre-farming bodies really were taller and healthier.
- **V, vv. 1011-1027** the first compacts: *nec laedere nec violari*, the Epicurean theory of justice as mutual
  advantage, the oldest ancestor of the social contract, and the first moral rule in the poem - pity for the weak,
  signalled by gesture because language did not exist yet.

### Changed
- **IV, vv. 1149-1170 gains a note on v. 1159** (the user's request): everyone in the scene is in love and sees it
  only in somebody else, so the line is a trap for the reader who has been laughing; why unseen troubles are the
  worst; the Epicurean practice of *parrhesia* (Philodemus wrote a treatise on it) and the modern bias blind spot.
- **All seven In Catilinam III notes extended** on the pattern of v1.14.5 and v1.14.6. **44 Cicero notes remain.**

### Tooling - the lacuna at V, vv. 1012-1013
- The Latin Library prints a row of asterisks between v. 1012 and v. 1013, where the manuscripts lose a line or
  more, and `extract_verse.js` refused the range as a broken run. **Three tools now carry a lacuna through the
  pipeline**: the extractor emits the app's `[...]` mark for a gap the page itself marks (any other break still
  fails), `apply_batch.js` gives that line no verse number so the count runs straight through it, and
  `check_verses.js` matches the runs either side of it in order. `verify.js` already split on the same mark.
  Both translations carry the gap in the same place, and the note says what is missing and what editors guess.

Verification: **check_verses 45, 0**; **377 verbatim, 0 mismatched** (the lacuna fragment reported as 2 pieces);
`check_sections.js` **160, 3 to look at** (all pre-existing); `check_context.js` **0 on the release**;
`lint_register.js` / `lint_ablatives.js` **529, 0**; `lint_markdown.js` **0 leaking** (two caught and fixed before
commit). Cache-bust: `?v=163` -> `?v=164`.


### Follow-up, 2026-09-22: the user's notes on Book V, part 1

No new excerpts, no version bump. Notes added in both languages:

- **V, vv. 1-12**: **the user asked what the *carmen* of v. 1 is.** It is this poem: Lucretius asks who could
  write one worthy both of the majesty of the universe and of *his repertis*, Epicurus's discoveries, and answers
  *nemo* two lines later, which is what licenses *deus ille fuit*. **It is NOT the *Peri Physeos***, which ran to
  thirty-seven books of prose; the school distrusted verse (Epicurus told the sage not to write poems, Philodemus
  wrote treatises on the question), so the hexameters are Lucretius's own departure, defended with the honey on
  the cup (I, vv. 926-950). And the irony: *On Nature* survives only as charred rolls from Herculaneum, now being
  read with imaging and machine learning, so this poem became the fullest continuous account of the doctrine left
  from antiquity.
- **V, vv. 222-234**: where **nature the stepmother** enters European literature - generous to animals, indifferent
  to us - with Pliny's *noverca* (*Natural History* VII.1) and **Leopardi's *natura matrigna*** as the line of
  descent. And the argument against calling it pessimism: the indifference is what makes the fear groundless.
- **V, vv. 837-854**: the earth as a workshop (*conatast*, *procudere*), failure before mastery - **with the limit
  of the analogy stated**, since a craftsman remembers his failures and nothing here remembers anything: what looks
  like growing skill is the failures being invisible.
- **V, vv. 925-944**: the Golden Age refuted item by item; and the Epicurean detail inside it - wants that are small
  and met - **with the distinction that the sage chooses it**, while contentment without an alternative is scarcity.
- **V, vv. 1011-1027**: why the whole book is being told - a world that built itself needs no gods, so religion has
  a natural history too; the body weakening while pity, protection and compacts are built, which is a trade and not
  a decline; and **a preview of the real danger to come**, desire outrunning need, as metals become weapons and
  wealth becomes rank.

Verification: **check_verses 45, 0**; **377 verbatim, 0 mismatched**; `check_context.js` **0 on the release**;
`lint_register.js` / `lint_ablatives.js` **529, 0**; `lint_markdown.js` **0 leaking**; no doubled commas and no
literal newline escapes in the bank. `batch/frags1147.js` kept in step. Cache-bust: `?v=164` -> `?v=165`.

## [1.14.6] - 2026-09-17

**LUCRETIUS BOOK IV IS COMPLETE AT TEN (+5), AND THE SECOND CICERO PASS.** The attack on love, from the drop of
sweetness to the drop of water. Lucretius **35 -> 40**; bank **519 -> 524**.

### Added
- **IV, vv. 1058-1078** the diagnosis: *haec Venus est nobis*, the *frigida cura* that follows the sweetness, the
  *simulacra* that keep arriving in the beloved's absence, *ulcus ... alendo*, and the Epicurean claim that the
  pleasure of the sound is purer. **The plan said 1058-1076, which stops mid-sentence; extended to v. 1078.**
- **IV, vv. 1121-1140** the bill: the luxury inventory (Babylon, Sicyon, emeralds, sea-purple, Coan silk), the
  *patrimonium* dissolving, *medio de fonte leporum surgit amari aliquid*, and the anatomy of jealousy.
- **IV, vv. 1149-1170** the euphemism catalogue, with the Greek pet-names glossed, Plato's version of the joke in
  *Republic* V, and **the misogyny named as Lucretius's own**; beside it, modern work on positive illusions in
  relationships, which finds the same effect and judges it the opposite way.
- **IV, vv. 1192-1208** the concession: female desire is real, the pleasure *communis*, proved from animals and the
  dogs at the crossroads, and load-bearing for his two-seed theory against Aristotle.
- **IV, vv. 1278-1287** the close: no arrows, *consuetudo concinnat amorem*, and the drop that hollows the stone -
  the same physics of small repeated blows as the tower in IV, vv. 353-363.

### Changed
- **IV, vv. 436-446 gains a long footnote on IV, vv. 387-396** (the user's request): the ships, the fleeing hills
  and the seemingly fixed stars, quoted with translation, and the passage is marked as NOT one of the app's
  excerpts. Its point is to separate the relativity of motion (a fact, deceiving nobody) from the assignment
  perception makes on top of it (where the error lives, and *opinio* makes it).
- **Tusculanae Disputationes IV.68-69 now names the five Lucretius excerpts** in both languages, so the
  cross-reference runs both ways, as the plan required.
- **All seven In Catilinam II notes extended**, from about 1,000-1,500 characters to 2,650-3,300, on the pattern set
  in v1.14.5: the existing rhetorical analysis kept, a paragraph of history or aftermath and a paragraph of grammar
  added. **51 Cicero notes remain.** Catullus and Sallust stay excluded (the user).

### Corrections made before release
- `lint_markdown.js` caught two bold-around-italic spans (*patrimonium*); `check_sections.js` caught six places where
  a translation stopped on a full stop and the Latin ran on over a semicolon, all rejoined; `check_context.js` caught
  three names the Latin carries and the notes never mentioned (*Alidensia*, *Venerem*, *Saturast*), now glossed.

Verification: **check_verses 40, 0**; **372 verbatim, 0 mismatched**; `check_sections.js` **155, 3 to look at**
(all pre-existing); `check_context.js` **0 on the release**; `lint_register.js` / `lint_ablatives.js` **524, 0**;
`lint_markdown.js` **0 leaking**; `lint_translations.js` **6 to look at**, read and judged (dense verse, nothing rendered
that the Latin does not contain). Cache-bust: `?v=161` -> `?v=162`.


### Follow-up, 2026-09-18: the user's notes on Book IV, part 2

No new excerpts, no version bump. One translation fix and notes added in both languages:

- **IV, vv. 1121-1140**: *parantur* is now "banquets are being prepared", not "are got ready" (the user).
- **IV, vv. 1058-1078**: **the four uses of *Venus* in twenty verses** - the act and its pleasure (v. 1058), the
  sweetness tasted (v. 1059), sex with anyone (*volgivaga*, v. 1071), the pleasure as a good taken without penalty
  (v. 1073) - and the split in v. 1058 between *Venus*, the appetite, and *Amor*, the fixation on one image.
  **And which Venus this is NOT**: not the *Aeneadum genetrix* of the proem (I, vv. 1-20, 21-43), the generative
  force of nature, with the Book II rule about Neptune and Ceres explaining how one name can do both jobs.
- **IV, vv. 1121-1140**: the ruin reaches past the lover - *officia* are owed to other people and *res* is the
  *res familiaris* held for those who come after - and the luxury inventory answers none of the body's actual
  wants (cross-linked to II, vv. 14-33 and the three kinds of desire at III, vv. 952-977). A desire with no
  natural ceiling cannot be filled by spending, so what is bought is not even the pleasure wanted.
- **IV, vv. 1149-1170**: where the line falls. Seeing somebody generously is not the error; renaming ugly as
  beautiful is, because a mind that will do it has stopped reporting the world and started decorating it.
- **IV, vv. 1192-1208**: the door the diatribe leaves open - the Epicurean gives up the obsession and not the
  pleasure - with a forward pointer to the last excerpt for how that works over a lifetime.
- **IV, vv. 1278-1287**: the two loves set against each other, one that happens to you and one that is made
  slowly, and only the second livable for an Epicurean; cross-referenced back to vv. 1192-1208, since the user
  is right that the two passages carry one message between them.

Verification: **check_verses 40, 0**; **372 verbatim, 0 mismatched**; `check_sections.js` **155, 3 to look at**
(all pre-existing); `check_context.js` **0 on the release**; `lint_register.js` / `lint_ablatives.js` **524, 0**;
`lint_markdown.js` **0 leaking** (two bold-around-italic spans caught in the draft and fixed before applying).
`batch/frags1146.js` kept in step with the bank. Cache-bust: `?v=162` -> `?v=163`.

## [1.14.5] - 2026-09-16

**LUCRETIUS BOOK IV, PART 1 (+5), AND THE FIRST CICERO NOTES PASS.** New work `drn-iv` ("Book IV" / "Libro IV").
Lucretius **30 -> 35**; bank **514 -> 519**.

### Added
- **IV, vv. 353-363** the square tower that looks round: *simulacra* worn smooth by the air, the senses reporting
  truly and *opinio* adding the error, and the modern account (the eye resolves no finer than about a minute of arc).
- **IV, vv. 436-446** the oar that looks broken and the stars that seem to move: refraction described three centuries
  before Ptolemy measured it, and induced motion, named by Duncker in 1929.
- **IV, vv. 469-477** against the sceptics: self-refutation, and the second argument about where a man who has never
  seen anything true gets the concepts of true and false (*notitia*, the Epicurean *prolepsis*). The Academy and
  Cicero's *Academica* named as the other side.
- **IV, vv. 823-842** nothing in the body was made for use: against Aristotle's teleology and Stoic design, with the
  note that this is an argument against design and NOT natural selection, whose mechanism arrived in 1859.
- **IV, vv. 962-986** dreams repeat the day: the self-portrait at v. 969 (cross-linked to I, vv. 136-145), worn
  paths in the mind, and the 2000 Tetris study whose amnesic subjects reported the falling blocks too.

### Changed - the first Cicero pass (the user's request)
- **All ten In Catilinam I notes extended**, from two or three paragraphs (about 1,000-1,600 characters) to five or
  six (about 2,800-3,300). Each gains a paragraph of history or aftermath and a paragraph of grammar, in the plain
  prose the work already used: the guarded temple and the empty benches; Curius and Fulvia as the source; the
  contested precedents of Nasica and Ahala; the SCU and Clodius's law of 58; Manlius at Faesulae and the debt
  crisis; Catiline's offer of *libera custodia*; the *poena cullei* behind *parricidium*; Sestius and Marcellus in
  Cicero's later corpus; the executions of 5 December and *vixerunt*; the failure of the *concordia ordinum*;
  Romulus's vow to Jupiter Stator, and Catiline found far in front of his own line at Pistoria.
- **58 Cicero notes remain**, still to be done a work at a time. **Catullus and Sallust stay excluded** (the user).

### On the text
- At **v. 823** both mirrors print a stray character before *inesse* (the Latin Library an upper-case A-diaeresis,
  Perseus a lower-case one), an editorial mark lost in a character-set conversion. Emended and recorded; the note says so.
- **v. 830** keeps the editors' supplement *[ex]*. The source ends **v. 360** on a full stop where the sense wants a
  comma, and leaves **v. 446** unpunctuated although the sentence ends there; both notes say so and both entries are
  on `check_sections.js`'s cleared list.

Verification: **check_verses 35, 0**; **367 verbatim, 0 mismatched**; `check_sections.js` **150, 3 to look at**
(all pre-existing); `check_context.js` **0 on the release**; `lint_register.js` / `lint_ablatives.js` **519, 0**;
`lint_markdown.js` **0 leaking**; `lint_translations.js` **487, 5 to look at** - the three old ones plus the two new verse
excerpts at 1.43 and 1.45, read and judged: dense verse, nothing rendered that the Latin does not contain.
Cache-bust: `?v=159` -> `?v=160`.


### Follow-up, 2026-09-17: the user's notes on Book IV, part 1

No new excerpts, no version bump. Notes added in both languages:

- **IV, vv. 353-363**: how little the theory has to invent - *simulacra* are matter, the eye is matter, sight is the
  two meeting - and how the same account covers hearing, smell, taste and touch with no new principle.
- **IV, vv. 436-446**: **the train example elaborated, as the user asked.** The eye only ever measures a changing
  gap, so nothing in the image says which body moves: that is the relativity of motion, and physically both
  descriptions fit. The brain then takes the larger surrounding field as the thing at rest and hands the motion to
  what is inside it, and, unlike physics, commits. **And Lucretius wrote the same example first**: at vv. 387-388,
  forty-eight lines earlier, *qua vehimur navi, fertur, cum stare videtur; quae manet in statione, ea praeter
  creditur ire* - two ships in a harbour are two trains at a platform - with the fleeing hills and the seemingly
  fixed stars in the same stretch.
- **IV, vv. 469-477**: the attack set out as a dilemma (true, and he refutes himself; false, and something is
  knowable), the Greek name for the move, *peritrope*, Plato using it against Protagoras, and why the Pyrrhonists
  learned to suspend judgement rather than assert that nothing is knowable.
- **IV, vv. 823-842**: **the flat "arguing against design, not for adaptation" paragraph is replaced.** Two
  denials are now separated: design, and any traffic from use back to organ. His positive thesis, *quod natumst id
  procreat usum* - the organ turns up and the use is found afterwards - is right and has never needed revising; what
  he shuts out is the feedback that natural selection supplies, so Book V's creatures that die out are half a
  mechanism with the other half missing.
- **IV, vv. 962-986**: the mechanism stated plainly - a mind with nothing to do goes on reading the same
  *simulacra*, so a dream is a re-reading and not a message - beside what memory research calls reactivation or
  replay, the same cells firing again afterwards. The same structure with atoms where we put neurons.

Verification: **check_verses 35, 0**; **367 verbatim, 0 mismatched**; `check_sections.js` **150, 3 to look at**
(all pre-existing); `check_context.js` **0 on the release**; `lint_register.js` / `lint_ablatives.js` **519, 0**;
`lint_markdown.js` **0 leaking**. `batch/frags1145.js` kept in step with the bank (20 of 20 fields identical).
Cache-bust: `?v=160` -> `?v=161`.

## [1.14.4] - 2026-09-16

**LUCRETIUS BOOK III IS COMPLETE AT TEN (+5).** The end of the book: the answer to the mourners, Nature
speaking twice, Sisyphus at the elections, and the restless man who cannot stay in a room. Lucretius
**25 -> 30**; bank **509 -> 514**.

### Added
- **III, vv. 894-911** the funeral lament quoted and answered; *uxor optima* and *dulces nati* as the words of
  Roman tombstones; the line the mourners never add (vv. 900-901); *cinefactum*, a word found nowhere else;
  Nagel (1970) and the deprivation account as the modern continuation.
- **III, vv. 931-951** the prosopopoeia: Nature brings a lawsuit (*iustam intendere litem*), and the dilemma of
  the full guest (*plenus vitae conviva*, which Horace borrows in *Satires* I.1) against the jar full of holes.
- **III, vv. 952-977** the second speech, to an old man: *baratre* as comic abuse, *semper aves quod abest,
  praesentia temnis*, the recycling of matter, and **life held *usu*, not *mancipio*** - use, not ownership.
  Ends with the symmetry argument in full: the past as the *speculum* of the time after death.
- **III, vv. 995-1002** Sisyphus as the defeated candidate; the *fasces* and the *secures* explained (the axes
  came out of the bundles inside the city); the verse climbing and then running downhill, after Odyssey XI.
- **III, vv. 1053-1075** the close of the book, extended to the sentence end (v. 1070 stops on a semicolon):
  the *manni*, the villa, the yawn on the threshold, *hoc se quisque modo fugit*, and the cure in the last four
  verses. Seneca quotes the passage, Horace proverbs it, Pascal rebuilds it as *divertissement*, and a 2014
  experiment found volunteers shocking themselves rather than sit alone with their thoughts.

### Changed
- The note on **III, vv. 830-842** pointed forward to Nature's speech by verse number; now that the speech is in
  the bank, it is a cross-reference to vv. 931-951 and vv. 952-977.
- `tools/check_verses.js` **now undoes a declared `emend` before matching a verse against the page**, the way
  `verify.js` already did, and reports a stale one. Without it the single emendation in this release was flagged as
  a mismatch.

### On the text
- At **v. 1061** the Latin Library prints a mismatched bracket pair, `[revertit>`, where Perseus prints the word
  plainly. The app prints *revertit* and records the emendation on the fragment; the note says so.
- At **v. 966** the mirror prints *baratrum* where Perseus prints *barathrum*, while both print *baratre* at
  v. 955. The spelling without the *h* is old and the manuscripts disagree, so the page is left as it stands.
- **vv. 935 and 1001** carry the editors' supplements *[si]* and *[e]*, printed as the source prints them.

Verification: **check_verses 30, 0**; **362 verbatim, 0 mismatched**; `check_sections.js` **145, 0 failed**;
`check_context.js` **0 on the release**; `lint_register.js` / `lint_ablatives.js` **514, 0**;
`lint_translations.js` **482, 3** (all pre-existing); `lint_markdown.js` **0 leaking**.
Cache-bust: `?v=157` -> `?v=158`.


### Follow-up, 2026-09-16: the user's notes on Book III, part 2

No new excerpts, no version bump. One translation fix and notes added in both languages:

- **III, vv. 1053-1075**: *pectus* is the **chest**, not the breast, in the English translation (the user).
- **III, vv. 894-911**: how the rest of the book is built - every objection quoted in the objector's own voice
  and then taken apart quietly. And what Lucretius is NOT saying: grieving is human and allowed, provided it
  ends; Epicurus's rule that intense pain is short and long pain mild makes endless mourning the one shape pain
  does not naturally take. Let the past go before it eats the future.
- **III, vv. 931-951**: death as a release, because the alternative - a life dragged far past its length, or one
  with no end - is worse; the modern argument about radically extended lifespans, with **Bernard Williams (1973)
  on the tedium of immortality** reaching Lucretius's conclusion by another route; being mortal is what gives a
  life its weight.
- **III, vv. 952-977**: the old man identified as the Roman chasing power, riches and a name, cross-referenced to
  the proem of Book II (vv. 1-13, 14-33), to III, vv. 59-73, and to the same crowd under *religio* in I, vv. 62-79.
  Then **Epicurus's three kinds of desire** - natural and necessary, natural but unnecessary, neither - and why
  only the third cannot be filled; the Letter to Menoeceus on living like a god among men; and the second kind
  allowed, in moderation. With **Dr Seuss's The Lorax (1971)** as a thematic companion, explicitly not a source.
- **III, vv. 995-1002**: the outcome makes no difference - win and the desire moves up a rung, lose and the climb
  starts again - because *imperium* is one of the things that cannot be had; the toil is self-inflicted.
- **III, vv. 1053-1075**: the name for the condition, ***taedium vitae***; if changing the place never changes
  the feeling, the cause is in the man; the book ends with someone still afraid, and the medicine is the poem.

Verification: **check_verses 30, 0**; **362 verbatim, 0 mismatched**; `check_sections.js` **145, 0 failed**;
`check_context.js` **0 on the release**; `lint_register.js` / `lint_ablatives.js` **514, 0**;
`lint_translations.js` **482, 3** (all pre-existing); `lint_markdown.js` **0 leaking**.
Cache-bust: `?v=158` -> `?v=159`.

## [1.14.3] - 2026-09-16

**LUCRETIUS BOOK III, PART 1 (+5), AND THE OLD VARRO AND NEPOS NOTES REWRITTEN.** New work `drn-iii` ("Book III"
/ "Libro III"). Lucretius **20 -> 25**; bank **504 -> 509**.

### Added
- **III, vv. 1-13** the second eulogy of Epicurus: *e tenebris tantis*, the swallow and the swans, the bees and the
  golden sayings; Epicurus unnamed again (the poem names him once only, later in this book).
- **III, vv. 14-30** the vision: *moenia mundi discedunt*, the homes of the gods translated from the Odyssey, no
  Acheron anywhere, and *divina voluptas atque horror* as an early description of the sublime.
- **III, vv. 59-73** greed and ambition fed by the fear of death; vv. 62-63 repeat II, vv. 12-13 (cross-referenced);
  Sulla’s proscriptions behind *sanguine civili rem conflant*; terror management theory as the modern parallel.
- **III, vv. 152-160** the symptoms of fear as proof that *animus* and *anima* are bodily; Sappho’s catalogue of the
  symptoms of love turned into terror; the modern alarm response.
- **III, vv. 830-842** *Nil igitur mors est ad nos*, with the Hannibalic war as the time before we existed; the first
  half of the symmetry argument.

### Changed - the oldest notes (the user’s request)
- **All 11 Varro and all 8 Nepos analyses rewritten in both languages**, from one or two short paragraphs (about
  700-1,400 characters) to the current five-paragraph shape with a "Where we are" opening and grammar notes
  (about 1,900-3,400). Three corrections carried over from the old notes: *homo bulla* is a bubble on water, not
  the amulet worn by Roman boys; Varro wrote about bees roughly eight years before the Georgics, not two centuries;
  and Nepos’s Eurybiades was the Spartan admiral, not a king (the note now says so). The Cato quotation in
  De Re Rustica I.2 now glosses the *ager Gallicus*, Ariminum and Picenum, which check_context had flagged.
- **Cicero is NOT included**: 68 of his excerpts still carry the old two-paragraph notes. Planned for later passes,
  grouped by work (Catilinarians 31; Pro Archia + Pro Milone 16; Verrines, Philippics, Pro Caelio, In Pisonem 21).
  **Catullus and Sallust are excluded on the user’s instruction** - their notes will be revised with him.

Verification: **check_verses 25, 0**; **357 verbatim, 0 mismatched**; `check_sections.js` **140, 0**; `check_context.js` **0 on
the release**; `lint_register.js` / `lint_ablatives.js` **509, 0**; `lint_translations.js` **5, 0**; `lint_markdown.js` **0 leaking**.
Cache-bust: `?v=153` -> `?v=154`.

### Follow-up, 2026-09-16: Google Analytics, behind consent

#### Added - `js/analytics.js`, a consent-gated GA4 loader
- **GA4 property `G-TR2K9JH9ZE`**, wired through a loader rather than Google's raw snippet. The
  snippet Google hands out loads `gtag.js` on every visit; this one **injects it only after the
  visitor accepts**, so a visitor who rejects (or never answers) never contacts Google at all. That
  is stricter than consent mode alone, which still pings Google with storage denied.
- **The bar** is built in `showBar()`, styled in `css/styles.css` (`.consent-bar`), and rendered in
  both languages from six new `consent.*` keys in `js/i18n.js`. Reject sits before Accept.
- **The answer is remembered** in `localStorage` under `latinapp_analytics_consent`
  (`granted` / `denied`), and a `.consent-link` button in the footer reopens the bar, since a
  consent that cannot be withdrawn is not a consent. Reads and writes are wrapped in `try/catch`,
  because `localStorage` throws in some privacy modes; any failure counts as "no answer".
- **Advertising signals are denied permanently** (`ad_storage`, `ad_user_data`,
  `ad_personalization`), and only `analytics_storage` is granted.
- **An empty `MEASUREMENT_ID` disables the whole feature** - no bar, no footer link - rather than
  asking for consent to nothing. `analytics.js` loads last on every page, after `i18n.js` has
  booted, and falls back to English if `I18n` is somehow missing.

#### Verified in the browser, both languages
Before consent: no `googletagmanager` script and no request. Accept: `gtag.js` injected with the ID,
choice stored, bar closed; on reload it loads with no bar. Reject: `gtag` undefined, nothing fetched,
footer link still present and reopening the bar. No console errors.

Verification: `verify.js` **357, 0**; `lint_translations.js` **477, 3** (pre-existing);
`lint_markdown.js` **2690, 0 leaking**. Cache-bust: `?v=154` -> `?v=155`.

#### Changed - the advertising consent signals are granted, for demographics
The user asked for the demographic reports as well, so `ad_storage`, `ad_user_data` and
`ad_personalization` go from `denied` to `granted` in `loadGA()`. **Google Signals is what produces
age, interests and cross-device reporting, and it reads exactly those three signals**: with them
denied, switching it on in the GA4 admin would have collected nothing. Enabling it in the property
is a step only the account owner can take.

**The bar text changed with it, in both languages.** It now says the reader's age, interests and
country may be estimated, and that Google may use the data for advertising profiling. Consent to
something unsaid is not consent, so the disclosure had to grow with what is being asked. Two
consequences worth recording: more visitors will reject, and GA4 hides rows in demographic reports
when the numbers are small, so a low-traffic day can show less detail rather than more.

Verification: `verify.js` **357, 0**; `lint_translations.js` **477, 3** (pre-existing);
`lint_markdown.js` **2690, 0 leaking**. Checked in the browser in both languages: the new wording
renders, Accept grants all four signals, Reject still fetches nothing. Cache-bust: `?v=155` ->
`?v=156`.

### Follow-up, 2026-09-16: the user's notes on Book III, part 1

No new excerpts, no version bump. One translation fix and notes added in both languages:

- **III, vv. 1-13**: *haedi* are young goats, and "kids" was misreading the comparison as children - fixed in the
  English translation and in the note. **The aretalogy reading (the user), split across this excerpt and the next**:
  the second eulogy of Epicurus and the opening hymn to Venus are both, at one remove, aretalogies - the Greek form
  that recites a god's deeds. Part 1 here: the shared shape (a title instead of a name, *Graiae gentis decus* against
  *Aeneadum genetrix*, the deed, the language of worship), and the two words for a parent set side by side.
- **III, vv. 14-30**: part 2 of the same reading - the deeds themselves. Venus's deed is that the world exists,
  Epicurus's that it can be understood; *genetrix* and *pater* are therefore NOT the sky-father and earth-mother of
  the physics (I, vv. 250-251, and the excerpt at II, vv. 991-1012) but the force that makes against the reason that
  frees. Plus: the vision as a syllabus of Epicureanism (v. 16 the cure, v. 17 the physics, vv. 18-24 the gods,
  vv. 25-27 no underworld, next to the four-part remedy), and **the shudder corrected** - not only awe at something
  greater but the shock of your own insignificance, which can make a reader back away from the doctrine, and is why
  Book III must prove that death is nothing and life worth having.
- **III, vv. 59-73**: the fear of death shown to be the strongest fear of all, since it is what feeds greed and
  ambition; the charge of the Book II proem pressed much harder, because here the fear takes the social and moral
  order apart rather than merely wasting a life.
- **III, vv. 152-160**: what the small argument carries - everything is atoms and so everything comes apart, the
  soul included (finer atoms, but atoms); the gods as the school's one exception, which ancient critics enjoyed
  pointing at; the ground of the soul's mortality and, indirectly, of *nil mors est ad nos*.
- **III, vv. 830-842**: what follows from it - the end of the world is not to be feared either, because we will be
  long gone; so live, and be glad of it. With Nature's speech (vv. 931-977, planned for v1.14.4) named as the
  argument held in reserve for anyone still unconvinced.

The batch file, `batch/frags1143.js`, was kept in step with the bank (all 20 fields identical).

Verification: **check_verses 25, 0**; **357 verbatim, 0 mismatched**; `check_sections.js` **140, 0**; `check_context.js` **0 on
the release**; `lint_register.js` / `lint_ablatives.js` **509, 0**; `lint_translations.js` **477, 3** (pre-existing);
`lint_markdown.js` **0 leaking**. Cache-bust: `?v=156` -> `?v=157`.

## [1.14.2] - 2026-09-15

**LUCRETIUS BOOK II CLOSED AT 10 (+5), AND AUTHOR-CARD OUTLINES.** Lucretius **15 -> 20**; bank **499 -> 504**.

### Added
- **II, vv. 352-366** the cow looking for her calf: the variety of atomic shapes proved by an individual animal;
  the sacrifice at a temple read beside Iphigenia (*religio* = superstition); the picnic landscape failing to
  console.
- **II, vv. 646-659, 680** Neptune, Ceres, Bacchus: after the Magna Mater procession; vv. 646-651 are the lines
  left out after the hymn in Book I (they belong here); the earth feels nothing; tolerance for divine names, not
  for superstition. **v. 680 is transposed by editors to follow v. 659 and keeps its own number** - renumbering
  would shift twenty verses - so the excerpt is joined from two keys (`keys + joins: ["\n"]`) and cited with the
  extra verse; its last translation block is `**655-659, 680.**`. The plan said vv. 646-660; the sentence needs v. 680.
- **II, vv. 991-1012** sky father, earth mother (adapting Euripides), death as the breaking of a combination, the
  other half of *nil ex nihilo*, *positura* and the alphabet analogy. **Extended from the planned 991-1003**, which
  stopped mid-sentence on *dissupat ollis;*.
- **II, vv. 1023-1039** the sky seen for the first time, habit and wonder, preparing the infinite worlds; set against
  Aristotle's cave-dwellers in **De Natura Deorum II.95** (the plan's pointer to *De Divinatione* was wrong - the
  bank's note on this passage is in De Natura Deorum).
- **II, vv. 1164-1174** the old ploughman and the vine-grower: the ageing world, *laudator temporis acti*, Columella's
  rebuttal, and the book ending *ad capulum*.

### Changed
- **Author cards on the era pages carry an outline by standing** (the user's classification): **red** - the header's
  own gradient, `--deep-red` -> `--terracotta-deep` - for the mainstream, **gold** - the NEW! banner's gradient, `#f2d789 -> #c19a45 ->
  #a5802f` - for the secondary. 4px border over the whole rectangle, drawn as a border-box gradient behind a
  padding-box parchment fill so the rounded corners survive. Mainstream: Andronicus, Naevius, Ennius (the user left
  these three open; mainstream because they founded Latin epic and drama, as CLAUDE.md already lists them), Plautus,
  Terence, Cato, Lucilius; Cicero, Caesar, Lucretius, Sallust, Catullus. Secondary: Caecilius, Pacuvius / Accius,
  Pomponius / Novius; Varro, Nepos, Hortensius, Nigidius, Hirtius. The list is `MAINSTREAM` in js/home.js; anything unlisted
  is secondary.

### Tooling
- **A distant transposed verse**: `check_verses.js`, `check_sections.js` and `check_context.js` read `, vv. a-b, c)` citations and
  `**a-b, c.**` translation blocks; `apply_batch.js` sorts verse citations on their first verse.

Verification: **check_verses 20, 0**; **352 verbatim, 0 mismatched**; `check_sections.js` **135, 0**; `check_context.js` **0 on the
release**; `lint_register.js` / `lint_ablatives.js` **504, 0**; `lint_translations.js` **5, 0**; `lint_markdown.js` **0 leaking**
(four bold-around-italic spans caught and fixed before commit). Cache-bust: `?v=151` -> `?v=152`.

### Follow-up, 2026-09-15: the user's notes on Book II, part 2

No new excerpts, no version bump. Notes added in both languages:

- **II, vv. 352-366**: individual uniqueness as an early insight (with the caveat that uniqueness comes from the
  arrangement of the same kinds of atoms, and that genetics - identical twins included - confirms the conclusion,
  not his route); superstition's animal victims, animals shown able to grieve, Iphigenia's argument extended.
- **II, vv. 646-659, 680**: naming gods is harmless, disturbing them with rituals and sacrifice is the impiety;
  cross-refs to Iphigenia and to vv. 991-1012 (the earth earning the name of mother). The user said the proof
  comes 'in the next excerpt': in the app that is vv. 991-1012; Lucretius states it outright in Book V
  (vv. 1198-1203, planned), which the note paraphrases.
- **II, vv. 991-1012**: the frightening corollary - we are temporary gatherings of atoms - and Book III as the
  answer; pointer to the pessimism section on the author page.
- **II, vv. 1023-1039**: why the thought experiment waits for the infinite worlds; **'What comes next'** summarising
  vv. 1040-1066 (*novitate exterritus*, the *moenia mundi*, *alios alibi congressus materiai*). **REMOVE
  CONDITION: delete that paragraph, both languages, if vv. 1040-1066 are ever added as an excerpt.**
- **II, vv. 1164-1174**: cosmology anticipated, the soil evidence wrong - with the correction that Romans already
  practised fallow and legume rotation (Virgil, *Georgics*); what they lacked was the medieval three-field and
  18th-century four-course rotations and the chemistry behind them; the sour ending, deliberate or unrevised.

Cache-bust: `?v=152` -> `?v=153`.

## [1.14.1] - 2026-09-14

**LUCRETIUS BOOK II, PART 1: 5 EXCERPTS.** The second release of the user's 60-excerpt plan. New work `drn-ii`
("Book II" / "Libro II"). Lucretius **10 -> 15**; bank **494 -> 499**. Built on the rules of the Book I proofread
from the start: citations in verses, verses in reading order, translation blocks as verse ranges.

### Added
- **II, vv. 1-13** *Suave, mari magno* (the user's pick): the three pictures, the objection of v. 3, Epicurean
  pleasure as freedom from pain and fear, the Roman careerists below, Blumenberg's *Shipwreck with Spectator*;
  vv. 5-6 transposed (Perseus and the Latin Library number them 6, 5).
- **II, vv. 14-33** *o miseras hominum mentes*: *aponia* and *ataraxia* defined, *latrare*, Alcinous' golden
  torch-bearers from the *Odyssey*, the picnic and Tityrus' beech; tmesis (*quod cumquest*, *inter dum*).
- **II, vv. 112-124** the motes in the sunbeam: *conciliis et discidiis*, the caveat about air currents,
  Robert Brown (1827) and Einstein (1905).
- **II, vv. 216-224** the swerve: why falling atoms need it, *clinamen* at v. 292, Epicurus against Democritus,
  Cicero's objection, a careful word on quantum comparisons.
- **II, vv. 251-262** *fatis avolsa voluntas*: the ten-verse question, *voluntas / voluptas* at the line ends,
  the editorial *<motus>* explained, cross-ref **De Fato 42-43** (Chrysippus' cylinder).

### Changed
- **Catullus: two sections restored on both author pages.** "The Neoteroi: Poetry About Everything" and "The
  Neoteric Circle: Brief Notes" (Calvus, Bibaculus, Cinna, Cornificius - the sidebar CLAUDE.md asks for) were
  `##` headings that `classifySection()` (js/data.js) and `classify()` (build_content_it.js) did not recognise,
  so neither page ever showed them. Both parsers now attach a heading about the neoterics to Works, keeping
  it as a `###` subheading (the style section could not take the circle notes: everything after its first
  `### Excerpt` is cut). js/content-it.js rebuilt - only Catullus's works field changed; js/content.js unchanged.

Verification: **check_verses 15, 0**; **347 verbatim, 0 mismatched**; `check_sections.js` **130, 0**; `check_context.js` **0 on the
release**; `lint_register.js` / `lint_ablatives.js` **499, 0**; `lint_translations.js` **5, 0**; `lint_markdown.js` **0 leaking**.
Cache-bust: `?v=149` -> `?v=150`.

### Follow-up, 2026-09-15: the user's notes on Book II, part 1

No new excerpts, no version bump. Notes added in both languages:

- **II, vv. 1-13**: the three Epicurean kinds of desire - power, riches and glory are neither natural nor
  necessary; the sage needs simple food, water and friends. The Romans below as an implicit alarm, and why it
  makes Lucretius's mission urgent (stated as a reading, not as the text's claim).
- **II, vv. 14-33**: the picnic shows what you need and the luxuries what you don't - not hungry, not thirsty,
  not alone (*inter se*); cross-ref to vv. 1-13.
- **II, vv. 112-124**: why the atoms fight like armies - a picture every Roman could see or imagine.
- **II, vv. 216-224**: the first swerves set off a chain reaction; the swerve read as a spontaneous, natural
  property of atoms rather than an ad hoc patch; **vv. 225-242** (equal fall in the void, *aeque ponderibus non
  aequis*) set beside Galileo, and **vv. 243-250** (the swerve must be minimal, since heavy things are seen to
  fall straight) - the user cited vv. 246-250; the equal-speed argument itself is vv. 225-242, so both ranges
  are named. On the sources: Epicurus's surviving letters and maxims never mention the swerve; Lucretius is the
  only full account and *clinamen* is his word; Cicero and a few others attribute it to Epicurus in passing -
  so the note says Lucretius is our only full source rather than our only source.
- **II, vv. 251-262**: the target widened to Democritus's necessity (Epicurus: better the myths than the fate
  of the natural philosophers) as well as Stoic *fatum*; our swerve differs from the atoms' because the will
  directs it; the physiology right in outline (decision -> nerves -> muscles), with the caveat that experiments
  suggest the brain prepares a movement before we are aware of deciding.

Verification in the commit. Cache-bust: `?v=150` -> `?v=151`.

## [1.14.0] - 2026-09-13

**LUCRETIUS BEGINS: DE RERUM NATURA BOOK I, 10 EXCERPTS (9 new + the v1.0.0 I.80-101 rebuilt).**
The first release of the user's plan of **60 across the six books, 10 per book** (plan saved in
`practice_fragments_reference.md`). Lucretius **1 -> 10**; bank **485 -> 494**. The single work
`de-rerum-natura` becomes one work per book (`drn-i` now; `drn-ii`..`drn-vi` as they fill),
`needsSelection: true`, like Caesar.

### Added
- **I.1-20** the hymn to Venus, part 1 (*Aeneadum genetrix ... voluptas*): Rome and Epicurean pleasure at
  the two ends of line 1; the Venus Genetrix politics; the 14/15 transposition explained.
- **I.21-43** part 2: Venus and Mars (Empedocles' Love and Strife as a picture), *patriai tempore
  iniquo*, **Gaius Memmius** introduced. Notes the six lines 44-49 (repeated at II.646-651, contradicting
  the prayer) and why neither excerpt carries them.
- **I.50-61** *Quod superest, vacuas auris* - **the passage the user flagged as left out by websites.
  It is NOT missing from the Latin Library: the page prints it after v. 135, keeping its numbers**, so it
  was extracted verbatim and the user did not need to type it. Splash Latino omits it (chunk 0050-0067
  starts at 62). Five names for the atom; Lucretius never uses *atomus*.
- **I.62-79** *Humana ante oculos*, the first eulogy of Epicurus (the user's pick).
- **I.136-145** *egestas linguae*; cross-ref **Tusculanae Disputationes III.24** (Cicero coining
  *perturbatio*).
- **I.146-158** *nil ex nihilo* (the user's pick); the refrain 146-148; *divinitus* as the target; the
  155 transposition.
- **I.311-321** the ring, the drip, the ploughshare, the statues' hands (Cicero's Agrigentum Hercules
  mentioned without a pointer, since Verr. II.4.94 is not in the bank).
- **I.926-950** honey on the cup; Callimachus; **Tasso, *Gerusalemme liberata* I.3**; repeated at IV.1-25.
- **I.968-983** the spear at the edge of the universe (Archytas).

### Changed
- **I.80-101** (v1.0.0, version tag kept) rebuilt through the pipeline: verse layout with block numbers,
  translations redone against the Latin (the old Italian stained the altar *di sangue ... con il
  sangue*), a "Where we are" paragraph and a longer note; cross-ref **Ad Quintum fratrem II.9**.

### Tooling - verse
- **`tools/extract_verse.js`** (new): `[page, from, to]` by verse number. **The Latin Library's printed
  numbers are not the authority** - Book I prints `156` on v. 155 and `155` on v. 158 - so each line
  is numbered by finding its folded words in Perseus (preferring the previous verse + 1 when a line
  repeats), gaps between matched neighbours are filled only when unambiguous, and the printed numbers
  are reported where they disagree. A range must be one unbroken run on the page, taken in page order,
  so an editor's transposition (I.13/15/14, I.154/156-158/155) comes through with its real numbers.
  Every verse is diffed against Perseus; **Book I: 0 differences**. Writes `<key>#n` line numbers.
- **`tools/fetch_sections_perseus_verse.js`** (new): Perseus `phi0550.phi001.perseus-lat1` ->
  `tools/.cache/sections/drn.<book>.json` (keeps `<add>` and `<orig>`, flags `<del>` and `<gap>`).
- **`strip.js`** `verseLines()` / `verseText()`: trailing line numbers and `* * *` lacuna lines off.
- **`verify.js`** reads `lucretius/` pages through `verseText()`.
- **`apply_batch.js`**: a verse item (`from` + `blocks`, a block being a verse number or
  `[n, "words"]` for a mid-line start) keeps one verse per `> ` line and writes `**n.**`; an item
  `version` overrides the batch version.
- **`check_sections.js`** `clean()` drops blockquote markers - a translation block ending
  `crime.\n>\n>` was read as mid-period.
- **`check_context.js`**: `Tusculanae Disputationes`, `Ad Quintum [Ff]ratrem` and `De Rerum Natura`
  added to the named-work alternation; the two Cicero pointers had been read as De Rerum Natura III.24 and
  II.9.
- **`sources.json`**: `drn-i`..`drn-vi`.

Verification: **342 verbatim, 0 mismatched**; `check_sections.js` **125, 0** (14 cleared, unchanged);
`check_context.js` **0 on the release**; `lint_register.js` **494, 0**; `lint_ablatives.js` **494, 0**;
`lint_translations.js` **9, 0**; `lint_markdown.js` **0 leaking**. Cache-bust: `?v=146` -> `?v=147`.

### Follow-up, 2026-09-13: verses, not sections

The user: **these are verses, this is poetry**. No new excerpts, no version bump.

#### Fixed
- **All ten citations** (De Rerum Natura I.1-20) -> **(De Rerum Natura I, vv. 1-20)**, the comedies' shape.
- **Every "section N" / "sezione N" in the ten notes** replaced by the verses the block covers - I, vv. 1-20:
  vv. 1-9 / 10-13 / 14-16 / 17-20 (block 15 holds the transposed v. 14); I, vv. 146-158: vv. 151-154 / 155-158;
  I, vv. 968-983: vv. 968-973 / 974 / 975-976 / 977-979 / 980-981; and so on. The bold block numbers in the
  texts stay: they are verse numbers.
- **Cross-references in the Cicero notes**: De Rerum Natura IV.1058-1287, II.1023-1039, V.1198-1203 ->
  IV, vv. 1058-1287 etc. The draft (caesar_era_draft.md), the reference sheet and tools/README.md follow.
- **check_context.js** reads the verse citation form (Work BOOK, vv. a-b) and verse cross-references to
  De Rerum Natura, so pass 1 still sees them.

Cache-bust: `?v=147` -> `?v=148`.

### Follow-up, 2026-09-14: verse markers, translation ranges, religio, and the notes

The user's proofread of Book I. No new excerpts, no version bump.

#### Fixed
- **Two Latin block markers were on the wrong verse** (the user, against a printed edition): I, vv. 1-20 had
  **15.** on *inde ferae pecudes*, the 14th verse as read; I, vv. 146-158 had **156.** on *quas ob res*, the
  155th. v1.14.0 had numbered those lines with the manuscript numbers Perseus keeps for a transposed verse.
  **The app now numbers verses in reading order**, as school editions do: now **14.** and **155.** Both
  'On the text' paragraphs rewritten to say so. `apply_batch.js` no longer uses `<key>#n`.

#### Changed
- **Translation blocks show the verses they cover**: `**1-9.**`, `**10-13.**`, `**14-16.**`; a one-verse block stays
  `**974.**`. All ten excerpts, both languages. The Latin keeps the start verse only.
- **religio = superstition**: the translations keep *religion* / *religione*; the notes on vv. 62-79, 80-101,
  146-158 and 926-950 now say how to read it.
- **Notes for all ten, following the user's readings**: Venus as the force joining atoms and *voluptas* =
  *hedone*, the Epicurean goal (*aponia*, *ataraxia*); *aeternum leporem* and the honey on the cup; Mars as
  Strife, the plague ending as the mirror of the hymn; Poggio Bracciolini (1417) and Botticelli's *Venus and
  Mars*; *lathe biosas* against *communi desse saluti*; *patrii sermonis egestas* and metrical syncope
  (Virgil's *repostum*); the war on religio, cross-referenced to Iphigenia and to the second eulogy (III);
  the pessimism paragraph quoted in the Iphigenia note; Livius Andronicus as the parallel pioneer and the
  sleepless nights as a possible biographical detail; ignorance and fear as the origin of religio (Book V);
  Leucippus, Democritus and Dalton; the irony of the honey; the endless chase of the spear, and the lacunae
  at the end of Book I (vv. 1068-1073 mutilated, vv. 1094-1101 lost - checked against Perseus).
- **The English Lucretius author page shows 'The Lucretian Myth: On Pessimism'.** It was a `##` section, and
  `classifySection()` in js/data.js drops any heading it does not know; now a `###` inside Writing Style, as it
  already was in the Italian file. js/content.js rebuilt.

#### Tooling
- **`tools/check_verses.js`** (new): every verse excerpt - line count, every Latin marker on its verse in reading
  order, every line identical to the Latin Library line (spacing included, contiguous on the page), and the
  translation ranges covering the excerpt exactly. Its first run caught exactly the two faults the user found.
- **`check_sections.js`** accepts `**a-b.**` in a translation and checks the range ends before the next Latin block.

Cache-bust: `?v=148` -> `?v=149`.

## [1.13.3] - 2026-09-11

### Added - the rest of the Bellum Alexandrinum (11)
The book closes at **25** and **Hirtius at 45** (Book VIII 20, Bellum Alexandrinum 25). Bank **474 ->
485**. With it the **Corpus Caesarianum is complete in this plan**: all ten books Caesar wrote, and the
two books by Hirtius. All eleven are whole chapters, across the book's four theatres after Egypt.

| Ch. | Why |
|---|---|
| 36 | Domitius Calvinus refuses Pharnaces' gifts for *dignitatem populi Romani* (the phrase of chapter 33), and an ambush designed *sive amicus... sive inimicus* - to work whichever way he arrives. Nicopolis was Pompey's Victory City. |
| 40 | Nicopolis. A defeat told in the order that assigns the blame; the Thirty-sixth *in orbem se recepit*; the Roman losses counted to the unit, the Pontic legion's not at all. Crux *+acies secundo+* (Damon *ac transcendere*). |
| 43 | Gabinius in Illyricum: *sive... sive... sive*, three motives and no choice - **the clearest Hirtius/Caesar contrast in the batch** - and *non ut volebat sed ut necesse erat bellum gerebat*. |
| 46 | Vatinius *fortunae rem committere maluit*, rams the flagship, and wins by the *quanto... tanto* of close quarters. Octavius escapes by swimming, as Caesar had at chapter 21. |
| 48 | Q. Cassius Longinus: the showpiece period set against Dyrrachium, Pharsalus and Alexandria; the army's love bought; a Sallustian verdict on discipline. Set against *De Bello Gallico* VIII.4. |
| 52 | The knifing in the basilica at Corduba - and Suetonius's *quasi aliquid rogaturus... aversum* for the Ides against *quasi aliquid ab eo postularet... aversum* here. |
| 56 | *Mixtam dolore voluptatem*: Pharsalus ends his licence. *Utrum nihil timere an omnia licere mallet*; creditors repaid with a pen (*expensum ferre / acceptum referre*); knights sold their oath back. |
| 64 | *Ut ipse praedicabat... ut amici eius dictitabant... ut ceteri existimabant*: three motives with witnesses, the last ending on *rapinis*; drowned at the Ebro mouth with the money. |
| 74 | Zela. Caesar *irridebat inanem ostentationem* at an attack that was real; the longest menu of motives in the book; *postea audiebamus*, the author's footprint. |
| 75 | *Eodem tempore milites ab opere revocat* - the list of the Sabis (*De Bello Gallico* II.20-21) - and the credit given to *deorum immortalium benignitate* where Caesar gave it to *scientia atque usus*. |
| 77 | *Totiens victor... incredibili laetitia*: the joy of speed and the relief under it. Crux *+quodque... quod+* (Damon *eoque*). *Veni, vidi, vici* is not here. Hirtius's last page, and his death at Mutina. |

**Hirtius/Caesar comparison placed where it is largest**: 43, 48, 56, 64, 74, 75, 77. Light at 36, 40, 46,
52. **The Spanish chapters (48-64) are flagged in the notes** as the ones most likely to rest on other
men's reports - hearsay verbs at 64, a Sallustian manner at 48 and 56.

### Found - source faults, by comparison with the edition
**New method, recorded for future batches**: every chosen chapter compared word by word (folded,
LCS-aligned) against Damon's LDLT text. Differences sort into spelling (*compluris/complures*,
*omnis/omnes*, *eis/iis*, *animum adverteret/animadverteret*), genuine variants between editions
(*ausuque/auspicioque* at 43, *praeruptam/proclivem* at 74, the two cruxes), and **three plain typos,
all now declared emendations**: `dificultate` (43), `pefforatae` (46), `pecunam` (56). **A pattern
scan found none of the three**; the comparison found all of them.

### Markers
From the start, in both translations by hand and in the Latin by `mark_sections.js`, from Damon's
edition. **Three overrides**, all first-three-word spelling differences: 36.1 *Compluris*, 46.1 *animum
adverteret*, 48.1 *Eis*. `check_sections.js` **115 checked, 0 to look at**.

### Fixed - what the checks caught
`check_context.js`: Cappadocia and Asia unglossed at 40, Corduba at 64. `lint_markdown.js`: one bold
span containing an italic title, at 48. Before release, two claims in the notes were also reworded to
what can be supported: the author's absence from Spain (not known - now "nothing suggests he was
there"), and the Ides parallel at 52, now resting on Suetonius's own wording.

Verification: **332 verbatim, 0 mismatched** (6 emended across the book); `check_sections.js` **115,
0**; `check_context.js` **0 on this release**; `lint_register.js` **485, 0**; `lint_ablatives.js`
**485, 0**; `lint_translations.js` **453, 3** (all pre-existing); `lint_markdown.js` **0 leaking**.
Cache-bust: `?v=142` -> `?v=143`.

### Follow-up, 2026-09-12: link previews on latinsuperapp.com

#### Added - a share image and Open Graph / Twitter card tags
- **`social_image.jpeg`** (1200x675 progressive JPEG, 113 KB) at the site root. It replaced a first
  1672x941 PNG of about 2 MB the same evening: WhatsApp tends to drop the picture from a preview
  when the image is much over about 300 KB. The PNG was then deleted from the repo, once nothing
  referenced it.
- **All five HTML pages** carry `description`, `og:type`, `og:site_name`, `og:title`,
  `og:description`, `og:image` (+ `type`, `width`, `height`, `alt`) and `twitter:card` =
  `summary_large_image` with its title, description and image. The image URL is absolute,
  `https://latinsuperapp.com/social_image.jpeg`, because crawlers do not resolve relative paths; the
  domain is the one in `CNAME`. `og:url` is set on `index.html` only - the other pages are reached
  through query strings, so a fixed URL there would be wrong.
- Titles are the static English page titles: crawlers do not run the i18n script.

Verification: `verify.js` **332, 0**; `lint_translations.js` **453, 3** (pre-existing);
`lint_markdown.js` **2553, 0 leaking**. Served locally: 15 tags on the home page, 14 on the others,
and the image returns `200 image/jpeg`. Cache-bust: `?v=143` -> `?v=144` -> `?v=145`.

### Follow-up, 2026-09-13: the proofread, a grammar pass, and the notes

No new excerpts, no version bump. Bank stays at **485**; version tags untouched.

#### Fixed - translations (the user's fix, then a full pass over all eleven)
- **52 IT**: *lo colpisce due volte di pugnale* -> **due volte con il pugnale** (the user's fix).
- **36**: section 2's *He* / *Egli* could be read as Pharnaces, the subject of section 1 - now
  **Domitius** / **Domizio**. IT *fece aggirare* (to outflank) -> **fece circolare**.
- **40**: tense of the opening made consistent with the historic present; *pinned down* -> **cut
  down** for *confixa* (IT *inchiodata* -> *trafitta dai colpi*); the knights' apposition set off.
- **43**: *on his own daring* -> **through**; IT *con tempeste durissime* -> **in mezzo a**.
- **46**: a relative clause detached from *ships* reattached; IT *con i rostri con tale violenza*
  -> **rostro contro rostro, con tale violenza**.
- **56**: *divided whether* -> **divided over whether**; section 4 recast so the knights are the
  object of a normal clause; IT *gli strappava la gioia* (which means robbed him of joy - the
  opposite of *laetitiam exprimebat*) -> **gli strappava un moto di gioia**, and the pleonastic
  *e questi... li convocava* recast.
- **64**: *turn the ship against the force of the current* -> **because of** (*propter vim
  fluminis*); IT *per* -> *a causa della*.
- **74**: *the crowding of his soldiers* could be read as Caesar's -> **the king's soldiers**; the
  slaves-mistaken-for-soldiers clause reordered in both languages.
- **77**: a double *because* resolved.
- Checked and **kept**: 52's *the Fifth legion would stay in Spain* - chapter 50 has *Quintam
  legionem novam conscribit*, so it is the new legion; now glossed.

#### Clarified - the two men named Quintus Cassius (52)
**Not an inconsistency, but the note made it look like one.** The governor is Q. Cassius
Longinus; the legate Flaccus wounds in section 3 is another Q. Cassius; the Latin calls the
governor *Longinus* at the end of the chapter to keep them apart. The note now says so outright,
section by section.

#### Added - notes for all eleven, following the user's readings
36 the trap fails because Domitius will not move blindly (with chapter 37's ironic reason), and the
two manners of the chapter. 40 the blame on the Pontic and Galatian legions, the brisk
*incommodum*, and the strategic cost (chapter 41). 43 the winter march as a blunder - set against
Caesar's own short, supplied winter march at *De Bello Gallico* VIII.4 - courage turning into
overconfidence (*De Bello Gallico* VII.52), and fortune turning twice in one sentence. 46 a victory on
one throw, with **Machiavelli, *The Prince* chapter 25** - noted as cutting both ways, since the same
chapter prefers the impetuous to the cautious. 48 why buying the army could not work, and **the
hypothesis that the Spanish chapters rest on an officer's report revised by Hirtius**, stated as a
hypothesis. 52 the policy arriving at its result. 56 greed written to be despised, and the *lustratio*
glossed. 64 death by decision rather than luck, set beside **Sallust's own governorship of Africa**
(Cassius Dio). 74 the section-3 period and the view from the rampart. 75 the gods as a tactful account
of a late order. 77 the criticism inside Caesar's relief.

#### Recorded - a move condition
**77's closing paragraph on Hirtius's death belongs to chapter 78 if chapter 78 is ever added** - the
user's instruction, now in the reference sheet.

Verification: **332 verbatim, 0 mismatched**; `check_sections.js` **115, 0**; `check_context.js` **0 on
the release, 0 bare-numeral flags in the bank**; `lint_register.js` **485, 0**; `lint_ablatives.js`
**485, 0**; `lint_translations.js` **453, 3** (pre-existing); `lint_markdown.js` **0 leaking**.
Cache-bust: `?v=145` -> `?v=146`.

## [1.13.2] - 2026-09-10

### Added - the Bellum Alexandrinum begins (12)
The Egyptian war proper, which runs **chapters 1-33** (chapter 34 switches to Asia Minor and belongs
to v1.13.3). Bank **462 -> 474**; the work goes from the two launch-era chapters to **14**. All twelve
are whole chapters.

| Ch. | Why |
|---|---|
| 5 | *Fons urbe tota nullus est.* The city's hydrology, the poor drinking Nile mud, and Ganymedes working out that the intake is on his side of the line. The mirror of Uxellodunum, aimed at Caesar. |
| 6 | Sea water pumped uphill by *rotae ac machinationes*, and the soldiers *degustando* each other's water street by street, not quite believing themselves. |
| 7 | The panic - and *at mihi*, the author stepping out of the narrative in the **first person singular** to deliver an ethnic judgement with an argument attached. |
| 8 | Caesar's answer in **oratio obliqua**: *omnia litora naturaliter aquae dulcis venas habere*, two water routes that no single wind can close, and the arithmetic of why flight kills more men than fighting. |
| 15 | Euphranor, *magis cum nostris hominibus quam cum Graecis comparandus*, and a **paragraph of direct speech** from a subordinate. Then *nulla transversa hosti obiceretur, nullius remi detergerentur* - and the whole city on the roofs. |
| 16 | *Minime par erat proeli certamen*: the asymmetry of stakes, and *perpaucos de summa rerum ac de salute omnium decertare*, with every man begged by his *contubernalis* on the beach. |
| 21 | The mole. *Fore quod accidit suspicatus sese ex navigio eiecit* - and then the clause everyone reads past, *scaphas mittens non nullos conservavit*. Four hundred legionaries counted; the rowers estimated. |
| 24 | Ptolemy released on a calculation that works either way, the tears, the circus simile (*ut ex carceribus*), and the army enjoying its general being taken in - then the author arguing with them on his behalf. |
| 25 | *Fortuna, quae... ad duriorem casum reservat.* Euphranor killed by the same reflex that made him useful, and *cui subsidium nemo tulit*, with both possible reasons and no choice between them. |
| 31 | The camp taken because the defenders left the summit *studio partim pugnandi partim spectandi*. *Constat* doing careful work over the king's drowning. |
| 32 | Caesar riding in through the enemy's own quarter, and the city meeting him in the dress and with the sacred objects it kept for **placating its own kings**. |
| 33 | The settlement. Cleopatra in one relative clause; Arsinoe deported because her *name* was the danger; and the frankest sentence about an occupation in the corpus - the same garrisons protect a loyal client and coerce an ungrateful one. |

### NOT DONE, and deliberately: no subsection markers
**No reachable edition divides this work.** Established this release, and recorded so it is not
re-litigated:
- **Perseus does not publish the Bellum Alexandrinum at all.** Not an API failure - the canonical
  repository (`PerseusDL/canonical-latinLit`) carries `phi001` and `phi002` for `phi0448` and nothing
  else; `phi003` is 404 at the source and 500 through CTS, while `phi001` serves normally.
- **PHI/packhum is now behind a bot challenge** (HTTP 403 with a Cloudflare interstitial).
  `tools/fetch_sections_phi.js` no longer works, and the challenge is not something to work around.
- **LacusCurtius has the full Latin and Way's English, and numbers chapters only** - `chapter:33` and
  no section markup in either page, despite the header claim.

So these twelve carry the chapter marker alone, like every fragment added before v1.11.0. **The
alternative was to invent editorial boundaries and present them as an edition's, which is precisely
what `mark_sections.js` exists to refuse.** `BA 1` and `BA 2` keep the five markers each that were
hand-written from PHI when it was still reachable; the work is therefore mixed, and that is a known
state rather than a surprise. **When PHI is reachable again, chapters 5-33 can be marked in one
pass** with no other change.

### Fixed - a systematic source fault, found while picking the chapters
**The Latin Library mirror silently drops the letter-sequence `xpos`.** It prints `eceret` for
*exposceret* (BA 15), `euerat` for *exposuerat* (BA 16), and the same fault appears **twenty-seven
times across the cached Caesar and Cicero**: `euit` for *exposuit*, `eita` for *exposita*, `eitum`
for *expositum*, `euisset` for *exposuisset*. **The `Euit` for `Exposuit` emended at `DBG VII.52` in
v1.11.5 was the first instance and was treated as a one-off. It is not.** None of the others had
reached the bank; a scan confirmed **0 corrupt forms in the 462 fragments** before this batch, and
the two that would have entered with it are declared emendations. **`verify.js` proves the app
matches the source, not that the source is right** - which is exactly what `emend` is for.

Also emended: **BA 25 prints `Caerari` for `Caesari`**, a plain letter-substitution typo.

### Fixed - what the checks caught on this batch
- **`check_context.js`**: no year at BA 16; *populo Romano* unglossed at BA 24; **a wrong pointer** -
  *parvae res magnum in utramque partem momentum habuerunt* is *De Bello Civili* **III.70**, not
  III.68 - and Syria unglossed at BA 25 and BA 33.
- **`lint_ablatives.js`, one day old, caught three of its own**: *Hoc probato consilio*, *cum duce
  assumpto* and *re... gesta* had all gone into the English as bare absolutes. **The Italian of all
  three is participle-first and idiomatic and was left alone**, which is the asymmetry the check was
  written around.
- **`lint_register.js`**: *thereafter* and the awkward passive *to be got ready*.
- **`lint_markdown.js`**: one more bold span containing an italic one.
- Three internal batch keys (`ba.15`, `ba.7`) survived the backtick strip as bare text and were
  rewritten as readable chapter references.

Verification: **321 verbatim, 0 mismatched** (3 emended); `check_sections.js` **0 to look at**;
`check_context.js` **0 to look at on this release**; `lint_register.js` **474 checked, 0 to look
at**; `lint_ablatives.js` **474 checked, 0 to look at**; `lint_translations.js` **442 checked, 3 to
look at** (all pre-existing); `lint_markdown.js` **2462 lines, 0 leaking**. Cache-bust: `?v=140` ->
`?v=141`.

### Follow-up, 2026-09-11: the proofreading pass, Hirtius named, and the markers after all

No new excerpts, no version bump (the standing rule). Bank stays at **474**; version tags untouched.

#### Added - subsection markers for all twelve, which reverses "NOT DONE" above
**The user pushed back** - numbered sections for this book exist online; they had found them by
searching the text. They were right, and the search that found them should have been run in v1.13.2.
**The Library of Digital Latin Texts edition of the Bellum Alexandrinum** (ed. Cynthia Damon et al.,
CC BY-SA 4.0), published as TEI on GitHub (`Library-of-Digital-Latin-Texts/balex`, `ldlt-balex.xml`),
numbers all **338 sections of the 78 chapters** and is a current critical edition - better than PHI
would have been. **It reproduces the five PHI-read boundaries of BA 1 exactly**, which is an
independent check on the launch-era markers.

- **New tool `tools/fetch_sections_ldlt.js`**: keeps each `<lem>`, drops `<rdg>` and `<note>`, writes
  `tools/.cache/sections/ldlt-balex.<N>.json` in the Perseus shape, so `mark_sections.js` takes it
  unchanged. Two parser faults found and fixed on the way: the end of the edition was located at the
  first `type="commentary"` string, which is also used by inline apparatus notes, so the parse stopped
  after chapter 1; and the edition sets em-dashes closed up (`sustinebimus—neque`), which welded two
  words into one token for the matcher. Both are commented in the file.
- `batch/marks1132.json`: twelve chapters, English and Italian anchors by hand, **two overrides**, both
  because the edition spells *Alexandria* where the Latin Library has *Alexandrea* (5.1, 15.8).
- `check_sections.js` **104 fragments, 0 to look at, 14 cleared** - one new clearance, BA 7 section
  2: the Latin joins the townspeople sentence to *at mihi...* with a colon, both translations use a
  full stop. Same text on both sides of the marker.

#### Changed - the author is Hirtius, for all practical purposes
**The user's ruling.** Calling the author "the writer", "this writer" or "an anonymous continuator"
contradicted his own author page, which lists the work under Hirtius; and **Book VIII of the Gallic
War is certainly his**, so the one place that called its author "the continuator" was simply wrong.
- **BA 1 gains the caveat paragraph, once for the whole work**: no author's name is transmitted;
  Suetonius already reports Hirtius or Oppius; Hirtius's own preface to Book VIII claims to have
  completed the account *ab rebus gestis Alexandriae*; the style is very close to Book VIII. So the
  app treats Hirtius as the author for simplicity, **with a grain of salt**.
- Every author reference in the fourteen BA notes and three Book VIII notes now names him (EN and IT).
  **Where a chapter looks less like him the note says so** - chapter 25 above all, which is flagged as
  the likeliest candidate if any chapter was written by someone else.
- A side effect of v1.13.2 cleaned up on the way: rewriting internal keys as `chapter N` had put the
  English word inside **14 Italian sentences** ("il panico di chapter 7"). Fixed in the Italian fields
  only.

#### Fixed - translations
- **BA 7**: *I should waste* -> **I would waste** (the old British first-person conditional - not an
  error, but exactly the register being removed); *breed* -> **race**.
- **BA 8**: *made arrogant above all by victory* misconstrued *praecipue in victoria insolentis* -
  *praecipue* goes with *insolentis*, and *in victoria* is "in victory". Now **arrogant above all in
  victory** / *arroganti soprattutto nella vittoria*.
- **BA 15**: *Caesar's state of mind* -> **Caesar's hesitation**. The Latin has a crux; every editor's
  repair means hesitation or delay (Damon *Caesaris ⟨moram⟩*, Landgraf *cunctationem*, Forchhammer
  *dubitationem*), and Euphranor's speech confirms it.
- **BA 24**: *checked the boy's tears* -> **got the boy to stop crying**. *Check* meant *restrain*; it
  read as nothing.
- **BA 33**: *the elder of the two boys, the king, having been lost* - *rege amisso*, a bare absolute
  that `lint_ablatives.js` missed because of the commas round *the king* - now **since... had been
  lost**.

#### Confirmed - the three emendations
Damon's text prints *exposceret* (15.8), *exposuerat* (16.3) and *Caesari* (25.1): **all three
emendations made in v1.13.2 agree with the new critical edition.**

#### Added - notes for all twelve
- **5**: the water as a map of inequality (*domini... eorum familiae* settle it; *plebes ac multitudo*
  drink it muddy, *necessario*), and a look ahead at what Ganymedes does with a system spread
  *vicatim*.
- **6**: Ganymedes as an engineer by thinking, not by profession - one of Caesar's most formidable
  opponents - and the contamination as a **boiling frog**: gradual, uneven, contradicted by the
  neighbour, *nec satis sibi ipsi credebant*.
- **7**: **Caesar does record panic - `De Bello Gallico` I.39, Vesontio - but places it in others and
  solves it**; he never reports his men accusing him of dithering. Damon reads *ut mihi* where the
  Latin Library has *at mihi*, and the first person survives either way. And whose *nemo* it is.
- **8**: the speech as a chain of fallbacks, *dignitas* named before fear, and the sneer of *praecipue
  in victoria insolentis* linked to chapter 7.
- **15**: the highest praise paid to a Greek in Roman currency (*virtus*, *scientia* = *peritia*);
  the spectators' view against the fire at Uxellodunum; and **the crux explained**, with Damon's
  apparatus.
- **16**: chapter 15 paying off in a tricolon of *neque* clauses; the period is almost Ciceronian; and
  *nostris incolumibus omnibus* kept at arm's length.
- **21**: a general in the same danger as his men, against **Pompey leaving his line at Pharsalus
  (`De Bello Civili` III.94)**; the swim at fifty-two, with the geology of chapter 8.
- **24**: six hostile characterisations in two hundred words; the one place in the app where
  *clementia* looks foolish and the decision was still right; the Ciceronian second sentence.
- **25**: both reasons for abandoning Euphranor are accusations; **the chapter least like Hirtius**,
  with the main verb held to the end of a long period and a moralising Fortune.
- **31**: the blunder that lost the war, and the slur that surprisingly does not come.
- **32**: *dignum fructum virtutis et animi magnitudinis* - a compliment Caesar never pays himself.
- **33**: *imperi nostri dignitatem utilitatemque publicam* - the only *imperium nostrum* and *utilitas
  publica* in the Caesar and Hirtius excerpts (grepped), with the one Caesarian near-parallel, **`De
  Bello Civili` I.9, handled with its textual variant in view**.

#### Fixed - a blind spot in `check_context.js`
**Bare numerals in a single-book work were skipped silently.** The pass takes a fragment's own work
from the Roman book numeral in its citation, and `(Bellum Alexandrinum 5)` has none, so a bare
`VIII.44` in any BA note was never checked - the list-form trap was invisible across the whole book.
Now reported. A first run flagged twelve cases in Lucilius and Cicero that were all **named**
citations of works missing from the pass's title list (Horace *Satires* I.5, *De Oratore* II.25,
`**Tusculanae III.24**`); a guard now skips a numeral that follows a capitalised title word. What
remained was one real case - **BA 1's launch-era note, "breaks off unfinished at III.112"** - now
named and cleared as a deliberate reference, as at BC III.104.

#### Fixed - the recurring ones, in this pass's own text
Six bold spans containing an italic one (BA 1, 7, 31), and two straight double quotes that broke the
bank's JSON after `mark_sections.js` had re-serialised it. **The note-writing helper now escapes
double quotes itself.**

Verification: **321 verbatim, 0 mismatched**; `check_sections.js` **104 checked, 0 to look at, 14
cleared**; `check_context.js` **0 to look at on this release, and 0 bare-numeral flags in the whole
bank**; `lint_register.js` **474, 0**; `lint_ablatives.js` **474, 0**; `lint_translations.js` **442,
3** (all pre-existing); `lint_markdown.js` **2498 lines, 0 leaking**. Cache-bust: `?v=141` -> `?v=142`.

## [1.13.1] - 2026-09-09

### Added - the rest of De Bello Gallico VIII (9)
**Book VIII closes at its allocated 20**, and with it the Gallic War in the app closes at
**60** - Caesar's seven books at 40 and Hirtius' eighth at 20. Bank **453 -> 462**. All nine are
whole chapters; boundaries from Perseus (CTS `phi0448.phi001`, book 8).

| Chapter | Sections | Why |
|---|---|---|
| VIII.19 | 8 | The end of Correus. An ambush the Romans already know about, the reason a known ambush is worse than none, and a commander who arranges his own death because he will neither withdraw nor surrender. |
| VIII.22 | 2 | *Causam peccati facillime mortuis delegari* - and then a Roman constitutional argument (*principes*, *senatus*, *boni*, *plebs*) imposed on Gaul, in the exact vocabulary the optimates were using about Caesar in the same year. |
| VIII.24 | 4 | The conquest declared over, the army broken into detachments, and Ambiorix' country destroyed as a substitute for Ambiorix - with *proximum suae dignitatis* as the stated reason and *civibus* first in the list of things to be removed. |
| VIII.34 | 4 | *Miserrima Alesiae memoria*, and Lucterius *qui fortunae illius periculum fecerat* getting the grain in before the ring closes. The one Gallic council in the whole war that learns from a previous siege. |
| VIII.42 | 5 | The fire barrels, the works that catch and hold what is meant to burn them, and *quam quisque poterat maxime insignis, quo notior testatiorque virtus esset eius* - *virtus* stated as a mechanism, with an audience. |
| VIII.43 | 5 | *Cuniculis venae fontis intercisae sunt atque aversae... repente perennis exaruit fons*, and defenders who can see the tower but not the mines concluding *non hominum consilio, sed deorum voluntate*. |
| VIII.49 | 3 | The occupation policy in three gerunds, and *condicione parendi meliore*. A conquest is finished when it survives the conqueror leaving. |
| VIII.50 | 4 | *Contra consuetudinem* to Italy to canvass for Antony's augurate, after the election is already won - and *contra factionem et potentiam paucorum*, the thesis of the *Bellum Civile* nine months early. |
| VIII.54 | 5 | *Neque obscure duae legiones uni detrahuntur*; the First returned, the Fifteenth handed over, the Thirteenth sent into Italy. The book ends *Ipse in Italiam profectus est*. |

**Hirtius/Caesar comparison** placed where the difference is largest, per the standing instruction:
VIII.19 (the mechanism of a battle given as motive), VIII.22 (a constitutional argument put in
Caesar's mouth), VIII.24 (the calculation shown before the act), VIII.42 (*virtus* explained rather
than exhibited), VIII.50 (the gossip of the year reported as history), VIII.54 (the arithmetic stated
in the same sentence as the decree). Left alone at VIII.34, VIII.43 and VIII.49.

### Fixed
- **`emend` at VIII.19**: the Latin Library prints `eum interim nulla calamitate victus Correus`,
  which leaves the sentence with no construction - `Correus` is nominative and `eum` governs nothing.
  Perseus and the editions read `cum interim`, which is also where the section boundary falls.
  Declared, so `verify.js` still proves every other character verbatim.
- **VIII.41's closing note shrunk.** It had been summarising VIII.43 in five sentences because VIII.43
  was not in the bank; VIII.43 is now its own excerpt, so the note is cut to one sentence and the
  forward pointer at the end of the analysis names both new excerpts. Same removal-condition pattern
  as the one recorded for *De Bello Civili* II.28.
- **56 literal backticks** reintroduced by this batch, stripped. `js/markdown.js` still has no
  code-span rule; `lint_markdown.js` caught them, as designed after v1.13.0.
- **Five bold spans containing an italic one**, all restructured rather than unbolded: Curio at
  VIII.19, the four constitutional nouns at VIII.22, *dignitas* at VIII.24, *virtus* at VIII.42, and
  *Bellum Civile* at VIII.50.
- **A wrong pointer**: Curio refusing the horse is *De Bello Civili* **II.42**, not III.42.
- **Two unqualified numerals**, the recurring list-form trap: `I.22 ... I.9` at VIII.50, where only
  the first carried the work name. Now both do. And Galba's Alpine pass, which is not in the bank, no
  longer carries a numeral.
- **Context added** where `check_context.js` asked for it: *pari Marte* glossed at VIII.19; Antony,
  Labienus and Tergeste glossed at VIII.24; the Belgae and the Aedui glossed at VIII.54.

### Changed - the three launch-era Hirtius analyses lengthened
Asked for in the same session. The Praefatio and *Bellum Alexandrinum* 1-2 date from **v1.0.0**,
before the cold-open rule and before the Hirtius/Caesar comparison existed, and were a third the
length of everything added since. Each keeps its original text and is built around it.

- **Praefatio**: a `Where we are` (Rome, 44/43 BC; who Balbus was; what the corpus is missing).
  Then the self-dating clause - *usque ad exitum non quidem civilis dissensionis, cuius finem nullum
  videmus, sed vitae Caesaris*, which puts the page after March 44 and before Hirtius' death in April
  43. Then the authorship question the preface opens: Book VIII certainly his, the *Alexandrinum*
  probably, the *Africum* and *Hispaniense* certainly not - **four hands, and this preface is why we
  can say so**. And a paragraph on *commentarii* as a genre: notes, not history, meant to be worked
  up by a real historian afterwards, which is what makes section 5 (*praerepta, non praebita*) a
  joke rather than flattery.
- **Bellum Alexandrinum 1**: a `Where we are` (winter 48-47 BC, four thousand men in the palace
  quarter, the Ptolemy/Cleopatra quarrel), with Rhodes, Syria, Cilicia and **Malchus of the
  Nabataeans** glossed. Then what the plan in sections 4-5 is actually for - *aqua pabuloque*, not
  walls - tied to the same reading of a siege that builds the tower at VIII.41. Then why section 3
  bothers with Alexandrian building materials, and the honest version of the Library story.
- **Bellum Alexandrinum 2**: a `Where we are` and the mismatch that makes the chapter worth reading
  next to chapter 1. Then the point that the danger is industry, not numbers (*maximae armorum erant
  institutae officinae*), the grid that makes the wheeled towers work - set against Caesar's own
  ten-storey tower at VIII.41, which never moved - and the central reserve of section 3, which is
  Roman doctrine being used against Romans. Plus the style note: the pluperfect drumbeat is a good
  imitation of Caesar, and the parenthetical measurement is where it slips.

This also clears the two things `check_context.js` had been reporting on the Alexandrinum pair since
the check was written: no year anywhere, and Syria and Malchus named in the Latin and never
explained. **Three more bold spans containing an italic** turned up in the new text and were
restructured.

Verification: **309 verbatim, 0 mismatched**; `check_sections.js` **0 to look at**;
`check_context.js` **0 to look at on this release**; `lint_register.js` **462 checked, 0 to look at**;
`lint_translations.js` **430 checked, 3 to look at** (all pre-existing); `lint_markdown.js` **2438
lines, 0 leaking an asterisk or a backtick**. Cache-bust: `?v=138` -> `?v=139`.

### Follow-up, same day: the Book VIII proofreading pass

No new excerpts, no version bump. Bank stays at **462** and `verify.js` at **309 verbatim, 0
mismatched**; version tags untouched.

#### Added - a ninth check, `tools/lint_ablatives.js`
**The user's instruction**: an ablative absolute must be rendered so that it HANGS OFF the main
clause, not so that it sits beside it. Latin needs no connective because the case is the connective;
English and Italian have to spell the relation with a word. Two of the nine new excerpts shipped
without one, and the check now looks for a bare absolute phrase sitting at a clause boundary - which
is exactly where the linking word would have gone, so a corrected passage goes quiet by itself.

**The important asymmetry, recorded in the file**: the bare participial absolute is *idiomatic
Italian and must not be flagged*. *Finita la battaglia, i nostri spengono l'incendio* is correct and
is what a translator should write. What is wrong in Italian is the English word order - subject
first, verb-form second - so the two Italian rules catch that and nothing else. Three rules tried and
removed are recorded in the file so they are not tried again.

**First run over the whole bank: seven flags, four of them false positives**, all fixed by two
guards (an absolute has no finite verb and no pronoun subject). The remaining three were real, and
two more turned up when the rules learned to see a capitalised determiner at the start of a sentence
and a proper-noun subject. **Seven bare absolutes fixed in all, from four different releases:**

| Where | Latin | Was | Now |
|---|---|---|---|
| *In Verrem* II.2.86 | *bello confecto* | the war being finished | once the war was over |
| *In Verrem* II.2.86 | *Himera deleta* | Himera having been destroyed | after Himera was destroyed |
| *DBG* IV.14-15.3 | *cum... fuisset* | the enemy's numbers having been | since the enemy's numbers had been |
| *DBG* VII.15.1 | *hac sententia probata* | this proposal having been approved | once this proposal had been approved |
| *DBC* I.22.2 | *facta potestate* | the chance being given | once the chance is given |
| *DBC* I.22.6 | *facta potestate* | permission being given | once permission is given |
| *DBC* III.96 | *initio fugae facto* | the flight having been begun | since the flight had been begun |

**`DBG` IV.14-15.3 was a syntax error as well as a register one**: *cum hostium numerus... fuisset*
is a causal *cum* clause, not an absolute at all, and had been rendered as one. Its Italian, and
III.96's, are relinked with *dato che* in place of a heavy *essendo stato*.

#### Fixed - the user's proofread of the new batch
- **`VIII.24`, Italian**: the rank goes **before** the name and takes an article - *il questore Marco
  Antonio*, *il legato Gaio Fabio*, *il legato Gaio Caninio Rebilo*.
- **`VIII.24`, English**: the rank is an apposition and takes commas on both sides - *Mark Antony,
  the quaestor,*.
- **`VIII.24`, both**: ***Gallia Togata*** keeps its Latin name. *Toga-wearing Gaul* is a literal
  rendering of a proper name; the note now explains what the place was and why it is called that.
- **`VIII.43`**: *fine proeli facto* -> **with the battle over**. And *quo facto* is causal, not
  deictic: **because of this** / **per questo**, not *at this* / *a questo*. The user named section
  5; the same phrase opens section 2 of the same chapter, so both were done.
- **`VIII.49`**: *condicione parendi meliore* -> **with the terms of obedience now being better**,
  and the Italian relinked with *dato che*.

#### Added - notes for all nine
- **`VIII.19`**: why the motive in section 5 is not a curiosity. Courage in this army was **a
  record** - witnessed, written into the dispatch, paid in decorations and plunder - so it could be
  **diluted**, and being helped while you are holding costs you the credit for holding. With the
  five other places in the bank where the same accounting is visible, and the cost side at VIII.48.
- **`VIII.22`**: what *ea poena quam sibi ipsi contraxissent* actually refers to - the battle of
  VIII.19, *maiore parte amissa*. **The sentence had already been served and Rome did not have to
  pass it**, which is why the chapter demolishes their excuse and then imposes nothing. Set against
  VIII.44: open war gets terms, betrayal gets terror.
- **`VIII.24`**: the word for section 4 is **revenge** - V.27 and V.37, fifteen cohorts lost to a
  fabricated warning - and the country is the nearest thing to Ambiorix that is within reach. Plus
  *Gallia togata* against *Gallia comata*.
- **`VIII.34`**: Caninius reaching for the Alesia answer and not being able to close it, against
  Caesar putting a sixty-foot ramp and a ten-storey tower against **one spring**. And in fairness to
  Lucterius: he solved the previous siege perfectly, and **you cannot stockpile a spring**.
- **`VIII.42`**: the second time in six chapters that the same mechanism decides a fight, with
  VIII.19 named. Credit is individual, witnesses are the currency.
- **`VIII.43`**: what the tower was **for** - a defender watches the biggest thing on the horizon,
  and the attack came from underneath. Plus the feint of section 1, which puts the fire out by
  manufacturing a threat on the other side of the town.
- **`VIII.49`**: exhaustion as the asset the policy works on, and the offer (stay quiet, take the
  money, nothing happens). Plus the aftermath the user asked for: the **Lex Roscia** of 49 BC, full
  citizenship for the Transpadanes, completing Cisalpine Gaul - **a different Gaul from this one**,
  and *Gallia comata* waited until Claudius in AD 48.
- **`VIII.50`**: Antony's augurate as the cover story. A proconsul cannot tour Italy canvassing for
  himself; he can tour it for a friend, and then to say thank you.
- **`VIII.54`**: why Caesar complies knowing exactly what is being done - **refusing hands his
  enemies the declaration they want, a year early**, and legions can be re-raised while the record
  cannot. Plus the two peoples Hirtius expects you to know already: the Belgae of *De Bello Gallico*
  I.1, *horum omnium fortissimi*, and the Aedui, Rome's oldest allies, whose defection in 52 nearly
  lost the war.

#### Fixed - the recurring two
- **One bold span containing an italic** in each of three new paragraphs, restructured.
- **One unqualified numeral**, caught by `check_context.js` in a sentence written this session: *De
  Bello Civili I.9 and I.22* left the second to resolve against the fragment's own work. Both now
  carry it. That is the fifth release in a row this trap has been sprung.

Verification: **309 verbatim, 0 mismatched**; `check_sections.js` **0 to look at**;
`check_context.js` **0 to look at on this release**; `lint_register.js` **462 checked, 0 to look
at**; `lint_ablatives.js` **462 checked, 0 to look at**; `lint_translations.js` **430 checked, 3 to
look at**; `lint_markdown.js` **2438 lines, 0 leaking an asterisk or a backtick**. Cache-bust:
`?v=139` -> `?v=140`.

## [1.13.0] - 2026-09-08

**HIRTIUS BEGINS: DE BELLO GALLICO VIII.** Ten excerpts joining the launch-era preface; bank
**443 -> 453**; `verify.js` **290 -> 300 verbatim, 0 mismatched**. Hirtius goes **3 -> 13**, and
`bellum-gallicum-viii` is at **11**. What remains of the whole campaign is **Book VIII (9 more)** and
the **Bellum Alexandrinum (23)**.

**And this batch introduces the comparison the user asked for**: where Hirtius differs from Caesar
most, the analysis says so, and where he does not, it says nothing. Four excerpts carry it - `VIII.1`,
`VIII.44`, `VIII.48` and `VIII.51`.

### Added
- `VIII.1` **the book Caesar did not write**, and Hirtius imitating him well: an opening ablative
  absolute in exactly the Caesarian manner, and then a period that folds back on itself in a way
  Caesar's do not. Plus the Gallic strategy of simultaneous revolt, ending on the proposal to be
  destroyed on purpose so that others go free - reported with none of the framing Caesar put round
  Critognatus at VII.77.
- `VIII.3` **the signal that was forbidden.** Caesar banned his men from burning anything, because a
  burning farm is how a country learns an army has come: *Caesaris erat interdicto sublatum*. And
  *celeritas* defined as politics rather than tactics - *et fideles amicos retinebat et dubitantes
  terrore ad condiciones pacis adducebat*.
- `VIII.4` two hundred sesterces a man, paid *praedae nomine* when nothing had been plundered; the
  conqueror of Gaul spending his winter as a circuit judge; **eighteen days of rest in the whole
  winter**; and *superiore commentario demonstratum est*, an editor keeping somebody else's volume in
  view.
- `VIII.23` **the handshake that was a signal.** Labienus decides Commius can be dealt with *sine ulla
  perfidia* and then arranges a murder at a parley. The centurion cannot do it, *vel insueta re
  permotus*. Commius lives, and resolves never to come into a Roman's sight again.
- `VIII.41` **taking the spring away** - the third great engineering set-piece in the app's Caesar and
  the most surgical: a sixty-foot ramp and a ten-storey tower built *non quidem quae moenibus
  aequaret... sed quae superare fontis fastigium posset*, with covered tunnels going for the spring
  head at the same time.
- `VIII.44` **the hands.** *Omnibus qui arma tulerant manus praecidit vitamque concessit*, released so
  the punishment could be seen - and the defence placed **before** the act, which is the thing Caesar
  never does for himself. Plus *docui* and *scripsi*: **first person singular, twice in three lines.**
- `VIII.48` **the centrepiece.** The duel that settles the debt of `VIII.23`, a lance through the
  thigh, and Commius surrendering on one condition - granted *ab iusto nasci timore*. Then, with no
  transition, ***Scio Caesarem... quod ego non existimavi mihi esse faciendum... statui***. **The most
  un-Caesarian passage in the corpus**: an author stopping a cavalry action to explain his own
  editorial policy, in the first person, twice.
- `VIII.51` **the towns came out to meet him** - *incredibili honore atque amore*, superlatives,
  absolutes and an emotional noun in the first line. Caesar never once describes his own reception.
  And an irony Hirtius could not see: the *tricliniis stratis* here are the *trichilae* of *De Bello
  Civili* III.96, where the same furniture means doom.
- `VIII.53` Marcellus attacking Caesar's *dignitas* and the senate crossing *in alia omnia* in full.
  Then the sentence that starts the civil war: they were not discouraged but **reminded** that they
  needed *maiores necessitates*, means by which the senate **could be forced** to approve what they
  had already decided.
- `VIII.55` **the last chapter of the Gallic War**: the two legions handed to Pompey - the same two
  that return at *De Bello Civili* I.4 and I.9 - and *iure potius disceptandi quam belli gerendi*, a
  courtroom phrase to close a conquest on.

### Fixed
- **`VIII.44` prints *Lacterius*** for the Cadurcan chief *Lucterius*, whom the same book spells
  correctly seven times. **The English translation had silently written the right name over the wrong
  one**; it is now a declared emendation, so the Latin and the translations agree and `verify.js`
  still checks against the source.
- **The Gallic War ends with no full stop.** The transmitted text closes on the single word
  *Contendit* and stops; the app supplies the stop and declares it, exactly as for *De Bello Civili*
  III.53. Whether a clause has been lost is unknown and the analysis says so.
- **Three unqualified chapter references** inside Gallic War analyses that meant the *Bellum Civili* -
  `I.15`, `I.28` and `I.9` - now name their work. Found by `check_context.js`, which also turned up
  four people named in the Latin and nowhere in the commentary: **Volusenus** and **Titus Labienus**
  at `VIII.23`, the **Carnutes** at `VIII.4`, **Crassus** at `VIII.53`, and **Epasnactus** and the two
  consuls of 50 at `VIII.44` and `VIII.48` - including the fact that the Marcellus of `VIII.53` and
  the Marcellus of `VIII.48` and `VIII.55` are **two different men**.

### Notes on the source
- All ten are whole chapters, and - for the first time in the campaign - **not one `override` was
  needed**. The Latin Library and Perseus agree throughout Book VIII, where Book I of the Civil War
  needed seven.

Verification: **300 verbatim, 0 mismatched**; `check_sections.js` **0 to look at**;
`check_context.js` **0 to look at on this release, 2 cleared**; `lint_register.js` **453 checked, 0 to
look at**; `lint_translations.js` **421 checked, 3 to look at**; `lint_markdown.js` **2393 lines, 0
leaking**. Cache-bust: `?v=136` -> `?v=137`.

### Follow-up, same day: the Book VIII proofreading pass

No new excerpts, no version bump. Bank stays at **453** and `verify.js` at **300 verbatim, 0
mismatched**; version tags untouched.

#### Fixed - a rendering fault across twenty-eight excerpts
**`js/markdown.js` has no code-span rule.** Chapter references in the notes had been written inside
backticks, and **306 of them were reaching the page as literal backticks**, accumulating quietly from
v1.12.0 onwards. All 37 distinct spans were chapter or work references that wanted no markup at all,
so the backticks are stripped rather than the renderer extended. **`lint_markdown.js` now flags a
literal backtick exactly as it flags a leaked asterisk**, so this cannot recur; if a code span is ever
genuinely wanted, the renderer has to learn it first.

#### Fixed - translation and references
- **`VIII.41`**: *missiles* -> **projectiles** and *destroyed* -> **consumed** (*siti consumebatur*),
  matching the Italian and the standing preference set at *De Bello Gallico* IV.33 in v1.11.3. It was
  the only surviving *missiles* in the bank.
- **Three more unqualified chapter numerals**, all the same trap: in a list of the form *I.5 and I.9*
  only the first gets the work name, so the second reads as a chapter of whatever work the fragment
  belongs to. Fixed at `VIII.51`, `VIII.55` and `VIII.4`.

#### Added - notes
- **`VIII.1`**: the strategy is right and blunt. Simultaneous revolt is arithmetic, and it spends
  states. **The Gauls had done much better** - Ambiorix talked a legate out of a fortified camp with a
  fabricated warning and destroyed fifteen cohorts the next morning (V.27, V.37); Vercingetorix
  planned to starve the army rather than fight it (VII.14). And nobody owns the plan here: it arrives
  as *verisimilis causa adferebatur*.
- **`VIII.3`** as the answer to `VIII.1`: the plan needs simultaneity and **speed is what destroys
  simultaneity** - *nec dat ulli civitati spatium de aliena potius quam de domestica salute
  cogitandi*. *Divide et impera* executed with a calendar. Plus the pattern of leniency that makes
  the exception at `VIII.44` legible as policy rather than temper.
- **`VIII.4`**: the three superlatives placed before the money, so the bonus reads as recognition.
  **And the numerals**, which look wrong and are not: *XXXX* and *XIIII* are the Republican norm,
  subtractive notation was not yet standard, **and Caesar does the same** - the app's own *De Bello
  Civili* III.99 has *aquilae VIIII*. Numerals are also the least stable thing in a manuscript, so
  they say more about copyists than authors.
- **`VIII.23`**: why *sine ulla perfidia* is not a contradiction. **`Fides` is a relationship, not a
  rule** - it binds you to a client, and Commius had voided it by revolting, so on a Roman reading
  there is nothing left to betray. It was also the cheapest option available. **And it is still not
  normal**: the centurion hesitates *insueta re permotus*, and Hirtius records the theory and the
  flinch without choosing between them.
- **`VIII.41`**: the difference from the other three engineering set-pieces is that **nothing here is
  aimed at the town**. Caesar is not trying to get in; he is making the inside uninhabitable, and the
  tower is built to clear the water and no higher. **And two chapters later it works**: at VIII.43 the
  tunnels cut the veins, *repente perennis exaruit fons*, and the defenders - who could see the ramp
  but not the mines - concluded it was *deorum voluntate* and surrendered. The last town in Gaul fell
  without an assault.
- **`VIII.44`**: *Caesar... existimavit* puts a **mind** on the page where Caesar's own habit is the
  impersonal, and once there is a mind everything in it becomes evidence. **And the anacoluthon in
  sections 4-5**, which is worth the space: *Lucterius* arrives as a nominative subject, takes a
  relative clause, a *cum* clause and a whole parenthesis - and then the verb never comes. The
  sentence restarts with *hunc Epasnactus Arvernus... deduxit*, a new subject and an accusative
  resuming the abandoned one. **Caesar makes long sentences too and does not lose them.**
- **`VIII.48`**: the two sides read the same event in opposite directions - *vulnera per fidem
  imposita* for Commius, a completed order for Volusenus - and the chapter puts them on one field
  without reconciling them. Plus a word of thanks: **this decision is the only reason anything
  survives about 50 BC**, and without it the grievance the whole *Bellum Civile* rests on would be
  gone.
- **`VIII.51`**: Hirtius joining the two wars four chapters before anyone draws a sword. Not a victory
  lap but **a survey of assets** - and a transition Caesar could not have written, because Hirtius
  knew how it ended.
- **`VIII.53`**: **he loses by winning his own argument.** A man who says he acts for the state, in a
  house that can see he acts for himself, is not believed - and the harder he presses, the more
  visible the motive.
- **`VIII.55`**: the six chapters that make the *Bellum Civile* legible, and the posture of the last
  sentence - *iure potius disceptandi quam belli gerendi*, a man asking for a tribunal while being
  dismantled by procedure. **The argument of *De Bello Civili* I.5 and I.9 in advance, written by
  somebody else.**

Verification: **300 verbatim, 0 mismatched**; `check_sections.js` **0 to look at**;
`check_context.js` **0 to look at on this release, 3 cleared**; `lint_register.js` **453 checked, 0 to
look at**; `lint_translations.js` **421 checked, 3 to look at**; `lint_markdown.js` **2393 lines, 0
leaking an asterisk or a backtick**. Cache-bust: `?v=137` -> `?v=138`.

## [1.12.2] - 2026-09-06

**BOOK III, AND THE BELLUM CIVILE IS FINISHED.** Thirteen excerpts; bank **430 -> 443**; `verify.js`
**277 -> 290 verbatim, 0 mismatched**. Caesar goes **57 -> 70**, `bc-iii` is at **13**, and **all ten
books Caesar himself wrote are now in the app**. What remains of the campaign is Hirtius alone (42).

### Added
- `III.19` **the parley on the Apsus**. The soldiers of both sides have arranged their own truce -
  *per pactiones loquentium* - and Vatinius asks across the river *liceretne civibus ad cives de pace
  legatos mittere, quod etiam fugitivis... praedonibusque licuisset*. Then javelins *undique*, and
  **the only sentence of direct speech Caesar ever gives Labienus**: *nisi Caesaris capite relato pax
  esse nulla potest*. Not a surrender demand - the vocabulary of a proscription.
- `III.48` **bread made of roots**, the shortest Caesar excerpt in the app. *Chara* ground and mixed
  with milk, made *ad similitudinem panis*, and thrown at the enemy when they jeer about the famine.
- `III.53` **Scaeva's shield**. Two thousand enemy dead against twenty - and then *in castello nemo
  fuit omnino militum, quin vulneraretur*, with four centurions of one cohort blinded. Thirty thousand
  spent arrows counted out as *laboris sui periculique testimonium*, and **a hundred and twenty holes
  in one shield**, answered with 200,000 sesterces and promotion from the eighth grade to *primus
  pilus*.
- `III.70` after the defeat at Dyrrachium: ***ita parvae res magnum in utramque partem momentum
  habuerunt***, one of the very few general maxims about war anywhere in the *Commentarii* - and a
  substitute for the explanation the chapter declines to give.
- `III.83` **the winning side dividing the spoils** three days early: three men quarrelling publicly
  over Caesar's priesthood, Afranius prosecuted for `I.72`-`I.76`, and Domitius proposing **three
  voting tablets** to try every senator who stayed neutral - acquittal, a fine, or death.
  *Nec, quibus rationibus superare possent, sed, quemadmodum uti victoria deberent, cogitabant.*
- `III.86` **Pompey's plan, which is the right plan**, reported *ut postea cognitum est*. The flaw is
  not the tactics but the tense: *bello conficiemus*, we shall finish the war, from a man who has just
  said *scio me paene incredibilem rem polliceri*.
- `III.89` **the fourth line.** Eighty cohorts and twenty-two thousand men - 275 to a cohort against a
  paper 480, printed and left for the reader to divide. Then one cohort pulled from each legion,
  hidden behind the right, and told *eius diei victoriam in earum cohortium virtute constare*.
- `III.91` **Crastinus.** *Unum hoc proelium superest; quo confecto et ille suam dignitatem et nos
  nostram libertatem recuperabimus* - the war stated from the ranks, with the general's cause and the
  soldiers' in the same sentence and not pretended to be the same thing. Then *faciam, imperator, ut
  aut vivo mihi aut mortuo gratias agas*.
- `III.92` **the longest piece of pure military theory Caesar ever wrote.** Pompey's reasoning given
  in full and fairly, then rejected on psychological grounds - *quaedam animi incitatio atque alacritas
  naturaliter innata omnibus* - with an argument from ancient custom, and **in the first person**:
  *nobis quidem videtur*, which he almost never uses.
- `III.94` the fourth line delivering, in three clauses with one repeated agent (*ab his... ab isdem...
  ab isdem*) - and then Pompey, given the collapse from inside: he saw the part he trusted most break
  and stopped trusting the rest. The lie at the gate, spoken *clare, ut milites exaudirent*, and then
  ***summae rei diffidens et tamen eventum exspectans***.
- `III.96` **the captured camp**: arbours, silver, floors of fresh turf, ivy over Lentulus' tent - and
  *at hi miserrimo ac patientissimo exercitui Caesaris luxuriam obiciebant*, which is the receipt for
  `III.48`. Then *detractis insignibus imperatoris* and a grain ship.
- `III.99` **the reckoning.** Two hundred men **and thirty centurions**; Crastinus killed *gladio in os
  adversum coniecto*, and Caesar reaching eight chapters back to say ***neque id fuit falsum***. Nine
  eagles taken. And Lucius Domitius Ahenobarbus, released at `I.23` and escaped at `II.22`, killed in
  a subordinate clause on a hillside.
- `III.104` **the murder of Pompey**, with both motives given and neither chosen, the one *sententia*
  in the chapter (*ut plerumque in calamitate ex amicis inimici exsistunt*), and Septimius - the
  centurion from the pirate war whose face is the reason Pompey gets into the boat. *Ibi ab Achilla et
  Septimio interficitur*, in the narrative present, with no adjective.

### Fixed
- **`III.53` ends with no full stop** after *donavit*; emended and declared.
- **`III.94` prints *Pornpeiana*** for *Pompeiana*, an rn-for-m misreading; emended and declared.
- **A dangling cross-reference**: `III.99`'s analysis argued from *De Bello Gallico* VII.51, which is
  not in the bank. Rewritten to give the Gergovia casualty figures inline and anchor on VII.52, which
  is. Found by `check_context.js`.
- **`check_context.js` now folds Latin `Ae-` to `E-`** when matching a name against the commentary, so
  that a chapter glossing Egypt in three paragraphs is not reported for never mentioning *Aegyptum*.

### Notes on the source
- All thirteen are whole chapters, so no citation names its subsections.
- **Four `overrides`**, all straightforward divergences at a section's opening words: `III.19.6`
  (*Qua ex frequentia, Titus Labienus prodit, sed missa oratione* against Perseus' *T. Labienus...
  summissa oratione*), `III.48.1` (*Est autem* / *Est etiam*), `III.89.4` (*Simul his* / *simul iis*)
  and `III.91.1` (*Erat C. Crastinus* / *Erat Crastinus*).
- **`III.96` needed the inline anchor list instead of the cache.** Perseus returns that chapter with
  sections numbered **1, 3 and 4 and no 2**, having merged the standard 96.1 and 96.2 into one div.
  The editions divide at *At hi miserrimo*, so the four boundaries are written out by hand in
  `batch/marks1122.json` - the first time `sections` has been given as an array rather than a cache
  file, and the reason that option exists.

Verification: **290 verbatim, 0 mismatched**; `check_sections.js` **0 to look at**;
`check_context.js` **0 to look at on this release, 1 cleared**; `lint_register.js` **443 checked, 0 to
look at**; `lint_translations.js` **411 checked, 3 to look at**; `lint_markdown.js` **2343 lines, 0
leaking**. Cache-bust: `?v=134` -> `?v=135`.

### Follow-up, same day: the Book III proofreading pass

No new excerpts, no version bump. Bank stays at **443** and `verify.js` at **290 verbatim, 0
mismatched**; version tags untouched. Two hours of the user's reading went into this list.

#### Fixed
- **`III.99`**, both translations: *besides* and *inoltre* sit in the middle of their clause and take
  a comma on each side. **`III.104`**, both translations: *Likewise* and *Allo stesso modo* open their
  sentence and take one after.
- **The acronym `SCU`** had been standing unexplained in the launch-era `I.7` analysis since the app
  began. Written out as the *senatus consultum ultimum*, and *populists* replaced by *popular
  politicians* in the same sentence.
- **Two more ambiguous chapter references**, of the class caught in v1.12.1: `II.25` inside `III.89`
  and a bare `XXII.51` (Livy) inside `III.70`, both of which a reader would take for *Bellum Civile*
  chapters. Both now name their work.

#### Added - notes on all thirteen
- **`III.19`** as an alibi rather than a scene: everything is arranged so that peace looks imminent -
  the truce the men made themselves, the crowd, *omnium animi intenti esse ad pacem videbantur* - and
  then exactly one person chooses to break something. Plus the wider claim: two Roman armies cannot
  get permission to talk when Rome had granted it to slaves and pirates, so **somebody wants the war
  to continue, and the chapter has shown you it is not the soldiers or Caesar**.
- **`III.48`**: the compliment buried in the reporting. It was found *ab eis, qui fuerant vacui ab
  operibus* - by men who happened to be off work detail - who worked out that a wild root could feed
  an army and then made a surplus to throw away as a joke. Caesar never says *virtus* and does not
  need to.
- **`III.53`**: what was being walled in was **Pompey's army, not a city** - Alesia upside down, the
  besieger being the smaller force. And the soldiers were not telling a story, they were presenting a
  claim: *Caesari renumeraverunt*, they counted the arrows out to him. **Endurance is priced, and the
  tariff is published** so every other cohort can read it.
- **`III.70`**: where the judgement of Pompey begins - two failures of nerve at the moment of winning,
  set down without an adjective, with Plutarch's *if they had had a commander who knew how to win*
  behind it. **And a correction worth having**: the famous line about a general who knows how to win
  but not how to use a victory - *vincere scis, victoria uti nescis* - is **Maharbal to Hannibal after
  Cannae, in Livy XXII.51**, and has nothing to do with Pompey. The two get mixed up constantly.
- **`III.83`**: why the silence is the technique. Caesar reports an agenda and never supplies a single
  adjective, because a conclusion the reader reaches himself is one he will defend. The tablets are
  worse than the priesthood - **a system drafted before the battle in which not fighting for Pompey is
  a capital charge** - and the chapter is the charge to which `III.96` is the evidence.
- **`III.86`**: the plan is right and the framing is fatal. He promises not a victory but a miracle,
  *paene sine vulnere* and *prius quam a nobis telum in hostem iaceretur*, having already told his own
  council the thing is *paene incredibilis*. Plus what *ut postea cognitum est* does: the speech
  reaches the reader already knowing how it ended.
- **`III.89`**: seven thousand horsemen massed on one wing cannot mean anything else, so **the
  confidence of `III.86` is what showed Caesar the plan**. And the six cohorts are the final
  examination of the *virtus* this app has tracked from `II.25` onward - courage with a precise job,
  unlike Gergovia.
- **`III.91`**: the closest thing to a proof the work contains. At `I.22` Caesar claimed to be freeing
  himself and the Roman people; here a centurion says it back to him unprompted and splits it the same
  way, *et ille suam dignitatem et nos nostram libertatem*.
- **`III.92`**: Pompey argues from physics, Caesar from *animus* and from *mos maiorum*, and **it is
  thoroughly Roman that the custom beats the mechanics**. Plus a correction of a common overstatement:
  the authorial *we* is everywhere in the *Commentarii* (*demonstravimus*, *nostri*, even
  *reperiebamus* at `III.53`); what is rare is a first-person **judgement**, and *nobis quidem videtur*
  is the clearest one in the work.
- **`III.94`**: the irony is exact because you have read `III.86`. **Confidence deflating in real
  time** - the one guaranteed part fails and he stops trusting forty thousand men who are still
  fighting; nothing is decided when he leaves, and he decides it by leaving. The lie at the gate
  explained (he is not going to the other gates), and the pity of *summae rei diffidens et tamen
  eventum exspectans* set against `III.70`: **at Dyrrachium he failed to recognise a victory, at
  Pharsalus he conceded a defeat that had not happened.**
- **`III.96`**: the two sections where Caesar stops being a general and becomes a moralist - and
  moralises by putting the objects on the table. *Luxuria* as a public danger, not a private failing.
  And section 2 as the answer to `III.48`, forty-eight chapters back.
- **`III.99`**: the subject of the opening verb is Caesar and the Latin never says so. Why the ratio
  is not believable and what steadies it - **thirty centurions, an eighth of the middle command**. And
  Domitius' death as the cruellest irony in the book: sixteen chapters spent arranging a world that
  depended on winning the battle he was too busy to think about.
- **`III.104`**: where the irony stops and pity takes over, because nothing about this is his own
  fault. **And Caesar did not take it well**, though the *Bellum Civile* gives the moment four words -
  *Alexandriae de Pompei morte cognoscit* - with no reaction at all; the head, the ring and the
  weeping are Plutarch and Dio, and what is in Caesar's own text is that he stayed and had Pothinus
  executed.

#### Added - the join, at both ends
The *Bellum Civile* stops at III.112 on ***Haec initia belli Alexandrini fuerunt***; the *Bellum
Alexandrinum* opens ***Bello Alexandrino conflato***. **One work ends on the phrase the next begins
from.** Noted at `III.104`, and matched by a note in `(Bellum Alexandrinum 1)` explaining that its
famously abrupt opening is abrupt because it is a seam and not a beginning.

#### Also
`check_context.js` gained two fixes it needed to stop misreading citations: **a reference to an author
the bank does not carry is a citation, not a broken pointer** (so `Livy XXII.51` is no longer read as
a *Bellum Civile* chapter), and the work-name pattern now tolerates a backtick between the title and
the numeral.

Verification: **290 verbatim, 0 mismatched**; `check_sections.js` **0 to look at**;
`check_context.js` **0 to look at on this release**; `lint_register.js` **443 checked, 0 to look at**;
`lint_translations.js` **411 checked, 3 to look at**; `lint_markdown.js` **2343 lines, 0 leaking**.
Cache-bust: `?v=135` -> `?v=136`.

## [1.12.1] - 2026-09-05

**BOOK II OF THE BELLUM CIVILE, WHICH CLOSES IT.** Six excerpts; bank **424 -> 430**; `verify.js`
**271 -> 277 verbatim, 0 mismatched**. Caesar goes **51 -> 57**, `bc-ii` is at **6**, and what remains
of the campaign is **BC III (13)** and **Hirtius (42)**. Three from the siege of Massilia and three
from Curio in Africa, which is where Book II ends and where Caesar's policy of sparing Roman soldiers
gets its bill.

### Added
- `II.10` **the *musculus***, a sixty-foot covered gallery, given as a specification in three defensive
  layers - bricks and clay against fire, hides against the water that would dissolve the clay, quilts
  against the fire and stones meant to destroy the hides. Trade vocabulary throughout (*capreoli*,
  *tigna*, *regulae*, *centones*), and `machinatione navali`, a seaport's answer to a land problem.
  **The name is army slang** - *musculus* is a little mouse - printed without comment exactly as
  *cippi*, *lilia* and *stimuli* are at *De Bello Gallico* VII.73.
- `II.14` **the truce broken**. Five conditions stacked before the main verb, then *erumpunt*; the
  wind carries it and *agger, plutei, testudo, turris, tormenta* catch at the same instant.
  ***Ita multorum mensium labor hostium perfidia et vi tempestatis puncto temporis interiit.*** And
  then sections 5 and 6, which are why the chapter is worth reading twice: they try it again the next
  day, in the same wind, and fail completely.
- `II.22` **the surrender**, in one enormous sentence of ablatives before the main verb arrives -
  starving on *panico vetere atque hordeo corrupto*, the emergency store laid up *antiquitus*. Plus
  **Domitius escaping for the third time** in this app's Caesar, three ships out in a storm and only
  his own gets away. And *magis eos pro nomine et vetustate, quam pro meritis in se civitatis
  conservans*, which sounds like mercy and is an accounting entry.
- `II.28` **the army says nothing.** Sextus Quintilius Varus - *quem fuisse Corfinii supra
  demonstratum est*, one of the fifty men released at `I.23`, named there - rides along a battle line
  made of the Corfinium legions, *adeo ut paucis mutatis centurionibus eidem ordines manipulique
  constarent*, and asks his own former regiment which of its two oaths counts. **The answer is
  *nullam in partem... fit significatio*.** Not a sign either way.
- `II.38` **the false report**, and the four causes. Caesar puts the truth in a subordinate clause
  immediately (*sed rex omnibus copiis insequebatur*) so the reader knows for four chapters what
  Curio does not, and then explains the mistake in four nouns that are all virtues: *adulescentia,
  magnitudo animi, superioris temporis proventus, fiducia rei bene gerendae*. **Nowhere else does he
  diagnose a defeat this directly**, and it is his own man.
- `II.42` **the death of Curio**. *Partim integri procumbunt* - some sink down unwounded. Then
  ***numquam se amisso exercitu, quem a Caesare fidei commissum acceperit, in eius conspectum
  reversurum***, in the vocabulary of property held on trust, and *atque ita proelians interficitur*.
  The last line is four words: *milites ad unum omnes interficiuntur*.

### Fixed
- **The chooser called the work *De Bello Civile*.** *Civilis* is a third-declension adjective, so the
  ablative is *civili* agreeing with *bello*. The user caught it; corrected in both languages.
- **`II.10` prints *diluere posset Coria autem***, running two sentences together with no stop.
  Emended and declared.
- **Three chapter references inside Civil War analyses had no work name** - `VII.73`, and `V.37`
  twice - so they read as *Bellum Civile* chapters when they mean the Gallic War. Found by the new
  context check, which resolves an unqualified numeral against the fragment's own work exactly as a
  reader would. All three now name the work.

### Notes on the source
- All six are whole chapters, so no citation names its subsections.
- **Only two `overrides` this time**, against seven for Book I, and neither is a variant reading:
  `II.10.4`, where **Perseus itself has a typo** (*lad extremum* for *ad extremum*), and `II.28.2`,
  where Perseus spells *nanctus* for the source's *nactus*.

Verification: **277 verbatim, 0 mismatched**; `check_sections.js` **60 checked, 0 to look at**;
`check_context.js` **0 to look at on this release**; `lint_register.js` **430 checked, 0 to look at**;
`lint_translations.js` **398 checked, 3 to look at**; `lint_markdown.js` **2278 lines, 0 leaking**.
Cache-bust: `?v=132` -> `?v=133`.

### Follow-up, same day: the Book II proofreading pass

No new excerpts, no version bump. Bank stays at **430** and `verify.js` at **277 verbatim, 0
mismatched**; version tags untouched.

#### Fixed
- **`II.14`, English: *the enemy* took plural verbs.** It is defensible as a collective and it read as
  an error, and it made section 3 ambiguous - *they are stopped from pursuing them* left the reader to
  work out which side each pronoun meant. Singular throughout now, section 3 names our men as the ones
  being stopped, and *at their leisure* becomes *unhindered*. The Italian has plural *i nemici* and is
  untouched.

#### Added - context
- **`II.28`: what the first oath actually was.** The men swore the *sacramentum* to Domitius as their
  commander and to Quintilius Varus as his quaestor when Domitius levied them around Corfinium in
  February; it was cancelled at `I.23` in one clause, *milites Domitianos sacramentum apud se dicere
  iubet*. **Two oaths to two sides in six months** is the whole of what Quintilius is asking about.
- **`II.28`: there are two men called Varus in the first sentence.** *Publius Attius Varus* commands
  the Pompeian army; *Sextus Quintilius Varus* is the officer riding out of it. Unrelated, and the
  Latin gives no help at all. And the second is on Pompey's side by choice - captured at Corfinium,
  released, and back in arms, which is the Domitius pattern again.

#### Added - notes
- **`II.10`**: the second face of Roman engineering, after Alesia - a sixty-foot gallery, a brick
  tower and a ramp, designed and built to cross one stretch of ground once and then be abandoned.
  **And the difference from Alesia is what happened next.** The Alesia works survived because the site
  became farmland; Massilia is Marseille, continuously built over for two thousand six hundred years,
  and **nothing of this survives at all**. The chapter is the only reason anyone knows what a
  *musculus* was.
- **`II.14`**: the humiliation is in the book on purpose. Caesar reports his own army asleep at its
  post because two sentences later the Massiliots try the identical trick again, in the same wind,
  *maiore cum fiducia*, and are slaughtered for it. One paragraph of candour buys an enemy's failure
  of judgement. **And it is judgement, not vigilance** - the Romans were slack during a truce they had
  granted at the enemy's request; expecting the same side to fall for it twice running is a different
  order of mistake.
- **`II.22`**: three. **Caesar writes like Cicero exactly once** - section 1 is a single suspended
  period with the main verb held to the end, in an author whose whole manner is short and forward
  moving, because exhaustion cannot be listed. **The grain store is a scandal, not a pathos** - laid
  up *antiquitus* against a siege and then, apparently, never checked, so that the food meant to save
  the city is part of the plague in the same sentence. And **the mercy may be the most destructive in
  the work**: the population lived, the state did not, and four centuries of independent Greek
  Massalia ended without a massacre in a sentence about reputation.
- **`II.28`**: why silence and not a shout - two oaths pulling against each other, shame that one is
  already broken, and the practical fear that **an army does not learn its own mind out loud**, since
  declaring yourself in the ranks declares you to the man beside you. Plus a note on `II.31`-`II.33`,
  where Curio sees exactly this and answers it, telling his officers that an army's troubles should be
  hidden as one hides wounds of the body and then telling the men that Caesar ***vestrae fidei
  commisit*** Sicily and Africa - **the same phrase Curio himself dies on at `II.42`**.
- **`II.38`**: how this differs from Gergovia, since the two look alike and are opposites. At *De
  Bello Gallico* VII.52 the fault is one virtue in excess and Caesar names it as a fault. Here there
  is no excess and no fault named: four ordinary good qualities in reasonable measure add up to a man
  believing what he wanted to be true. **Nothing had to go wrong for this to happen.**
- **`II.42`**: the refusal read as the answer to the mistake - the man offered the horse is the man
  whose error put the army there, and Caesar places the refusal immediately after the disaster and in
  the vocabulary of a debt. Plus the point the whole book has been building to: **these are the
  Corfinium legions**, the founding case of the clemency policy, and one false report from a deserter
  killed every one of them. Nothing an enemy did to Caesar in 49 BC cost him anything comparable.

#### Also
`tools/check_context.js` flagged the three chapters the `II.28` note walks through, which is correct
behaviour - they are summarised inline rather than pointed at, so they are cleared, **with the
condition recorded in the file: if `II.31`, `II.32` or `II.33` is ever added as an excerpt, shrink
that note and remove the matching lines.**

Verification: **277 verbatim, 0 mismatched**; `check_sections.js` **0 to look at**;
`check_context.js` **0 to look at on this release, 3 cleared**; `lint_register.js` **430 checked, 0 to
look at**; `lint_translations.js` **398 checked, 3 to look at**; `lint_markdown.js` **2278 lines, 0
leaking**. Cache-bust: `?v=133` -> `?v=134`.

## [1.12.0] - 2026-09-04

**THE CIVIL WAR BEGINS.** Ten excerpts from Book I of the *Bellum Civile*, joining the launch-era
I.7; bank **414 -> 424**; `verify.js` **261 -> 271 verbatim, 0 mismatched**. Caesar goes **41 -> 51**
and `bc-i` is at **11**. What remains of the campaign: Book II (6), Book III (13), then Hirtius (42).

### Added
- `I.4` **the motives**, one clause each: Cato *veteres inimicitiae* and *dolor repulsae*, Lentulus
  *aeris alieni magnitudo* and the boast of being a second Sulla, Scipio ambition plus *iudiciorum
  metus*, and Pompey *quod neminem dignitate secum exaequari volebat* - an accusation of vanity, not
  of tyranny. Not one of the four is given a political principle.
- `I.5` **the *senatus consultum ultimum***, quoted in full and dated to the day (*a.d. VII Id.
  Ian.*), with Caesar's own definition of when it is legitimate - *nisi paene in ipso urbis incendio*
  - and Sulla as the measure of how far the tribunate had already been stripped.
- `I.9` the peace terms, five jussive subjunctives in a row, and **the crux**. The Latin Library
  prints *Sibi semper primam rei publicae fuisse dignitatem vitaque potiorem*; most editors, and
  Perseus, print it **without** *rei publicae*. Two words decide whether the most quoted sentence in
  the work is about the republic's standing or his own. The analysis lays both out and shows why the
  surrounding clauses favour the short reading.
- `I.22` Lentulus Spinther begging at the fourth watch, and ***Cuius orationem Caesar interpellat*** -
  the war aims in three purpose clauses, ending on *in libertatem vindicaret*, the legal formula for
  asserting that someone held as a slave is free.
- `I.23` **Corfinium: the clemency**. Fifty officers protected from his own soldiers, told off briefly
  for ingratitude, and released; then the six million sesterces handed back *ne continentior in vita
  hominum quam in pecunia fuisse videatur*, with the admission that everyone knew the money was
  public. Domitius went straight to Massilia and fought him again.
- `I.28` **Pompey leaves Italy**, and Caesar reports the worst strategic reverse of the campaign in
  four words in the middle of a section. The people of Brundisium signal from the rooftops and then
  warn his men off the hidden ditches.
- `I.33` **the chapter that does not mention the treasury**. Nothing in it is false and it is
  unusable as evidence: *infectis eis, quae agere destinaverat, ab urbe proficiscitur*.
- `I.72` **the doctrine**: *se sine pugna et sine vulnere suorum rem conficere posse*, three
  ascending rhetorical questions, *misericordia civium*, and the maxim *non minus esse imperatoris
  consilio superare quam gladio*. Plus the sentence he did not have to print - his own soldiers
  saying openly they would not fight even if he ordered it.
- `I.74` **one camp made out of two**. Thanks, then a question about whether Caesar can be trusted,
  then the regret that they had crossed weapons *cum hominibus necessariis et consanguineis*; then an
  army electing its own peace envoys. And Caesar collecting, in his own words, *magnum fructum suae
  pristinae lenitatis*.
- `I.76` **Petreius ends it in an afternoon**: an oath sworn *centuriatim*, and Caesar's men produced
  and killed *palam in praetorio* - except *plerosque ei, qui receperant, celant noctuque per vallum
  emittunt*, which Caesar had every reason to leave out.

### Fixed
- **The Italian chooser heading.** `select.heading` in Italian read *Scegli una commedia di X* for
  every author, because when it was written the only authors with a chooser were Plautus, Caecilius
  and Terence. English has had a neutral default since Varro; Italian never got one, so Caesar's
  chooser offered a comedy by Julius Caesar. The generic is now *Scegli un testo di X*, and **all ten
  authors with more than one work carry an explicit heading in both languages** - the three comic
  poets keep the noun they always had, now written down rather than inherited.
- **`I.23` prints *Frentranorum***, which is not a word; the people east of the Marrucini are the
  *Frentani*. Emended and declared.
- **`tools/check_sections.js` was counting `a.d.` as a sentence end.** BC I.5 was flagged on its
  first run for the `d.` of *a.d. VII Id. Ian.* The abbreviation guard now also skips a single letter
  of either case and one preceded by a dot, which is what a Roman date is made of.

### Notes on the source
- All ten are whole chapters, so no citation names its subsections.
- **`mark_sections.js` needed seven `overrides`**, the most any batch has taken, because the Latin
  Library and Perseus differ more in the *Bellum Civile* than in the *Bellum Gallicum*: `I.9.2` (the
  crux itself), `I.9.4` *delectus*/*dilectus*, `I.22.3` an extra *agit*, `I.23.4` `HS |LX|` against
  `HS lx`, `I.74.2` and `I.74.6` extra words and *Afranii*/*Afrani* - and `I.23.2`, which is a real
  variant: **the app's text says *Erant quinquaginta*, fifty; most editions say *erant quinque
  senatorii ordinis*, five of the senatorial order**, and exactly five senators are then named. Both
  are recorded in the analysis.
- `I.23` carries `[queritur]` in square brackets, an editor's mark meaning the word is supplied by
  conjecture. Kept verbatim and explained, as is `HS |LX|` - sixty times a hundred thousand.

Verification: **271 verbatim, 0 mismatched**; `check_sections.js` **54 checked, 0 to look at, 13
cleared**; `lint_translations.js` **392 checked, 3 to look at** (the same known-good three);
`lint_markdown.js` **2248 lines, 0 leaking**. Cache-bust: `?v=130` -> `?v=131`.

### Follow-up, same day: the Book I proofreading pass

No new excerpts, no version bump. Bank stays at **424** and `verify.js` at **271 verbatim, 0
mismatched**; version tags untouched.

#### Fixed - one wrong quotation, mine
- **`I.9`'s analysis cited `I.22` as *ut se... in suam dignitatem restitueret*** - Caesar left his
  province to restore **himself** to his standing. The Latin is *ut tribunos plebis ... in suam
  dignitatem restitueret*: the standing is the **tribunes'**, and *suam* cannot refer to Caesar
  without making the clause nonsense. The ellipsis had spliced the *se* of the first purpose clause
  into the second and reversed its subject. The argument survives on the two clauses that do say it -
  *uti se a contumeliis inimicorum defenderet* and *se et populum Romanum ... in libertatem
  vindicaret* - and is rewritten to use those.

#### Fixed - register
- **`I.5`**: *Recourse is had to that extreme and final decree* -> *And so it comes down to*. The
  chapter runs on impersonal passives and the analysis makes a point of it, so the replacement had to
  stay agentless; *comes down to* also keeps the *de-* of *decurritur*, which the next clause repeats
  in *descensum est*.
- **`I.23`**: *when it grew light* -> *when day came* (*ubi luxit*). Also, in the Italian, *Sesto
  Quintilio Varo questore* -> *Varo **il** questore*.
- **`I.28`**: *ladders to be got ready* -> *to be prepared*.

#### Added - the context every one of these chapters was assuming
Each of the eleven now opens with a **Where we are**, and several carry a further note. The batch
needed this more than any before it: Book I is a legal brief before it is a narrative, and it argues
from institutions a Roman knew and a Liceo reader does not.
- **`I.4`** and **`I.5`**: what the quarrel of January 49 was actually about - not Gaul but the gap
  between the command ending and the consulship starting, in which Caesar could be prosecuted - the
  law of the ten tribunes, the two legions taken on the Parthian pretext, and the deaths of Julia and
  Crassus. Lentulus Crus named as the presiding consul, and the silenced tribunes named as **Mark
  Antony and Quintus Cassius Longinus**.
- **`I.7`**, whose launch-era analysis had flagged the gap without filling it: **Tiberius Gracchus,
  Gaius Gracchus and Saturninus**, who they were and how each died, so that Caesar's precedent
  argument can be followed. Plus the reading the whole speech is built on - the pieces taken together
  amount to one man being destroyed by legal means - and the Sulla move on the tribunician veto.
- **`I.22`** and **`I.23`**: why Caesar was at Corfinium, who **Domitius Ahenobarbus** was (consul 54,
  and the man the senate had already appointed to replace Caesar in Gaul), who **Lentulus Spinther**
  was and that he had already lost Asculum, and what *suae vitae durius consulere* means - Domitius
  had asked his doctor for poison and drunk what he was given, which Caesar does not report and
  points at.
- **`I.28`**, **`I.72`**, **`I.74`**, **`I.76`**: Brundisium and what Pompey had built at `I.27`; the
  Ilerda campaign, **Afranius** (consul 60) and **Petreius** (the general who destroyed Catiline at
  Pistoria), the floods that nearly finished Caesar, and the block on the Ebro that decided it;
  Sulpicius identified as a Caesarian legate; and `I.75`, which `I.76` begins from, given in full.
- **`I.33`**: why Pompey's *eodem se habiturum loco* is so damaging - the man defending the
  constitution has abolished the possibility of obeying it - with **`Ad Atticum` VII.11**, already in
  the app, as the corroboration from someone caught in exactly that vice.

#### Added - notes
Petreius given the reading he deserves at **`I.76`**: not a villain but a professional watching his
army negotiate away Spain and seven legions behind his back, doing the only things left to him - and
printed as a villain anyway, because the book is political self-defence and never stops being one.
Also the Catiline-and-Sulla design of `I.4`, the brief-not-narrative reading of `I.5`, Caesar joining
his own dots in `I.9`, the *popularis* / *optimates* framing at `I.22` with the warning that neither
was a party, `I.28` as `I.22` demonstrated rather than asserted, `I.33` as the same evidence-filtering
as *De Bello Gallico* VII.52, and `I.74` as the argument of `I.72` proved by the men it was about.

#### Added - two new checks, both asked for
- **`tools/check_context.js`** (step 7). Three passes: a **dangling cross-reference** (an analysis
  arguing from `I.75` when `I.75` is not in the bank), an **unglossed name** (a proper name in the
  Latin that the fragment's own commentary never mentions, in either language), and **no date at all**
  for an author who narrates datable events. Distinguishing a name from a capitalised sentence-opener
  is done by asking the bank rather than guessing: a word is a name if it appears capitalised
  mid-sentence somewhere and **never appears in lower case anywhere**, which separates *Domitius*
  from *Itaque* and *Milites* at a stroke. It found everything the user found and four things they
  did not - Afranius unglossed at `I.72`, Sulpicius at `I.74`, Lentulus at `I.5` and `I.23`.
- **`tools/lint_register.js`** (step 8). A word list of over-formal English and Italian with plainer
  equivalents, run against the two translation fields. It catches all three phrases the user flagged.
  **Two rules were tried and removed and the reasons are in the file**: `codesto` is not archaic, it
  is the second-person demonstrative and the right word for Latin *iste* - every hit was Cicero
  addressing Verres, Piso or Antony - and `inquire into` is ordinary English.

#### Also
- The `bc-i` block's typographic apostrophes are normalised to the straight ones the rest of the bank
  uses. **The bank as a whole is still mixed** (390 typographic remain elsewhere, against about 6,700
  straight); that is pre-existing and is left alone pending a decision.

Verification: **271 verbatim, 0 mismatched**; `check_sections.js` **54 checked, 0 to look at**;
`check_context.js` **0 to look at on this release, 3 cleared** (194 remain across the rest of the
bank, which predates the check); `lint_register.js` **424 checked, 0 to look at**;
`lint_translations.js` **392 checked, 3 to look at**; `lint_markdown.js` **2248 lines, 0 leaking**.
Cache-bust: `?v=131` -> `?v=132`.

## [1.11.5] - 2026-09-03

**BOOK VII, AND THE GALLIC WAR IS FINISHED.** Nine excerpts; bank **405 -> 414**; `verify.js`
**252 -> 261 verbatim, 0 mismatched**, a rise of exactly nine. Caesar is at **41** - **all seven books
of the Bellum Gallicum closed at their allocated 40**, plus the one Civil War fragment that has been
there since launch. The Gallic War half of the campaign is complete.

### Added
- `VII.3` the massacre at Cenabum and the shouting relay - **a hundred and sixty Roman miles between
  sunrise and the end of the first watch**, about 20 km/h by voice alone. Read against IV.5, where
  the same national habit was evidence that Gaul could not govern itself.
- `VII.4` **Vercingetorix**, the only extended portrait of an enemy commander in the work: a father
  killed by his own state for aiming at kingship, an expulsion, an army of *egentes ac perditi*, a
  return, a crown - and *summae diligentiae summam imperi severitatem addit*, fire and torture for a
  serious offence, an ear or an eye for a lesser one.
- `VII.14` the scorched-earth council, **the best strategic thinking anyone does in the seven books**,
  and it belongs to the enemy. Five gerundives carry it, including *incendi oportere* twice.
- `VII.15` more than twenty towns burned in a day, and the Bituriges *procumbunt ad pedes* to save
  Avaricum. *Datur petentibus venia dissuadente primo Vercingetorige, post concedente* - the one
  argument he loses, in two ablative absolutes.
- `VII.28` the storming of Avaricum. ***Nec fuit quisquam, qui praedae studeret*** - an army that
  forgets to loot - then 40,000 to 800, and a last section in which **Vercingetorix**, not Caesar,
  quietly manages the survivors in the dark.
- `VII.52` the assembly after Gergovia, the one battle Caesar clearly lost: *quanto opere... tanto
  opere*, praise first so the rebuke lands, and the plan never mentioned.
- `VII.73` the Alesia traps, and the reason they exist - *quo minore numero militum munitiones
  defendi possent*. **Caesar records the soldiers' nicknames**: *cippi*, *lilia*, *stimuli*.
- `VII.77.12-16` **Critognatus** - the only enemy speech quoted in direct discourse in the whole work,
  flagged by Caesar himself *propter eius singularem et nefariam crudelitatem*. Cannibalism proposed
  in section 12; the sharpest indictment of Roman imperialism in Latin prose in sections 14 to 16.
- `VII.89` the surrender, in four clauses and two agentless passives: *Vercingetorix deditur, arma
  proiciuntur*. Then *capita singula*, one prisoner per soldier.

### Fixed
- **`VII.52.2`: the Latin Library prints *Euit quid iniquitas loci posset***, which is not a word -
  the head of the verb has dropped out. Emended to *Exposuit* and recorded on the fragment.
- **`VII.3.1` and `VII.28.2` print *Vbi***, the ancient capital V for U. The app prints *Ubi*, as it
  prints *Uxores* at V.14 since the v1.11.4 follow-up, and both are recorded as declared emendations
  so `verify.js` still checks against the source spelling.

### Notes on the source
- **`VII.77` is the only excerpt in the batch that is not a whole chapter**, so its citation names its
  sections. It begins in the middle of the speech, and therefore ends on a closing quotation mark
  whose partner is nine sections earlier; the analysis says so.
- **`tools/mark_sections.js` needed three `overrides`.** Two are the *Vbi*/*Ubi* respellings, since
  the anchor must match the app's text and not the edition's. The third is different in kind and
  worth remembering: **Perseus divides *Qua re* at VII.73.2 where the Latin Library writes *Quare***,
  and the matcher works on whole words, so a word-division difference defeats it exactly as a variant
  reading would.

Verification: **261 verbatim, 0 mismatched**; `lint_translations.js` **382 checked, 3 to look at**
(the same known-good three); `lint_markdown.js` **2198 lines, 0 leaking**. All 44 Caesar/Hirtius
fragments machine-checked to carry the same chapter markers and the same subsection numbers, in
order, across Latin, English and Italian. Cache-bust: `?v=128` -> `?v=129`.

### Follow-up, same day: the Book VII proofreading pass

No new excerpts, no version bump. Bank stays at **414** and `verify.js` at **261 verbatim, 0
mismatched**; version tags untouched.

#### Fixed - the subsection boundaries in the translations
The user proofread the batch and found that **four of the nine excerpts divided their translations
differently from the Latin**. In each case the Latin closed a section after two sentences and both
translations closed it after one, so every section from there to the end of the excerpt was a period
out of step. The markers were in the right order and carried the right numbers throughout, which is
why the alignment check that already existed saw nothing.

- **`VII.4`** - the shift starts at section 2 and compounds all the way to 10.
- **`VII.14`** - sections 2 to 7.
- **`VII.73`** - sections 2 to 8.
- **`VII.89`**, the worst of the four: the Latin runs one period across the 1/2 boundary
  (*...necessitatium, | sed communis libertatis causa demonstrat...*) and the translations closed
  section 1 on it, leaving *Mittuntur de his rebus ad Caesarem legati* alone as section 2. Both
  translations are resplit at the point the Latin divides; the other three needed no rewording at
  all, only the markers moved.

**Sweeping the rest of the bank for the same fault found two more, both older.** `V.27` had the
second sentence of section 4 in section 5, and `V.48` had the last sentence of section 1 in section
2. Neither had ever been read for this.

#### Added - `tools/check_sections.js`
The standing check the user asked for, and it is now step 6 of the pipeline. It compares each
translated section against its Latin on two counts: **how it ends** (on a full stop, or mid-period on
a comma, semicolon or colon) and **how many sentences it holds**. Between them the two tests caught
all four of the reported faults and both of the older ones. Latin abbreviations are subtracted before
counting, because `ab X. legionis` and `C. Valerius` are spelled out in translation and were flagging
II.25 and I.53 for nothing.

Thirteen fragments still flag, and all thirteen were read: every one is a punctuation choice, the
Latin closing a section on a semicolon where the translation uses a full stop. They are recorded in
the script's `CLEARED` map **with the exact set of flags each produced**, so a run is silent now, and
an edit that changes a cleared fragment's shape puts it back on the report instead of leaving it
hidden.

#### Added - notes in the analysis of all nine
- **`VII.3`**: the Cenabum massacre as the receipt. Caesar names the murdered knight and his public
  commission because twenty-five chapters later the sack of Avaricum is justified by exactly this
  chapter - *Cenabi caede et labore operis incitati*.
- **`VII.4`**: **Vercingetorix as Catiline if Catiline had won** - the same vocabulary (*egentes ac
  perditi*), the same sequence, and a rise from expulsion to kingship in a single season where Sulla
  needed a civil war and Caesar would need ten years. Plus what the *brevitas* is doing: eight peoples
  in eight words in section 6, sixteen main verbs in the chapter, one action per clause, so that the
  unification of Gaul reads as effortless - which makes the man far better to have beaten.
- **`VII.14`**: the scorched-earth plan is **Roman thinking** - Fabius against Hannibal - and Caesar's
  answer to it is not a battle but twenty-five kilometres of engineering, which is why VII.73 exists.
  Also that Vercingetorix is the only person in the seven books to get a full portrait *and* a speech.
- **`VII.15`**: why giving way is understandable as well as ironic. He is a war leader by consent,
  months old in the job, and has just talked the coalition into burning twenty of its own towns.
- **`VII.28`**: the last section read as the answer to VII.15 - the same *misericordia vulgi*, handled
  the other way, at night. The only visible learning curve any character in the work is given.
- **`VII.52`**: named as procedure. The loss is never denied; the **cause** is redistributed - onto
  the troops here, Sabinus at V.37, the tide at IV.29 - and the evidence that would point elsewhere is
  never entered. And the cost of it: to make the defeat theirs he has to argue against *virtus*.
- **`VII.73`**: **the two faces of Roman engineering** - the aqueduct, cut slowly to last centuries,
  against twenty-five kilometres of ditch and trap thrown up in a month for one siege and then walked
  away from; and the joke that the disposable one survived too, in the ground at Alise-Sainte-Reine.
  What the traps did at the battle. And that *cippus*, *lilium* and *stimulus* have their military
  senses only because he wrote them down - the same service the digressions of VI.11-28 perform for
  Gaul and Germany, except that here the people being recorded are his own.
- **`VII.77`**: cannibalism as the second half of the argument VI.16 began, made worse by Critognatus
  himself calling the precedent *pulcherrimum* and *libertatis causa*. And **the Tacitus comparison**:
  Calgacus gets *ubi solitudinem faciunt, pacem appellant* in the *Agricola* with no frame around it
  and no refutation, because by then a Roman can make the charge against Rome. Caesar cannot, so the
  case has to be spoken by somebody the reader has been told is a monster.
- **`VII.89`**: **the ring closes on VII.28**. There nobody thought about plunder and forty thousand
  people were killed; here the plunder is counted and handed out, and it is the people who were not
  killed. Plus a rundown of chapter 90, which ends the book: the Aedui taken back, the legions into
  winter quarters, Quintus Cicero back at a grain post, and *captivorum circiter viginti milia Aeduis
  Arvernisque reddit* - the very prisoners held out of the distribution in section 5, spent as
  intended. Then a thanksgiving of twenty days in Rome, from a Senate that would vote to take his army
  away within three years.

#### Fixed - two small things the user asked for
- **`VII.15` into the historic present in English.** The chapter is written in it (*incenduntur*,
  *fit*, *conspiciuntur*, *deliberatur*, *procumbunt*, *dicunt*, *datur*, *deliguntur*) and the
  Italian already read that way. The genuine imperfects of section 2 stay past, as in the Latin.
- **`VII.77` now opens with a quotation mark.** The excerpt starts nine sections into the speech, so
  the source prints none at this point; it is supplied and **declared as an emendation**, and the note
  on the text is rewritten to say so instead of explaining an unpartnered closing mark.

#### Also
`tools/README.md` now lists `check_sections.js`, `lint_markdown.js`, `mark_sections.js` and the two
section fetchers, none of which had ever been added to the table, and the five-minute pipeline runs
to seven steps.

Verification: **261 verbatim, 0 mismatched**; `check_sections.js` **44 checked, 0 to look at, 13
cleared**; `lint_translations.js` **382 checked, 3 to look at**; `lint_markdown.js` **2198 lines, 0
leaking**. Cache-bust: `?v=129` -> `?v=130`.

## [1.11.4] - 2026-09-03

**THE THIRD DE BELLO GALLICO BATCH: Book V (7) and the last two of Book VI.** Bank **396 -> 405**;
`verify.js` **243 -> 252 verbatim, 0 mismatched**, a rise of exactly nine. Caesar is at **32**.
**Book VI closes at its allocated 6**, and only **Book VII (9)** is left to finish the Gallic War at 40.

### Added
- **De Bello Gallico V - 7, the bad year.** `V.7` Dumnorix killed shouting *liberum se liberaeque esse
  civitatis*, the only time a Gaul is allowed to state the case against Rome; `V.14` the British
  ethnography, woad and shared wives; `V.27` Ambiorix's speech, **eleven sections of unbroken *oratio
  obliqua*** and the hardest continuous Latin in the campaign so far; `V.30` the quarrel between
  Sabinus and Cotta, with the clause that convicts the speaker - *et id clariore voce, ut magna pars
  militum exaudiret*; `V.37` the destruction of fifteen cohorts, Sabinus killed under a truce that
  Ambiorix spins out *consulto*, Cotta *pugnans interficitur*, and Petrosidius throwing the eagle back
  inside the rampart; `V.44` **Pullo and Vorenus**, told in twenty clauses of historic present;
  `V.48` the letter in Greek characters tied to a javelin.
- **De Bello Gallico VI - the last 2, closing the book.** `VI.11` the factions in every state and
  almost every household, whose last sentence explains how the country was taken; `VI.28` the aurochs,
  **the only chapter in seven books with no Roman in it**.

### Changed
- **The two launch-era druid excerpts get the historical layer the newer entries have.** `VI.13` and
  `VI.14` had two paragraphs each, both purely grammatical. Four more paragraphs between them now
  cover: that these two chapters are very nearly the whole ancient record of the druids; that Caesar's
  Gaul has a priesthood, a knightly order and a commons and therefore reproduces the Roman
  constitution, which a reader should hold lightly; the tension between the pan-Gallic assembly of the
  Carnutes and the divided Gaul of VI.11; the refusal to write as the reason no druidic literature
  exists; the Vedic parallel for a twenty-year oral curriculum; why *volunt persuadere* does not quite
  license the usual Pythagoras comparison; and **Diviciacus the Aeduan, Caesar's closest Gallic ally,
  who was a druid** - attested not by Caesar but by Cicero at *De Divinatione* I.90, which is already
  in this app. **Version tags stay at `1.0.0`**: `version` means first-added, never last-edited.

### Changed - tooling
- **`tools/mark_sections.js` takes `overrides`**, a map from section number to a replacement anchor.
  It is for the one case the shortest-prefix rule cannot rescue: the numbered edition and the Latin
  Library differ on a section's *first* words, so even a three-word anchor matches nothing. `V.7.3` is
  the example - Perseus opens it *quod Carus ventus*, the Latin Library *quod Corus ventus*, both real
  spellings of the north-west wind. The override supplies the source's own wording and the boundary
  still comes from the edition; **no text is emended for a variant that is not an error**.

### Fixed
- **`(De Bello Gallico V.27)`: the Latin Library prints *apud in servitute*, dropping a word.**
  Emended to *apud se in servitute* and recorded on the fragment.
- **`(De Bello Gallico VI.11)`: the Latin Library prints *contra potentio rem*,** splitting a word
  across a space. Emended to *contra potentiorem* and recorded.

### Notes on the source
- **`(De Bello Gallico V.44)` prints a space after the opening quotation mark and before the question
  mark** (*" Vorene? ... exspectas ?*). Reconciled with a `fix`, which `normalise()` already cancels;
  no word is changed.
- **`(De Bello Gallico V.14)` prints *Vxores* with a capital V.** That is not an error but the ancient
  convention - the Roman alphabet had no letter U - so it stays verbatim and is explained in the
  analysis.

Verification: **252 verbatim, 0 mismatched**; `lint_translations.js` **373 checked, 3 to look at**
(the same known-good three); `lint_markdown.js` **2153 lines, 0 leaking**. All 35 Caesar/Hirtius
fragments machine-checked to carry the same chapter markers and the same subsection numbers, in
order, across Latin, English and Italian. Cache-bust: `?v=125` -> `?v=126`.

### Follow-up, same day: the proofreading pass

No new excerpts, no version bump. Bank stays at **405** and `verify.js` at **252 verbatim, 0
mismatched**; version tags untouched.

#### Added - context the chapters assume you have
- **`V.7`, who Dumnorix was and why he ran.** An Aeduan - Rome's oldest allies in Gaul, *fratres
  consanguineique populi Romani* - the richest man in the state, brother of Diviciacus, and already
  caught helping the Helvetii in Book I and forgiven at his brother's request. He did not leave at
  random: Caesar was shipping the leading men of Gaul to Britain so that no rising could be organised
  in his absence, and Dumnorix spent weeks pleading religious duty and fear of the sea, then told the
  other chiefs Caesar meant to kill them all overseas, and finally bolted while everyone was
  embarking. **He was a hostage refusing to be one.**
- **`V.27`, who Ambiorix was.** Joint king of the Eburones with Catuvolcus, a client who owed Caesar
  relief from tribute and the return of his own son and nephew - which is why the speech must open
  with gratitude before it can do anything else. Also the most successful enemy Caesar ever had: he
  destroyed fifteen cohorts, was never caught, and crossed the Rhine with four horsemen.
  **And an identification: the Cicero of section 9 is *Quintus*, the orator's younger brother**, and
  the man besieged at V.48.
- **`V.30`, what was actually being argued.** The council is deciding whether to believe Ambiorix, and
  Sabinus's entire evidence is the speech at V.27 - no scout, no prisoner, no second source, no word
  from another camp.
- **`V.37`, three notes.** The **irony**: the man who made the loud speech about accountability at
  V.30 walks unarmed into a parley and is killed mid-conversation, the colleague he overruled dies
  fighting, and the best conduct belongs to Petrosidius, who holds no command. The **silence**: Caesar
  never mentions that the legions were wintering apart because he had dispersed them, which is the
  clearest example in the seven books of what the *commentarii* filter out. The **reprisal**: 53 BC was
  given over to destroying the Eburones, with the neighbouring peoples invited in to do the plundering
  so that the destruction was carried out by Gauls.
- **`V.48`, the Nervii.** The camp is *in Nerviorum fines* and the besiegers are the people spared at
  II.28, when they were down to three senators out of six hundred. **The *clementia* of Book II has a
  bill, and this is where it is presented.**
- **`VI.11`, the Aedui, and a contrast with the first sentence of the work.** *Gallia est omnis divisa
  in partes tres* is a division **Caesar performs**; *omnes civitates in partes divisae sunt duas* is
  one **the Gauls have already made**. The second is the one that governs how the country behaves, and
  it is *divide et impera* with the first half done for him - he has only to pick a side and be needed
  by it, which is literally how the war begins with the Aeduan appeal of 58 BC.

#### Fixed
- **`V.27`: the description and the analysis contradicted each other** - one said almost nothing in
  the speech was true, the other that everything was. Both now give the same answer, which is more
  useful than either: the **checkable** claims are true (the favours; the coordinated conspiracy, which
  was about to be confirmed all over Gaul), and that is exactly what buys belief for the two
  **inventions**, the German army and the safe conduct.
- **`VI.28`: *Hos studiose foveis captos interficiunt* had drifted into section 3** in both
  translations. It is back in section 2, where the Latin has it.
- **`V.14`: the app now prints *Uxores*, not *Vxores*.** The capital V is the ancient convention - the
  Roman alphabet had no letter U - but it reads as a typo, so it is now a **declared emendation**:
  `verify.js` puts the source's spelling back before comparing, so nothing is taken on trust. The
  analysis note was rewritten to say what the app does rather than only what the source does.
- **Italian: *perche apparisse aver usato misericordia* -> *affinche apparisse DI aver usato
  misericordia*.** The clause is final, so *affinche* also removes the causal reading, and the missing
  *di* is required. Fixed in the II.27-28 translation and in the three analyses that quote it (II.27-28,
  III.16, IV.14-15). **The same fault was found in a Cicero excerpt while sweeping for it** and fixed
  there too: `(In Catilinam IV.19)`, *ma perche la mia voce... apparisse aver compiuto* -> *ma affinche
  la mia voce... apparisse di aver compiuto*.
- **`VI.14`: a claim withdrawn.** The analysis stated that Cicero's description of a real druid, at
  *De Divinatione* I.90, was already in this app. **It is not.** The reference stands - it is the one
  place a named druid is described by someone who met him - but the claim about the app is gone.
  Recorded in the reference sheet as a candidate should *De Divinatione* ever be extended.

- **`VI.28`: a note for translators.** Three verbs in the chapter are third person plural with no subject expressed and none available anywhere in the excerpt - *interficiunt* at the end of section 2, *circumcludunt* and *utuntur* in section 6. **The subject of all three is the Germans**, carried forward from VI.21; the chapter opens on the animals rather than the people, so the last human subject is several chapters back. Latin leaves it to the reader, English and Italian cannot, and the note points at section 3 - *hoc se labore durant adulescentes* - as the contrast.

Cache-bust for the follow-up: `?v=126` -> `?v=128`.

## [1.11.3] - 2026-09-01

**THE SECOND DE BELLO GALLICO BATCH: Book III (3), Book IV (5) and a Book VI top-up (2).** Bank
**386 -> 396**; `verify.js` **233 -> 243 verbatim, 0 mismatched**, a rise of exactly ten. Caesar is at
**23**. **Books III and IV close at their allocation**; Book VI goes from 2 to 4 of its 6, and its
last two travel with the Book V batch.

### Added
- **De Bello Gallico III - 3, the Veneti war as a single arc.** `III.13` the enemy ships plank by
  plank, a nautical glossary in one paragraph and a plain admission that the Roman fleet was
  outclassed on the Atlantic; `III.14` the battle, won with a *falx muralis* lashed to a pole, and
  fought *in conspectu Caesaris atque omnis exercitus* with the army seated on the hills - the same
  claim about witnessed courage as II.25, now with the seating arranged; `III.16` the reprisal, *omni
  senatu necato reliquos sub corona vendidit*, read against the mercy shown the Nervii at II.28 as
  the same instrument at its other setting.
- **De Bello Gallico IV - 5, from the Rhine to Britain.** `IV.5` the Gauls who stop travellers for
  news, an accurate ethnographic detail set between a prejudice and a policy; `IV.14-15` the
  destruction of the Usipetes and Tencteri, 430,000 against not one Roman dead, the episode behind
  Cato's motion to hand Caesar over to the Germans; `IV.17` the Rhine bridge, the hardest Latin in
  the batch and built because boats were *neque suae neque populi Romani dignitatis*; `IV.25` the
  eagle-bearer of the Tenth, **the only direct speech in the batch and one of very few in the work**,
  given to a man Caesar does not name; `IV.33` the British war chariot, *mobilitatem equitum,
  stabilitatem peditum*, our single most important source on it.
- **De Bello Gallico VI - 2, chosen to sit against the druids already there.** `VI.16` the Gallic
  sacrifices and the wicker figures, reported with *arbitrantur* and *putant* throughout and not one
  adjective of horror; `VI.21` the Germans, defined entirely by subtraction, whose gods Caesar names
  with Roman names - *interpretatio Romana*, flagged in the analysis - and whose austerity is the
  other end of the theory stated in the first sentence of Book I.

### Fixed
- **`(De Bello Gallico IV.17)`: the Latin Library prints *Rhenum transire decrevat***, which is not a
  form. Emended to *decreverat* and recorded on the fragment, so `verify.js` restores the source
  reading before comparing. Noted in the analysis in both languages.

### Notes on the source
- **`(De Bello Gallico IV.25)` prints its opening quotation marks with a space after them** -
  `' desilite', inquit, ' milites` - and the app closes them up. This is a `fix`, not an emendation:
  `normalise()` already strips whitespace after a quote, so nothing about the check is loosened.
- Editorial supplements printed as the source prints them and explained in the analysis: **`[hae]`**
  and **`[saevire ventus coepisset et]`** at III.13.
- Every excerpt in this batch covers its whole chapter, so no `range` was needed anywhere; `IV.14-15`
  is the only chapter-spanning one and uses `sectionFiles`.

### Follow-up, 2026-09-03: citations, *tela*, and eight analysis notes

*Two days after the release, so v1.11.3 keeps its own date of 01/09 rather than being re-stamped
from this commit. No new excerpts, and no version bump.*

- **A citation now names its subsections whenever the excerpt does not cover the whole chapter.**
  Three do not: `(De Bello Gallico I.1.1-4)`, `(De Bello Gallico I.40.10-15)` and
  `(De Bello Gallico I.53.1-7)`. Every other Caesar excerpt was audited against the cached Perseus
  section counts and runs from section 1 to the chapter's last, so none of them declares anything.
- **`firstSection` in `tools/apply_batch.js` gained a rule for the three-part form, and it had to.**
  `(De Bello Gallico I.40.10-15)` cannot match the book-aware rule, so it would have fallen through
  to the plain-digits rule and sorted on **10** instead of on chapter 40 - Book I would have come out
  as 1, 53, 40, 13, 29, 39. The new rule keys on the chapter and ignores the subsections, so a
  chapter sorts to the same place whether or not its citation spells them out. **It is guarded by a
  comma test:** a citation naming its own book, chapter and sections never contains a comma, while a
  fragment cited from an external source always does and ends in the same shape
  (`(Odusia, in Gellius, Noctes Atticae III.16.11)`). Without the guard this rule would silently
  reorder Livius Andronicus and Caecilius the next time either was touched. Proved by keying every
  work in the bank with the old and the new function: **91 of 92 order identically, and the one that
  differs is Book I, which is the fix.**
- ***Tela* is now rendered "projectiles", not "missiles"**, in the chariot passage and in the three
  other places the same word had been translated the same way (II.25, III.13, III.14). A missile is
  a guided weapon; *telum* is anything thrown.

#### Added to the analyses
- **III.13** - the trade Caesar is making: the more formidable the enemy, the larger the victory, so
  nine sections admiring Venetic shipwrights are nine sections invested in his own dispatch, and the
  effect is to leave the problem looking insoluble.
- **III.14** - the hooked pole as a ***deus ex machina***, with the previous chapter built to make it
  one: what saves the fleet arrives from outside the naval problem entirely, because it is siege
  equipment, and Caesar gives the moment to the quartermaster's stores rather than to a general's
  inspiration.
- **IV.5** - the conclusion the paragraph never states: if a people cannot govern themselves, somebody
  must do it for them, and there is already a Roman army in the country. Paired explicitly with VI.16.
- **IV.14-15** - the release of the detained leaders as calculated *clementia*, placed immediately
  after 430,000 deaths and answering the charge of treachery before it is made; the same instrument as
  II.28, where the purpose clause *ut... videretur* gives the game away.
- **IV.17** - what Roman military engineering could actually do, and a note on ***commemoravi***: the
  *commentarii* keep a third-person Caesar who acts and a first-person narrator who is allowed to
  speak only about the book, and the rule is never broken.
- **IV.25** - the Tenth Legion, the only favourite Caesar ever admits to (I.40), living up in public
  to the description he gave it, in a dispatch the army itself would read.
- **IV.33** - this paragraph and the Book VI digressions are very nearly all anyone knows about these
  peoples, who left no literature of their own; the only comparable document is Tacitus's *Germania*,
  which has the same problem in sharper form.
- **VI.21** - the *Germania* again, as anticipation: much of its architecture is already here, and
  Tacitus had almost certainly read this chapter.

#### Fixed in the analyses
- **VI.16 - the Forum Boarium claim was misleading and is corrected.** It had implied that a Roman
  audience would be unshocked because Rome had done the same within living memory. In fact Romans
  regarded those burials with revulsion and treated them as an emergency aberration, and **a decree of
  the Senate outlawed human sacrifice outright in 97 BC** - forty years before this was written. That
  makes the passage sharper, not blunter: Caesar's readers had just legislated against precisely what
  he describes, and the note now says so and identifies the chapter as probably the strongest
  self-justification in the work, exactly because he adds nothing to it.

Verification after the follow-up: **243 verbatim, 0 mismatched**; `lint_translations.js` **364
checked, 3 to look at** (the same known-good three); `lint_markdown.js` **2108 lines, 0 leaking**.
All 26 Caesar/Hirtius fragments machine-checked to carry the same chapter markers and the same
subsection numbers, in order, across Latin, English and Italian, and all 23 Caesar excerpts
audited against the cached section counts for the citation rule. Cache-bust: `?v=123` -> `?v=125`.

## [1.11.2] - 2026-09-01

**THE FIRST DE BELLO GALLICO CONTENT BATCH: Book I (6) and Book II (4).** Bank **376 -> 386**;
`verify.js` **223 -> 233 verbatim, 0 mismatched**, a rise of exactly ten. Caesar goes from 3 excerpts
to 13.

### Added
- **De Bello Gallico I - 6, covering the whole of 58 BC.** `I.1` the proem, cut at section 4 because
  5 to 7 are a river-boundary survey; `I.13` Divico's embassy, the batch's showpiece of *oratio
  obliqua*; `I.29` the Helvetian tablets, 368,000 out and 110,000 back, with no comment from Caesar;
  `I.39` the panic at Vesontio and *Vulgo totis castris testamenta obsignabantur*; `I.40` the answer
  to it, **sections 10-15 only**, ending on the Tenth Legion as *praetoria cohors*; `I.53` the rout,
  Ariovistus' wives, and Procillus saved from the three lots.
- **De Bello Gallico II - 4, the Belgic campaign.** `II.1` the four ranked causes of the revolt;
  `II.20-21` *Caesari omnia uno tempore erant agenda*, seven gerundives in asyndeton; `II.25` Caesar
  takes a shield off a man in the rear rank, in one suspended 130-word sentence; `II.27-28` the
  Nervii fighting from a mound of their own dead, then 600 senators reduced to 3.
- **The chapter marker is back at the head of the English and the Italian**, for the new excerpts and
  for the six that already existed. It had been removed earlier the same day on the grounds that the
  citation already names the chapter; with the subsection numbers now running through all three
  texts, having the chapter number there too is what makes them line up at a glance. The Gallic War
  VIII preface is the one exception, and correctly so: the source prints no chapter number there, so
  neither does the Latin.
- Both spans that cross a chapter boundary (`II.20-21`, `II.27-28`) carry the inner marker in all
  three texts and break to a new paragraph at the same place in each.

### Changed
- **`tools/mark_sections.js` takes `sectionFiles`**, a list of section caches, for an excerpt that
  runs across a chapter boundary: the subsection count restarts at 1 after the inner chapter marker,
  which is how editions cite it (2.21.3). The monotonic check still holds, because it compares
  positions in the text and not the numbers.
- The `range` field is now doing real work: three of the ten do not cover a whole chapter (`I.1`
  stops at 4, `I.53` at 7, `I.40` starts at 10) and each has to declare it. An unmatched anchor stays
  a hard error, so a partial excerpt cannot be marked by accident.

### Fixed
- **`(De Bello Gallico I.40)`: the Latin Library prints *de quarta, vigilia castra moturum*** with a
  stray comma inside the phrase. Emended to *de quarta vigilia* and recorded on the fragment, so
  `verify.js` puts the source's pointing back before comparing. The reading is not in doubt, only the
  punctuation; the note is in the analysis in both languages.

### Notes on the source
- Two editorial supplements are printed as the source prints them and explained in the analysis:
  `[Quarum omnium rerum]` in I.29 and `[in hibernis]` in II.1, plus `[uni]` in II.25.
- `gall1` also prints *poslulatis* for *postulatis* at I.40.3 and *Eorum una, pars,* at I.1.5. Both
  fall outside the extracted ranges, so neither needed an emendation - worth knowing before anyone
  extends those two excerpts.

Verification: **233 verbatim, 0 mismatched**; `lint_translations.js` **354 checked, 3 to look at**
(the same known-good three); `lint_markdown.js` **2054 lines, 0 leaking**. All three texts of all
sixteen Caesar/Hirtius fragments machine-checked to carry the same chapter markers and the same
subsection numbers in the same order. Cache-bust: `?v=120` -> `?v=121`.

### Follow-up, same day: the proofreading pass

**No new excerpts**; bank stays at **386** and `verify.js` at **233 verbatim, 0 mismatched**. Three
changes the user asked for after reading the new Book I and Book II material. Version tags untouched -
`version` means first-added, never last-edited.

#### Fixed
- **`(De Bello Gallico I.39)`: the translations named nobody.** They opened "While he lingered a few
  days at Vesontio", and the pronoun had no antecedent inside the excerpt - the Ad Brutum I.15 fault.
  Both now read "While Caesar lingered" / "Mentre Cesare indugiava".
  **The reported alternative was checked and rejected:** the suggestion was that the implicit subject
  might be the army, which would make the pronoun "it". It is not. *Moratur* is third person
  **singular** and its subject is Caesar, carried over from the last sentence of chapter 38 (*Huc
  Caesar magnis nocturnis diurnisque itineribus contendit*); the army arrives later and in the
  accusative, as *omnem exercitum*, object of *occupavit*. "It" would have been a mistranslation - but
  the ambiguity that prompted the question was real and is now gone.
- A paragraph added to that fragment's analysis, in both languages, setting the grammar out, because
  the chapter turns on exactly this point: one man is delayed on supply business and everyone around
  him falls apart.

#### Added
- **`(De Bello Gallico II.25)`, two paragraphs on the general and the army.** No reserve arrives -
  section 1 says flatly there was none to send - no fresh troops, no better ground, no new orders
  beyond opening the ranks. The one thing that arrives is Caesar, and the charge slows. The closing
  clause *cum pro se quisque in conspectu imperatoris etiam in extremis suis rebus operam navare
  cuperet* is read against the Tenth Legion of I.40, and *in conspectu imperatoris* is identified as
  four words carrying a whole military philosophy: *virtus* as courage performed in public, before
  witnesses whose opinion counts.
- **`(De Bello Gallico II.27-28)`, courage on both sides.** The existing paragraph on who benefits
  from praising a defeated enemy is now preceded by one setting the two sides against each other -
  the Roman wounded on their shields, the unarmed camp servants, the cavalry redeeming their flight;
  the Nervii on the corpses of their own front rank - and followed by the asymmetry in how the two
  are caused: Roman valour is switched back on by an arrival (*horum adventu tanta rerum commutatio
  est facta*, and Caesar himself at II.25), while Gallic valour needs no trigger.
- **`(De Bello Gallico II.27-28)`, three paragraphs on what the Gallic War was.** *Prope ad
  internecionem gente ac nomine Nerviorum redacto* is a killing rate above ninety-nine per cent, and
  Plutarch's total for the eight years is a million killed and a million enslaved. The point of the
  note is not the number but the framing: Caesar never announces a decision to conquer Gaul, every
  war in the seven books arrives as a response to somebody else, and the killing always appears as
  the consequence of a choice made by the other side. It worked on its first audience, which was the
  Senate reading these dispatches as evidence. Cato proposed handing Caesar over to the Germans for
  attacking them during a truce and was voted down; at the end of this same book the Senate decreed a
  *supplicatio* of fifteen days, longer than any granted before, which Caesar records in one flat
  sentence.

Verification after the follow-up: **233 verbatim, 0 mismatched**; `lint_translations.js` **354
checked, 3 to look at** (the same known-good three); `lint_markdown.js` **2056 lines, 0 leaking**.
Cache-bust for the follow-up: `?v=122` -> `?v=123`.

## [1.11.1] - 2026-09-01

**ONE REGEX. The Italian portrait captions on the two paired-author entries.** No excerpts, no content.
Bank unchanged at **376**; `verify.js` **223 verbatim, 0 mismatched**.

### Added
- Nothing.

### Changed
- **`js/data.js` `cleanBody`: the caption filter now matches both wordings.**
  `/\(imaginary reconstruction\)/` -> `/\((?:imaginary reconstruction|ricostruzione immaginaria)\)/`.
  `cleanBody` drops embedded image lines and the portrait-caption line that follows each one, before
  the markdown renderer ever sees them. It only ever knew the English caption, so the Italian drafts'
  `(ricostruzione immaginaria)` survived into `js/content-it.js` and rendered as a line of loose
  asterisks at the top of the biography.
- **Two entries fixed, four caption lines, Italian only:** `marcus-pacuvius-and-lucius-accius` and
  `pomponius-bononiensis-and-quintus-novius`, two captions each. These are the only two paired-author
  entries in the app, and the only ones with two portraits; on a single-portrait entry the caption
  line is adjacent to the image line and was already being removed with it. This is the fault recorded
  as KNOWN, NOT FIXED in `PROGRESS.md` under v1.10.2.
- The comment above `cleanBody` now records why the second wording is there.

### Deleted
- Nothing.

### Verification
- `verify.js` **223 verbatim, 0 mismatched** (unchanged - no Latin was touched).
- `lint_translations.js` **344 checked, 3 to look at** (the same three documented in the tool's header).
- `lint_markdown.js` **2002 lines with emphasis checked, 0 leaking a literal asterisk**.
- In the browser, on `localhost`, a sweep over every author of every available era in both languages
  (`LatinData.getEra` -> intro + all authors, every string field walked) returns **0 hits** for
  `imaginary reconstruction`, `ricostruzione immaginaria` or a surviving `![`. Before the fix the
  Italian sweep returned the four caption lines. Both repaired pages were also read in the DOM: no
  element contains the caption text, and the biography now opens on **Marco Pacuvio** / **Lucio
  Pomponio Bononiense** directly.
- Cache-bust: `?v=120` -> `?v=121`.

## [1.11.0] - 2026-09-01

**CAESAR AND HIRTIUS GO STRUCTURAL. No new excerpts.** The scaffolding for a 109-excerpt campaign,
and the first time either author has been verified at all. Bank unchanged at **376**; `verify.js`
**217 -> 223 verbatim, 0 mismatched** - the six that rise are the six that had never been checked.

### Added
- **`tools/sources.json`: 12 new entries** - `bg-i`..`bg-vii` (`caesar/gallic/gall1-7`), `bc-i`..`bc-iii`
  (`caesar/civil/bc1-3`), `bellum-gallicum-viii` (`gall8`), `bellum-alexandrinum` (`caesar/incerti/alex`).
  All 12 pages fetched; cache basenames collide with nothing.
- **Caesar: `needsSelection` + two top-level groups** (`bellum-gallicum`, `bellum-civile`) holding ten
  book-works, on the v1.7.5 Verrines pattern. **Hirtius: `needsSelection`, no groups**, two flat works,
  on the Plautus pattern.

### Changed
- **`tools/apply_batch.js` and `tools/create_works.js` take `--author=<slug>`**, defaulting to
  `marcus-tullius-cicero`. Both were hardcoded to `AUTHORS['marcus-tullius-cicero']` and **could not
  touch Caesar or Hirtius at all** - `apply_batch` would have thrown `no work bg-vi`.
- **All six launch-era fragments re-extracted verbatim and migrated by citation**, tags untouched at
  `1.0.0`. **Three were wrong**, having been hand-typed from `caesar_era_draft.md` rather than
  extracted, and unverifiable because neither author was in `sources.json` (`verify.js:74` skips
  silently). The faults: **BC I.7** capitalised *Nulla* where the source prints *nulla*; the **DBG VIII
  praefatio** carried an invented `[Praefatio]` marker *and* invented `1`/`2` subsection numbers; and
  **BA 1** had dropped the crux `+aptantur+`. BG VI.13, VI.14 and BA 2 were already clean.
- **`(De Bello Alexandrino n)` -> `(Bellum Alexandrinum n)`**, the standard modern title.
- **The daggers are now explained** in BA 1's analysis, in both languages, per the README's Ad Brutum
  I.15 policy. *Bellum Alexandrinum* carries **thirteen cruces**, more than any page in the app.
- `caesar-excerpts` and `corpus-caesarianum` removed. As accepted in v1.7.5, an external bookmark to
  `&work=caesar-excerpts` now degrades to the empty state rather than throwing.

### Notes on the source - a planning assumption that was wrong
- **The Latin Library's Caesar pages print bracketed chapter numbers `[n]` and NOTHING else.** They
  carry **no subsection numbering of any kind**. Planning reconnaissance had reported bare-digit
  subsections (`[13] 1 In omni Gallia ... 2 Plerique ...`) on `gall6` and `gall8`; **that was false**,
  and checking the raw HTML settled it - `[<a name="13">13</a>]  In omni Gallia eorum hominum,`.
  A machine scan of all twelve pages finds **zero** bare-digit subsections.
  **Consequences:** the two planned `normalise()` rules were **not needed and not written**, so the
  one genuine loosening of the verifier in the plan never happened; the planned `subsections: true`
  flag for `apply_batch.js` was **not needed and not written**; and the agreed bolded `**1.**` markers
  have nothing to mark. The invented digits in the Hirtius praefatio were the only ones in the app,
  and they are now gone.
- **Spans are free across all twelve pages** - no marker `fix` needed anywhere, the friendliest source
  regime this project has met.
- **No mojibake on any of the twelve.** Cruces (`+...+`) exist: 13 in `alex`, 2 in `gall8`, 1 in `gall7`.
- Chapter counts, all running 1..N with no gaps: **DBG** 54/35/29/38/58/44/90, **DBG VIII** 55,
  **DBC** 87/44/112, **BA** 78. About 700 chapters in total.

### Added, in a follow-up on the same day - the subsections, after all

- **All six Caesar/Hirtius excerpts now carry the standard editorial SUBSECTION numbers**, bold, as
  `**n.**`: `[13] **1.** In omni Gallia ... **2.** Plerique ...`. This is the shape agreed during
  planning, and it survives the finding above - the numbers do not exist on the Latin Library page,
  so **the app supplies them**, exactly as it already supplies the bracketed chapter markers. BG
  VI.13 has 12, VI.14 has 6, BC I.7 has 8, the Gallic War VIII preface has 7, and each Alexandrian
  War excerpt has 5.
- **`tools/fetch_sections.js`** asks Perseus (CTS, `phi0448`) where a chapter's sections begin and
  caches the answer. Perseus carries the *Bellum Gallicum* (the Book VIII preface is `8.0`) and the
  *Bellum Civile*, and gives word-exact boundaries.
- **`tools/fetch_sections_phi.js`** does the same job against PHI/Packard for the one work Perseus
  does not carry, the *Bellum Alexandrinum* (PHI author 428). PHI marks the LINE a section starts
  on rather than the word, so those two fragments' boundaries are written out by hand in
  `batch/marks1110.json` and each is quoted in the reference sheet.
- **`tools/mark_sections.js`** inserts the markers. It matches on a folded word stream (lowercase,
  u/v and i/j together, punctuation dropped) so the numbered edition and the Latin Library do not
  have to agree on spelling or pointing - only on wording - and it uses **the shortest prefix of
  each anchor that occurs exactly once**, which is what carries it over a variant reading (Perseus
  opens BC I.7.4 `Pompeium, qui amissa restituisse videatur bona`, the Latin Library `... videatur,
  dona`). **An anchor that matches zero times, or stays ambiguous, is a hard error: the tool never
  guesses.** A `range` field drops the sections an excerpt stops short of, so that too is explicit.
- **`tools/lint_markdown.js`**, run in every release from now on. `js/markdown.js` matches bold with
  a pattern whose inner group forbids an asterisk, so **a bold span containing an italic one leaks
  its literal asterisks onto the page**. That has now shipped broken twice. The linter renders every
  emphasis-bearing line of the drafts, their generated copies, the bank and the What's New exactly
  as the app does, and fails if an asterisk survives. Currently **1990 lines checked, 0 leaking**.

### Fixed in the same follow-up
- **Four lines were leaking literal asterisks on the live author pages.** `caesar_era_draft.md:685`
  (`***De Bello Gallico*, Book VIII**`, the one reported) and its Italian counterpart, plus
  `**Il *De Bello Gallico***` and `**Il *De Bello Civili***` in the Italian draft, which rendered
  far worse - `*<em>Il </em>De Bello Gallico***`. All four rewritten so the italic is not nested
  inside the bold; `js/content.js` and `js/content-it.js` regenerated.
- **`normalise()` (`tools/strip.js`) now strips `**n.**`.** This is rule A from the plan, the one
  the plan itself scored as zero-risk: a pair of asterisks cannot occur in Latin, and the marker is
  always the app's own because the source has none. Rule B, the bare-digit rule, remains unwritten
  and unneeded. Proved harmless the way the plan asked: **223 verbatim / 0 mismatched both before
  and after the change**, and again after the markers went in.
- **`(De Bello Gallico VIII, Praefatio)` -> `(De Bello Gallico VIII, Praefatio 1-7)`.** The launch
  citation named the range, and this release had dropped it as unverifiable; now that the sections
  are marked it is checked, and correct - the excerpt ends at section 7 of nine.

### Added, in a second follow-up - the numbers run through the translations too

- **The English and Italian now carry the same `**n.**` markers as the Latin**, at the same
  boundaries, so a reader can line section 4 of the Latin up against section 4 of either
  translation. That is the point of it: with 43 marked sections across the six fragments, a
  translation that has quietly drifted from its Latin now shows itself at a glance. All three texts
  were machine-checked to carry the same numbers in the same order.
- **`tools/mark_sections.js` takes `english` and `italian` anchor arrays.** Its word-folding is now
  language-aware - diacritics are stripped through NFD for the modern languages, and the u/j fold
  stays Latin-only - and it refuses an anchor list whose length does not match the number of
  sections being marked. **These anchors have to be written by hand**: a numbered edition can say
  where the Latin turns a corner, but only a person can say where a translation turns it. The two
  places where a section opens mid-sentence are called out in `batch/marks1111.json`.
- Re-running a marks spec is safe: a field that already carries markers is skipped, which is how
  this pass touched only the translations.

### Fixed
- **The two *Bellum Alexandrinum* translations were printing the chapter number**, `[1]` and `[2]`,
  which the other four Caesar/Hirtius translations were not - launch-era hand-typing. Removed, so all
  six read the same way. The citation above the excerpt already names the chapter; the subsection
  numbers are what a reader actually needs to align.

Verification: **223 verbatim, 0 mismatched** (unchanged by the markers); `lint_translations.js`
**344 checked, 3 to look at** (unchanged, the same known-good three); `lint_markdown.js` **2002
lines checked, 0 leaking**. Cache-bust: `?v=117` -> `?v=120`.

## [1.10.3] - 2026-09-01

**TOPICA 2 -> 5, AND CICERO IS DONE, +3.** The user's call: De Optimo Genere Oratorum stays at 3
because it is a genuinely short pamphlet, while the Topica runs to a hundred sections and can carry
five. Rhetorical **26 across 5 works**; **Cicero 216 across 38 works** (Speeches 116 / Letters 26 /
Philosophical 48 / Rhetorical 26); bank **376**.

### Added
- **Topica 26-27** what a definition is, and the split the book rests on: things that *are*, which can
  be seen and touched (*fundum aedes, parietem stillicidium, mancipium pecudem, supellectilem penus* -
  all of them categories Roman law actually litigated, and *stillicidium* one of the oldest servitudes)
  against things *quarum nullum subest corpus* - *usus capio*, *tutela*, *gens*, *agnatio*. Ends on
  ***quam notionem voco***, Cicero coining *notio*. Cross-links to **De Natura Deorum I.18** and
  **Tusculanae III.24** for the same habit, and to **Orator 8-9** for the same stamping metaphor
  (*conformatio insignita et impressa*).
- **Topica 73** the *artis expers* proofs - Aristotle's *atechnos* - and ***testimonium ... omne quod
  ab aliqua re externa sumitur ad faciendam fidem***, the same *fidem facere* as **Topica 7-8**. Then
  the anatomy of authority, closing on ***non recte fortasse, sed vulgi opinio mutari vix potest*** and
  *qui enim rebus his quas dixi excellunt, ipsa virtute videntur excellere*.
- **Topica 100** the last paragraph of the book and of Cicero's rhetorical writing: ***rutis caesis
  receptis*** and ***mancipio dare***, conveyancing terms aimed squarely at the jurist Trebatius. The
  two ends of the same joke, with **Topica 1-5**.

### Notes on the source
- **The Topica mojibake was mapped section by section before anything was picked**, as the reference
  sheet said it would have to be. Of 100 sections, **17 are damaged** - 6, 12, 24, 30, 31, 35, 38, 42,
  45, 48, 49, 55, 56, 79, 83, 93, 95 - each because it contains a Greek term the page cannot set.
  **The clean runs are 1-5, 7-11, 13-23, 25-29, 32-34, 36-37, 39-41, 43-44, 46-47, 50-54, 57-78,
  80-82, 84-92, 94, 96-100.** All three new excerpts sit well inside clean runs.
- **Section 26 opens on a defective word**: TLL prints *quos eui* for *quos exposui*, the same
  dropped-letters corruption as *euissem* for *exposuissem* in section 2. The extract simply starts
  after it, at *Et primum de ipsa definitione dicatur*, so nothing had to be emended.
- **No emendations in this release.**

Verification: **217 verbatim, 0 mismatched**; `lint_translations.js` **344 checked, 3 to look at**
(the same three documented in the tool's header). Accuracy pass over both pre-existing Topica
fragments found nothing to change. Cache-bust: `?v=115` -> `?v=116`.

### Follow-up (same day, no version bump) - Tiro and the shorthand
Two paragraphs added to Cicero's author page at the user's request, one in the biography and one in
Legacy and Impact, in **English and Italian**.

- **Biography**: how he wrote that much that fast. **Marcus Tullius Tiro**, Cicero's slave, freed in
  53 BC, ran the household's literary machinery and is credited with the ***notae Tironianae*** -
  signs standing for whole words and endings rather than letters, which let a writer keep pace with a
  speaking voice. Plutarch has Cicero stationing clerks trained in such signs around the Senate in
  December 63 BC to take down Cato's speech, the earliest recorded use of shorthand at Rome. Cicero
  dictated and Tiro wrote, which is what makes the output of 45-44 BC plausible at all. **Cross-links
  to Ad Familiares XVI**, the file of letters to Tiro, of which the app already carries XVI.1 and
  XVI.8.
- **Legacy and Impact**: what became of the system. Expanded by later hands to some five thousand
  signs (Isidore), the working script of the imperial chancery and then of Merovingian and Carolingian
  scriptoria, dead after the eleventh century once scribes who could not read them began to suspect a
  cipher. **Two fossils survive**: the word ***notarius***, which meant a shorthand writer before it
  meant a man of law, and the **Tironian *et*, ⁊, still printed on Irish road signs** for *agus*.
  Modern shorthand - Bright 1588, Willis 1602, Pitman 1837, Gregg 1888 - is stated as **invented
  afresh rather than inherited**, which is the accurate claim.

Both drafts were edited and both bundles regenerated: `node build_content.js` for the English
`file://` fallback and `node build_content_it.js` for `js/content-it.js`. No excerpts touched, no
Latin touched, no version tag moved. Cache-bust: `?v=116` -> `?v=117`.

### Follow-up (same day, no version bump) - Orator 213-214 becomes 213-215
The user asked why the best line in the book was being left outside the excerpt, and was right to.
**It is now inside it.** TLL opens a quotation before *Comprobavit* and does not close it until after
*dissentio*, which swallows Cicero's own commentary into the specimen he is quoting; the quotation is
only the re-ordered specimen, and Wilkins' OCT and the Loeb both print it that way. **Two `emend`
pairs move the single quotation mark**: `temeritas, iam nihil erit` -> `temeritas", iam nihil erit`
and `a quo dissentio."` -> `a quo dissentio.` This is the same class of manifest punctuation defect as
*navem. suam* at Verr. II.1.46 and the full stop for a comma at Att. I.18.

The excerpt now runs to the end of section 215 and carries the exchange it was previously only quoting
in the analysis: ***"At eadem verba, eadem sententia." Animo istuc satis est, auribus non satis.***
It also now contains the word-order experiment itself and the aside in which Cicero notes that
*temeritas* is the fourth paean, **the foot Aristotle recommends**, and says he disagrees. Both
translations were rewritten to cover the longer passage, and the analysis says plainly that the effect
is unreproducible in English or Italian, since it belongs entirely to Latin word order. Citation
`(Orator 213-214)` -> `(Orator 213-215)`; the fragment keeps its `1.10.2` tag.

Verification: **214 verbatim, 0 mismatched** (the fragment reports `2 emended`); `lint_translations.js`
**341 checked, 3 to look at**, unchanged. Cache-bust: `?v=114` -> `?v=115`.

## [1.10.2] - 2026-08-31

**THE RHETORICAL GROUP IS FINISHED, AND SO IS CICERO, +7.** De Oratore 5 -> 8, Brutus 3 -> 5,
Orator 3 -> 5. Rhetorical **23 across 5 works**; **Cicero 213 across 38 works** (Speeches 116 /
Letters 26 / Philosophical 48 / Rhetorical 23); bank **373**. Cicero is now **more than a third of
the whole app**.

### Added - De Oratore
- **I.19-20** ***nemo poterit esse omni laude cumulatus orator, nisi erit omnium rerum magnarum atque
  artium scientiam consecutus***, with *ex rerum cognitione efflorescat et redundet oportet oratio* and
  the one-word diagnosis of the alternative, *puerilis*. The thesis Antonius spends book II disputing.
  Needs a **`fix`** to delete the bracketed chapter numeral `[VI]` falling mid-fragment.
- **II.62-63** the laws of history: ***ne quid falsi dicere audeat ... ne quid veri non audeat***, plus
  *gratia* and *simultas*, the two conflicts of interest. **The verb in both laws is *audere***, which
  makes honesty a matter of nerve. Pairs with **II.35-36**, a page earlier in the same speech.
- **III.155-156** metaphor as *inopia* turned into *delectatio*, the clothing analogy, and the examples
  from farmers - *gemmare vitis, luxuriem esse in herbis, laetas segetes*, ***etiam rustici dicunt***.
  Closes on ***hae translationes quasi mutuationes sunt***, a financial word.

### Added - Brutus
- **1-2** the news of Hortensius' death reaching Rhodes in 50 BC, the augural college, and *non ...
  adversarium ... sed socium potius et consortem gloriosi laboris*. **Hortensius is an app author** and
  his single fragment is Brutus §6, four sections later.
- **330** the close: ***orbae eloquentiae quasi tutores relicti sumus*** and ***in hanc rei publicae
  noctem incidisse***. Brutus' consolation - that Cicero's deeds would speak *etiam me tacente* and
  live *mortuo* - reads differently knowing what happened in December 43.

### Added - Orator
- **8-9** ***Phidias*** and the *species pulchritudinis* in the sculptor's own mind. The source text of
  the European theory of the artistic Idea, and the passage **Orator 100-101** refers back to.
- **213-214** ***me stante*** - Cicero in the crowd watching a *contio* erupt at a *dichoreus*, then
  running the experiment by reversing the word order. The reply he gives himself a line later,
  *animo istuc satis est, auribus non satis*, is quoted in the analysis.

### Notes on the source
- **Second use of `fix` to delete a bracketed chapter numeral** (`[VI]` at De Orat. I.20), after
  De Opt. Gen. 13-14 established it in v1.10.1.
- ~~**Orator 213-214 deliberately stops at *Quaero nonne id numerus effecerit?***~~ **SUPERSEDED the
  same day - see the follow-up above.** The misplaced quotation mark was emended after all and the
  excerpt now runs through section 215.
- **No emendations, no mojibake.** All three pages are pure ASCII.

Verification: **214 verbatim, 0 mismatched**; `lint_translations.js` **341 checked, 3 to look at**
(the same three documented in the tool's header). Cache-bust: `?v=113` -> `?v=114`.

## [1.10.1] - 2026-08-31

**THE RHETORICAL GROUP IS COMPLETE AS A SET OF FIVE, +5.** De Optimo Genere Oratorum 3, Topica 2 -
the last two work objects the group was missing. Rhetorical **16 across 5 works**; Cicero **206 across
38 works**; bank **366**.

### Added
- **De Optimo Genere Oratorum 1-2** the anti-Atticist opening: poetry has *genera* and mixing them is
  a fault (*in tragoedia comicum vitiosum est et in comoedia turpe tragicum*), but oratory has only
  degrees. *In re enim quid optimum sit quaeritur, in homine dicitur quod est.* **Ends by naming
  Ennius, Pacuvius and Caecilius**, all three app authors; the *fortasse* on Caecilius registers
  Cicero declining to sign Volcacius Sedigitus' ranking.
- **De Optimo Genere Oratorum 5** the three *officia* matched to three qualities of thought
  (*acutae, argutae, graves*), then the five parts of rhetoric closed with a building:
  ***memoria est quasi fundamentum, lumen actio***. Cross-links to **Orator 69** and
  **De Oratore III.213**.
- **De Optimo Genere Oratorum 13-14** ***nec converti ut interpres, sed ut orator*** and ***non verbum
  pro verbo***, closing on *adnumerare* against *appendere* - counting coins against weighing them.
  **Jerome quotes this paragraph** in *Ep.* 57, whose title answers Cicero's. **The two speeches named
  here are the ones De Oratore III.213 tells the Aeschines story about**, and neither translation
  survives.

### Added - Topica
- **1-5** how the book came to exist: Trebatius finding Aristotle's *Topica* on the shelf at Tusculum,
  and ***memoria repetita in ipsa navigatione conscripsi*** - written at sea, from memory, without
  books, July 44 BC, on the voyage Cicero turned back from to deliver the Philippics. Trimmed, `[...]`.
- **7-8** ***licet definire locum esse argumenti sedem, argumentum autem rationem quae rei dubiae
  faciat fidem*** - the origin of the word "topic", and a definition that says *fidem facere*, produce
  belief, not produce truth.

### Changed
- **A TRANSLATION FAULT WAS CAUGHT BY `lint_translations.js` BEFORE RELEASE.** The first cut of
  **Topica 7-8** started the Latin at *Ut igitur earum rerum...*, but both translations rendered the
  preceding sentence (*Nos autem, quoniam in utraque summa utilitas est...*) as well - EN ratio 1.61,
  IT 1.64, against a band of 1.07-1.36. **The Latin was extended to cover it rather than the sentence
  dropped**, because it is the sentence that says which of the two subjects the book starts from.
  This is the third time the tool has paid for itself, and the exact fault it was written for in the
  v1.9.0 follow-up. `js/fragments.js` was reverted to HEAD and the batch rebuilt from scratch rather
  than patched in place.

### Notes on the source
- **`optgen` is pure ASCII and brackets both numerals** (`[I] [1]`, `[V]`), so spans are free. The
  `[V]` chapter numeral falls in the middle of the 13-14 fragment and is removed with a **`fix`**, so
  that the app shows only its own section markers - `normalise()` strips it on both sides, so the
  verification is unaffected. This is the first fragment to need that.
- **`topica` DOES carry mojibake**, unlike the rest of the rhetorical shelf: every Greek term on the
  page is mangled (*dialektikón*, *suzug¤a*, *§tumolog¤an*, *§nyÊmhma* and a dozen more). **Both
  excerpts are sited in the clean stretches**: sections 1-5 run clean up to the first bad byte inside
  section 6, and 7-8 are clean again after it.
- **No emendations in this release.** *Veliam* is a place name, not the capital-V-for-u convention.

Verification: **207 verbatim, 0 mismatched**; `lint_translations.js` **334 checked, 3 to look at**
(the same three documented in the tool's header, after the Topica fault was fixed). Cache-bust:
`?v=112` -> `?v=113`.

## [1.10.0] - 2026-08-31

**THE RHETORICAL GROUP GOES LIVE, +11.** De Oratore 5, Brutus 3, Orator 3 - three new works, and the
last of Cicero's four categories to be filled. Rhetorical **11 across 3 works**; Cicero **201 across
36 works** (Speeches 116 / Letters 26 / Philosophical 48 / **Rhetorical 11**); bank **361**.
All three works were already mapped in `sources.json` and pinned in `RHET_ORDER`; only the work
objects were missing, which is why the category has been invisible since v1.5.0 created it.

### Added - De Oratore (55 BC, dialogue set in 91)
- **I.32-33** *hoc enim uno praestamus vel maxime feris* - speech as the human differentia, then the
  culture-hero question: what else could have gathered the scattered, led them out of the wild and
  laid down ***leges, iudicia, iura***? The foundation text of the *studia humanitatis*.
- **I.150** ***Stilus optimus et praestantissimus dicendi effector ac magister***, with the
  parenthesis that gives it away - *est enim magni laboris, quem plerique fugimus*. Quintilian's
  *Institutio* X is an expansion of this paragraph.
- **II.35-36** ***Historia vero testis temporum, lux veritatis, vita memoriae, magistra vitae, nuntia
  vetustatis*** - **and it is a question, not a statement**, whose subject is *commendatur*, and whose
  point is that history belongs to the orator. Six *quis* questions in 35 build the run-up.
- **II.236** the ancient theory of laughter: *turpitudine et deformitate*, saved by *non turpiter* -
  the joke points at something shameful without being shameful. Then five verbs of damage in
  asyndeton. Cross-links to **Pro Caelio**.
- **III.213** ***Actio, inquam, in dicendo una dominatur***, Demosthenes' first/second/third, and the
  Aeschines anecdote ending ***quanto magis miraremini, si audissetis ipsum!***

### Added - Brutus (46 BC)
- **65** ***Catonem vero quis nostrorum oratorum ... legit?*** and the count: *amplius centum
  quinquaginta* speeches Cicero says he found and read. **Not one survives.** Cross-links to
  **Cato the Elder**, an app author, and to **De Senectute**.
- **262** ***nudi enim sunt, recti et venusti, omni ornatu orationis tamquam veste detracta*** - the
  verdict on **Caesar's** *commentarii*, which this app carries, written while Caesar was dictator.
  The *calamistris inurere* joke is Cicero's standing metaphor for overdressed prose.
- **316** Cicero on his own training with **Molon of Rhodes**, the river metaphor sustained across
  *redundantis / supra fluentis / extra ripas diffluentis*, and ***prope mutatus***.

### Added - Orator (46 BC)
- **69** ***ut probet, ut delectet, ut flectat***, and the mapping of the three *officia* onto the
  three *genera dicendi*. Augustine takes the triad into *De Doctrina Christiana* IV.
- **100-101** ***Nemo is, inquies, umquam fuit. Ne fuerit.*** - the Platonic *idea* of the orator,
  and a joke at the expense of the Antonius of **De Oratore**, who said he never existed.
- **120** ***Nescire autem quid ante quam natus sis acciderit, id est semper esse puerum***, restored
  to its context: item three on a professional syllabus, after civil law, and advertising **Atticus'**
  lost *Liber Annalis*.

### Notes on the source
- **All five rhetorical pages are pure ASCII** - no mojibake anywhere, unlike `paradoxa`.
- **`oratore1`-`oratore3` bracket BOTH numerals** (`[LVI] [213]`), so both are strippable and spans
  are free. **`brut`** brackets its arabic sections. **`orator` does not bracket its roman chapter
  numerals** (`XXI.`, `XXIX.`), which are therefore NOT strippable: `or.69` and `or.100` both start
  immediately after one, and no Orator fragment may cross a chapter break.
- **Two emendations, both declared.** *Vt* -> *Ut* (I.33), the capital-V-for-u convention already met
  in ad Brutum; and *deformitate - quadam continetur* -> *deformitate quadam continetur* (II.236),
  where a stray dash separates a noun from its adjective. The two other dashes in that sentence are a
  genuine parenthesis and are kept.
- **`sources.json` key `brutus` is shared by two authors** - Hortensius' single fragment IS a passage
  of Cicero's Brutus (§6) - and `verify.js` prints a NOTE saying so. The new Cicero fragments are
  §§65, 262 and 316, so there is no overlap with it.

Verification: **202 verbatim, 0 mismatched**; `lint_translations.js` **329 checked, 3 to look at**
(the same three documented in the tool's header). Cache-bust: `?v=111` -> `?v=112`.

### Follow-up (same day, no version bump) - the correlative in Somnium VI.15
The user caught it: the Latin *Quare **et** tibi, Publi, **et** piis omnibus* is a correlative, and the
English had it right as "**both** you, Publius, **and** all dutiful men", but the Italian rendered it
*e tu ... e tutti*, which is a calque of the Latin rather than Italian - a bare *e* after *Perciò*
reads as a stray conjunction. Now *sia tu, Publio, sia tutti gli uomini pii*. **The whole bank was
swept for the same shape** (a lone *e* opening a correlative after a connective) and this was the only
occurrence. No Latin touched, no version tag moved; the fragment stays `1.9.4`. Cache-bust: `?v=110` ->
`?v=111`.

## [1.9.4] - 2026-08-31

**THE PHILOSOPHICAL GROUP IS CLOSED, +6.** De Fato 3 (new work), De Re Publica 4 -> 5, Somnium
Scipionis 4 -> 5, Paradoxa Stoicorum 2 -> 3. Philosophical **10 works / 48**; Cicero **190 across 33
works**; bank **350**. De Fato sits in PHIL_ORDER straight after De Divinatione, whose sequel it is.

### Added
- **De Fato 10-11** Stilpo, and **Zopyrus the physiognomist telling Socrates he is stupid, dull and a
  womaniser** while Alcibiades laughs. Ends on the thesis of the whole book: ***non est id positum in
  naturalibus causis, sed in voluntate, studio, disciplina***. The sequel (Socrates conceding the
  diagnosis and claiming he beat it by reason) is at *Tusc.* IV.80 and is quoted in the analysis.
- **De Fato 28-30** the ***ignava ratio***, the lazy argument, and Chrysippus' answer: some things are
  *simplicia*, some *confatalia*. Milo cannot wrestle without an opponent, and ***tam enim est fatale
  medicum adhibere quam convalescere***. **Carries the Machiavelli cross-reference the user asked
  for**: *Il Principe* XXV opens with the same objection and answers it in the same shape, though
  Chrysippus defends total determinism while Machiavelli denies fortune is total. Trimmed, `[...]`.
- **De Fato 42-43** **the cylinder**, the most influential image in the free-will argument.
  *Volubilitas* - rollability - is the word Cicero has to build: the push is the *visum*, the rolling
  is *adsensio*, and the shape is yours. The quotation runs to its close so Chrysippus' own
  qualification (everything still happens *fato*) is inside the excerpt.
- **De Re Publica II.5-7** Romulus siting Rome away from the sea, and ***inportantur non merces solum
  adventiciae sed etiam mores***. Cross-links to **Cato the Elder**, whose *De Agri Cultura* preface
  is the same ideology. Trimmed, `[...]`, dropping the military half at section 6.
- **De Re Publica VI.15** ***nec iniussu eius ... ex hominum vita migrandum est***. The direct pair to
  **Tusculanae I.74**, twelve years later and in Cicero's own voice, and one of the routes by which
  the classical ban on suicide reached Christian Europe, through Macrobius.
- **Paradoxa Stoicorum 42-43** the sixth paradox, ***Animus oportet tuus se iudicet divitem***. Nine
  questions in a row; the same relocation of a word that **Paradoxa 34** performs on *libertas*.

### Changed
- **`caesar_era_draft.md`: De Fato added to the Main Works bibliography**, where it had been missing.
  Mirrored in `italian_translations_caesar.md` and regenerated with `node build_content_it.js`.
- **NEW `build_content.js`, and js/content.js was 2759 characters stale.** Over http the app fetches
  the era drafts live and `js/content.js` is only the `file://` fallback, so it is invisible during
  browser testing and had silently missed the v1.8.3 four-way split of Cicero's Main Works.
  `__ARCHAIC_MD__` was still byte-identical to its draft, `__CAESAR_MD__` was not. There was a
  generator for the Italian side (`build_content_it.js`) and none for the English; there is now.
  **Run it after editing any `*_era_draft.md`.**
- **Accuracy pass over all 8 pre-existing fragments of the touched works** (De Re Publica 4, Somnium
  4). Nothing needed changing this time.

### Notes on the source
- **`fato` has no non-ASCII characters at all**: the page transliterates its Greek into Latin letters
  (*Peri Dynaton*, *Logike*, *Argos Logos*), so unlike `paradoxa` there is no mojibake to route
  around. Markers are `[n]` and spans are free.
- **The Paradoxa excerpt still starts after a mojibake line.** The Greek running head of Paradox VI
  prints as *ÜOti mÒnow ... ploÊsiow*; the extract begins at *Quae est ista* and never touches it.
- **De Re Publica prints round-bracketed section numbers**, `(5)`, which `normalise()` has stripped
  since v1.9.0. The natural-law passage III.33 and the Ennius *moribus antiquis* of V.1 are **not on
  The Latin Library at all** - it prints only the palimpsest, so the sections quoted by Lactantius
  and Augustine are simply absent. That is why the fifth excerpt comes from book II.
- **Kept and flagged:** *quoi* for *cui* (Parad. 42), *inprimet* (Fat. 43), and the source's unclosed
  single dash at *-obstructas eas partes* (Fat. 10). **No emendations in this release.**

Verification: **191 verbatim, 0 mismatched**; `lint_translations.js` **318 checked, 3 to look at**
(the same three documented in the tool's header). Cache-bust: `?v=109` -> `?v=110`.

## [1.9.3] - 2026-08-30

**THE PHILOSOPHICAL GROUP IS FINISHED, +8.** Paradoxa Stoicorum 2 (new work), De Amicitia 5 -> 8,
De Senectute 5 -> 8. Philosophical **9 works / 42**; Cicero **184 across 32 works**; bank **344**.
The group now runs in composition order: De Re Publica 4 - Somnium Scipionis 4 - Paradoxa 2 -
Tusculanae 5 - De Natura Deorum 3 - De Divinatione 3 - De Senectute 8 - De Amicitia 8 - De Officiis 5.

### Added
- **Paradoxa Stoicorum 1-3** the preface to Brutus, with **Cato the Younger** holding the Senate with
  philosophy, the Stoic method mocked as *minutis interrogatiunculis quasi punctis*, and the creed of
  the whole rhetorical tradition: ***nihil est tam incredibile, quod non dicendo fiat probabile***.
  Cato had died at Utica months earlier; cross-links to **Tusculanae I.74**.
- **Paradoxa Stoicorum 34** ***Quid est enim libertas? Potestas vivendi, ut velis*** - the shortest
  definition of liberty in Latin, immediately narrowed by seven asyndetic relative clauses into
  "living as you ought", and closed by the tricolon *nihil faciat invitus, nihil dolens, nihil
  coactus*. Published in 46 BC with Caesar dictator. The *sapiens poeta* is usually taken to be
  **Appius Claudius Caecus**.
- **De Amicitia 44** the first law of friendship, drafted as a statute: *sanciatur*, *lex*, and **ten
  jussive subjunctives in a row**. Everything hangs on *honesta*, which is the answer to the Gracchan
  question of sections 36-43.
- **De Amicitia 88** Archytas of Tarentum on climbing to heaven with nobody to tell. **The Somnium
  Scipionis run backwards** (cross-links to De Re Publica VI.16). Grammatically the prize: a past
  contrary-to-fact protasis with a **future infinitive** apodosis inside *oratio obliqua*, followed by
  a plain past unreal condition.
- **De Amicitia 89** *Obsequium amicos, veritas odium parit*, quoted from **Terence**, whom Laelius
  calls *familiaris meus* - a wink at the ancient rumour that Scipio and Laelius wrote the comedies.
  Ends on ***aliter enim cum tyranno, aliter cum amico vivitur***, written months after the Ides.
- **De Senectute 15** the four charges, and therefore the **map of the whole dialogue**: the app's
  other De Senectute excerpts sit one in each of its four blocks. A textbook *partitio*, with
  *unam ... alteram ... tertiam ... quartam* and four subjunctives that concede nothing.
- **De Senectute 39-41** Archytas again, this time against pleasure - *nullam capitaliorem pestem
  quam voluptatem corporis*. **Reported speech from beginning to end**, which is the exercise. Aimed
  at Epicureanism, so it cross-links to **Lucretius**, and to **Tusculanae IV.68-69**.
- **De Senectute 62-63** ***miseram esse senectutem quae se oratione defenderet***, said inside a
  speech defending old age, plus the seven asyndetic passive infinitives of Roman deference
  (*salutari, adpeti, decedi, adsurgi, deduci, reduci, consuli*), three of them impersonal passives of
  intransitives.

### Changed
- **Accuracy pass over all 18 fragments of the two touched works**, new and old. One correction: the
  De Senectute 32 translation read "Milo of Croton", which is right but is not in the Latin, and the
  analysis already identifies him. The gloss was removed from both translations.
- **`tools/apply_batch.js`: `fix` now takes one pair OR an array of pairs.** De Senectute 39-41 spans
  three printed sections and needed two rewrites (`40.` and `41.` into `[40]` and `[41]`); the old
  single-pair form still works unchanged.

### Notes on the source
- **Three different marker styles again, and only one of them is a trap.** `paradoxa` and `amic` print
  `[n]`, so a fragment may span sections freely. `senectute` prints **a bare arabic number followed by
  a period** (`40. Hinc`), which `normalise()` **does** strip, so it may span too - but the printed
  style has to be rewritten to `[n]` with a `fix` pair, or the app would show the source's own
  numbering. Its **roman chapter numerals** (`VI.`, `XVIII.`) are NOT strippable, so no De Senectute
  fragment may cross one; both new spanning fragments were cut to stay clear of them.
- **Mojibake avoided, not emended.** `paradoxa` cannot set Greek: section 4 prints *parãdoja* for
  *paradoxa* and section 41 prints *ploÊsiow* for *plousios*. The preface excerpt stops at the end of
  section 3 and the wealth paradox was not used, so neither is reproduced.
- **Kept and flagged:** *volt* for *vult* (Parad. 34), *volgus* and *inmortalibus* (Parad. 1-3),
  *ecfrenate* and *inlecebris* (Sen. 39-41). All real Latin. **No emendations in this release.**

Verification: **185 verbatim, 0 mismatched**; `lint_translations.js` **312 checked, 3 to look at**
(the same three documented in the tool's header). Cache-bust: `?v=108` -> `?v=109`.

## [1.9.2] - 2026-08-30

**De Natura Deorum and De Divinatione, two new works, +6.** One excerpt per book of the *De Natura
Deorum*, so each school argues in its own voice, and 1 + 2 across the two books of the
*De Divinatione*. Philosophical **8 works / 34**; Cicero **176 across 31 works**; bank **336**.

### Added
- **De Natura Deorum I.18-19** the Epicurean Velleius, introduced *tamquam modo ex deorum concilio et
  ex Epicuri intermundiis descendisset*, takes Plato's craftsman god literally and asks for the
  building site: ***quae molitio, quae ferramenta, qui vectes, quae machinae, qui ministri***. The
  Stoic *Pronoea* is dismissed as *anum fatidicam*. Cross-links to **Tusculanae III.24** for the same
  trick of coining Latin philosophical vocabulary inside a parenthesis.
- **De Natura Deorum II.95** Aristotle's men who had lived their lives underground, quoted by the
  Stoic Balbus. **One sentence**: four pluperfect subjunctives of setting, a chain of *cum* clauses,
  and the main verb held to the last six words. It is a surviving fragment of Aristotle's lost
  *De philosophia* and exists only because Cicero copied it. Cross-links to **Lucretius**
  (*De Rerum Natura* II.1023-1039), who runs the same experiment and concludes the opposite.
- **De Natura Deorum III.5-6** Cotta, Academic sceptic and serving pontifex, on how he holds both
  offices: ***a te enim philosopho rationem accipere debeo religionis, maioribus autem nostris etiam
  nulla ratione reddita credere***. Three Roman *pontifices maximi* set against the first three heads
  of the Stoa. Trimmed, with the middle of section 5 marked `[...]`.
- **De Divinatione I.86** Quintus separates *cur fiat* from *fiat necne fiat* and answers with the
  magnet: nobody can explain it either, and you believe in it. The best argument in book I, and
  Cicero gave it to his brother rather than to a straw man.
- **De Divinatione II.52** the base-rate objection (*quota enim quaeque res evenit praedicta ab
  istis?*) and the coincidence objection in three lines, then Hannibal on *carunculae vitulinae*.
  **Caesar is the second example**, sailing for Africa against the chief haruspex. Cato the Elder's
  joke about two haruspices sits one sentence earlier, at II.51, and is quoted in the analysis.
- **De Divinatione II.148** the close of the last theological dialogue: ***nec vero superstitione
  tollenda religio tollitur***, opened by *explodatur*, a word from the theatre. The etymology of the
  pair is at **De Natura Deorum II.72**, in the same release's other work.

### Notes on the source
- **The two works are marked differently.** `nd1`-`nd3` print `[n]`, so a fragment may span two
  sections (I.18-19, III.5-6). `divinatione1`-`divinatione2` print a **roman chapter numeral plus a
  bare arabic section number** (`XXIV Vetus autem...`, ` 52 Quota enim...`), which `normalise()`
  cannot strip - the same trap as `tusc1` in v1.9.1. **Every De Divinatione fragment therefore stays
  inside one printed section run**, and its marker is supplied by the app. This rules out joining
  I.85-86 or II.51-52, both of which were wanted and both of which were cut back to one section.
- **Kept and flagged, not emended:** *rutundum* for *rotundum* (I.18) and *abundant i, qui* (II.95),
  where *i* is the old nominative plural of *is*. Both are real Latin and are printed as the source
  gives them. Also kept: `" Ain tu?"` at II.52, where The Latin Library sets a space after the
  opening quotation mark. **No emendations in this release.**

Verification: **177 verbatim, 0 mismatched**; `lint_translations.js` **304 checked, 3 to look at**
(the same three documented in the tool's header, none of them new). Cache-bust: `?v=106` -> `?v=107`.

### Follow-up (same day, no version bump) - two external cross-references
The user asked for both. Neither touches any Latin, so the fragments keep their `1.9.2` tags.
- **De Natura Deorum II.95 now points at Plato's cave.** Aristotle spent twenty years in Plato's
  school and the two thought experiments are built the same way - people who have never been outside,
  brought into the daylight - down to the furnishings, since Plato's prisoners watch shadows thrown by
  carried statues and Aristotle's people sit among *signis atque picturis*. They then go opposite ways:
  the cave is deprivation and the ascent leads away from the visible world, while Aristotle's rooms are
  beautiful and lit, nobody is a prisoner, and the sky proves its point by being looked at. **One says
  the world of the senses is the shadow; the other says it is the evidence.**
- **De Divinatione II.148 now points at Lucretius**, who performs the same operation from the opposite
  school and in verse: the *De Rerum Natura* destroys fear-driven cult and keeps its gods, and at
  V.1198-1203 redefines piety as looking on everything with a mind at peace. **The labels are swapped**
  - for Lucretius *religio* is the villain (*tantum religio potuit suadere malorum*) where Cicero
  blames *superstitio* - and it is Cicero's labels the modern languages kept. Noted in the analysis.

**Also fixed: three excerpts were rendering a stray asterisk.** `js/markdown.js` renders bold as
`/\*\*([^*]+?)\*\*/`, and the character class excludes `*`, so **a bold span cannot contain an
italic one**. `***word***` is fine - the engine finds the inner pair and the italic rule wraps it,
which is why the house style works - but `**a *b* c**` matches nothing and leaks a literal `*` onto
the page. Three fragments had been written that way and are now restructured so bold and italic sit
side by side: **De Re Publica I.45** (the Machiavelli note, v1.9.0), **Tusculanae IV.68-69** (the
*Medea Exul* of Ennius, v1.9.1) and the new **De Divinatione II.148** note. The whole bank was then
re-rendered field by field and no leftover asterisk remains anywhere. No Latin was touched and no
version tag moved.

**Also fixed:** the v1.9.2 entry in `js/changelog.js` had gone in with **NFD (decomposed) accents** in
its Italian - 28 combining marks, where every other entry in the file is NFC. It renders identically
and is invisible in a diff, but it breaks string matching against the file, which is how it was found.
The whole file is normalised to NFC; nothing but the v1.9.2 entry changed. Cache-bust: `?v=107` ->
`?v=108`.

## [1.9.1] - 2026-08-30

**Tusculanae Disputationes, new work, +5.** One excerpt from each of four books. Philosophical
**6 works / 28**; Cicero **170 across 29 works**; bank **330**.

### Added
- **I.74** the hardest case for book I's own thesis: if death is no evil, why is suicide forbidden? The
  answer is a legal fiction - *vetat enim dominans ille in nobis deus iniussu hinc nos suo demigrare*,
  but Cato was *evocatus atque emissus*, discharged rather than deserting. Ends on
  ***tota philosophorum vita commentatio mortis est***. **Cato the Younger had died at Utica the year
  before.**
- **II.41** the gladiators, *aut perditi homines aut barbari* - four exclamations and four questions,
  each shorter than the last, arguing that endurance is training and not nature.
- **III.24** ***est igitur causa omnis in opinione***, and Cicero building a Latin vocabulary for Greek
  psychology as he goes (*perturbatio* for *pathos*). Cross-links to **Att. XII.14/XII.15**, written the
  same year, where the man who wrote it is losing a fight with his own weeping.
- **V.61-62** the sword of Damocles. **This passage is the origin of the phrase** - no earlier telling
  survives. Six clauses of inventory, then one detail: *saeta equina*.
- **V.64-66** Cicero as quaestor finding the lost tomb of Archimedes in the brambles, and the closing
  sting *nisi ab homine Arpinate didicisset*.

### Notes on the source
- **The five books are marked three different ways.** `tusc1` uses roman chapter numerals plus **bare
  arabic section digits** (`XXXI. 75`), which `normalise()` cannot strip; `tusc2` has **no markers at
  all**; `tusc3`-`tusc5` use `[n]` - and `tusc3` sometimes prints **`[24 ]` with a space**, which the
  `/\[\d+\]/` rule also misses. Every extraction here therefore starts after any numeral and stays
  inside one printed section run, with the markers supplied by the app.
- **Emended:** *lnmissi* -> *Inmissi* (V.65), a capital I scanned as a lowercase l.

Verification: **171 verbatim, 0 mismatched**; `lint_translations.js` **5 checked, 0 to look at**.
Cache-bust: `?v=104` -> `?v=105`, then `?v=106` with the recomposition below.

### Same-day recomposition - book IV joins, Archimedes steps aside
The user asked why book IV had been skipped while book V supplied two excerpts. The honest answer is
that the five were picked by fame of individual passages rather than by coverage of the work, and the
release notes then described the result as if it had been a plan. Corrected: the five now cover **one
book each**. No net change in count, so this stays **v1.9.1**; cache `?v=105` -> `?v=106`.

- **Added, Tusculanae IV.68-69** - *totus vero iste, qui volgo appellatur amor ... tantae levitatis est*.
  Love is not a divinity but an illness, and Cicero prosecutes it with the poets' own evidence: comedy
  is disqualified as an interested witness (*quae, si haec flagitia non probaremus, nulla esset omnino*)
  and tragedy called instead. **Three of the names in it are authors this app already holds** -
  **Caecilius Statius**, quoted for the view being demolished; **Ennius**, whose *Medea Exul* supplies
  *Tu me amoris magis quam honoris servavisti gratia*; and the same Medea that **Pro Caelio 18** uses
  against Clodia. The analysis also sets the passage against **Lucretius**, *De Rerum Natura*
  IV.1058-1287, at the user's request: two philosophers who agree on almost nothing reach the same
  diagnosis, that love is *morbus* - and **Ad Quintum fratrem II.9** in this app proves Cicero had read
  him. Two emendations: the source prints a digit **0** for *O*, and mojibake for *poeticam*; the excerpt
  also steps over a lacuna inside the Caecilius quotation.
- **Removed, Tusculanae V.64-66** (Archimedes' tomb). **Not scrapped** - recorded as a benched candidate
  in `practice_fragments_reference.md`, with its spec line, prefix, citation, emendation and the commit
  to recover its prose from, to be restored first if the Tusculans are ever expanded past 5.
  **This is the first deliberate deletion of a live fragment in the project**, and the first use of the
  `deleted` bucket in `js/changelog.js`, which had been empty in every release since launch.

Verification: **171 verbatim, 0 mismatched** (unchanged - one out, one in);
`lint_translations.js` **5 checked, 0 to look at**.


## [1.9.0] - 2026-08-29

**THE PHILOSOPHICAL GROUP GOES LIVE, +13.** Three new works: **De Officiis 5**, **De Re Publica 4**,
**Somnium Scipionis 4**. Philosophical now **5 works / 23**; Cicero **165 across 28 works**; bank **325**.

### Added - De Officiis
**I.22** *non nobis solum nati sumus* (one sentence, two *quoniam* premises from two different schools,
and *vindicat* making the self into property with prior liens on it) · **I.77** *cedant arma togae* -
Cicero quoting his own most-mocked verse without naming its author (cross-ref **In Catilinam**,
**Philippica II**) · **I.85** the two Platonic precepts, with *tutela* turning public office into
fiduciary duty, closing on *pauci universorum* · **III.38-39** the ring of Gyges, told fast in a chain
of perfects and then turned on the reader: ***sisne facturus?*** · **III.99** Regulus, where Cicero
gives the wrong answer its best case at length before answering in two words.

### Added - De Re Publica
**I.39** ***res publica res populi***, and the two conditions *iuris consensu et utilitatis communione*
(the sentence Augustine used in *City of God* XIX to argue Rome was never a commonwealth) · **I.45** the
mixed constitution, with three incompatible metaphors piled up · **I.68** *ex hac maxima libertate
tyrannus gignitur*, argued from weather, farming and medicine, and running on five forms of *nimius* ·
**II.1-2** *non unius ingenio sed multorum* - **cut so that the bare *is* opening section 2 keeps its
antecedent**, which is Cato, named in the first piece.

### Added - Somnium Scipionis (its own work, cited De Re Publica VI.n)
**VI.13** the place in heaven for statesmen, and *iure sociati* echoing the definition at I.39 ·
**VI.16** ***quasi punctum*** - the earth from above, with *paenitet* making the reaction shame rather
than wonder · **VI.18-19** the music of the spheres and the deaf villagers at the Nile cataracts ·
**VI.26** ***mens cuiusque is est quisque*** and *deum te igitur scito esse*, with the conditional that
defines the term before applying it.

### Changed
- **`normalise()` learned the parenthesised marker style.** De Officiis uses `[n]`, but De Re Publica
  and the Somnium print `(13)`. The verifier stripped `[13]` and `13.` but not `(13)`, so a fragment
  carrying the app's usual markers would have failed against perfectly good source text. Both sides get
  the treatment, so it can only ever cancel a marker.
- **`create_works.js`** now creates the three works; **Somnium Scipionis is a separate work** at the
  user's request - it is what students are set, and it survived by a different route (quoted whole in
  Macrobius, while books I-V had to be recovered from a palimpsest in 1819). It is still cited
  `De Re Publica VI.n`, and `PHIL_ORDER` pins it straight after `de-re-publica`.

**Cato the Elder keeps surfacing**, and he is an author in the Archaic era of this app: De Re Publica II
credits him with the book's central idea, and he is the speaker of the whole **De Senectute**.

Verification: **166 verbatim, 0 mismatched**. Cache-bust: `?v=102` -> `?v=103`, then `?v=104` with
the follow-up below.

### Same-day follow-up - two translations covered Latin the excerpts did not
Found by the user reading the new excerpts. **A new class of error for this project**, and one neither
existing check could see: `verify.js` proves the Latin is genuine, and the accuracy pass checks that a
translation says what the Latin says - but nothing was checking that a translation covers **exactly** the
Latin present and no more. No new excerpts, so this stays **v1.9.0**; cache `?v=103` -> `?v=104`.

- **De Officiis III.99** was translated with its opening sentence, *Sed omittamus et fabulas et externa;
  ad rem factam nostramque veniamus*, which the extraction had not included. Re-extracted with it.
  The sentence matters: it is Cicero telling his son that Roman history has better arguments in it than
  Greek philosophy, immediately after the Greek fable of Gyges.
- **Somnium Scipionis VI.18-19** was translated with its closing sentence, *Haec ego admirans referebam
  tamen oculos ad terram identidem*, likewise missing from the Latin. Restored - and it is the human
  beat the passage needs, Scipio glancing back down at home while being shown the harmony of the cosmos.

**New tool: `tools/lint_translations.js`.** A translation runs at a fairly stable multiple of its Latin,
so a fragment carrying an extra sentence in one language shows up as a length outlier. Across the bank
the English/Latin ratio has a median of 1.21 and sits inside 1.07-1.36 for ninety per cent of fragments;
**the two faulty ones measured 1.43 and 1.50.** The lint reports anything outside the band, skipping
fragments under 250 characters of Latin (where a four-word line of Ennius can legitimately need three
times its length in English) and ignoring the italic provenance note that unsourced fragments carry
inside their `latin` field. It flags **3 of 293**, all three checked by hand and recorded in the tool's
header as known-good: De Agri Cultura cap. 5, Pro Milone 57 and Philippica I.26 sit near 1.50 because
their Latin is exceptionally terse. A flag is a prompt to look, not a failure.

### Same-day follow-up - two analysis notes added at the user's request
- **De Re Publica I.45** now traces Polybius' **anacyclosis** forward to **Machiavelli**, *Discorsi*
  I.2, who rehearses the cycle and then breaks it: a state will rarely live long enough to complete the
  circuit, because a better-ordered neighbour will conquer it first, so chance and outside force get a
  vote the Greek scheme did not give them. What Machiavelli keeps is what Cicero keeps - the mixed
  constitution, with Rome as the proof.
- **Somnium Scipionis VI.16** now says why the passage matters: it is the earliest sustained description
  in Latin of the earth seen from outside, and the ancestor of the whole European tradition of the
  motif. The Greek precedent is the myth closing Plato's *Phaedo*, which lacks the observer looking down
  at his own empire. **Dante is reading this passage, through Macrobius, when he calls the earth
  *l'aiuola che ci fa tanto feroci* in *Paradiso* XXII.** The note also makes the wider point plainly:
  the philosophical works are why Cicero was read for two thousand years, and none of this sounds like
  the man of the Catilinarians.


## [1.8.4] - 2026-08-29

**De Senectute, new work, +5.** The philosophical group reaches **2 works / 10**. Cicero **152 across
25 works**, bank **312**.

### Added
- **§17** the helmsman: three *alii* clauses of sailors in motion against *ille autem clavum tenens
  quietus sedeat in puppi*, closing on *non viribus ... sed consilio, auctoritate, sententia*.
- **§32-33** Milo of Croton carrying an ox across the stadium at Olympia, set against *Pythagorae vires
  ingeni*, and then ***tempestivitas*** - the ripeness proper to each age.
- **§51-52** farming. The accountancy metaphor (*numquam recusat imperium nec umquam sine usura
  reddit ... maiore cum faenore*) and then twelve lines following a seed to the ear of wheat, one verb
  per stage, with the coinage *herbescentem viriditatem* and the false etymology of *occatio*.
- **§70** *neque sapientibus usque ad 'Plaudite' veniendum est* - the actor who need not stay for the
  curtain line, answered by the farmer's year.
- **§84** the last page: *ex vita ita discedo tamquam ex hospitio, non tamquam e domo*, *O praeclarum
  diem*, and his dead son.

**Cross-references built in.** The speaker is **Marcus Porcius Cato** of the Archaic era, so §51-52
points at the app's ten *De Agri Cultura* excerpts - the same man on the same subject, one in clipped
instructions and one in a twelve-line period. §70's *Plaudite* points at **Plautus** and **Terence**,
whose complete comedies all end on that word. §84 points at **De Amicitia 102**: same year, same frame,
same dedicatee, both ending on a dead man the speaker expects to see again.

### Notes on the source
- **TLL prints this text as `I.1.`, chapter plus section, not `[n]`** - and it **omits the number for
  section 33 entirely**. Every extraction therefore starts at the first Latin word and the markers are
  supplied as a prefix or a join; `normalise()` strips both styles, so verification is unaffected.
- **Emended:** *fcontra* -> *contra* in §52, a stray letter and not a word.
- **Kept as printed:** the editions differ over *ut* / *et* before *ex vita ita discedo* in §84. Both are
  real words and the sense is the same either way, so the source's reading stands and the analysis says
  so - rule 3, not rule 1.

Verification: **153 verbatim, 0 mismatched**. Cache-bust: `?v=101` -> `?v=102`.

## [1.8.3] - 2026-08-29

**The philosophical works begin, +4.** De Amicitia 1 -> 5, and all the structural work for the two
remaining Cicero groups lands in this release so that the eight that follow are pure content. Cicero
**147**, bank **307**.

### Added - De Amicitia 1 -> 5
- **§22** the case for friendship: *quid dulcius quam habere quicum omnia audeas sic loqui ut tecum?*,
  the five-fold *divitiae, ut utare ... valetudo, ut dolore careas* list, and **Ennius quoted by name**
  for *vita vitalis*.
- **§64** *amicus certus in re incerta cernitur* - **the best-known surviving line of Ennius**, dropped
  in as a proverb - inside a much colder argument about why friendship fails in public life.
- **§79** the shortest excerpt in the work, and the coldest: *amicos tamquam pecudes*.
- **§102** the last page, *mihi quidem Scipio ... vivit tamen semperque vivet*.
Both Ennius quotations cross-link to **Quintus Ennius** in the Archaic era; §102 cross-links to
**Ad Familiares V.7** and forward to the **Somnium Scipionis**.

### Changed - the author page now splits the works four ways
- `caesar_era_draft.md` listed Main Works as Orations / Philosophical Works / Letters and **filed
  *De Oratore* under Philosophical Works**, which is wrong: it is a book about oratory, not about how
  to live. There is now a **Rhetorical Works** heading holding De Oratore, Brutus, Orator, De Optimo
  Genere Oratorum and Topica - **three of which the page had never mentioned at all**. The
  philosophical list gains De Officiis, De Divinatione and Paradoxa Stoicorum, and the De Re Publica
  note now explains the palimpsest and why the Somnium Scipionis travelled separately.
- The same edit was made to `italian_translations_caesar.md` and `js/content-it.js` regenerated. The
  sub-headings are bold lines, not `##`, so `classifySection` still sees one section and **no parser
  change was needed**.

### Fixed - two fragments that had never been verified, and one that contradicted itself
- **`de-amicitia` was the last Cicero work missing from `sources.json`**, so `verify.js` had been
  skipping its launch-era §20 since launch. Mapped; **the Latin is exact**. But the accuracy pass found
  the **translations contradicting the app's own analysis**: the analysis correctly calls *haud scio an*
  "a formula introducing a confident claim in polite disguise", while both translations rendered it as
  genuine hesitation ("I am not sure whether"), and both dropped the ablative of comparison *qua*, so
  "nothing better **than friendship**" became just "nothing better". Fixed in EN and IT; **version stays
  1.0.0**. It was also the only Cicero fragment with no `[n]` marker - now `[20]`.
- **Hortensius' single fragment came under verification too, and passes.** It survives only because
  Cicero quotes it, so it lives on `cicero/brut` - mapped today for Cicero's Brutus. That is why the
  verbatim count rose by **six** and not four.

### Changed - tools, all preparation for the eight releases that follow
- **`sources.json`: all 14 philosophical and rhetorical works mapped at once**, so every work is
  covered by `verify.js` from the moment it is created and the count can only go up.
- **`verify.js` now prints a NOTE when one `sources.json` key serves two authors.** The file is keyed by
  work id alone, but work ids are only unique *per author* (`getWork` takes a slug too). Cicero's Brutus
  will collide with Hortensius' work of the same id in v1.10.0. Here that is harmless - both genuinely
  point at `cicero/brut` - but a shared key where the two needed different pages would break one of
  them in silence. Tested by simulating the v1.10.0 state: the NOTE fires.
- **`reorder_works.js`: every bucket now has an explicit order**, not just the speeches. `PHIL_ORDER`
  and `RHET_ORDER` are chronological by composition, with `somnium-scipionis` pinned straight after
  `de-re-publica` because it is its sixth book; `LETTER_ORDER` is manuscript order. Adding a work from
  now on means adding its id to a list.
- **`apply_batch.js`: the book-aware sort key now accepts a range.** `(De Oratore I.16-18)` did not
  match `/([IVXLCDM]+)\.(\d+)([a-z]?)\)$/`, so it fell through to the plain-digits rule and lost the
  book number, which would have put De Oratore III.5 ahead of I.16.

Verification: **148 verbatim, 0 mismatched** (was 142). Cache-bust: `?v=100` -> `?v=101`.

## [1.8.2] - 2026-08-28

**THE LETTERS ARE FINISHED, +5.** **Ad Atticum 5 -> 8** and **Ad Familiares 6 -> 8**, the sizes the user
chose. Letters **26 across 4 works** (Atticum 8, Familiares 8, ad Quintum 5, ad Brutum 5), Cicero **143
across 24 works**, bank **303**.

### Added
- **Ad Atticum IV.1** - the return from exile, September 57. Tullia waiting at Brundisium on her own
  birthday, then the *nomenclator*, the steps of the temples *ab infima plebe*, and the walk up to the
  Capitol. Deliberately the middle panel of three: **Fam. XIV.4** is the journey out of Italy from the
  same town, and **Att. XII.15** is the same daughter dead sixteen years later.
- **Ad Atticum VII.7** - *ego quos tu bonos esse dicas non intellego*, three weeks before the Rubicon.
  Cicero tests the optimates' word for themselves against each order in turn and finds nothing behind
  it, ending on the landowners who will accept a monarchy *dum modo otiosi essent*. Pairs with
  **VII.11**.
- **Ad Atticum XII.14** - 8 March 45, the day before the letter about the wood. *Feci quod profecto ante
  me nemo ut ipse me per litteras consolarer*: the composition record of the lost **Consolatio**. Like
  the Lucretius verdict in **Q.fr. II.9**, a place where the correspondence is the only witness to a
  piece of literary history.
- **Ad Familiares V.2** - the reply to Metellus Celer, January 62. Almost entirely one chain of oratio
  obliqua several layers deep, reconstructing what Cicero says he said in the Senate. Prints the
  **S. T. E. Q. V. B. E. formula written out in full**, where V.7 in the same work has the initials.
- **Ad Familiares V.15** - June 45, to Lucceius. *Dicerem "iucundus," nisi id verbum in omne tempus
  perdidissem.* **Deliberately the same correspondent as V.12, eleven years later**, and it should be
  read straight after it: in 56 he wants his name made immortal, in 45 he reads *non ut ... medicinam
  perpetuam, sed ut exiguam oblivionem doloris petam*.

### Changed
- **`cicero/att4` added to `sources.json` and fetched.** The app had books I, VII and XII, covering
  68-60 and 50-45 BC, so **the exile, the return and the whole first-triumvirate period were
  unreachable**. Book IV closes an eleven-year hole in the middle of the collection.

### Not fixed, deliberately
- **Att. IV.1 cuts one clause** because the source prints *Brundinisorum*, and the texts in circulation
  disagree about what belongs there (*Brundisinorum*, *Brundisiorum*). **Where the witnesses disagree
  the reading is a variant, not a slip**, so the mend-first rule does not apply and the excerpt trims
  past it. Contrast the emendations in v1.8.0-1.8.1, every one of which had exactly one possible reading.
- **Fam. V.2 stops where it does** because the next sentence prints *iuiucunda*, which could stand for
  either *iucunda* or *iniucunda* - opposite meanings, so a place to cut rather than mend.

Verification: **142 verbatim, 0 mismatched**. Cache-bust: `?v=98` -> `?v=99`, then `?v=100` with
the follow-up below.

### Same-day follow-up - the user re-examined the trims, and was right on all three
No new excerpts, so this stays **v1.8.2**; cache `?v=99` -> `?v=100`. **The rule changes:
the test is whether the printed form is a Latin word, not how many sites print it.**

- **Ad Atticum IV.1: *Brundinisorum* -> *Brundisinorum*, and the excerpt now runs whole.** The user
  pointed out that the trim was too cautious and that the third-party *Brundisiorum* is not Latin. Both
  true - and *Brundinisorum* is not Latin either: the town is *Brundisium*, its people are the
  *Brundisini*, so the genitive plural is *Brundisinorum*. **The proof is inside the passage**, which
  prints *Brundisinae coloniae*, *Brundisi* and *a Brundisinis* within a few lines. Only this one form
  has its letters transposed. Internal evidence of that kind outranks any number of websites.
- **Ad Familiares V.2: *iuiucunda* -> *iniucunda*, and the excerpt now runs to the end of the thought.**
  I had claimed the form could stand for either *iucunda* or *iniucunda* and was therefore unresolvable.
  **The context resolves it**, exactly as the user argued: *mediocris quidam est risus consecutus*
  follows immediately, and "the speech seemed not pleasing, and a certain moderate laughter followed"
  contradicts itself. *Non iniucunda*, the litotes Cicero uses constantly, is the reading. An *n* read
  as a *u* is the commonest confusion in a manuscript hand.
- **Ad Brutum I.15: *immicus* -> *inimicus* and *ahenum* -> *alienum*; the fragment is continuous from
  section 3 into section 4.** This is the one that exposes the flaw. I had kept *immicus* on the ground
  that **Perseus prints it too**, and called it a transmitted reading - but **two digital texts descended
  from the same printed edition are not two independent witnesses**, and a form that does not exist in
  the language is a defect however many sites reproduce it. *Ahenum* ("bronze cauldron") in
  *aperire non ahenum puto* falls the same way, so mending it lets the two sections join.

**The revised rule, now in `tools/README.md` and the reference sheet.** (1) Not a Latin word -> defect ->
emend and declare. (2) Where more than one correction is formally possible, the context decides, and
internal evidence from the same passage beats everything. (3) A form that IS real Latin, however odd,
is kept and flagged - *Illias*, *inplevit*, *quom*, *memorabilis*, *paullo*. (4) Trim only where
independent editions genuinely disagree and both readings are real words, or where the text is beyond
restoring - with the standing exception that a trim must never cost the reader an antecedent.


## [1.8.1] - 2026-08-28

**The two short letter collections filled out, +5.** **Ad Quintum fratrem 3 -> 5** and **Ad Brutum
3 -> 5**, the half of the extension plan that needed no decision, plus **Ad Familiares 5 -> 6** with a
letter that is not by Cicero. Letters **21 across 4 works**, Cicero **138**, bank **298**.

### Added
- **Ad Quintum fratrem III.1** - Cicero inspecting his brother's building sites while Quintus is in
  Gaul: the water supply, the stucco, the ceilings he sends back, and *Diphilum Diphilo tardiorem*,
  the contractor who will *aliquando perpendiculo et linea discet uti*. Deliberately the plainest,
  most concrete Latin in the section, and full of building vocabulary.
- **Ad Quintum fratrem III.5** - the **De Re Publica** taken apart and redesigned, on Sallustius'
  advice, because a consular should speak in his own voice rather than hide behind Scipio's circle.
  **The hardest Latin in the Letters by a distance**: one period after the first clause, and its second
  half is oratio obliqua with five infinitives. Cross-links to **Q.fr. II.9** (the same Sallustius) and
  **Fam. V.7** (the Africanus/Laelius pairing).
- **Ad Brutum I.9** - the consolation for Porcia, which is really Cicero returning the letter Brutus
  sent him after Tullia died, telling-off included. *Tibi nunc populo et scaenae, ut dicitur,
  serviendum est.* Cross-links to **Att. XII.15**.
- **Ad Brutum I.15** - sections 3 and 4: Solon's *praemio et poena* answering both of Cicero's critics
  at once, then the verdict on the Ides of March and *instrumentum regni delatum ad Lepidum et
  Antonium*.
- **Ad Familiares XVI.8** - **not by Cicero**: Quintus writes to Tiro, three months after Marcus did in
  XVI.1, quoting Euripides at him about cold and delicate skin. Book XVI keeps what arrived as well as
  what was sent, and the pairing puts the whole household on one page.

### Fixed - two silent cache faults, both of the same family
- **`fetch_sources.js` assumed every page was single-byte.** `cicero/fratrem3` is served as **UTF-16
  with a BOM**, so decoding it as latin1 produced a cache file in which every character was separated
  by a NUL - which `strip.js` then turned into a page of spaced-out single letters. Nothing errored;
  the file was simply unusable, and a fragment sourced from it would have failed verification for no
  visible reason. The fetcher now checks the BOM (LE and BE) before decoding. **Both new Ad Quintum
  excerpts come from that book**, which is why this surfaced now.
- **`strip.js` left named HTML entities undecoded.** `&ocirc;` and `&ecirc;` are all over the
  transliterated Greek of ad Quintum III and ad Brutum I, and `&Ccedil;` appears once; they were being
  cached literally. Accent entities, `&ccedil;`, `&ntilde;` and any numeric entity are now decoded.
- **Every page re-fetched with `--force`** afterwards, and the whole bank re-verified, to prove nothing
  else had been quietly damaged: **0 mismatched** before the new batch, **137 verbatim, 0 mismatched**
  after it.

### Fixed - text and translation
- **Ad Familiares XVI.8's Greek is restored.** The source cannot set Greek on that page: both of
  Quintus' Greek phrases print as runs of stray Latin letters from a symbol font, and **the Euripides
  line is printed twice**. Declared with `emend`: the app prints ἀκίνδυνα μὲν χρονιώτερα δέ and
  ψῦχος δὲ λεπτῷ χρωτὶ πολεμιώτατον, the line once. The decoding was supplied by the user from a text
  that renders the Greek properly. Note the fragment builds its emendation anchors **by slicing the
  extracted passage**, since retyping a run of replacement characters by hand is exactly what the
  pipeline exists to prevent.
- **Ad Quintum fratrem III.5:** *ferris* -> *feriis* and *consulibis* -> *consulibus*, both checked
  against another text of the letter.
- **Ad Brutum I.3a (v1.8.0, tag unchanged):** *nam Pansa fugerat* says Pansa **fled**; both translations
  had softened it to "withdrew", losing a pointedly unkind verb.

### Not fixed, deliberately - where the mend-first rule stops
- **Ad Brutum I.15 prints *immicus* for *inimicus*.** Perseus prints it too, so it is a **transmitted
  reading**, not a slip of our source, and it is kept exactly as it stands and flagged in the analysis -
  the precedent is *Illias* (Arch. 24) and *inplevit* (Phil. II.63).
- **The same letter has a clause between daggers**, `+neque solum ut Solonis dictum usurpem+`, the
  editors' mark for a text nobody could repair. A corruption that cannot be resolved is reported, not
  mended, so the fragment cuts around it - which is why its second piece opens on *is* with Solon named
  only in the omitted words.

Cache-bust: `?v=96` -> `?v=97`, then `?v=98` with the follow-up below.

### Same-day follow-up - the daggered clause goes back into Ad Brutum I.15
The user's catch, and a correction to the call made a few hours earlier. Cutting around the crux also
cut out **Solon's name**, so the excerpt's second piece opened on a bare *is* whose antecedent was
nowhere in the fragment: unusable for anyone actually translating it, unless they happened to already
know the sentence. **A crux is a thing to print and explain, not a thing to hide.** The clause is
restored exactly as the source prints it, `+neque solum ut Solonis dictum usurpem+`, and the analysis
now says in both languages what daggers mean - that editors use them to mark a passage they believe is
damaged and cannot repair, and that the words between them should be read with that warning attached.
The fragment drops from **three pieces to two** and reads continuously through section 3.

The rule this refines: **trimming around an unrepairable reading is right only when the trim costs
nothing the reader needs.** When it removes an antecedent, a subject or anything else the rest of the
passage depends on, print the damaged text with its daggers and explain it instead.

Not changed, for the same reason as before: *ahenum* for *alienum* in the sentence that would join
sections 3 and 4 is printed by Perseus as well as by our source, so it is transmitted rather than a site
typo, and the fragment still cuts before section 4 rather than reproducing it.

No new excerpts, so this stays **v1.8.1** and the NEW! banners do not move. Cache `?v=97` -> `?v=98`.


## [1.8.0] - 2026-08-27

**Cicero's Letters open properly: +15 excerpts, three new works.** The `letters` group went from one
work with one launch-era fragment to **four works and 16 fragments**: Ad Atticum 1 -> **5**,
**Ad Familiares 5**, **Ad Quintum fratrem 3**, **Ad Brutum 3** (weighted by the size of each
collection, agreed with the user: Atticus and Familiares are 16 books each, ad Quintum 3, ad Brutum 2).
Cicero is now **133 across 24 works**; the bank is **293**. All four collections are flat siblings -
four buttons is not clutter, so this group does not need the nested chooser the Speeches got in v1.7.8.

### Added - the passages
- **Ad Atticum** (`att1`, `att7`, `att12`): **I.2** the birth of his son announced one line above the
  plan to defend **Catiline**, his rival for the consulship (cross-links to In Catilinam); **I.18**
  *fucosae amicitiae*, the packed hall and *reperire ex magna turba neminem possumus*; **VII.11**
  *utrum de imperatore populi Romani an de Hannibale loquimur?* and the Pompey dialogue *non est in
  parietibus res publica / at in aris et focis*; **XII.15** the whole letter from Astura after Tullia's
  death, *sed adhuc pares non sumus*.
- **Ad Familiares** (`fam5`, `fam14`, `fam16`): **V.7** the frosty reply to Pompey, opening on the
  abbreviated formula **S. T. E. Q. V. B. E.**; **V.12** *epistula enim non erubescit* to Lucceius;
  **XIV.4** exile at Brundisium; **XIV.20** the four-line bathtub note to the same wife fourteen years
  later, deliberately placed in the same work; **XVI.1** to Tiro, left ill at Patrae.
- **Ad Quintum fratrem** (`fratrem1`, **`fratrem2` - newly fetched for this release**): **I.1** the
  Cyropaedia and *imperium ita datum est ut redderent*; **I.3** *mi frater, mi frater, mi frater* and
  *effigiem spirantis mortui*; **II.9** *epistulae nostrae debent interdum alucinari* + **the Lucretius
  verdict**, *multis luminibus ingenii, multae etiam artis* - the only contemporary judgement on the
  De Rerum Natura that survives, and a forward cross-link to the Lucretius entry.
- **Ad Brutum** (`adbrutum1`): **I.3** *Vtinam tam facile eum florentem ... regere ac tenere possimus
  quam facile adhuc tenuimus!*; **I.3a** Hirtius dead at Mutina (cross-links to the Hirtius entry);
  **I.14** *breves litterae tuae -- breves dico, immo nullae*.

### Fixed - the oldest Cicero fragment, checked for the first time
- **`ad-atticum` was never in `sources.json`**, so its launch-era fragment (Att. I.16, hand-typed in
  v1.0.0 before the pipeline existed) had never been through `verify.js`. Mapping the work exposed it
  immediately: the app printed a comma the source does not (*pleno foro servorum, XXV*). Removed.
- The accuracy pass over the same fragment found **three translation errors**: *promisit, intercessit,
  dedit* is a bribe paid in stages (promised / stood surety / paid), not somebody interceding; and the
  *perire* / *perdere omnia* pairing had been flattened in both languages. Fixed in EN and IT.
  **Its `version` stays 1.0.0** - the tag records first-added, never last-edited.
- **`ad-atticum` and `de-amicitia` had no `labelIt`**, the only two Cicero works without one, so the
  Italian chooser was showing English labels. Added.

### Changed - tools
- **`apply_batch.js` sorts letters by BOOK then letter.** The old key read the last number in the
  citation, so Att. VII.11 sorted between I.2 and I.16. A citation ending `<ROMAN>.<n>` now scores
  `book * 100000 + n * 10`, with `+1` for a manuscript doublet suffix (Ad Brutum **I.3a**). Speech
  citations that end the same way (In Catilinam I.33) all share one book inside their work, so their
  order is untouched.
- **`normalise()` in `strip.js` now ignores whitespace around punctuation.** The Latin Library sets one
  quoted question in Att. I.16 as `" praesidium a nobis postulabatis ?`, with a space after the opening
  quote and before the mark. That is typesetting, not a reading. Both sides of the comparison get the
  same treatment, so this can only ever cancel a whitespace difference - no two different sequences of
  letters can be made to match by it.
- **`sources.json`:** the four letter collections moved out of `_notLive` and are now verified;
  `cicero/fratrem2` added. `_notLive` keeps its comment (and the `ver1` correction) but is now empty.

Verification: **132 verbatim, 0 mismatched** (was 116 - the 15 new fragments plus Att. I.16, now
covered for the first time). Cache-bust: `?v=94` -> `?v=95`, then `?v=96` with the follow-up below.

### Same-day follow-up - mend the source, do not trim past it
The user's call, reversing the older default: where The Latin Library has a plain defect and the right
reading is certain, **correct it and say so** rather than cutting the sentence out. Poesia Latina was
unreachable (connection refused on every attempt, http and https), so each reading was checked against
another text of the letter instead. No new excerpts, so this stays **v1.8.0** and the NEW! banners do
not move; cache `?v=95` -> `?v=96`.

- **Ad Atticum I.18 now starts where the letter starts.** Three declared emendations: *uam* -> *quam*
  and *que* -> *quae* in the opening sentence, and a full stop after *destitutus* where the *ita ... ut*
  construction needs a comma. The excerpt is now **one continuous passage** with no cut at all, and it
  recovers the sentence the letter is famous for (*Nihil mihi nunc scito tam deesse quam hominem eum ...
  nihil fingam, nihil dissimulem, nihil obtegam*), the Greek *aphelestatos*, the Metellus joke
  (*litus atque aer et solitudo mera*) and *mellito Cicerone*, the four-year-old son whose birth is
  announced in Att. I.2.
- **Ad Familiares V.12** recovers *neque tamen ignoro, quam impudenter faciam* (*quani* -> *quam*), the
  third and best of Cicero's self-accusations, which the trim had been throwing away.
- **Ad Quintum fratrem I.1** recovers the sentence that states the principle the whole passage rests on,
  *ut ii, qui erunt in eorum imperio, sint quam beatissimi* (*antiqissimum* -> *antiquissimum*). Also
  now **one continuous passage**, no cut.
- **Ad Brutum I.3: *Vtinam* -> *Utinam*.** Not an error - it is the ancient majuscule convention, which
  The Latin Library keeps for this collection - but it reads as a different word on first sight, so it
  is normalised and declared. `emend` now covers this case as well; see `tools/README.md`.
- **Two Italian translations fixed.** Ad Familiares XIV.4 had *Me rovinato! Me abbattuto!*, a
  word-for-word calque of the Latin exclamatory accusative that is not Italian; it now reads
  *Sono rovinato! Sono abbattuto!*, matching what the English already did. Ad Familiares XVI.1 ended on
  a clipped *Dunque, dei due, il primo* where the English has a full sentence; now
  *Dunque, che sia il primo dei due.*
- Every analysis involved was rewritten: the notes that used to explain a trim now explain the
  emendation. `verify.js` still reports **132 verbatim, 0 mismatched** - an emended fragment has the
  source's own reading put back before comparison, so every other character is still proved.


## [1.7.8] - 2026-08-27

**Housekeeping, no new excerpts.** The Cicero chooser gains a third level so the Speeches menu stops
showing 19 buttons at once, and the "Legacy and Impact" section - present in the drafts all along and
silently dropped by the parser - is restored to the author page. **The NEW! badges stay on the v1.7.7
excerpts**, since `LATEST_VERSION` is computed from fragment tags and nothing was tagged 1.7.8.

### Changed - the chooser nests to any depth
- **Groups may now carry a `parent`.** Three new sub-groups sit inside `speeches`: **`verrines`**
  (In Verrem / Verrine), **`catilinarians`** (In Catilinam / Catilinarie) and **`philippics`**
  (Philippicae / Filippiche), each with its own `heading`/`headingIt`. The 15 affected works simply
  changed `group`; **no fragment, citation or version tag was touched**.
- The Speeches page now shows **7 buttons instead of 19**: In Verrem (7 texts) · In Catilinam (4) ·
  Pro Archia · Pro Caelio · In Pisonem · Pro Milone · Philippicae (4).
- **Chronology is preserved.** `PracticeBank.chooserItems()` merges collections and standalone works
  into one list and orders both by where their works already sit in the works array, so a collection
  appears at the date of its earliest speech rather than being bumped to the front. That is why
  Philippicae comes last and In Verrem first, with the four standalone speeches in between.
- New `PracticeBank` helpers: `directWorks`, `childGroups`, `subtreeWorks`, `groupPath`,
  `chooserItems`. `groups()` is now `childGroups(slug, null)`, so `hasGroups` and every existing
  caller keep working; **authors without a `groups` array are completely unaffected** (Plautus still
  renders its flat 10-button list).
- **Breadcrumb and back link follow the path.** The trail shows every level (Choose / Speeches /
  In Verrem) with all but the last clickable, the back link goes one level up rather than all the
  way out ("← Back to Speeches"), and **"choose another text" from a practice page now returns to the
  work's collection** - `groupOfWork` already returned the nearest group, so that came for free.
- New i18n string `link.backToGroup` in both languages. Collection buttons carry an extra
  `btn-comedy-group` class, available for styling later.
- **`tools/reorder_works.js` buckets by TOP-LEVEL ancestor now.** It previously threw `unknown group
  on <id>` for anything outside `GROUP_ORDER`, so the first batch run after this change would have
  failed; it now resolves each work's group to its root, keeping the speeches run contiguous and
  chronological, which is what the chooser derives collection order from.

### Fixed - the missing "Legacy and Impact" section
- `classifySection()` in `js/data.js` recognised only biography / works / style / excerpt / rating and
  returned `null` for everything else, so **`## Legacy and Impact` was parsed and thrown away**. It is
  now a section of its own, rendered by `js/author.js` immediately **before the difficulty chart** -
  the position it holds in the draft, just ahead of the tier verdict.
- Restored for **all six authors who have one**: Cicero, Caesar, Hirtius, Lucretius, Sallust,
  Catullus. Authors without the section are unaffected, since `addSection` skips empty content.
- **The Italian side needed two fixes.** `build_content_it.js` classified only biography / works /
  style, and its `extractAuthor` return whitelisted the same three fields, so the Italian text was
  being dropped twice over. Both fixed and `js/content-it.js` regenerated: all six authors now carry
  Italian legacy prose, so Italian readers get Italian rather than the English fallback. Note the
  Italian working file heads Cicero's section *Impatto e lascito* while the others use *Eredità e
  Impatto*; the classifier accepts both.
- New i18n string `section.legacy` ("Legacy and Impact" / "Eredità e impatto").

Cache-bust: `?v=93` -> `?v=94`.

## [1.7.7] - 2026-08-26

**The Verrines close at 25 across 7 works** (5 x 5), on the user's call that no part should be left
with one or two excerpts. The five thinner parts go to **3 each** (+7). Speeches **116 across 19
works**, Cicero **118**, the bank **278**.

### Added
- **7 new fragments** (verbatim Latin from The Latin Library + original Italian and English +
  analysis, with bilingual metadata), tagged `version: 1.7.7`:
- ***Divinatio*** 2 -> 3, order 1-2 · **19-20** · 40-43: **19-20**, the legal argument that decides
  the hearing (a law made for the allies should be worked *eorum arbitratu*), then **Sicily given a
  voice** - a province filing a formal claim in the court's own language, *quo nomine abs te
  sestertium miliens ex lege repeto*, a hundred million sesterces against a senator's qualification
  of one million. Then the imagined snub to Caecilius, withdrawn because the truth is worse: they do
  know him. The inline chapter numeral is dropped, as in the other Divinatio fragments.
- ***Actio Prima*** 2 -> 3, order ch. I · **ch. XI** · ch. XIV: **ch. XI**, **the hinge of the whole
  prosecution**. Cicero gives up the *perpetua oratio* in open court - *fructum istum laudis ... in
  alia tempora reservemus* - and prosecutes with documents instead, to beat Hortensius's plan of
  running the clock past two sets of games into a friendlier year; *comperendinare* glossed. **The
  five books of the Actio Secunda in this app are the speech being declined here**, written up
  afterwards, which the analysis says outright.
- ***II.1*** 2 -> 3, order **46-47** · 53-54 · 104-105: **46-47**, Delos - the night theft from
  Apollo's temple, the storm, the wreck, the statues found on the beach and put back, told in **five
  historic presents** after a page of perfects; then the apostrophe, and the charge of not knowing
  *litterae* (the *Pro Archia* argument used as an accusation).
- ***II.2*** 1 -> 3, order 2-3 · **86** · **192**: **86**, Scipio restoring Himera's art to the
  Sicilians after Carthage fell - **the exact counterpart to the Segesta Diana in De signis**, and
  the standard the rest of the case measures Verres against; **the shortest excerpt in the Verrines**.
  **192**, the close of the book: *occupatio*, each defence Hortensius might use raised in three words
  and killed in the next clause, the chiastic *magis vir inter mulieres, impura inter viros
  muliercula*, and the Crassi and Antonii who would have refused the brief (**M. Antonius is the
  grandfather held up to Mark Antony in Philippica I**, also in this app).
- ***II.3*** 1 -> 3, order 47 · **120** · **207**: **120**, the registers read out - *Recita tandem*
  is an instruction to the clerk, not a figure - Leontini 84 -> 32, Mutyca 187 -> 86, Herbita 252 ->
  120, **every subtraction in the text checked and correct**; the *lex Hieronica*; and the nouns
  shifting from *aratores* to *patres familias* to *extorres*. **207**, the widest thing in the
  Verrines: *non vim, non arma, non bellum, sed luctum, lacrimas, querimonias*, closing on the
  *deerunt* / *deerit* pivot.

### Changed
- **Accuracy pass over all 15 fragments of the five touched works.** One **real error** found, in a
  note written the previous day (tag **not** bumped): the analysis of II.2.2-3 named ***horreum* and
  *perfugium*** as Cicero's two-noun summary of Sicily's strategic value. **Neither word is in the
  passage** - he writes *subsidium* and *receptaculum*. He does call the island a *horreum*, but
  several sections later in the same book. The note now quotes what is actually there and says where
  the granary line really comes.
- A stray trailing newline was removed from the English of II.3.207 before shipping.

### Notes on sourcing
No new pages; all seven cached since v1.7.5. **Third declared emendation**: The Latin Library prints
*in onerariam navem. suam conicienda curavit* at II.1.46, with a full stop inside the sentence;
Poesia Latina has none and the syntax plainly wants none, so it is emended via `emend` and verify
reports `(1 emended)`. **This slightly widens the emendation policy**, which previously read "only
plain non-words qualify": it now covers **plain errors of any kind confirmed against another
edition** - non-words and manifest punctuation defects - but still **never** variant readings or
classical orthography. Recorded in `tools/README.md`.
**Three passages were rejected outright for source damage** rather than emended, per the standing
trim-first rule: II.2.32 (*practor* for *praetor*, *civirate* for *civitate*, *civi* for *cive* -
three defects in one section), II.2.33 (*ldque* for *Idque*), and the tail of II.3.120 (*++...++* for
dashes and *§jjl* for a numeral, which is why that excerpt stops after Herbita).
Self-proofread; whole bank **116/116 verbatim**.

Cache-bust: `?v=92` -> `?v=93`.

## [1.7.6] - 2026-08-26

**The Verrines are finished.** All five empty works filled (+8), so the corpus stands at **18 across
7 works** - the largest single work in the app. Speeches **109 across 19 works**, Cicero **111**, the
bank **271**.

### Added
- **8 new fragments** (verbatim Latin from The Latin Library + original Italian and English +
  analysis, with bilingual metadata), tagged `version: 1.7.6`:
- ***Divinatio in Caecilium*** (2): **1-2**, the exordium - a career *patronus* explaining why he is
  *ad accusandum descendere*, and the Sicilians who came to him *publice* holding him to a promise
  made when he was quaestor at Lilybaeum in 75. **The source's opening word is lowercase `si`**, a
  lost decorated initial. **40-43**, the retort *quid ergo? haec in te sunt omnia?* answered
  *Vtinam quidem essent!*, then *non solum commoveor animo, sed etiam toto corpore perhorresco*, then
  the jab at Caecilius memorising a stock exordium (*Iovem ego optimum maximum* / *vellem, si fieri
  potuisset, iudices*). The source's inline chapter numeral is dropped, since this speech is cited by
  section.
- ***In Verrem I: Actio Prima*** (2), **cited BY CHAPTER**: **ch. I**, *his iudiciis quae nunc sunt,
  pecuniosum hominem, quamvis sit nocens, neminem posse damnari*, reported rather than asserted
  (*inveteravit opinio ... omnium sermone percrebruit*), with the offer to the senatorial juries whose
  monopoly fell within months; keeps the editorial `[reus]` and `[C. Verres]`. **ch. XIV**, the
  three-year budget in reported speech - one year for himself, one *patronis et defensoribus*, the
  third *totum iudicibus* - and then the argument that the provinces would like the extortion court
  abolished, closing on *se avarissimi hominis cupiditati satisfacere posse, nocentissimi victoriae
  non posse*.
- ***II.1 De praetura urbana*** (2): **53-54**, Aspendos stripped bare and the Greek proverb of the
  harpist who *intus canebat*, turned against a man who put the harpist's statue in his innermost
  rooms; then Diana of Perge, and the argument that even a storming army took its spoils to Rome.
  **104-105**, the auspices taken *a Chelidone*, and the Annius Asellus case: the *lex Voconia* did
  not touch an unregistered father, so Verres offered to sell an edict clause to the second heir -
  and then sent quietly to the girl's mother to be paid for **not** issuing it. The same clause sold
  twice in opposite directions.
- ***II.2 De praetura Siciliensi*** (1): **2-3**, why Sicily matters - *princeps ... prima omnium ...
  prima docuit ... sola fuit*, the first foreign nation to come over (263 BC), the first territory
  called a *provincia* (241), and the *horreum* and *perfugium* that brought down Carthage.
- ***II.3 De frumento*** (1): **47**, Cicero returning *quadriennio post* his own quaestorship and
  finding the corn country like a war zone - *ager ipse cultorem desiderare ac lugere dominum
  videretur*, the six named districts, counting owners rather than *iuga*, and *in uberrima Siciliae
  parte Siciliam quaereremus*.

### Changed
- **The Actio Prima is cited by chapter, in Roman numerals.** The Latin Library prints that speech
  divided into 18 units numbered `[1]`-`[18]`; those are **chapters**, not the 56 sections modern
  editions use. Printing `[1]` would read as a section number, so the marker is normalised to `[I]`,
  matching the app's existing convention that Roman numerals mean chapters (as in the *In Pisonem*).
  `verify.js` strips both Arabic and Roman markers from either side, so the fragments still check
  verbatim, and `apply_batch.js` has sorted Roman chapter citations since v1.7.4.
- **Second declared emendation in the bank.** The Latin Library prints *in bis rebus* at II.1.105,
  which is not Latin; the reading *in his rebus* was confirmed against **Poesia Latina**, the
  proofreading-only third source added in v1.7.3. Handled with the `emend` field, so the source's own
  reading is restored before comparison and every other character is still proved verbatim -
  `verify.js` reports it as `OK (In Verrem II.1.104-105) (1 emended)`. The analysis says so in both
  languages. Only *Pro Caelio* 12 and this fragment carry an emendation.

### Notes on sourcing
No new pages: all five were fetched in v1.7.5, when the false note claiming the Actio Prima was
unavailable was corrected. Nothing retyped; built through `tools/`. The verbatim count rose 101 ->
**109**, which is the check that no work is being silently skipped for want of a `sources.json` entry.
Self-proofread; whole bank **109/109 verbatim**.

Cache-bust: `?v=91` -> `?v=92`.

## [1.7.5] - 2026-08-25

**In Verrem split into seven works**, and **De signis (II.4) 2 -> 5** and **De suppliciis (II.5)
1 -> 5** (+7). Speeches reach **101 across 19 works**, Cicero **103**, the bank **263**. The split was
made possible by correcting a false note in this repo - see below.

### Fixed - a false note that cost five texts
- `tools/sources.json` claimed: *"The Verrines actio prima is NOT on TLL at all (verres.1 / verrem
  both 404), which is why In Verrem is sourced from the actio secunda only."* The premise is true;
  the conclusion is wrong. **The slug is `ver1`.** The authoritative index, `cicero/ver.shtml`, lists
  **all seven parts**, every one returning 200: `caecilium` (Divinatio), `ver1` (Actio Prima), and
  `verres.2.1` ... `verres.2.5`. The note has been corrected in place and the five missing pages are
  now fetched and cached. **`ver1` prints 18 CHAPTER numbers as `[1]`-`[18]`, not the 56 sections
  modern editions use** (they sit evenly across the page, and the speech has 18 chapters), so that
  part will be cited by chapter when it lands in v1.7.6.

### Changed - structure
- **`in-verrem` becomes seven sibling works inside the Speeches group**, on the user's decision
  (25/08/2026), superseding the "keep it as one work" call of 2026-08-20 and answering the standing
  "ask before splitting" note. The Verrines are one prosecution in seven speeches, so this follows the
  `in-catilinam-i`...`-iv` precedent from v1.6.0. **Pure data change: no JS, no HTML, no CSS.** New
  ids and labels: `in-verrem-divinatio` (Divinatio in Caecilium) · `in-verrem-i` (In Verrem I: Actio
  Prima) · `in-verrem-ii-1` (De praetura urbana) · `-ii-2` (De praetura Siciliensi) · `-ii-3` (De
  frumento) · `-ii-4` (De signis) · `-ii-5` (De suppliciis), each with a `labelIt`.
- **The three existing fragments were routed by citation** into II.4 and II.5 and **keep their
  `1.5.0` tags** - `version` means first-added, never last-edited - so they still show the papyrus
  "Added in v.1.5.0" badge. `version.html?v=1.5.0` rebuilds their deep links from the bank and
  resolves them to the new works automatically.
- **The five works with no fragments yet are invisible in the chooser** (`PracticeBank.works()`
  filters out zero-fragment works), so the Speeches grid shows **14** buttons, not 19. They appear as
  v1.7.6 fills them.
- `SPEECH_ORDER` in `tools/reorder_works.js` gained the seven ids in canonical order of the case.
  Since all seven are 70 BC, chronology cannot order them among themselves; the comment says so.
- **Accepted cost:** an external bookmark to `...&work=in-verrem` now shows the "no fragment" empty
  state. Verified: it degrades, it does not throw.

### Added
- **7 new fragments** (verbatim Latin from The Latin Library + original Italian and English +
  analysis, with bilingual metadata), tagged `version: 1.7.5`:
- ***II.4 De signis***, order 1-2 · **4-5** · 77 · **106-107** · **115**: **4-5**, Heius's shrine at
  Messana - the marble Cupid of Praxiteles, the bronze Hercules of Myron, the two Canephoroe of
  Polyclitus - with *nimirum didici etiam, dum in istum inquiro, artificum nomina* and the staged
  prompt *sed earum artificem--quem? quemnam? recte admones--Polyclitum esse dicebant*; the Mummius
  contrast; closes on the double dative *domus erat non domino magis ornamento quam civitati*.
  **`idiotae` here is the same Greek loanword thrown at Piso in the In Pisonem.** **106-107**, Henna,
  *umbilicus Siciliae*, Ceres and Proserpina - **the plainest Latin in the app**, deliberately, since
  the charge that follows is the theft of the goddess's statue; *peragrasse* syncopated, as
  *complesse* is in the Segesta fragment. **115**, the Marcellus comparison, four *huius ... illius*
  pairs closing on the chiasmus *ab illo qui cepit conditas, ab hoc qui constitutas accepit captas
  dicetis Syracusas*. **Starts mid-section** at *Vnius etiam urbis*; at 599 characters it is the
  shortest fragment in the work.
- ***II.5 De suppliciis***, order **26-27** · **100** · **118-119** · 162-163 · **169-170**:
  **26-27**, the working year - *non modo extra tectum, sed ne extra lectum quidem*, spring beginning
  *cum rosam viderat*, the eight-man litter with the *perlucidus Melitensis* cushion *rosa fartus*,
  and the day closing with the rest of the time owed *Veneri et Libero*. **100**, the pirate
  *myoparo* in the Great Harbour, *praedonum remi respergerent*, the pirates leaving *satietate*;
  keeps the editorial `<omnium>`. **118-119**, the prison door and the executioner's tariff -
  *tantum ... tantum* with the amounts left blank - and *Non vitam liberum, sed mortis celeritatem
  pretio redimere cogebantur parentes*. **169-170**, the cross turned to face Italy, and *facinus est
  vincire civem Romanum, scelus verberare, prope parricidium necare: quid dicam in crucem tollere?*

### Changed - translations
- **Accuracy pass over all 10 fragments of both books.** One correction, to a v1.5.0 fragment whose
  tag is **not** bumped: at II.5.163 the English rendered *o ius eximium nostrae civitatis* as
  "privilege" rather than "right" - the Italian already had *diritto*, and *ius civium* is the thing
  the entire speech is about.

### Fixed - pipeline
- **`create_works.js` and `reorder_works.js` hardened**, both being run for the first time since the
  v1.7.4 incident. Both computed head/tail with `indexOf` and sliced on the result, so under git's
  `core.autocrlf=true` a checkout returns CRLF, `indexOf` gives -1, and `slice(-1)` silently truncates
  the entire bank. They now normalise line endings and assert both markers before writing, matching
  `apply_batch.js`.

### Notes on sourcing
Every part comes from The Latin Library as usual - no second host, no orthography question, no change
to the verifier. Each of the seven works has its own `sources.json` entry, which matters because
`verify.js` **silently skips** any work it cannot map to a page: the verbatim count rising from 94 to
**101** is the proof that nothing dropped out. Editorial marks kept as printed and explained:
`<omnium>` (II.5.100), alongside the existing `<hospitis>` (II.4.2). Self-proofread; whole bank
**101/101 verbatim**.

Cache-bust: `?v=90` -> `?v=91`.

## [1.7.4] - 2026-08-25

***In Pisonem* 3 -> 8.** The Speeches group reaches **94 across 13 works**, Cicero 96, the bank 256.
Two tool fixes came out of building it, one of them a latent way to destroy the whole bank.

### Added
- **5 new fragments** (verbatim Latin from The Latin Library + original Italian and English +
  analysis, with bilingual metadata), tagged `version: 1.7.4`. Order I · **VI** · X · **XI** · **XIX**
  · **XXVI** · XXVIII · **XLI**, spread across all 41 chapters:
- **ch. VI** - the morning call. *Meministine, caenum ...*: Piso emerging from a *gurgustium* at the
  fifth hour *involuto capite soleatum*, breathing a *popina* over them, pleading *vinulenta
  medicamina*, and finally *turpissime ructando eiecisti*. Three words for a dive (*gurgustium*,
  *popina*, *ganea*) in five lines. The **shortest fragment in the work at 493 characters**, all one
  question, closing on a *cum ... tum* pair that ranks the belch above the insults.
- **ch. XI** - the Seplasia, Capua's perfume street, taking one look and rejecting a *Campanus
  consul*; the opening tetracolon *magnum nomen est, magna species, magna dignitas, magna maiestas
  consulis* knocked down by five negative clauses; Gabinius's *madentes cincinnorum fimbriae* and
  *purpurissatae buccae*; then the swerve into flattering modern Capua, because Capuans vote.
- **ch. XIX** - **the one serious page.** *Fortunae enim ista tela sunt non culpae; supplicium autem
  est poena peccati*, proved on Regulus, Marius and Marcellus, with four lines of **Ennius's
  *Thyestes*** quoted and simultaneously disowned as moving *volgi animos non sapientium*
  (**cross-links to Ennius**, as Pro Caelio 18 does). Then *quae est igitur poena ...?* answered not
  with a torture but with a job description.
- **ch. XXVI** - ***O tenebrae, o lutum, o sordes, o paterni generis oblite, materni vix memor!***
  Four vocatives, no verb, the first three things rather than people. The Milan auctioneer
  grandfather, Crassus and Cotta hunting the Alps for a triumph, and the Greek loanword *idiotae* in
  quotation marks because it is Piso's own Epicurean vocabulary handed back.
- **ch. XLI** - the close. *Non eventis sed factis cuiusque fortunam ponderari* and *neque in tabellis
  paucorum iudicum sed in sententiis omnium civium*, which the speech needs because Piso was never
  prosecuted; ten groups who have already condemned him; four *qui* clauses ending on *qui se ipse
  condemnet*; then eleven participles describing a man alive and permanently afraid, one word to
  close - *vidi* - and the *sordidum* / *sordidatum* pun.

### Changed
- **Translation-accuracy pass over the whole speech** (5 new + 3 existing = 8 fragments). The speech
  is built on *frons*, and the app rendered it "face" in ch. I's opening line and "forehead" ten words
  later in the same sentence, losing the thread; both now read "brow", which carries the anatomy and
  the effrontery together, as *frons* does. Same fix at ch. XXVIII, and the Italian opening now reads
  *fronte* rather than *faccia*. **Tags not bumped.** Four corrections went into this release's own
  new work before shipping: at ch. XI *agnovissent* had lost its object and *duumvirum* its office,
  and the two adjectives on *buccae* had been merged; at ch. XXVI a *specillum* is a surgical probe,
  not a magnifying glass, which Romans did not have; and at ch. XLI two counts in my own analysis were
  simply wrong (eleven groups for ten, "two words" for the single word *vidi*), both recounted against
  the text.

### Fixed - pipeline
- **`apply_batch.js` could silently truncate the entire fragment bank.** It locates the file's head
  and tail with `indexOf` and slices on the result; with git's `core.autocrlf=true` a `git checkout`
  hands back CRLF, so `tailMark`'s `'\n\n'` stops matching, `indexOf` returns `-1`, and `slice(-1)`
  quietly keeps **one character** instead of the tail. This actually happened mid-build: the written
  file lost `global.PracticeBank` entirely and only `verify.js` failing to parse it gave it away. The
  reader now normalises line endings first, **and both marker lookups are asserted**, so a future
  change to the file's shape fails loudly instead of destroying data.
- **`apply_batch.js` now sorts chapter citations.** `firstSection` parsed only Arabic numerals, so
  every `(In Pisonem, ch. N)` scored 0 and new fragments were simply appended - the trap the roadmap
  had flagged for this release. It now falls back to parsing the Roman numeral, so In Pisonem sorts
  itself like every other work. Verified on the real data: the batch reordered to I · VI · X · XI ·
  XIX · XXVI · XXVIII · XLI with no manual editing.

### Notes on sourcing
`in-pisonem` was already in `tools/sources.json`; no new work, no Latin retyped. Four of the five are
**partial chapters**, which is long-standing practice here (11 other fragments start mid-section):
ch. VI starts at *Meministine*, and XIX, XXVI and XLI stop before their chapters turn to a new topic.
Citations stay **by chapter**, since The Latin Library prints no section numbers for this speech.
Self-proofread; whole bank **94/94 verbatim**.

Cache-bust: `?v=89` -> `?v=90`.

## [1.7.3] - 2026-08-25

***Pro Caelio* 3 -> 8.** Includes the two passages the user asked for by name: the **Palatina Medea**
(18) and the **quadrantaria** joke (62). The Speeches group reaches **89 across 13 works**, Cicero 91,
the bank 251. Also a **fix to the source pipeline** (see below).

### Added
- **5 new fragments** (verbatim Latin from The Latin Library + original Italian and English +
  analysis, with bilingual metadata), tagged `version: 1.7.3`. Order 1 · 12 · 18 · 32 · 33-34 ·
  37-38 · 42 · 62:
- **1** - the exordium, one enormous period built as a three-stage machine (*miretur ... nec dubitet*
  / *cum audiat ... non improbet, requirat* / *cum audiat ... non reprehendat, putet, existimet*), in
  which an imagined foreigner revises his verdict downward three times. Seven present subjunctives
  hanging off one *si*. **The hardest Latin in the speech**, deliberately included to widen the range.
  Ends on the leisure joke, *quibus otiosis ne in communi quidem otio liceat esse*.
- **12** - Catiline's virtues *non expressa signa, sed adumbrata [lineamenta]*, a metaphor from
  sculpture (*exprimere* = model in full relief, *adumbrare* = shade in outline), with *maximarum ...
  virtutum* wrapped round *signa*; then four antithetical pairs. **Cross-links to the Catilinarians**
  (32 excerpts in the app). **Trimmed one sentence early** - see sourcing below.
- **18** - **the Palatina Medea (user's request)**. Cicero quotes the opening of **Ennius's *Medea
  Exul*** (*Utinam ne in nemore Pelio--*), breaking off mid-line because the jury could finish it,
  then two lines more ending *Medea animo aegra, amore saevo saucia*, and lands *hanc Palatinam
  Medeam*. **Cross-links to Ennius** in the Archaic era. Clodia is never named anywhere in it.
- **37-38** - **the two comic fathers**. The harsh one quoted three times from **Caecilius Statius**,
  the mild one being Micio from **Terence's *Adelphoe*** (*fores ecfregit, restituentur; discidit
  vestem, resarcietur*). **Cross-links to both**, which are in the Archaic era with 8 and 5 excerpts.
  Archaic forms in the verse: *Egon*, *relicuom*, *dide*, *disice*, *nosti*. *Versura* in 38 glossed
  (borrowing at interest to clear an earlier debt).
- **62** - **the quadrantaria joke (user's request)**. The prosecutor's story told at length in his
  own words, then demolished physically: *calceati et vestiti*, men in togas with nowhere to hide in
  a bathhouse. Closes on *quadrantaria illa permutatione* - a *quadrans* was the bath entry fee, and
  Quintilian records that Caelius coined *quadrantaria Clytaemnestra* for Clodia. Cicero uses the
  coin, not the nickname.

### Changed
- **Pipeline fix in `tools/strip.js`.** The Latin Library sets verse with `<br>` between lines and no
  surrounding whitespace (`discidit<br>Vestem` at *Pro Caelio* 38). `stripHtml` deleted the tag along
  with every other, welding the two words into `disciditVestem`. It now converts `<br>` to a newline
  before stripping tags. **All 25 source pages re-fetched with `--force` and the whole bank
  re-verified: still 0 mismatched**, so nothing regressed. A scan of the rebuilt cache found the
  artefact in only one live page (`cael.txt`) and one not-live one (`att12.txt`); both are now clean.
- **Translation-accuracy pass over the whole speech** (5 new + 3 existing = 8 fragments). **The three
  v1.7.0 fragments (32, 33-34, 42) needed no corrections** - checked clause by clause. Four
  tightenings were made to this release's own new work before shipping: *liceat esse otiosis* had lost
  its infinitive in the English at 1 and read awkwardly in the Italian; *nostras domus* had its noun
  left implied in both languages at 18; and *facis ut nequiquam velim* at 37 was rendered as "make
  worthless" instead of "make me wish in vain".

### Notes on sourcing
`pro-caelio` was already in `tools/sources.json`; no new work. Built through `tools/`, no Latin
retyped. **Section 12 is trimmed one sentence short of its end**: what follows is Catiline as a
*monstrum* compounded of opposites, but the source prints *ex contrarus* for *ex contrariis*, and the
repo policy is to trim past an obvious source typo rather than reproduce or silently mend it. The
analysis says so. Editorial brackets kept as printed and explained: `[Atratini]` at 1 (a name supplied
where the manuscripts lack it) and `[lineamenta]` at 12. **Separately noted for later:** `att1.txt`
carries *ab aLus* for *ab aliis* (Ad Atticum I.9), a genuine source typo that will need handling when
the Letters group is built. Self-proofread; whole bank **89/89 verbatim**.

### Changed - follow-up the same evening (was briefly numbered v1.7.4)
- ***Pro Caelio* 12 now runs to the end of the section.** It had been trimmed one sentence short
  because The Latin Library prints *ex contrarus*, which is not a Latin word. **The user checked the
  speech against [Poesia Latina](http://www.poesialatina.it/index.htm) and confirmed the reading is
  *ex contrariis***, since verified directly. The app now prints the corrected word and the excerpt
  ends on the sentence the paragraph was built for: *Neque ego umquam fuisse tale monstrum in terris
  ullum puto, tam ex contrariis diversisque et inter se pugnantibus naturae studiis cupiditatibusque
  conflatum.* Latin re-extracted through `tools/`, not retyped; English, Italian and both analyses
  extended to match. The analysis closes on *monstrum* as a portent rather than a horror, and on
  **`conflatum`** as a smith's word for melting metals into one mass, so a passage that opened by
  calling Catiline a sketch rather than a statue now ends by calling him an alloy that should not
  have been possible.
- **The `version` tag stays at `1.7.3`**, per the standing rule that `version` means first-added and
  never last-edited, so the "NEW!" badge did not move.

### Added - pipeline
- **`emend` support in `tools/verify.js` and `tools/apply_batch.js`.** A fragment may now carry
  `emend: [[sourceReading, appReading], ...]` for the rare case where the source has a plain error and
  the app prints the corrected word. `apply_batch.js` applies the substitution to the extracted Latin
  and records it on the fragment; `verify.js` **puts the source's own reading back before comparing**,
  so every character except the declared one is still proved verbatim. A stale emendation - one whose
  `appReading` no longer appears in the fragment - is reported as a hard failure, which was tested:
  breaking the word deliberately produced `FAIL (Pro Caelio 12) stale emendation` and `1 mismatched`.
  Successful ones print as `OK (Pro Caelio 12) (1 emended)`.
- This is deliberately distinct from the existing `fix`, which only reconciles source **style** that
  `normalise()` already handles (Pro Milone's `11.` markers) and is not recorded anywhere. An
  emendation changes the text, so it is declared, stored and machine-checked. **`(Pro Caelio 12)` is
  the only emended fragment in the bank.**
- **Third source added, for proofreading only: [Poesia Latina](http://www.poesialatina.it/index.htm)**
  (`_ns/ProsaLat/Cic/<work>.html`). It is **not** a source for the app's Latin, which still comes from
  The Latin Library so that `verify.js` has one text to check against. It is consulted **only when a
  typo is suspected** on The Latin Library or Splash Latino. Note that it prints **classical
  orthography** - consonantal *v* as *u* (*uidetur*, *uitia*, *diuersisque*), and *inl-*/*inr-* for
  *ill-*/*irr-* - which is an editorial convention, **not** a typo, so never "correct" against it on
  those grounds. It also carries real variants: at *Pro Caelio* 12 it has *diversisque **atque** inter
  se pugnantibus* where The Latin Library has *et*. Only plain errors are emended.

Cache-bust: `?v=86` -> `?v=87`, then `?v=87` -> `?v=88` for the follow-up, then `?v=88` -> `?v=89`
when the follow-up was renumbered back into this entry.

## [1.7.2] - 2026-08-24

**The Philippics finished.** *Philippica II* goes 3 -> **8** and *Philippica XIV*, the last speech
Cicero published, goes 3 -> **7**. With v1.7.1 that brings all four Philippics to the sizes the user
set (I 7, II 8, IV 5, XIV 7), and the Speeches group to **84 across 13 works**. Cicero passes 85.

### Added
- **9 new fragments** (verbatim Latin from The Latin Library + original Italian and English +
  analysis, with bilingual metadata), tagged `version: 1.7.2`:
- ***Philippica II*** (autumn 44, `cicero/phil2.shtml`), +5, order 1 · **28-29** · **44** · 63 ·
  **67** · **85-86** · **104** · 118-119: **28-29**, Antony's charge that Cicero was behind the
  assassination, answered by widening it - *omnes boni, quantum in ipsis fuit, Caesarem occiderunt;
  aliis consilium, aliis animus, aliis occasio defuit, voluntas nemini* (the verb written once, with
  the third member, understood in the other three); **44** (see below); **67**, *Quae Charybdis tam
  vorax?* and the auction of Pompey's house, ending on the *conchyliata peristromata* spread over
  slaves' bunks, with the potential subjunctive *videres*; **85-86**, the Lupercalia in historic
  presents, *Gemitus toto foro*, the repeated-action imperfects *inponebas* / *reiciebat* against
  *cum plangore populi* / *cum plausu*, closing on the sentence that made the speech unpublishable;
  **104**, Varro's villa at Casinum (**cross-links to Varro**, who has his own entry and 11 excerpts),
  the *hasta Caesaris* / *temeritas tua* contrast, and *Ab hora tertia bibebatur, ludebatur,
  vomebatur*.
- ***Philippica XIV*** (April 43, `cicero/phil14.shtml`), +4, order 1-2 · **6** · **10** · 12 ·
  **23** · **27** · 31-32: **6**, *Imbuti gladii sunt ... vel madefacti potius*, the verbless dilemma
  *si hostium ... si civium*, and *Quousque* quoting the opening of the *First Catilinarian* twenty
  years on; **10**, six *quis* clauses on one verb over the two days Rome believed Antony had won,
  plus *metator* and *decempeda* (Rome already surveyed for distribution); **23**, the historical
  proof that no *supplicatio* was ever voted for a civil war, and *quos voluit, expulit, quos potuit,
  occidit*; **27**, Hirtius carrying the eagle of the Fourth (**cross-links to Hirtius**), the
  forty-word hyperbaton between *hostes nefarios* and *imminentes*, and *O solem ipsum beatissimum*.

### Changed
- ***Philippica II* 44 restored, at the user's explicit instruction (2026-08-24)**, reversing the
  v1.5.0 exclusion. The excerpt runs to the end of 44 and **deliberately stops before 45**, which the
  user confirmed after being shown what 45 contains. The analysis names the technique: four garments
  in a row (*praetexta / virilis / muliebris / stola*), the *lex Roscia theatralis* on where bankrupts
  had to sit, and *collocare in matrimonio* used of the wrong pair of people. No act is described
  anywhere in the section.
- **Translation-accuracy pass over both speeches** (9 new + 6 existing = 15 fragments). Corrections
  to fragments from v1.5.0 and v1.7.0, whose `version` tags are deliberately **not** bumped:
  - *Philippica XIV.12* (EN + IT) - *me ovantem et prope triumphantem* had come out as "almost in
    ovation and almost in triumph" / "quasi in ovazione e quasi in trionfo". *Prope* governs only
    *triumphantem*; doubling it flattens a deliberate gradation. Now "in ovation and almost in
    triumph".
  - *Philippica XIV.31* (EN + IT) - *pro patria ... reddita* read as a dative ("paid to one's
    country" / "alla patria") instead of "for".
  - *Philippica XIV.32* (EN) - *impii* rendered "traitors", which loses the *impii* / *piorum sedem*
    pair the paragraph turns on. Now "impious men".
  - *Philippica II.1* (EN) - *impios civis* had lost its noun ("the wicked" for "disloyal citizens";
    the Italian was already right), and *poenas dare* was unidiomatic.
  - *Philippica II.118-119* - *parturit* softened to "carrying" / "porta in grembo" in a sentence
    whose whole point is the metaphor of labour; and one ungrammatical Italian clause at *de te tu
    videris*.
  - *Philippica II.28-29*, this release's own - *Omnes ergo in culpa* is verbless and third person in
    context; both languages had supplied a first-person plural.

### Notes on sourcing
Both speeches already in `tools/sources.json`; no new work, no `sources.json` edit. Built through
`tools/`, no Latin retyped. **Two source defects found and handled rather than silently corrected:**
The Latin Library prints *quanto verius **non** negabo seni* at II.119 where the sense requires
*nunc* (most editions read *nunc negabo*) - the Latin is kept verbatim, the translation follows the
reading the sentence needs, and a note in the analysis explains the difference. At XIV.23 it prints
*supplicatio [Cinnae} nulla victori*, a square bracket closed with a curly brace; reproduced exactly
and explained in the analysis. Also at II.104 the source marks a chapter division (`[XLI]`) mid-section;
dropped, since the app cites by section for every speech except the *In Pisonem*. Self-proofread;
whole bank **84/84 verbatim**.

Cache-bust: `?v=85` -> `?v=86`.

## [1.7.1] - 2026-08-24

**Two Philippics deepened**, the first of two releases that bring all four up to size: *Philippica I*
goes 3 -> **7** and *Philippica IV*, the shortest of the fourteen, goes 3 -> **5**. Every translation
in both speeches, new and old, was re-checked clause by clause against the Latin.

### Added
- **6 new fragments** (verbatim Latin from The Latin Library + original Italian and English +
  analysis, with bilingual metadata), tagged `version: 1.7.1`:
- ***Philippica I*** (2 Sept 44, `cicero/phil1.shtml`), +4, order 1-2 · **7** · **11-12** · **18** ·
  **26** · 33-34 · 38: **7**, the voyage - Brundisium avoided, Syracuse on the Kalends of Sextilis,
  Leucopetra, and *reiectus austro sum in eum ipsum locum, unde conscenderam*; deliberately the
  easiest Latin in the speech, a clean run of `cum` + pluperfect subjunctive; **11-12**, *Hannibal,
  credo, erat ad portas* and Appius Claudius Caecus carried in blind and old (**cross-links to the
  Pro Caelio 33-34 fragment**), then the payoff, Antony saying in the house *cum fabris se domum meam
  venturum esse*; **18**, the *acta Caesaris* argument by induction - *Quaere acta Gracchi; leges
  Semproniae proferentur. Quaere Sullae; Corneliae* - and the *chirographa* trap; **26**, the bronze
  tablet, *CONSULES POPULUM IURE ROGAVERUNT ... POPULUSQUE IURE SCIVIT* dismantled by *Qui populus?
  Quo iure?*, closing on the asyndetic *demonstro vitia; tollite: denuntio vim, arma; removete*.
- ***Philippica IV*** (20 Dec 44, `cicero/phil4.shtml`), +2, order 1-2 · **5** · 8 · **12** · 15:
  **5**, the *legio Martia* judging Antony a public enemy before the Senate did and drawing its name
  *divinitus* from Mars (**cross-links forward to Philippica XIV.31-32**, the monument to its dead),
  plus the gerundive-in-indirect-statement *arbitratur ... honores exquirendos*; **12**, Antony as
  *immani taetraque belua* fallen *in foveam*, and the closing antithesis *agitur enim, non qua
  condicione victuri, sed victurine simus an cum supplicio ignominiaque perituri*.

### Changed
- **Translation-accuracy pass over both speeches** (6 new + 6 existing = 12 fragments, checked clause
  by clause for mood, tense, voice, ellipsis, negation scope and idiom). Corrections to fragments
  added in v1.7.0, whose `version` tags are deliberately **not** bumped:
  - *Philippica I.1-2* (EN) - *omnem memoriam discordiarum* was rendered "all memory of **our**
    discords"; the possessive is not in the Latin. Opening clause restructured in EN and IT, where
    *Antequam de re publica ... dicam ea, quae ...* had been carried over as word order rather than
    as a sentence.
  - *Philippica IV.1-2* (IT) - *maximis senatus laudibus ornatus est* read "onorato **dalle** più alte
    lodi", turning an ablative of means into an agent; now "onorato **con** le più alte lodi".
- Within this release's own new fragments, three renderings were tightened before shipping: *ne meus
  ... adventus suspicionis aliquid afferet* no longer adds "upon them" / "su di loro"; the gloss of
  *supplicatio* moved out of the translation of I.11-12 and into its analysis, where the app puts
  technical terms; and the English of I.26 now keeps *iure* visible ("by right" twice) so the formula
  still rhymes with the *Quo iure?* that destroys it - the Italian already did. The title of I.26
  follows, from "The consuls duly put the question" to **"By what right?"**.

### Notes on sourcing
Both speeches are well preserved and already in `tools/sources.json`; no new work, no `sources.json`
edit. Built entirely through `tools/` (extract -> apply_batch -> verify), so no Latin was retyped.
Editorial marks kept as The Latin Library prints them and explained in the analysis: the bracketed
`[iam]` at IV.12, and I.7's *afferet*, a future indicative in a clause of fearing where most editions
read *adferret*. Self-proofread; whole bank re-checked, **75/75 verbatim**.

Cache-bust: `?v=84` -> `?v=85`.

## [1.7.0] - 2026-08-23

**Five new speeches**, the first new works since v1.5.0: Pro Caelio, In Pisonem and Philippics I, IV
and XIV, three fragments each. The Speeches group goes from 8 works to **13**, and Cicero's practice
bank passes 70 excerpts.

### Added
- **15 new fragments** (verbatim Latin from The Latin Library + original Italian and English +
  analysis, with bilingual metadata), tagged `version: 1.7.0`:
- ***Pro Caelio*** (56 BC, `cicero/cael.shtml`): **32**, the staged slip *cum istius mulieris viro -
  fratre volui dicere; semper hic erro*, and the closing *amicam omnium potius quam cuiusquam
  inimicam*; **33-34**, Appius Claudius Caecus raised from the dead to scold Clodia, chosen because
  *minimum enim dolorem capiet, qui istam non videbit*, ending on the three public works (*ideone ego
  pacem Pyrrhi diremi... ideo aquam adduxi... ideo viam munivi*); **42**, *detur aliquid aetati; sit
  adulescentia liberior*, with the long list of limits that follows.
- ***In Pisonem*** (55 BC, `cicero/piso.shtml`): **ch. I**, the face that won an election and the
  smoke-blackened *imagines* Piso resembles only in colour; **ch. X**, Gabinius dancing naked while
  not fearing *fortunae rotam*, then the definition of a consulship ending in the etymology, *rei
  publicae consulendo*; **ch. XXVIII**, the household Epicurean, the *admissarius* who *adhinnivit*
  at the word *voluptas*, and the lame man with the ball.
- ***Philippica I*** (2 Sept 44, `phil1`): **1-2**, the amnesty in the temple of Tellus (Cicero using
  the Athenian Greek word) and the imperfect-tense portrait of an Antony who still behaved well;
  **33-34**, *libertate esse parem ceteris, principem dignitate* and the *oderint dum metuant* of
  Accius's *Atreus* (**cross-links to the Accius fragment in the Archaic era**); **38**, *mihi fere
  satis est, quod vixi, vel ad aetatem vel ad gloriam*.
- ***Philippica IV*** (20 Dec 44, `phil4`): **1-2**, *hostis... nondum verbo adpellatus, sed re iam
  iudicatus*, plus the praise of the 19-year-old Octavian's privately funded army; **8**, the chiastic
  dilemma *si consul Antonius, Brutus hostis; si conservator rei publicae Brutus, hostis Antonius* -
  at 250 characters, the shortest fragment in the app; **15**, *scelere par est illi, industria
  inferior*, the graded Catiline comparison.
- ***Philippica XIV*** (April 43, `phil14`): **1-2**, the *saga* and the toga, and *confectio autem
  huius belli est D. Bruti salus*; **12**, *hostium dico; ita, inquam, hostium*, and the ovation the
  crowd gave Cicero the day before; **31-32**, the monument to the Martian legion, *O fortunata mors,
  quae naturae debita pro patria est potissimum reddita* and *brevis a natura vita vobis data est, at
  memoria bene redditae vitae sempiterna*.

### Changed
- The Speeches group keeps its chronological order with the new works slotted in: In Verrem (70) ·
  In Catilinam I-IV (63) · Pro Archia (62) · **Pro Caelio (56)** · **In Pisonem (55)** · Pro Milone
  (52) · **Philippica I (Sept 44)** · Philippica II (autumn 44) · **Philippica IV (Dec 44)** ·
  **Philippica XIV (Apr 43)**.

### Notes on sourcing
**The Latin Library prints *In Pisonem* with chapter divisions only, no section numbers**, unlike
every other Cicero speech in the app. Rather than guess at the section numbers most editions use,
these three fragments are cited by chapter (`In Pisonem, ch. I`) and the convention is explained in
the first fragment's analysis. Worth revisiting if a section-numbered text is sourced later.
`verify.js` gained Roman-numeral chapter-marker stripping so those fragments stay machine-checked.
Deliberately excluded, on the standing policy: *Pro Caelio* 36 (explicit) - the Appius Claudius
fragment stops at the end of 34. Self-proofread; whole Speeches group **69/69 verbatim**.

Cache-bust: `?v=83` -> `?v=84`.

## [1.6.7] - 2026-08-23

**Pro Milone goes to 8**, finishing the pair of releases that deepened the two speeches still sitting
at 3. Every work in the Speeches group is now at 7 or more except In Verrem, Philippica II, Pro Caelio
and In Pisonem, which the v1.7.x roadmap covers.

### Added
- **5 new *Pro Milone* fragments** (verbatim Latin from `cicero/milo.shtml` + original Italian and
  English + analysis, with bilingual metadata), tagged `version: 1.6.7`:
  - **28-29** - the *narratio*, and the most famous piece of slanted narrative in Roman oratory. The
    two journeys set side by side (Milo with carriage, cloak, wife and a *magno et impedito et
    muliebri ac delicato* retinue; Clodius *expeditus*, on horseback, no wife), then the ambush in
    short historic presents, then the concession that Milo's slaves killed Clodius, insulated by three
    ablatives absolute: *nec imperante nec sciente nec praesente domino*. Analysis notes that Asconius
    tells it differently.
  - **32** - *illud Cassianum 'cui bono fuerit'*, the rule of thumb of L. Cassius Longinus Ravilla,
    plus the pre-emptive concession *etsi boni nullo emolumento impelluntur in fraudem, improbi saepe
    parvo*.
  - **57** - the shortest fragment in the speech: staccato question and answer (*Occideritne? occidit.
    Iure an iniuria?*) closing on *facti enim in eculeo quaestio est, iuris in iudicio*, with the note
    on Roman procedure (slave evidence taken under torture, freedmen's not) that makes Milo's
    manumissions either a cover-up or a reward.
  - **72** - the hypothetical boast, *Occidi, occidi*, with *mentiri* keeping it technically
    counterfactual; Maelius and Gracchus dismissed as lesser cases, *quorum interfectores impleverunt
    orbem terrarum nominis sui gloria*. Stops at the first item of the catalogue (the Bona Dea
    scandal); the *eum qui* list runs on through 73-74, which is noted in the analysis.
  - **84** - *est, est profecto illa vis*: the argument from analogy (you cannot see your own mind
    either) and the god who does not strike Clodius down but *mentem iniecit*, put the idea in his head.
- Order in the work: 1-2 · 10-11 · 28-29 · 32 · 57 · 72 · 84 · 104-105.

### Notes
Deliberately stopped short of the explicit stretches, as with Phil. II.44 and Cat. II.8: the Pro Milone
72 extract ends before the incest allegation of 73. Self-proofread; whole Speeches group re-checked,
**54/54 verbatim**.

Cache-bust: `?v=82` -> `?v=83`.

## [1.6.6] - 2026-08-23

**Pro Archia goes to 8**, the first of two releases deepening the two speeches that were still at 3.
Cicero's speeches also go back to **chronological order**.

### Added
- **5 new *Pro Archia* fragments** (verbatim Latin from `cicero/arch.shtml` + original Italian and
  English + analysis, with bilingual metadata), tagged `version: 1.6.6`:
  - **1** - the exordium, a triple conditional (*si quid est in me ingeni... aut si qua exercitatio
    dicendi... aut si huiusce rei ratio aliqua*) held in suspense until the credit lands on the
    defendant; then *haec vox... non nullis aliquando saluti fuit*, and the debt turned back on itself
    (*opem et salutem*). Genitive *ingeni*.
  - **18** - Archias improvising finished verse with nothing written down and then redoing it
    *commutatis verbis atque sententiis*, followed by the theory: *poetam natura ipsa valere, et mentis
    viribus excitari, et quasi divino quodam spiritu inflari*, and Ennius calling poets *sancti*.
    The theoretical centre of the speech.
  - **25** - Sulla and the bad poet at the auction, paid out of the lots on the block on condition he
    write nothing more. The technical joke is *tantummodo alternis versibus longiusculis* (the elegiac
    couplet described from the outside, with a sneering diminutive); ironic *credo*.
  - **28** - the confession of *amor gloriae*, the admission that he told Archias to finish the poem
    about his consulship, and *nullam enim virtus aliam mercedem laborum periculorumque desiderat,
    praeter hanc laudis et gloriae*, with the racing metaphor in *vitae curriculo*. `[et tam brevi]` kept.
  - **32** - the four-line close: *pro mea consuetudine* set against *remota a mea iudicialique
    consuetudine*, and the graded verbs *confido* / *spero* / *certo scio*, the last aimed at the
    presiding praetor, who was his brother Quintus.
- Order in the work: 1 · 14 · 16 · 18 · 24 · 25 · 28 · 32.

### Changed
- **Cicero's speeches are back in chronological order of delivery**, reversing the alphabetical sort
  introduced in v1.6.3 at the user's request: In Verrem (70 BC) · In Catilinam I-IV (63) · Pro Archia
  (62) · Pro Milone (52) · Philippica II (44, written and published rather than delivered). The
  reorder script now uses an explicit ordered list rather than a computed year, since BC years count
  downwards and the four Catilinarians share a year while having a fixed internal sequence.

### Notes
Roadmap for the rest of the Speeches group saved in `practice_fragments_reference.md` (v1.6.7 Pro
Milone; v1.7.0 Pro Caelio + In Pisonem + Philippics I/IV/XIV; v1.7.1 more Philippics; v1.7.2-3 deepen
Pro Caelio and In Pisonem; v1.7.4-6 deepen In Verrem, which should end up the largest work of all).
Self-proofread; whole Speeches group re-checked, **49/49 verbatim**.

Cache-bust: `?v=81` -> `?v=82`.

## [1.6.5] - 2026-08-22

Three user-requested additions, plus a caching bug found while verifying them.

### Added
- **In Catilinam IV.10** (tagged `version: 1.6.5`), taking Cat IV to **8** and the Catilinarians to
  **32**. This is the passage flagged in v1.6.4 as the notable omission: the *lex Sempronia*
  argument, *qui autem rei publicae sit hostis, eum civem esse nullo modo posse* - Cicero does not
  deny the law protecting citizens, he defines the prisoners out of it - followed by the observation
  that Gaius Gracchus, who carried that law, was himself killed *iniussu populi*. Also carries the
  jab at the absent unnamed *popularis* and three syncopated perfects in a row (*decrerit*,
  *cogitarit*, *iudicarit*). Placed between IV.7 and IV.11, so the debate now runs 7 · 10 · 11.
- **Two paragraphs on the *mos maiorum* in Cicero's biography**, in `caesar_era_draft.md` and
  mirrored in `italian_translations_caesar.md`, placed after the "decade of the fifties" paragraph
  where the theme of a changing republic is already in play. They cover the unwritten ancestral
  constitution as the core of his politics (with Ennius's *moribus antiquis res stat Romana
  virisque*, quoted in the *De Re Publica*), the structural problem that it was built for a
  self-governing city-state and was now asked to govern an empire, and **the Cato the Elder
  parallel**: another *novus homo* from a country town who made himself the definition of ancestral
  virtue, whom Cicero lists in the *Pro Archia* and later hands the lead role in the *De Senectute*.
  Closes on the irony that the tradition's own protections were used to exile him.

### Changed
- **IV.7's analysis gains a brief nod to Sallust**, *Bellum Catilinae* 51, where Caesar gets a full
  speech of his own: the shared tropes are that death ends suffering rather than inflicting it, that
  perpetual imprisonment is the heavier penalty, and that the danger lies in the precedent. Both
  languages. The fragment's `version` stays `1.6.4` - that field is first-added, not last-edited.

### Fixed
- **`js/data.js` fetched the era drafts with no cache-buster**, so a returning reader could keep
  seeing stale biography prose from the HTTP cache after a draft edit, even though every JS and CSS
  include had been bumped. This was caught in the preview: the new biography paragraphs were in the
  file served over HTTP but not on the rendered page. `loadMarkdown` now appends the same `?v=`,
  read off whichever script tag carries one (new `assetVersion()` helper) rather than hard-coded.

### Notes
Regenerated both offline copies: `js/content.js` (now written from **both** era drafts in one step)
and `js/content-it.js` via `node build_content_it.js`. Speeches group re-checked, **44/44 verbatim**.

Cache-bust: `?v=80` -> `?v=81`.

## [1.6.4] - 2026-08-22

Last of the four Catilinarian batches. *In Catilinam IV* goes to **7** (not the 5 originally planned),
matching II and III; the user's note on the asymmetry: I stands at 10 "simply because it is very long
and has a lot of memorable parts". **The Catilinarians are now complete: 10 + 7 + 7 + 7 = 31 fragments.**

### Added
- **4 new *In Catilinam IV* fragments** (verbatim Latin from `cicero/cat4.shtml` + original Italian and
  English + analysis, with bilingual metadata), tagged `version: 1.6.4`:
  - **IV.3** - five imperatives (*consulite, prospicite, conservate, defendite, desinite*), the maxim
    *neque turpis mors forti viro potest accidere neque immatura consulari nec misera sapienti*, and
    then the household: Quintus in tears, Terentia fainting, Tullia prostrate, the two-year-old Marcus
    whom the republic holds *tamquam obsidem consulatus mei*, and Piso the son-in-law waiting outside.
  - **IV.7** - the two motions summarised in strict *alter... alter* balance: Silanus for death,
    Caesar for confiscation and perpetual chains. Carries Caesar's Epicurean-sounding view reported
    without sarcasm (*mortem... non esse supplicii causa constitutam, sed aut necessitatem naturae aut
    laborum ac miseriarum quietem*), then the practical objection about the Italian towns.
    **Sets up the existing IV.11**, which weighs the two motions. `[, qui populum Romanum]` kept.
  - **IV.15-16** - *concordia ordinum* as a crowd scene, read down the social ladder: knights (after
    years of feuding with the Senate), *tribuni aerarii*, the *scribae* who turned from the morning's
    allotment at the Treasury, the free-born poor, the freedmen who judge this their fatherland
    "which certain men born here, and in the highest station, have judged a city of enemies", and
    finally the slaves, *qui modo tolerabili condicione sit servitutis*. `[hoc]`, `[tantum]` kept.
    Extract starts mid-15 at *Ceteri vero, di inmortales!*.
  - **IV.19** - *habetis ducem memorem vestri, oblitum sui* (chiasmus in four words), then the
    *Cogitate* sentence: three parallel accusatives of what Rome took centuries to build, colliding
    with *una nox paene delerit* (syncopated *delerit* in an indirect question). `[non]` kept.

### Notes
Order inside the speech: 1-2 · 3 · 7 · 11 · 15-16 · 19 · 24. Self-proofread; the whole Speeches group
re-checked against the stripped source pages, **43/43 verbatim**.
Considered and left out: **IV.10**, the *lex Sempronia* argument (an enemy of the state cannot be a
citizen, so the law protecting citizens does not apply) - historically the most consequential passage
in the speech, and the one Clodius would use to exile him. Worth adding if Cat IV is ever extended.

Cache-bust: `?v=79` -> `?v=80`.

## [1.6.3] - 2026-08-22

Third Catilinarian batch, **doubled in size at the user's request**: leaving II, III and IV at 5 while
I stood at 10 felt too thin, so II and III go to **7 each** (+4 apiece) instead of +2. Cicero's
speeches are also **reordered alphabetically**.

### Added
- **8 new fragments** (verbatim Latin from `cicero/cat2.shtml` and `cat3.shtml` + original Italian and
  English + analysis, with bilingual metadata), tagged `version: 1.6.3`.
- ***In Catilinam II* 3 -> 7:**
  - **II.7** - *sentina urbis*, the bilge-water metaphor kept alive by *exhausto*, then fourteen *quis*
    questions sharing one verb (*inveniri potest*): a rogues' gallery by *congeries*. Vocabulary
    showcase (*testamentorum subiector*, *circumscriptor*, *ganeo*, *nepos* = spendthrift).
  - **II.12-13** - the answer to the charge of expelling a citizen without trial: three descending
    courtesies (*appellavit / salutavit / aspexit*) and the benches left *nudam atque inanem*; then
    sarcasm (*ego vehemens ille consul*) and the inventory ending in Marius's silver eagle and its
    household shrine. `[ubi fuisset,]` and `[scelerum]` kept. Pairs with I.8-9 (same scene, other side).
  - **II.25** - the two armies as abstractions: seven *hinc... illinc* pairs with *pugnat* stated once
    and then understood, widening into massed virtues against massed vices, closing on *bona spes* vs
    *omnium rerum desperatione*. The cleanest pure-antithesis exercise in the collection.
  - **II.29** - the peroration: the gods no longer *procul... ab externo hoste* but *hic praesentes*;
    Cicero disclaims his own *prudentia*; the liturgy *precari, venerari, implorare*.
- ***In Catilinam III* 3 -> 7:**
  - **III.9** - the Gauls' testimony, almost entirely *oratio obliqua*: Lentulus convinced by Sibylline
    prophecy that he was the third Cornelius after Cinna and Sulla, and that 63 BC was the fated year
    (tenth after the Vestals' acquittal, twentieth after the Capitol fire). Sets up *fatalis* in IV.2.
  - **III.10** - the seals opened in the Senate; Cethegus's defence that he had always been *bonorum
    ferramentorum studiosus*; Lentulus's signet ring bearing his grandfather's portrait, which
    *etiam muta* should have called him back.
  - **III.15** - the *supplicatio* decreed *meo nomine*, the first ever *togato*; the decree's own
    wording quoted (*quod urbem incendiis, caede civis, Italiam bello liberassem*, with syncopated
    *liberassem*); the closing antithesis *bene gesta* vs *conservata re publica*.
  - **III.20-21** - the statue of Jupiter: the haruspices' specification, the two-year delay
    (*tanta fuit operis tarditas*), and the payoff, *eo ipso tempore*, as the conspirators crossed the
    forum. Closing verbs *illustrata et patefacta* echo the prophecy. `[et senatus et vos]` kept.

### Changed
- **Cicero's speeches are now listed alphabetically** in the chooser, matching how Plautus's comedies
  are ordered: In Catilinam I, II, III, IV · In Verrem · Philippica II · Pro Archia · Pro Milone.
  They had been in order of delivery (Verrines 70 BC first). Groups remain contiguous and in their own
  order; only the Speeches bucket is sorted, by `label`.

### Notes
Self-proofread; whole Speeches group re-checked against the stripped source pages, **39/39 verbatim**.
Fragment order inside each speech is still by paragraph number, applied automatically.

Cache-bust: `?v=78` -> `?v=79`.

## [1.6.2] - 2026-08-22

Second of the four Catilinarian batches. ***In Catilinam I* is now complete at 10 fragments**, the
target the user set for the speech their textbook actually uses.

### Added
- **3 new *In Catilinam I* fragments** (verbatim Latin from `cicero/cat1.shtml` + original Italian and
  English + analysis, with bilingual metadata), tagged `version: 1.6.2`:
  - **I.20-21** - the silence of the Senate read as a verdict. Deliberately started at *Quid est,
    Catilina? ecquid attendis...* rather than at the section break, so it does not repeat the
    *egredere ex urbe* already used in I.10. Climax: the tricolon *cum quiescunt, probant, cum
    patiuntur, decernunt, cum tacent, clamant* (with *decernunt*, the Senate's technical verb for
    passing a decree, doing quiet work in the middle member); the Sestius/Marcellus counterfactual;
    and the closing threat dressed as courtesy, *prosequantur*.
  - **I.27-29 (trimmed)** - the second *prosopopoeia*, the *patria* rounding on Cicero himself
    (*"M. Tulli, quid agis?"*), answering the one at I.17-18 where she addressed Catiline. Built from
    three extracted pieces: the intro plus the challenge, the three objections knocked down with *At*
    (*mosne maiorum? An leges? An invidiam posteritatis times?*), then `[...]`, then the closing
    *invidiae incendio conflagraturum?*. Archaic *existumas* kept.
  - **I.31-32** - the fever simile in full *ut... sic* form (*si aquam gelidam biberunt, primo
    relevari videntur, deinde multo gravius... adflictantur*), *in venis atque in visceribus rei
    publicae*, then the six jussive subjunctives of §32, the four-fold *tantam* anaphora
    (*concordia ordinum* in one sentence) and the asyndetic *patefacta, inlustrata, oppressa,
    vindicata*. `[id]` kept as an editorial supplement.

### Notes
*In Catilinam I* now runs 1-2 · 3 · 5 · 8-9 · 10 · 17-18 · 20-21 · 27-29 · 31-32 · 33.
The batch applier gained support for **composed fragments**: an item may carry `keys` + `joins`
instead of a single `key`, so a trimmed passage is assembled from separately extracted pieces rather
than retyped. `verify.js` was taught to match trimmed fragments by splitting on `[...]` and requiring
every piece to appear verbatim **and in order** in the source. Whole Speeches group: **31/31 verbatim**.

Cache-bust: `?v=77` -> `?v=78`.

## [1.6.1] - 2026-08-21

First of four small batches deepening the Catilinarians before v1.7.0. The user's textbook takes its
Cicero excerpts only from the **first** speech, so *In Catilinam I* gets the bulk of the new material
(3 -> 10 across v1.6.1 and v1.6.2); II, III and IV go to 5 each afterwards. Passages 1-6 for Cat I were
named by the user; the seventh (I.20-21) was chosen from a shortlist.

### Added
- **4 new *In Catilinam I* fragments** (verbatim Latin from The Latin Library `cicero/cat1.shtml` +
  original Italian and English + analysis, with bilingual metadata), tagged `version: 1.6.1`, so the
  speech now holds 7:
  - **I.3** - the Scipio/Gracchus and Ahala/Maelius exempla (argument from the smaller case), the
    geminatio *Fuit, fuit ista quondam... virtus*, and the closing confession-as-threat
    *nos, nos, dico aperte, consules desumus*, with the *senatus consultum ultimum* of 21 October
    already in Cicero's hand.
  - **I.5** - *Castra sunt in Italia contra populum Romanum in Etruriae faucibus conlocata*: the camp,
    the growing numbers, and its general sitting *intra moenia atque adeo in senatu*; then the defence
    of the delay, *serius* weighed against *crudelius*, and the bare future *interficiere*.
  - **I.8-9** - the night at Laeca's house *inter falcarios*: the parenthesis *non agam obscure*, the
    four unanswered questions of §9 (*ubinam gentium sumus? in qua urbe vivimus?*), *hic, hic*, the
    sword/word paradox, and the six-verb asyndetic charge-sheet ending with the two knights who
    promised to kill Cicero *in meo lectulo*. The longest of the four (~1280 chars). `[esse]` kept.
  - **I.10** - five imperatives (*perge, egredere, proficiscere, educ, purga*) around *patent portae*,
    the taunt of *Manliana castra*, and the tricolon *non feram, non patiar, non sinam*.

### Notes
Fragments inside each speech sort by paragraph number automatically (the applier parses the trailing
number out of the citation), so the new ones slot in between the existing I.1-2, I.17-18 and I.33.
Self-proofread; the whole Speeches group was re-checked against the stripped source pages, now
**28/28 verbatim** (the I.1-2 harmonisation of v1.6.0 brought the last outlier into scope).

Cache-bust: `?v=76` -> `?v=77`.

## [1.6.0] - 2026-08-20

Cicero, part two. **In Catilinam is split into its four speeches**, each a separate work in the
chooser, and each topped up to three fragments. User's reasoning: four speeches delivered to two
different audiences over four weeks should not sit behind one menu entry.

### Added
- **9 new Cicero practice fragments** (verbatim Latin from The Latin Library + original Italian and
  English + analysis, with bilingual metadata), tagged `version: 1.6.0`:
  - **In Catilinam I** (+2): 17-18 - the *prosopopoeia*, the *patria* speaking as a mother
    (*discede atque hunc mihi timorem eripe*); 33 - the closing prayer to Jupiter Stator, with the
    *Stator* = "the one who makes things stand" pun and the future indicatives *arcebis... mactabis*.
  - **In Catilinam II** (+2): 11 - *intus insidiae sunt, intus inclusum periculum est, intus est
    hostis*, plus the unnamed *unius virtute* (Pompey) and the medical *sanare*/*resecanda* metaphor;
    22-23 - the sixth class of conspirators, *seminarium Catilinarum*, ending on the naked-dancing joke.
  - **In Catilinam III** (+2): 6 - the Mulvian Bridge sting, historic presents, *integris signis*,
    and the deadpan line about Lentulus staying up late to write letters (the easiest Latin of the set);
    26 - *nullum praemium... praeterquam huius diei memoriam sempiternam* and the *duos civis* pairing
    of Cicero with Pompey.
  - **In Catilinam IV** (3, new work): 1-2 - six *non* phrases before *fuit*, and Lentulus's *fatale*
    name turned into Cicero's *prope fatalem* consulship; 11 - the Silanus/Caesar debate and the
    *evidentia* vision (*videor videre* / *cerno animo* / *versatur ante oculos*); 24 - nine phrases
    hanging on *decernite*, then *habetis eum consulem, qui...*.

### Changed
- **`in-catilinam` split into `in-catilinam-i` / `-ii` / `-iii` / `-iv`** (labels "In Catilinam I-IV",
  labelIt "Prima/Seconda/Terza/Quarta Catilinaria"). The three existing fragments were routed by
  citation into their own speech and keep their version tags (I.1-2 = 1.0.0; II.1 and III.1-2 = 1.5.0).
  Fragments inside each speech are ordered by section number; the works sit in delivery order inside
  the Speeches group, between In Verrem and Pro Archia.
- **In Catilinam I.1-2 harmonised with the Latin Library text.** That fragment came from the era draft
  and omitted the bracketed supplement the site prints: it now reads *quam tu in nos [omnes iam diu]
  machinaris*. Its Italian and English were re-rendered to match ("against us all, and for a long time
  now"), and the analysis gained a closing note on what the square brackets mean. Its `version` field
  stays `1.0.0` - that field records when an excerpt was first added, not when it was edited, so the
  "NEW!" banner is unaffected. With this, **all 24 Speeches fragments match the source verbatim (24/24)**.

### Notes on sourcing
Self-proofread verbatim from `cicero/cat1.shtml`-`cat4.shtml`; the whole Speeches group was
re-checked programmatically against the stripped pages (**23/23 exact**). Editorial brackets kept as
printed and flagged in the analyses: `[aris]` and `[omnium]` (Cat. I.33), `[sella curulis]` (Cat. IV.2).
Archaic spellings kept: `Hisce`, `volneras`, `inberbis`, `inpuri`, `inmanitate`.

Cache-bust: `?v=74` -> `?v=76` (v75 shipped the split; v76 the I.1-2 harmonisation).

## [1.5.0] - 2026-08-18

The Caesar's-Age flesh-out resumes with Cicero. First half of the batch: the **Speeches** category,
five works at three fragments each. The practice chooser gains a **second level** (category -> work)
so an author with a huge, many-shaped corpus does not have to sit behind one flat list.

### Added
- **14 new Cicero practice fragments** (verbatim Latin from The Latin Library + original Italian and
  English + analysis, with bilingual metadata), tagged `version: 1.5.0`:
  - **In Verrem** (3, new work): II.4.1-2 - the three names for Verres's habit (*studium* / *morbus et
    insania* / *latrocinium*) and the sweeping *nego* catalogue; II.4.77 - Segesta's women escorting
    the stolen Diana out of town, built on the *tum... nunc* antithesis (Scipio restored the statue,
    Verres takes it); II.5.162-163 - the flogging of Gavius, *civis Romanus sum* and *crux, crux inquam*.
  - **In Catilinam** (+2, now 3): II.1 - *Abiit, excessit, evasit, erupit* and the three-way hedge on
    whether Cicero actually expelled him; III.1-2 - the single fifty-word period ending in *videtis*,
    and Cicero installing himself beside Romulus.
  - **Pro Archia** (3, new work): 14 - the past-unreal period and *pleni omnes sunt libri*; 16 - the
    nine-verb asyndeton *haec studia adulescentiam alunt...*; 24 - Alexander at Achilles's tomb, ending
    in the nudge about Pompey and Theophanes.
  - **Pro Milone** (3, new work): 1-2 - the exordium in an armed forum (*ne non timere quidem sine
    aliquo timore possimus*); 10-11 - *non scripta, sed nata lex* and *silent enim leges inter arma*;
    104-105 - the peroration, *O terram illam beatam* and the break-off for tears.
  - **Philippica II** (3, new work): 1 - *Quonam meo fato* and the praeteritio; 63 - Antony vomiting on
    the tribunal; 118-119 - *Defendi rem publicam adulescens, non deseram senex*.
- **Nested practice chooser.** A bank author may now carry a `groups` array; each work names its
  `group`. `practice-select.html` lists the categories first, and `?group=<id>` lists the works inside
  one. New `PracticeBank` helpers: `groups`, `hasGroups`, `getGroup`, `groupOfWork`,
  `groupFragmentCount`; `works(slug, groupId)` filters by group. New i18n keys `select.leadGroups`,
  `select.worksCount`, `link.backCategories` (EN + IT).

### Changed
- **Cicero is now `needsSelection`** with four groups: Speeches, Letters, Philosophical works,
  Rhetorical works. The three pre-existing fragments moved into `in-catilinam`, `ad-atticum` and
  `de-amicitia` and keep their historical `1.0.0` version tags, so the "NEW!" banner sits only on the
  new batch. Work order inside Speeches is chronological by delivery (Verrines 70 BC, Catilinarians 63,
  Pro Archia 62, Pro Milone 52, Philippic II 44).
- `practice.js`: the "choose another text" link returns to the work's own category, not the top level.
- Typo fix in the Italian of the existing *In Catilinam* I.1-2 fragment (*schiviam* -> *schiviamo*).

### Notes on sourcing
All five speeches are well-preserved -> **self-proofread verbatim, no user proofread**. Each new Latin
field was checked programmatically against the stripped Latin Library page (14/14 exact). Editorial
marks kept as printed and flagged in the analyses: `<hospitis>` (Verr. II.4.2), `[oratori]` (Mil. 1).
Two Latin Library slips were sidestepped by trimming rather than reproduced: *cognitatione* for
*cogitatione* (Arch. 14, last sentence dropped) and *non minis* for *non hominis* (Mil. 11, fragment
ends at *quam iusta repetenda*). *Illias* (Arch. 24) and *inplevit* (Phil. II.63) are kept and noted.

Cache-bust: `?v=72` -> `?v=74`.

## [1.4.0] - 2026-08-13

Plautus is complete: the older seven comedies are topped up so every one of the ten has five practice
fragments (50 in all).

### Added
- **12 new Plautus practice fragments** (verbatim Latin from The Latin Library + original Italian and
  English + analysis, with bilingual metadata), spread across acts, so each of the seven older comedies
  reaches 5:
  - **Amphitruo** (+1): I.1 vv. 427-440 - Mercury "proves" he is Sosia (the wine he secretly drank) and
    gaslights him (*Vbi ego Sosia nolim esse, tu esto sane Sosia*).
  - **Miles Gloriosus** (+2): II.2 vv. 221-234 - the old man drilling Palaestrio in mock-military terms
    (the analysis notes the veiled Naevius allusion at vv. 210-212); and IV.2 vv. 991-1004 - Milphidippa's
    staged flattery reeling in the vain braggart.
  - **Pseudolus** (+2): I.4 vv. 394-405 - the *quasi poeta* monologue (trimmed to keep the poet conceit);
    and IV.2 vv. 963-977 - the con where Simia baits Ballio, who claims every insult as his own name.
  - **Aulularia** (+2): the Prologue (vv. 1-12, the Lar Familiaris and the buried gold); and IV.10 vv.
    740-752 - the cross-purposes confession (Euclio hears theft, Lyconides means the daughter).
  - **Mostellaria** (+2): II.2 vv. 493-505 - Tranio invents the haunted-house ghost *Diapontius*; and
    III.1 vv. 532-543 - the *danista* (moneylender) comes to collect.
  - **Bacchides** (+2): II.3 vv. 349-362 - Chrysalus gloats over the Ephesus-gold trick
    (*Crucisalum me ex Chrysalo*); and III.1 vv. 368-381 - the tutor Lydus recoiling from the "Bacchants".
  - **Menaechmi** (+1): II.2 vv. 285-298 - the cook Cylindrus greets the wrong (Syracusan) twin.
- Plautus now has **10 comedies / 50 fragments**, each comedy's list ordered by verse (play order). All 12
  tagged `version: 1.4.0`, so the "NEW!" VIP badge and `version.html?v=1.4.0` cover this batch.

### Changed
- Cache-busting bumped to `?v=72`.

### Notes
- All well-preserved Plautus - **self-proofread verbatim, no user proofread**. Editorial marks are kept as
  The Latin Library prints them and flagged in the relevant analyses: bracketed suspect lines (Miles
  vv. 226-228, Pseudolus v. 398, Bacchides vv. 377-378), angle-bracket supplements (Mostellaria danista
  vv. 537-538, ghost scene), and a small transmitted gap in the Mostellaria ghost passage (marked `[...]`;
  its line numbers can wander a verse or two around it).

## [1.3.0] - 2026-07-20

Plautus's practice bank completes to all ten of his best-known comedies: Asinaria, Casina and
Truculentus join, five excerpts each.

### Added
- **15 new Plautus practice fragments** (verbatim Latin from The Latin Library + original Italian and
  English + analysis, with bilingual metadata), five per comedy, spread across the acts with varied
  difficulty and at least one famous passage each:
  - **Asinaria** (5): Cleareta the bawd on courtesan-economics (I.3); *lupus est homo homini* (II.4); the
    lovers' teasing farewell (III.3); the mock exclusivity *syngraphus* read aloud (IV.1); and the
    father-son dinner-couch rivalry over Philaenium (V.1).
  - **Casina** (5): the two slaves' rivalry, "like a shadow" (I); Lysidamus's *senex libidinosus*
    love-song (II) and the *sortitio* lot-drawing (II); Pardalisca's mock-tragic panic canticum (III);
    and Olympio's wedding-night narration (V).
  - **Truculentus** (5): Diniarchus's programmatic love-as-bankruptcy opening (I.1); Truculentus berating
    Astaphium (II.2); Phronesium's borrowed-baby scheming (II.5); the reformed "not-Truculentus" reversal
    (III.2); and Callicles' menacing interrogation (IV.3).
- The Plautus `works` array is **reordered alphabetically** (the chooser renders array order), so the
  comedy list now reads: Amphitruo, Asinaria, Aulularia, Bacchides, Casina, Menaechmi, Miles Gloriosus,
  Mostellaria, Pseudolus, Truculentus. Plautus now has **10 comedies / 38 fragments**.
- All 15 new fragments are tagged `version: 1.3.0`, so the red "NEW!" VIP badge (and the
  `version.html?v=1.3.0` list) now cover this batch.

### Changed
- **Casina** fragments now carry a short in-app note (in each analysis, bilingual): The Latin Library's
  Casina prints no line numbers, so the verse references are approximate, following the standard edition.
- **Lengthened the seven new excerpts that were under 10 verses** to 11-15 (at the user's request):
  Asinaria II.4 (`491-498` -> `491-503`, the full *Fortasse* refrain + Periphanes name-drop); Casina I
  (`89-96` -> `89-103`, the town/country slanging match + "go and be hanged"); Casina II sortitio
  (`357-364` -> `357-369`, adding Lysidamus's give-away slip *Casina ut uxor mihi daretur*); Casina III
  Pardalisca (`621-629` -> `621-633`, the *Perii!* volley); Truculentus I.1 (`22-30` -> `22-34`, the
  courtesan's *merces annua* / *bolus*); Truculentus II.2 (`256-263` -> `256-268`, the *truncum lentum*
  name-pun). Translations and analyses extended to match.
- **Replaced Casina V** (Olympio's wedding-night narration, only 8 clean verses before the play's text
  collapses into lacunae) with the clean Act V **forgiveness finale** (`vv. 998-1010`): the exposed old
  lecher blaming his lust on love and grovelling for pardon - the exact payoff to his Act II love-song.
- Cache-busting bumped to `?v=71`.

### Fixed
- **Truculentus proofread corrections (user):** fixed the citations on three excerpts and restored two
  editorial marks; the now-redundant "flagged for proofreading" line was dropped from the Phronesium
  analysis (cache `?v=70`):
  - II.5 (Phronesium): citation `447-460` -> **`448-460`**; restored the two em-dashes (`nimio -- minus`,
    `dolorem -- dolus`), moved `dolorem` onto its own verse (matching Splash Latino / The Latin Library),
    and put the conjectural `<nunc>` (v.458) back in angle brackets, now flagged in the analysis as an
    editor's fill.
  - III.2 (reformed Truculentus): citation `668-677` -> **`669-678`**; restored the angle-bracketed
    editorial supplements `<ego>` (v.674) and `qui<d metuam>?` (v.675), now noted in the analysis.
  - IV.3 (Callicles): citation `770-779` -> **`775-784`** (text unchanged).

### Notes
- **Asinaria** and **Casina** are well-preserved - self-proofread verbatim, no user proofread needed
  (Casina's verse *numbers* are the only approximation, now noted in-app). **Truculentus** is a
  notoriously lacunose play; the chosen windows sit in cleaner stretches, with a couple of editorial
  supplements accepted (`<ego>`, `<quid metuam>`, `<nunc>`) and one crux normalized. **The user has
  proofread all of Truculentus**, including this round's extension lines (I.1 vv. 31-34 and II.2 vv.
  264-268), and confirmed everything is correct. The extended Asinaria and Casina passages were
  self-proofread verbatim. The user also confirmed the new **Casina V** finale is preferable to the old
  (lacunose) Olympio-narration window it replaced. All three new comedies are now final.

## [1.2.2] - 2026-07-14

Makes the per-excerpt version badges clickable (a new version-list page), and adds release times to
the What's New log.

### Added
- **New page `version.html?v=<version>` + `js/version-list.js`.** Lists every practice excerpt of one
  app version, sorted alphabetically by author name, then by work/subject. For Cornelius Nepos (whose
  8 excerpts sit under the single work *De Viris Illustribus*) the sub-sort/label is the **character**,
  parsed from the citation (Alcibiades, Atticus, Cato, ...). Each row deep-links to that exact excerpt
  on the practice page. Prev/next arrows step between the versions that actually added excerpts (built
  from the distinct fragment `version`s, so no-content releases like 0.9.14 / 1.2.1 / 1.2.2 are skipped).
  The page has breadcrumbs (Home / What's New / v{X}) and the standard header/era menu; it is bilingual.
- **The excerpt version badges are now links.** In `js/practice.js` `makeVersionBadge` builds an `<a>`
  (was an inert `<div>`) pointing to `version.html?v=<that excerpt's version>` - so the red "NEW!" VIP
  banner opens the newest version's list and each papyrus "Added in v.X" tag opens its own version's
  list. `aria-hidden` dropped for an `aria-label`; `css/styles.css` restores `pointer-events` and adds a
  hover lift. Version-list page styles (`.version-nav`, `.version-item`, ...) added.
- **`?frag=<N>` deep-link on the practice page** (`js/practice.js`): a 1-based index into the current
  fragment pool, so the version-list rows can open a specific excerpt rather than always fragment 1.

### Changed
- **The What's New log now shows a release time** (24-hour) beside the date. Every entry in
  `js/changelog.js` gains a `time` (HH:MM) and `tz` field; `js/whatsnew.js` `dateLabel` passes them into
  the `whatsNew.released` template, now "Released {date}, {time} {tz}" (was a hardcoded "... CEST").
  Times are the git commit time that shipped each version (CEST for all historical releases); **v1.2.2 is
  stamped EEST** (author travelling in Greece).
- **Corrected six changelog dates.** The retroactively-documented entries 0.9.8-0.9.10 (dated 2026-06-19)
  were actually committed **2026-06-26**, and 0.9.11-0.9.13 were committed **2026-06-27**; their dates now
  match their real commits, so the What's New history reads in true chronological order.
- Cache-busting bumped to `?v=66`.

## [1.2.1] - 2026-07-09

Corrects the per-excerpt version tags and restyles the "NEW!" VIP banner.

### Changed
- **Corrected the `version` field on every Archaic-era practice fragment.** The version tracker was
  introduced in v1.2.0 and its back-fill script had tagged all pre-1.0.0 fragments as `1.0.0`, so their
  papyrus badges wrongly read "Added in v.1.0.0". Each fragment now carries the app version it was really
  first added in, traced through the release history: the 14 launch originals -> `0.1.0`; Naevius's Trojan
  wives -> `0.4.1`; the Plautus batches -> `0.6.0` (Mostellaria + Amphitruo), `0.6.2` (Aulularia), `0.8.0`
  (Miles Gloriosus), `0.8.1` (the 2 extra Pseudolus), `0.9.11`/`0.9.12`/`0.9.13` (Menaechmi), `0.9.15`
  (Bacchides); the Terence originals -> `0.9.0`-`0.9.5`; Caecilius +4 -> `0.9.6`; Cato +4 -> `0.9.7`;
  the split "big three" poets -> `0.9.8`; the remaining fragmentists -> `0.9.9`/`0.9.10`. 73 fragments
  re-tagged in `js/fragments.js`; Caesar's-Age fragments (`1.0.0`+) were already correct and are unchanged.
  The newest version site-wide is still `1.2.0`, so the VIP banner stays on the seven Nepos excerpts.
- **Restyled the red "NEW!" VIP banner** (`css/styles.css`): the cloth is now a brighter, more saturated
  red (`#f01818` -> `#e60f0f`) with the diagonal light/dark stripe overlay removed (flat bright red, no dark
  red); and the banner is nudged up (`top` 6px -> 4px) so its golden top roller touches the top edge of the
  excerpt card.
- Cache-busting bumped to `?v=64`.

## [1.2.0] - 2026-07-09

Cornelius Nepos grows from 1 practice fragment to 8 - the first author of the Caesar's-Age flesh-out.

### Added
- **7 new Cornelius Nepos fragments** from the *De Viris Illustribus* (verbatim Latin from The Latin
  Library, self-proofread; original Italian and English + analysis, with bilingual metadata). Ordered as
  in the book, Praefatio first:
  - **Praefatio 1-3** - the preface to Atticus defending his method (Greeks judged by Greek standards,
    *omnia maiorum institutis iudicari*).
  - **Themistocles IV.1-5** - the ruse that lured Xerxes into battle at Salamis.
  - **Alcibiades I.1-4** - the famous character sketch of nature's experiment in extremes.
  - **Pelopidas III.1-3** - the liberation of Thebes and Archias's *"in crastinum differo res severas."*
  - **Hannibal II.3-6** - the boyhood oath at the altar, *numquam me in amicitia cum Romanis fore.*
  - **Cato III.1-3** - Cato's *industria* and the *Origines* (a companion to our *De Agri Cultura* work).
  - **Atticus VI.1-3** - Atticus's principled neutrality, *neque se civilibus fluctibus committeret.*
- Nepos's `De Viris Illustribus` now has 8 fragments.
- **Per-excerpt version tracker** on the practice page. Every fragment in `js/fragments.js` now carries a
  `version` field (the app version it was first added in). On the practice card, a top-right badge shows
  it: a CSS-drawn **papyrus scroll** reading "Added in v.X" (text in the What's-New deep-red) for older
  excerpts, and a CSS-drawn red **"NEW!" VIP banner** (golden text) for the single newest version
  site-wide. The newest version is computed from the data (`practice.js`), so the VIP banner shifts to the
  next batch automatically on every future update; right now it marks the 7 new Nepos excerpts (v1.2.0).
  Adds `badge.addedIn` / `badge.new` i18n strings and the badge styles in `css/styles.css`.

### Changed
- **Fixed the Epaminondas citation** to the fuller form **"(De Viris Illustribus, Epaminondas IX.3-4,
  X.1-2)"**, now the citation style for all Nepos excerpts (chapter in Roman numerals, sections in arabic).
- Cache-busting bumped to `?v=63`.

## [1.1.5] - 2026-07-08

Cato the Elder's *De Agri Cultura* grows from 5 practice fragments to 10, plus a difficulty-chart tweak.

### Added
- **5 new Cato *De Agri Cultura* fragments** (verbatim Latin from The Latin Library + original Italian
  and English + analysis, with bilingual metadata):
  - **cap. 143** - the duties of the *vilica* (housekeeper), placed immediately after the *vilicus*
    (overseer) chapter it mirrors.
  - **cap. 38** - how to build and fire a lime-kiln (*fornax calcaria*).
  - **cap. 64** - how to bring in the olive harvest for good oil.
  - **cap. 76, 3-4** - the recipe for *placenta*, a layered cheese-and-honey cake.
  - **cap. 104** - the doctored winter wine brewed for the *familia* (household slaves).
  - The furnace and wine analyses tie back to the bio's "agricultural cheat-sheet" joke. Cato's
    `De Agri Cultura` now has 10 fragments.
- **Extended three Cato excerpts** (verbatim, self-proofread): the **villicus** (cap. 5) now includes the
  overseer's personal-conduct duties (no wandering, always sober, no rites except the Compitalia), so it
  matches the length of the villica chapter it pairs with; the **olive** excerpt (cap. 64) now runs the
  whole chapter, ending on drawing off the oil twice a day and getting it clear of the *amurca* and
  *fraces*; the **lime-kiln** (cap. 38) gains the good-white-stone, steep-flue and siting instructions.
  Translations and analyses extended to match.

### Changed
- **Cato's difficulty chart** (`js/ratings.js`): density lowered `1.6 -> 1.2` (now green - his prose is
  not dense) and lexicon raised `2.3 -> 2.4` (still yellow - vocabulary is the real hurdle). Syntax,
  style and the overall evaluation unchanged.
- Cache-busting bumped to `?v=61`.

## [1.1.4] - 2026-07-07

Two of the new Lucilius fragments gain extra verbatim lines (at the user's request; user-supplied text).

### Added
- **Concilium Deorum / Lupus** fragment, three added lines building the gluttony narrative:
  - the gods sizing up the culprit, **"quae facies, qui vultus viro? / vultus item ut facies, mors cetera,
    morbus, venenum"** (vv.43-44);
  - a god's plot to gorge him, **"ad cenam adducam, et primum hisce abdomina tunni / advenientibus priva
    dabo cephalaeaque acarnae"** (vv.49-50, tuna-bellies and acarna-heads);
  - the death-sentence punchline **"Occidunt, Lupe, saperdae te et iura siluri!"** (Varro, *de Lingua
    Latina* VI.47, a pun on *lupus* the sea-bass). Order follows sense, not verse-number.
- **Iter Siculum voyage** fragment, the food complaint:
  - **"ostrea nulla fuit, non purpura, nulla peloris / asparagi nulli"** (vv.127-8, no oysters/shellfish/
    asparagus);
  - **"nam mel regionibus illis / incrustatus calix rutai caulis habetur"** (a grimy cup and a stalk of
    rue pass for honey) and **"exhalas tum acidos ex pectore ructus"** (sour belches), from Charisius and
    Nonius. Analysis ties the wretched provincial food to Horace's gritty bread in *Satires* I.5.
- **An 8th Lucilius fragment** (his `Saturae` now has 8): **"publicanus vero ut Asiae fiam, ut
  scripturarius, / pro Lucilio, id ego nolo, et uno hoc non muto omnia"** (Book 26; Nonius 351,6 =
  Warmington frr. 650-1 = vv. 627-8 Terzaghi-Mariotti) - Lucilius's proud refusal to trade being a poet
  for the riches of a tax-farmer of Asia. Placed second, right after the manifesto (both Book 26,
  trochaic septenarii). Bilingual, user-supplied Latin, flagged for proofread.
- All lines sourced verbatim from Warmington *ROL* III (Books 1, 3 and 26); reassembled scattered
  fragments with gaps marked by ellipses. Flagged for the user's proofread.

### Changed
- **Proofread corrections (user)** to two Lucilius fragments: voyage now reads `susque et deque` (not
  `susque haec deque`) and is reordered to the standard edition's sequence (propempticon, then the
  mantica + *susque* block, then the road, then the food); a side-note on the Greek *αἰγίλιποι* added.
  Lupus: `amphitapi` -> `amphitapae` (agrees with *psilae*/*molles*; commonest transmitted reading), and
  the ellipsis style normalized (a standalone `...` for skipped lines rather than leading `...` glued to
  a verse).
- Cache-busting bumped to `?v=59`.

## [1.1.3] - 2026-07-07

Lucilius, the founder of Roman verse satire, grows from 1 practice fragment to 7.

### Added
- **6 new Lucilius practice fragments** (verbatim Latin + original Italian and English + analysis, with
  bilingual metadata). Sourced from Cicero and Pliny on The Latin Library and from Warmington's *Remains
  of Old Latin* vol. III (which reconstructs the fragments from Nonius, Servius, Gellius, Lactantius, etc.):
  - **The manifesto on his readers** (Book 26): *Manium Persium haec legere nolo, Iunium Congum volo*
    (Pliny, *NH* praef. 7; cf. Cicero *De Or.* II.25, *De Fin.* I.7).
  - **The Council of the Gods / Concilium Deorum** (Book 1): the gods condemning the gluttonous Lupus
    (Servius, Nonius) - the model for Seneca's *Apocolocyntosis*.
  - **The voyage / *Iter Siculum*** (Book 3): the first Roman journey-satire and the model for Horace,
    *Satires* I.5 (Nonius, Gellius XVI.9, Porphyrio, Probus).
  - **Albucius greeted in Greek**: *chaere, Tite!* (Cicero, *De Finibus* I.9).
  - **The myth parody** (Book 15): Homer's 200-foot Cyclops + the Lamiae bogeymen (Nonius; Lactantius,
    *Div. Inst.* I.22).
  - **Rome as a rat-race of greed** (Lactantius, *Div. Inst.* V.9).
- Lucilius's `Saturae` now has 7 fragments (the six above plus the existing *virtus* passage).

### Changed
- Cache-busting bumped to `?v=55`.

## [1.1.2] - 2026-07-07

Terence's practice bank doubles: two new fragments for each of his six comedies (3 -> 5 each, 12 new).

### Added
- **12 new Terence practice fragments** (verbatim Latin from The Latin Library + original Italian and
  English + analysis, with bilingual metadata). Two per comedy, inserted in line order:
  - *Andria*: the Act III "fake birth" scene (Simo dismisses Glycerium's real labour-cry as a trick,
    vv.471-480) and the Act V father-son reconciliation, Chremes closing with *pro peccato magno paullum
    supplici satis est patri* (vv.889-905).
  - *Eunuchus*: the **prologue** answering the *furtum* (plagiarism) charge (vv.23-34) and Thraso's
    mock-siege of Thais's house (vv.771-782).
  - *Phormio*: the **prologue** answering the "thin style" charge (vv.1-11) and *fortis fortuna adiuvat*
    (vv.201-206).
  - *Adelphoe*: the **prologue** answering the *contaminatio* + noble-help charges (vv.6-21) and the drunk
    slave Syrus's cookery-school parody, *tamquam in speculum in patinas* (canonical vv.428-434).
  - *Hecyra*: Syra's cynical opening advice to a courtesan (vv.58-70) and Bacchis's Act V
    honour-over-profit monologue (vv.833-840).
  - *Heautontimorumenos*: Menedemus's self-torment confession *immo habui* (vv.93-101) and Clitipho on
    the injustice of fathers (vv.213-219).
- Each comedy now has 5 practice fragments; Terence's practice bank goes from 18 to 30.

### Changed
- Cache-busting bumped to `?v=54`.

## [1.1.1] - 2026-07-06

Caecilius Statius gains three more practice fragments: two for the *Plocium* and one for his
"other plays".

### Added
- **3 new Caecilius Statius practice fragments** (verbatim Latin + original Italian and English +
  analysis, with bilingual metadata):
  - *Plocium*: **"Vivas ut possis, quando nec quis ut velis"** (preserved by Donatus, *Commentum ad
    Andriam* IV.5) and **"Placere occepit graviter, postquam emortuast"** (preserved by Nonius
    Marcellus 314,21). The *Plocium* now has 5 fragments.
  - *Incertae fabulae*: **"Saepe est etiam sub palliolo sordido sapientia"** (Cicero, *Tusculanae
    Disputationes* III.56, via The Latin Library). The "Other plays" work now has 3 fragments.

### Changed
- Cache-busting bumped to `?v=53`.

### Fixed
- Corrected the word counts in two of the new analyses: the *Plocium* "Vivas ut possis..." note now
  says **eight** words (not six), and the "Saepe est etiam sub palliolo sordido sapientia" note now
  says **seven** (not eight), in both English and Italian.

## [1.1.0] - 2026-07-05

Varro grows from one practice fragment to eleven, across his three surviving works, with a
pick-a-work chooser.

### Added
- **Varro now has a work chooser** (like Plautus and Terence): the "Practice translation" button opens
  a menu of his three works, each with its own fragments - *De Re Rustica* (5), *De Lingua Latina* (3),
  *Saturae Menippeae* (3), 11 in all. `marcus-terentius-varro` is now `needsSelection: true`.
- **10 new bilingual Varro fragments** (verbatim Latin + original Italian and English + analysis):
  - *De Re Rustica*: Italy praised as one great orchard (I.2), the ancestors ranking country above
    city (II praef.), the three branches of villa husbandry (III.3), and bees as a little republic
    (III.16) - alongside the existing dedication (I.1).
  - *De Lingua Latina*: the five kinds of land and their etymologies (V.33), why a month is *mensis*
    (VI.10), and the analogy-vs-usage debate (VIII.26).
  - *Saturae Menippeae* (Menippean satires, preserved by Gellius): a wife's fault "removed or endured"
    (NA I.17), and two pieces of the dinner-party satire *Nescis quid vesper serus vehat* - how many
    guests, and the four ingredients of a perfect dinner (NA XIII.11).

### Changed
- **Fixed the English author-grid label**: it now reads "Authors of Caesar's Age" (the stray "the" is
  dropped for possessive era names; "Authors of the Archaic Era" is unchanged).
- The work-chooser heading is now per-author (`selectHeadingIt` in `js/fragments.js`, read by
  `js/select.js`), so Varro's reads "Choose a work by Varro" / "Scegli un'opera di Varrone" rather
  than the comedy-specific wording kept for Plautus/Terence.
- The chooser page's English footer now reads "Pick a work, then practise translating its fragments"
  (was "Pick a comedy or text..."), mirroring the Italian's "un'opera".
- Cache version bumped v47 → v51 (Varro fragment extensions + this wording tweak).

## [1.0.2] - 2026-07-01

Small additions: portrait honesty notes.

### Added
- **Portrait notes** beside the author image, in the space to the right of the heading, flagging when
  a likeness is invented or uncertain (bilingual EN/IT, driven by `IMAGE_NOTE` in `js/data.js`):
  - Entirely fictional, no ancient bust survives: Livius Andronicus, Naevius, Ennius, Plautus, Terence.
  - Entirely fictional, probably no accurate bust/sculpture exists: Varro, Nepos, Hortensius.
  - May not be accurate, hard to trace: Pacuvius & Accius, Pomponius & Novius, Hirtius.
  - Lucretius: a fictional illustration chosen over the real bust (which exists, but the illustration
    is nicer).
  - Figulus's existing Pythagoras note joins the set.

### Changed
- The portrait note is now its **own column filling the empty space on the right** of the hero (in
  v1.0.1 it had briefly sat under the heading), so the portrait and heading keep their usual size; on
  narrow screens it wraps below.
- Cache version bumped v46 → v47.

## [1.0.1] - 2026-07-01

Fixes and refinements to Caesar's Age, from a user review pass.

### Added
- Caesar's *De Bello Gallico* VI is now **two separate practice fragments** - VI.13 (the druids'
  judicial power) and VI.14 (oral learning and the transmigration of souls) - each with a longer,
  grammar-focused analysis. Caesar now has 3 fragments.
- Hirtius's *Bellum Alexandrinum* is likewise **split into two fragments** (chapters 1 and 2), each
  with a longer analysis. Hirtius now has 3 fragments.
- A grey **"Not Assessable (NA)"** evaluation badge (`not-assessable` in `js/ratings.js`) for authors
  with no rankable surviving text; Hortensius and Figulus now show it (and still no difficulty chart).
- A portrait caption (`.portrait-note`, via `IMAGE_NOTE` in `js/data.js`) noting that Figulus's image
  is Pythagoras, since no likeness of Nigidius survives.

### Changed
- **Varro** excerpt: restored the full invocation of the twelve Consentes gods (Latin + Italian +
  English), which had been truncated after Jupiter and Tellus.
- **Sallust** *Bellum Iugurthinum* 85: restored the full Latin (it had been cut to the final section
  only); the *De Coniuratione Catilinae* citation now reads "5.1-8" (section 9 is omitted).
- **Nepos** difficulty chart: style and density lowered into the green (plain prose, no tricks);
  lexicon and syntax kept a low yellow.
- **Lucretius** difficulty chart: lexicon raised to the maximum (Complex) for its technical/archaic
  vocabulary, old Greek names (*Iphianassa*), and coined words.
- **Sallust** overall-difficulty badge is now purple; its Italian label is "IN BOCCA AL LUPO".
- **Cicero** *In Catilinam*: the Italian of "O tempora, o mores!" is now "Che tempi, che costumi!".
- **Catullus** carmina citations now name the collection - "Liber, Carmen 3 / 101 / 64, vv.1-7"
  (singular *Carmen*); the author page no longer duplicates the three carmina (they had rendered
  inside the style section as well as on the practice page).
- Replaced the Caesar and Hortensius portraits with re-cropped versions (`.jpeg`->`.jpg`,
  `.jpg`->`.png`; `IMAGE_LOOKUP` updated).
- The Figulus portrait caption moved into the heading column (with the name/dates/badge), so the
  portrait keeps its normal size and the entry matches the layout of every other author page.
- Cache version bumped v44 → v46.

## [1.0.0] - 2026-06-30

Caesar's Age goes live - the app's second era, and the milestone v1.0.0 release that the
v1.0.0 version number was being held back for.

### Added
- **Caesar's Age (100-44 BC)** is now a fully browsable era: an era intro, a 10-author grid, and
  per-author profiles (biography, main works, style & difficulty, plus the difficulty bar chart and
  overall evaluation). Authors and their ratings: Marcus Terentius Varro (Manageable), Cornelius
  Nepos (Good Exercise), Quintus Hortensius Hortalus (NC - no chart), Publius Nigidius Figulus
  (NC - no chart), Marcus Tullius Cicero (Very Difficult), Gaius Julius Caesar (Good Exercise),
  Aulus Hirtius (Manageable), Titus Lucretius Carus (Very Difficult), Gaius Sallustius Crispus
  (START PRAYING, BOY), Gaius Valerius Catullus (Manageable).
- **17 practice fragments** across the 10 authors, each fully bilingual (verbatim Latin + original
  Italian + original English + analysis, with Italian title/description/analysis): Varro 1 (*De Re
  Rustica* I.1), Nepos 1 (Epaminondas), Hortensius 1 (Cicero, *Brutus* 6), Figulus 1 (Gellius,
  *Noctes Atticae* X.9), Cicero 3 (*In Catilinam* I.1-2; *Ad Atticum* I.16; *De Amicitia* 20),
  Caesar 2 (*De Bello Gallico* VI.13-14, the Druids; *De Bello Civili* I.7, the Rubicon speech),
  Hirtius 2 (*De Bello Gallico* VIII praef.; *Bellum Alexandrinum* 1-2), Lucretius 1 (*De Rerum
  Natura* I.80-101, Iphigenia), Sallust 2 (*De Coniuratione Catilinae* 5; *Bellum Iugurthinum* 85,
  Marius), Catullus 3 (carmina 3, 101, 64.1-7).
- `js/data.js` is now **era-aware**: an `ERA_CONFIG` registry drives the per-era markdown file,
  image folder (`images_caesar/`), and slug→portrait lookup; `getEra`/`getAuthors`/`getAuthor`
  work for any configured era. `js/home.js` renders any *available* era (not just Archaic).
- Per-author ratings for the 8 rankable Caesar authors added to `js/ratings.js`. The two NC authors
  (Hortensius, Figulus) deliberately have no rating entry, so their profiles show no chart or badge.

### Changed
- Tier-list language is scrubbed from the displayed Caesar prose exactly as for the Archaic era.
  The scrubber (`scrubRanking`/`scrubRankingIt`) was improved to also drop the parenthetical gloss
  after a score callout, tidy the orphaned punctuation that leaves behind, and stop skipping
  paragraphs that merely open with `**bold:**` or `*italic*` (so `NC`/score sentences in those
  paragraphs are now removed too). Benefits both eras.
- `js/content.js` now embeds **both** era drafts (`__ARCHAIC_MD__` + `__CAESAR_MD__`) for the
  offline `file://` fallback; `build_content_it.js` + `js/content-it.js` now cover both eras.
- Author dates display with a single dash ("106-43 BC") regardless of the draft's dash style.
- The Figulus portrait is Pythagoras (no ancient likeness of Nigidius survives; he tried to revive
  the Pythagorean tradition) - noted in `js/data.js`.
- Cache version bumped v41 → v44.

## [0.9.15] - 2026-06-29

### Added
- **Bacchides** added to the Plautus chooser as the seventh comedy (3 fragments, Latin from The
  Latin Library; "Le Bacchidi" in Italian mode), each fully bilingual:
  - Act I, Sc. 1 (vv. 44-77) - the opening scene: the two Bacchis sisters set their trap for
    Pistoclerus. Analysis highlights the sisters as malicious, unscrupulous and seductive, and the
    cluster of metaphors (bird-lime / one dove, the bacchae pun, "mala bestia", the barbed-words
    tricolon, and the palaestra catalogue ending in "scortum pro scuto"). It runs through the
    sister's intervention ("Malacissandus es") to Bacchis's demand for an embrace when the soldier
    comes. Trimmed from the full vv. 35-93 to ~33 continuous lines (proofread against Splash Latino;
    tilde kept at v.51 to mark the metrical pause; two editorially suspect lines retained).
  - Act IV, Sc. 9 (vv. 925-945) - Chrysalus's mock-epic "Troy" canticum (the letter-tablets as the
    wooden horse, the old man renamed Ilium, the arx/arca pun), abridged with [...].
  - Act V, Sc. 2 (vv. 1121-1151) - the finale: the sisters mock the two old fathers as "sheep" and
    coolly split them to lure them inside, abridged with [...].
- A v0.9.15 entry in the in-app "What's New" scroll.

### Changed
- **Fixed the author portraits.** The archaic-era images had been moved from `images/` to
  `images_archaic/`, so the author cards and profile pages were falling back to the orange
  initials placeholder. `js/data.js` now resolves portraits from `images_archaic/` (via a new
  `IMAGE_DIR` constant), and that folder is committed; the obsolete `images/` copies are removed.
- Cache version bumped v39 → v41.

## [0.9.14] - 2026-06-29

The site gains its first in-app, reader-friendly changelog. (v1.0.0 is being held back to mark the
launch of Caesar's Age.)

### Added
- **"What's New" parchment panel** on the home page. A CSS-drawn parchment scroll (warm aged
  texture + wooden roller caps, no image assets) fills the previously empty band beside the
  Archaic-era intro on desktop and stacks below it on narrow screens. It features the current
  release: title, version, then Added / Changed / Deleted in that fixed order (with a
  "Nothing was added/changed/deleted." fallback), and the release date as DD/MM/YYYY CEST.
- **Full version history modal** behind a "See previous versions" button: a scrollable parchment
  sheet listing every release from the current one back to v0.1.0, each rewritten in plain, friendly,
  non-technical language. Closes via the × button, a backdrop click, or the Esc key.
- Both the panel and the modal are fully bilingual (EN/IT) and follow the flag toggle.
- New `js/changelog.js` (bilingual version data) and `js/whatsnew.js` (renders the panel + modal);
  new `whatsNew.*` strings added to `js/i18n.js`.

### Changed
- The home page now wraps the era intro and the new scroll in a two-column layout on desktop
  (`.home-two-column`, switching to a single column below 880px); the author grid stays full-width
  below. The existing 560px breakpoint is untouched.
- Cache version bumped v37 → v39.

## [0.9.13] - 2026-06-19

### Added
- Re-added the **Menaechmi** Act V, Sc. 2 feigned-madness scene (vv. 829-852) as a 4th fragment, so
  it sits right after the V.1 quarrel it continues: the wife fetches her father, and the cornered
  visiting twin escalates to feigned divine possession, turning Bacchus and Apollo into punch-lines
  (Apollo "orders" him to burn out the wife's eyes). Menaechmi now has 4 fragments. The analysis
  cross-references the V.1 scene. Cache version bumped v36 → v37.

## [0.9.12] - 2026-06-19

### Changed
- Replaced the third **Menaechmi** fragment: swapped the Act V.2 feigned-madness scene for the
  Act V, Sc. 1 quarrel (vv. 701-752, abridged with [...]) - the scene originally intended. The
  resident Menaechmus's wife mistakes his visiting twin for her husband and rails at him over the
  stolen mantle, while he, a baffled stranger, answers with mythological jabs: Hecuba the abuse-
  hurling "dog", and knowing her and her father "as well as Porthaon / Calchas" (i.e. not at all).
  A purer example of the look-alike confusion and of Plautine mythology-as-punchline. Fully bilingual.
- Cache version bumped v35 → v36.

## [0.9.11] - 2026-06-19

### Added
- **Menaechmi** added to the Plautus chooser as the sixth comedy, with 3 practice fragments (Latin
  from The Latin Library), each fully bilingual ("Menecmi" in Italian mode):
  - Prologue (vv. 17-28) - the premise: identical twin boys so alike not even their mother could
    tell them apart, the setup for the whole mistaken-identity machine (Shakespeare's Comedy of Errors).
  - Act I, Sc. 1 (vv. 77-95) - the parasite Peniculus on why food, not chains, is the surest way to
    keep a man from running off ("tie his snout to a full table").
  - Act V, Sc. 2 (vv. 829-852) - the long set-piece: the traveling twin, cornered by his brother's
    wife and her father who take him for the husband, feigns madness, turning Bacchus and Apollo into
    punch-lines (Apollo "orders" him to burn out the wife's eyes). Showcases Plautine style and
    mythological references turned into jokes; one textually corrupt line is omitted, marked [...].
- Cache version bumped v34 → v35.

## [0.9.10] - 2026-06-19

### Added
- **Pomponius** gains a 3rd fragment, bringing every Archaic author to 3 (except where corpus is
  thinner): the *Kalendae Martiae* line "Vocem deducas oportet, ut mulieris videantur" - a man
  coached to soften his voice to pass for a woman, fitting a farce named for the Matronalia
  (the women's festival). Preserved by Macrobius (*Saturnalia* VI.4), text from the LacusCurtius
  edition; fully bilingual with original IT + EN, analysis, and IT metadata.
- Cache version bumped v33 → v34.

## [0.9.9] - 2026-06-19

### Added
- **The remaining lesser-known fragmentists** expanded (Latin from The Latin Library unless noted):
  - **Pacuvius** now has 3: Niptra (existing) + two from the *Chryses* (both in Cicero, *De Div.*
    I.131) - the rationalist mockery of bird-diviners ("magis audiendum quam auscultandum") and the
    grand cosmic-principle fragment ("Quidquid est hoc, omnia animat... omniumque idemst pater").
  - **Accius** now has 3: Atreus (existing, "oderint dum metuant") + two from the *Brutus*
    (Cicero, *De Div.* I.44-45) - Tarquinius Superbus's dream (the sun reversing course) and the
    soothsayer's reply foretelling the king's fall and "rem Romanam publicam summam fore".
  - **Novius** now has 3: Maccus Exul (existing) + two Atellan jokes Cicero quotes in *De Oratore*
    II - the gallows-humour "Mirum ni cantem: condemnatus sum" (II.279) and the Stoic-puncturing
    "sapiens si algebis, tremes" (II.285).
  - **Pomponius** now has 2: Fullones (existing) + the *Galli Transalpini* soldier's vow to Mars
    ("Mars, tibi voveo facturum, si unquam rediero, bidente verre"), preserved by Macrobius
    (*Saturnalia* VI.9), text from the LacusCurtius edition.
- Each new fragment is fully bilingual (original IT + EN, analysis, IT metadata) with source.
- Cache version bumped v32 → v33. **This completes the Archaic Era practice bank.**

## [0.9.8] - 2026-06-19

### Added
- **The "big three" archaic poets** now have 3 fragments each (Latin from The Latin Library):
  - **Livius Andronicus** - the bundled Odusia entry was split into its two separate verses
    (the Odyssey opening "Virum mihi, Camena, insece versutum"; the Charybdis fear "Igitur demum
    Ulixi cor frixit prae pavore"), and a third added: the "Morta" line on fated death
    (in Gellius, NA III.16.11).
  - **Gnaeus Naevius** - added the **Malta raid** (Bellum Poenicum fr. 40): the Roman army crosses
    to Malta and burns, plunders, lays waste, "rem hostium concinnat" (3 lines). Joins the
    Trojan-wives fragment and the self-epitaph.
  - **Quintus Ennius** - the bundled Annales entry was split into the Cunctator fragment (Book IX)
    and the Rudiae self-portrait (Book XVIII), and **Ilia's dream** (Annales Book I, 17 lines,
    quoted by Cicero in De Divinatione I.40-41) was added as the centrepiece.
- Each new fragment is fully bilingual (original IT + EN, analysis, IT metadata) with source.
- Cache version bumped v31 → v32.

### Notes
- The Naevius Malta fragment is numbered **40** on the source (The Latin Library, matching the
  existing "fr. 8" numbering); it appears as **fr. 32** in some editions. Flagged in the analysis.

## [0.9.7] - 2026-06-19

### Added
- **Cato the Elder** expanded from 1 *De Agri Cultura* fragment to **5**, chosen to show the range
  of his philosophy and his terse, imperative style (Latin from The Latin Library):
  - **cap. 1** - how to choose a farm: don't buy in haste, inspect repeatedly, judge by the
    neighbors, and buy land whose former owners regret selling ("eos pigeat vendidisse").
  - **cap. 5** - the duties of the overseer (vilicus): discipline, keep the holidays, a household
    neither cold nor hungry but kept hard at work; accountability flows down to the master.
  - **cap. 141** - the **suovetaurilia**: the field-lustration prayer to Mars (pig, sheep, bull led
    around the land), one of the oldest Roman prayers, in full carmen style with archaic forms
    (sies, prohibessis, averruncesque, duonam).
  - **cap. 156** - in praise of cabbage: Cato's wonder-drug, complete with the ancient
    eat-cabbage-before-the-party hangover hack.
  - Each new fragment is fully bilingual (original IT + EN, short analysis, IT metadata) with source.
- Cache version bumped v30 → v31.

## [0.9.6] - 2026-06-19

### Added
- **Caecilius Statius** expanded from 1 fragment to 5, across both chooser entries:
  - **Plocium** now has all **3** passages Gellius quotes side by side with Menander's original in
    *Noctes Atticae* II.23: the husband's monologue on his rich wife (§10, already present, citation
    tightened); the "fasting-breath kiss" dialogue, where the wife kisses him to smell whether he has
    been drinking (§13); and the slave's lines on how a poor man's troubles cannot be hidden (§21).
  - **"Other plays"** (was an empty "Other") now has **2** fragments from his other comedies, both
    preserved by Cicero: Caecilius's grimmest lines on old age (*De Senectute* 25, which Cicero quotes
    in order to refute), and the famous *Synephebi* line "serit arbores, quae alteri saeclo prosint"
    ("he plants trees for another age", *Tusculanae* I.31). The work is relabelled "Other plays" /
    "Altre commedie" so it appears in the chooser (empty works are hidden).
  - Each new fragment is fully bilingual (original IT + EN, short analysis, IT metadata) and records
    its source. A through-line surfaces across the set: we have Caecilius almost only because Gellius
    and Cicero quoted him to disagree with him.
- Cache version bumped v29 → v30.

## [0.9.5] - 2026-06-18

### Added
- **Adelphoe** added to the Terence chooser with 3 practice fragments (Latin from The Latin
  Library), each fully bilingual. This completes Terence: all 6 comedies now have 3 fragments each.
  - Act I, Sc. 1 (vv. 64-77) - Micio's lenient-fatherhood philosophy: bind a son with affection,
    not fear ("hoc pater ac dominus interest"). The play's thesis and a manifesto of humanitas.
  - Act I, Sc. 2 (vv. 112-121) - the strict-vs-lenient clash: Demea storms in over Aeschinus's
    latest outrage and Micio coolly defends ("siquid peccat, mihi peccat ... de meo").
  - Act V, Sc. 4 (vv. 866-879) - Demea's volte-face soliloquy: the six-adjective self-portrait
    ("ego ille agrestis saeuos tristis parcus truculentus tenax") and the turn to charm
    ("age age nunc porro experiamur contra"); trochaic septenarii.
- Cache version bumped v28 → v29.

### Notes
- The Adelphoe source page (`ter.adel.html`) has no line numbers and no inline act/scene markers.
  The verse numbers were derived from canonical numbering (anchored on Micio's monologue, vv. 26-81,
  so Act I Scene 2 begins at v. 82, and Demea's soliloquy at v. 855). A stray transcription artifact
  in the source (a leading "o " on v. 65, "o et errat longe...") was normalized to "et errat longe...".
  All Adelphoe Latin is flagged for the user's final proofread against a printed edition.

## [0.9.4] - 2026-06-18

### Added
- **Phormio** added to the Terence chooser with 3 practice fragments (Latin verified against The
  Latin Library), each fully bilingual:
  - Act II, Sc. 4 (vv. 447-459) - the council of legal advisors: "quot homines tot sententiae".
  - Act III, Sc. 2 (vv. 317-328) - the parasite Phormio psyching himself up for the con.
  - Act V, Sc. 9 (vv. 1040-1055) - the triumphant finale: Nausistrata learns of Chremes's second
    wife ("one girlfriend for the son, two wives for the father").
- Cache version bumped v27 → v28.

## [0.9.3] - 2026-06-18

### Added
- **Eunuchus** added to the Terence chooser with 3 practice fragments (Latin verified against The
  Latin Library), each fully bilingual:
  - Act II, Sc. 2 (vv. 247-254) - Gnatho the parasite's manifesto on the art of flattery (the
    "Gnathonici").
  - Act IV, Sc. 5 (vv. 727-732) - the tipsy Chremes: "sine Cerere et Libero friget Venus".
  - Act V, Sc. 9 (vv. 1084-1094) - the cynical finale: keeping the braggart Thraso around to
    fleece him, ending on "plaudite".
- Cache version bumped v26 → v27.

## [0.9.2] - 2026-06-18

### Added
- **Heautontimorumenos** gains 2 more practice fragments (now 3), joining the migrated "homo sum"
  exchange (Latin verified against The Latin Library), each fully bilingual:
  - Act IV, Sc. 2 (vv. 668-678) - the clever slave Syrus thinking up a new scheme out loud:
    "nil tam difficilest quin quaerendo investigari possiet".
  - Act V, Sc. 1 (vv. 915-923) - the great reversal: Menedemus hands Chremes's own wisdom back
    ("foris sapere, tibi non posse te auxiliarier"), paying off the "homo sum" scene.
- Cache version bumped v25 → v26.

## [0.9.1] - 2026-06-18

### Added
- **Hecyra** added to the Terence chooser with 3 practice fragments (Latin verified against The
  Latin Library), each with original Italian + English, a short analysis, and full Italian metadata:
  - Prologue (vv. 33-45) - Ambivius Turpio on the play's twice-failed premieres (boxers, a
    tightrope-walker, then a rumour of gladiators emptied the seats).
  - Act IV, Sc. 2 (vv. 585-595) - Sostrata, the blameless mother-in-law, offers to retire to the
    country so her daughter-in-law can return.
  - Act V, Sc. 1 (vv. 750-760) - Bacchis the courtesan's noble oath that untangles the plot.
- Cache version bumped v24 → v25.

## [0.9.0] - 2026-06-18

### Added
- Began **Terence**: **Andria** added to the Terence chooser with 3 practice fragments across
  acts (Latin verified against The Latin Library), each with original Italian + English, a short
  analysis, and full Italian metadata:
  - Act I, Sc. 1 (vv. 115-126) - the funeral narration ending in "hinc illae lacrumae".
  - Act I, Sc. 2 (vv. 185-195) - the Simo/Davus duel: "Davus sum, non Oedipus".
  - Act III, Sc. 3 (vv. 550-555) - "amantium irae amoris integratiost".
  The Terence comedies in the chooser are now ordered chronologically.
- Cache version bumped v23 → v24.

## [0.8.4] - 2026-06-18

### Changed
- Shortened the Italian comedy-chooser heading for Plautus and Terence to use the short author
  name: "Scegli una commedia di **Plauto**" and "...di **Terenzio**" (instead of the full
  "Tito Maccio Plauto" / "Publio Terenzio Afro - Terenzio"). Caecilius is unchanged. Cache v22 → v23.

## [0.8.3] - 2026-06-18

### Changed
- The comedy-chooser heading now references "comedy" for all three comedy authors (Plautus,
  Caecilius, Terence): English **"Choose a comedy by [Author]"** (Caecilius previously read
  "...a text by...") and Italian **"Scegli una commedia di [Autore]"** (previously "Scegli un
  testo di..."). Cache v21 → v22.

## [0.8.2] - 2026-06-18

### Changed
- Proofread fix (Miles Gloriosus I.i, v. 8): restored the line as transmitted,
  "quae misera gestit ~ et fartem facere ex hostibus", and reframed the analysis note (EN + IT)
  to explain that the tilde marks a pause kept for the rhythm of the metre, not a textual error.
  Cache v20 → v21.

## [0.8.1] - 2026-06-18

### Added
- **Pseudolus** gains 2 more practice fragments (now 3), spread across the play (Latin verified
  against The Latin Library), each with original Italian + English, a short analysis, and full
  Italian metadata:
  - Act I, Sc. 3 (vv. 357-369) - the famous insult-litany: Calidorus and Pseudolus pelt the pimp
    Ballio with abuse and he gleefully tops every one ("Sacrilege!" "I confess.").
  - Act V, Sc. 2 (vv. 1293-1306) - the drunken finale: Pseudolus reels in garlanded and belches
    in old Simo's face.
- Cache version bumped v19 → v20.

## [0.8.0] - 2026-06-18

### Added
- **Miles Gloriosus** added to the Plautus chooser with 3 practice fragments spread across the
  play (Latin verified against The Latin Library), each with original Italian + English
  translations, a short analysis, and full Italian metadata:
  - Act I, Sc. 1 (vv. 1-18) - the braggart Pyrgopolynices and his flatterer Artotrogus (the
    shield brighter than the sun; legions blown away "like wind through leaves"; the fantasy
    general Bumbomachides Clutomistaridysarchides).
  - Act III, Sc. 1 (vv. 678-689) - Periplectomenus's comic defence of bachelorhood
    ("liberae sunt aedis, liber sum").
  - Act V, Sc. 1 (vv. 1424-1437) - the humiliating finale (the `carebis testibus` castration
    pun and the closing moral, ending on `plaudite`).
  - The title "Miles Gloriosus" is kept untranslated in Italian (as agreed for that one).
- Cache version bumped v18 → v19.

## [0.7.6] - 2026-06-18

### Fixed
- Corrected a source typo in the Caecilius biography: "si sette' a confrontare" →
  "si sedette a confrontare" (Gellius sat down to compare the *Plocium* with Menander).
  Regenerated `js/content-it.js`; cache v17 → v18.

## [0.7.5] - 2026-06-18

### Changed
- **Italian accent normalization.** Converted the apostrophe-style accents (a trailing
  apostrophe standing in for a final accent) to proper accented letters throughout the
  displayed Italian: `e'` → è, `perche'` → perché, `virtu'` → virtù, `citta'` → città,
  `piu'` → più, and the many passato-remoto verbs (`mando'` → mandò, morì, continuò, ...).
  Applied to the practice-fragment Italian fields (excerpt translation / title /
  description / analysis) and to the author biography / works / style + era intro. Latin
  text and quotations (e.g. `*usu'*`, `*opu'*`), English text, elisions (`l'`, `d'`,
  `cos'è`) and truncated imperatives (`fa'`, `va'`, `po'`) are left unchanged. The
  normalization is built into `build_content_it.js`, so future regenerations of
  `js/content-it.js` stay accented.
- Cache version bumped v16 → v17.

### Notes
- One source phrase ("si sette' a confrontare", in the Caecilius bio) looks like a typo
  for "si sedé / sedette" and was left unchanged pending confirmation.
- The working file `italian_translations_archaic.md` keeps its apostrophe style; the
  accents are applied when the embedded `content-it.js` is generated from it.

## [0.7.4] - 2026-06-18

### Changed
- Two more Italian fixes from proofreading:
  - Reworded the practice-page footer to "Prova prima a tradurre il latino da solo, poi
    rivela la traduzione e confrontala con la tua versione."
  - In Lucilius's *virtus* fragment, translated the repeated "virtus" in the Italian
    **excerpt translation** to "(la) virtu'" (all six occurrences). The Latin text and the
    analyses, which discuss *virtus* as a term, are left unchanged.
- Cache version bumped v15 → v16.

## [0.7.3] - 2026-06-17

### Changed
- **Italian polish pass** (Italian mode only unless noted):
  - Reworded several interface phrases for naturalness: the practice button
    ("Esercitati a tradurre"), the chooser subtitle/lead/footer, the on-passage
    instruction ("Traduci il testo in latino, poi confronta la tua traduzione con quella
    proposta"), and the locked-era message ("Non disponibile", "Torna in un momento
    successivo"). The locked-era button badge is now "(N.D.)".
  - Italianized character names in the fragment descriptions and analyses where they read
    more naturally: Mostellaria (Grumione, Tranione, Filolachete, Teopropide), Pseudolus
    (Pseudolo, Calidoro), and the Novius/Pomponius stock clown (Macco). Latin excerpts,
    English text, and Latin play titles/quotations (e.g. *Maccus Exul*, *periit Tranio*)
    are left unchanged.
  - Italianized the Plautus comedy titles **Amphitruo → Anfitrione**, **Pseudolus →
    Pseudolo** and **Menaechmi → Menecmi** in Italian mode only (the Main Works list and
    the chooser buttons; "Miles Gloriosus" is kept). English is unchanged.
  - Fixed the Italian Cato title to "Perché l'agricoltura batte il commercio e l'usura"
    (added the missing articles).
- Compacted **Heauton Timorumenos → Heautontimorumenos** (Terence) everywhere, in **both**
  languages: the Main Works lists, the chooser/counter, the citation, and the description.
- Cache version bumped v14 → v15; regenerated js/content.js and js/content-it.js.

## [0.7.2] - 2026-06-17

### Added
- In Italian mode the practice-fragment **citations** are now localized too: the structural
  words translate (Act -> Atto, Scene -> Scena, Prologue -> Prologo, Book(s) -> Libro/Libri,
  fragment -> frammento, "in Cicero/Gellius" -> "in Cicerone/Gellio", "and" -> "e"), and the
  scene number is shown as a Roman numeral to match the act (e.g. `(Aulularia, Act I, Scene 1,
  vv. 40-51)` -> `(Aulularia, Atto I, Scena I, vv. 40-51)`). Latin work titles and scholarly
  tags (`fr.`, `vv.`, `Krenkel`, `Ribbeck`, `Praefatio`) are left untouched. Done as a
  render-time transform in `js/practice.js`. Cache bumped v13 -> v14.

## [0.7.1] - 2026-06-17

### Added
- **Completed the Italian translation** (the follow-up promised in 0.7.0):
  - **Author names** now switch to their Italian forms in Italian mode (Livio Andronico,
    Gneo Nevio, Tito Maccio Plauto, Cecilio Stazio, Publio Terenzio Afro - Terenzio,
    Marco Pacuvio e Lucio Accio, Pomponio Bononiense e Quinto Novio, ...), everywhere they
    appear (author grid, detail pages, breadcrumbs, page titles, practice pages).
  - **Every practice fragment** now carries Italian `titleIt` / `descriptionIt` /
    `analysisIt` (all 23 fragments), shown in Italian mode; `practice.js` falls back to the
    English field if a variant is missing. The Latin excerpts and the existing Italian/English
    self-check reveals are unchanged.

### Changed
- In Italian mode the author dates render **"a.C."** (avanti Cristo) instead of "BC"
  (and "d.C." for "AD"), via a small transform in `js/data.js`.
- Cache version bumped v12 -> v13.

## [0.7.0] - 2026-06-17

### Added
- **English/Italian language toggle.** A flag control now sits in the top-right of the red
  header (inline-SVG flags - a Union Flag for English, the tricolore for Italian - because
  regional-indicator emoji do not render as flags on Windows). Clicking a flag persists the
  choice in `localStorage` and reloads the page in that language. The whole interface switches:
  header title/subtitle, era menu and era names, breadcrumbs, buttons, the practice page
  (instruction, counter, the Show/Hide Italian·English·analysis reveal labels - **both reveals
  are kept** in either language - and "Next fragment"), the comedy/text chooser, error and
  empty states, and the difficulty vocabulary (criteria, levels, and the evaluation badges,
  e.g. `START PRAYING, BOY` becomes `INIZIA A PREGARE, RAGAZZO`).
- The author **biography, main works, and style** sections and the **era introduction** also
  switch to Italian, reusing the prose already in `italian_translations_archaic.md`.
- New `js/i18n.js` (`window.I18n`): the full English/Italian string dictionary, the persisted
  language state, a `t()` lookup with English fallback, and the flag toggle.
- New `js/content-it.js` (generated by `build_content_it.js` from the Italian working file):
  the Italian biography/works/style + era intro, keyed by the same author slugs.

### Changed
- `js/data.js` now serves localized era names and, in Italian, overlays the Italian
  biography/works/style and era intro. It scrubs ranking language from the Italian prose the
  same way it already does for English (a new `scrubRankingIt` keyed on the Italian markers -
  uppercase ALTO/MEDIO/BASSO callouts, "Livello S/A/B/C", "NC", "Non Comparabile") so the tier
  scoring stays hidden in both languages.
- The user-facing strings in `menu.js`, `home.js`, `author.js`, `practice.js`, `select.js`,
  `chart.js`, and `ratings.js` (criteria/level/evaluation labels) now come from `I18n.t(...)`;
  the 4 HTML pages carry `data-i18n` attributes for their static text. The Latin excerpts are
  never translated. Cache version bumped v10 -> v11.

## [0.6.3] - 2026-06-16

### Fixed
- Proofreading corrections to the **Aulularia** practice fragments (re-verified against The
  Latin Library):
  - Fragment 1 (Act I, Sc. 1): v.48 `stimulum in manu` corrected to `stimulum in manum`.
  - Fragment 3 (the "Perii! interii!" meltdown): the citation was numbered one verse too high
    (the passage is vv. 713-720, not 714-717), and v.715 `obsecro ego vos` is corrected to the
    transmitted word order `obsecro vos ego`.

### Changed
- Extended the **Aulularia** "Perii! interii!" fragment from vv. 713-716 to **vv. 713-720**,
  carrying Euclio's breakdown through to its end: he breaks the fourth wall, rounds on the
  spectators ("quid ridetis?"), and accuses the well-dressed members of the audience of being
  the thieves who took his gold. The Italian, English, description, and analysis were extended
  to match.

## [0.6.2] - 2026-06-16

### Added
- **Aulularia** added to the Plautus chooser with 3 fragments drawn from different acts:
  Euclio driving out the slave Staphyla (Act I), Megadorus's "rich men should wed poor brides"
  speech (Act III), and the famous "Perii! interii!" miser's meltdown that Molière reworked for
  Harpagon (Act IV). Verbatim Latin verified against The Latin Library, with original IT + EN,
  short tailored analyses, Act/Scene citations, and source.

## [0.6.1] - 2026-06-16

### Changed
- The "Try another fragment" button is now **"Next fragment →"** and steps through a text's
  fragments **in order** (1/N → 2/N → … → wrap), instead of jumping at random.
- Every comedy fragment citation now uses the format **"[Comedy], Act N, Scene N, vv. start-end"**
  (the Prologue is the one exception). Fixed the Mostellaria fragments and standardised Pseudolus.
- Reworked the **Amphitruo** set to spread across the play: the *tragicomoedia* (Prologue), the
  Mercury-as-Sosia identity dispute (Act I), Alcmena's "my dowry is my virtue" (Act II), and
  Bromia's report of the infant Hercules and the serpents (Act V) - replacing the earlier
  beginning-heavy passages.

## [0.6.0] - 2026-06-16

### Added
- First batch of new practice fragments: Plautus's **Mostellaria** (3) and **Amphitruo** (3),
  each with original Italian + English, a short analysis tailored to the passage, and a title,
  citation, and source. Difficulty is varied within each comedy (e.g. the colloquial door-quarrel
  vs. the harder house-metaphor monologue in Mostellaria; the long periodic prologue sentence vs.
  the snappier passages in Amphitruo). The comedy-selection page now lists Pseudolus, Mostellaria,
  and Amphitruo.
- New `practice_fragments_reference.md` - a working record of every selected passage (source URL,
  line references, notes) to guide selection and future expansion.

## [0.5.2] - 2026-06-16

### Fixed
- Added cache-busting `?v=` query strings to all JS/CSS includes so a freshly loaded page
  never runs a stale, mismatched script. This resolves the transient "ExcerptMeta is not
  defined" error that could appear from a browser tab cached before `excerpts-meta.js` was
  retired (no live code references it).

## [0.5.1] - 2026-06-16

### Added
- Each practice fragment now records a **`source`** field in `js/fragments.js` (the
  website/edition the Latin was taken from), shown on the practice page as a small
  "Latin text from …" attribution line. Backfilled for the existing fragments and required
  for every new one.

## [0.5.0] - 2026-06-16

Reworked the practice page into a fragment trainer (system; content batches follow).

### Added
- The practice page now shows **one fragment at a time** with a **"Try another fragment"**
  button that pulls a different random fragment from the same text (no immediate repeats) and a
  "fragment N of M" counter.
- A new **comedy/text selection page** (`practice-select.html`): authors with several works
  (Plautus, Terence, Caecilius) route through it first, picking a text via **deep-red buttons**
  (the header hue) before practising; everyone else goes straight to practice.
- New **`js/fragments.js`** practice bank (`window.PracticeBank`) - the single source for
  practice fragments, grouped by author and work. The existing ~13 fragments were migrated in.

### Changed
- `js/practice.js` reads from the bank (with an optional `?work=` scope) instead of the draft +
  `excerpts-meta.js`. Retired `js/excerpts-meta.js` (its data moved into the bank).
- The author detail "Practice translation" button routes to the selection page for
  multi-work authors.

## [0.4.2] - 2026-06-16

### Added
- Expanded the Plautus biography with a paragraph on the **Saturnalia**, framing Plautine
  comedy and the *servus callidus* as a licensed, temporary inversion of the Roman social
  order. Added to `archaic_era_draft.md` and `italian_translations_archaic.md`; the embedded
  markdown copy (`js/content.js`) was regenerated.

## [0.4.1] - 2026-06-16

### Added
- A second practice excerpt for Gnaeus Naevius: the *Bellum Poenicum* fragment (Book I,
  fr. 8) on the Trojan wives leaving Troy by night, shown before the existing self-epitaph.
  The Latin, Italian, English, and analysis were added to `archaic_era_draft.md` and
  `italian_translations_archaic.md`; its title / citation / context were added to
  `js/excerpts-meta.js`, and the embedded markdown copy (`js/content.js`) was regenerated.

## [0.4.0] - 2026-06-16

Began revamping the translation practice page.

### Added
- Each excerpt on the practice page now opens with context shown before the Latin:
  - an authored **title** summarizing the passage,
  - a **citation** in the form `(Work, location, verses/fragments)` — e.g.
    `(Pseudolus, Act I, scene 1, vv. 22-36)`; fragmentary works that survive only
    through a later author cite that preserving source,
  - a short **"This paragraph/fragment is about…"** blurb on what the passage is about.
- New `js/excerpts-meta.js` holding this per-excerpt metadata (title / citation /
  description) for all 12 Archaic excerpts, keyed by author slug and excerpt order.

## [0.3.2] - 2026-06-16

### Added
- A note on fragmentary authors' detail pages explaining that, beyond their small
  quantity, the surviving fragments are often cut off from their original context,
  which can make passages harder to understand than the difficulty bars suggest (for
  Lucilius, with the example of his lines on Lentulus's gluttony).

### Changed
- Marked Lucilius as fragmentary (it survives only in fragments) while keeping its
  **Very Difficult** evaluation. Introduced a separate `scaledDown` flag so the "scaled
  to the sparse surviving fragments" badge note only appears on authors whose rating was
  actually lowered for sparsity, not on Lucilius.

## [0.3.1] - 2026-06-16

Recalibrated difficulty for fragmentary authors.

### Changed
- Lowered the overall evaluation of the fragmentary authors, since translating a
  handful of short, isolated fragments is a far smaller task than translating a
  complete continuous text:
  - Livius Andronicus, Gnaeus Naevius, Quintus Ennius, and Pacuvius & Accius: now
    **Manageable** (were Very Difficult / Difficult).
  - Pomponius & Novius: now **Good Exercise** (was Difficult).
  - Caecilius Statius: lowered only to **Difficult** (was Very Difficult), thanks to
    the one long continuous fragment from the *Plocium*.
- Scaled each lowered author's criteria bars down to match the new evaluation.
- Marked Naevius and Ennius as fragmentary (they were flagged as complete-text), so
  their evaluation now carries the "scaled to the sparse surviving fragments" note.
- Kept Lucilius at **Very Difficult**: his satire also survives only in fragments, but
  the surviving body is comparatively large and the Latin stays genuinely hard (the
  *Virtus* excerpt is one of the easier passages).

## [0.3.0] - 2026-06-16

Repurposed the site from a tier-list reflection into a tool for exploring authors
and practising translation.

### Added
- **Per-criterion difficulty bar chart** on each author page (`js/chart.js`, inline
  SVG): four bars - Lexicon, Syntax, Style, Density - against equally spaced difficulty
  levels (Straightforward / Manageable / Challenging / Complex). Bars are coloured by the
  level they reach (green / yellow / orange / red) and may sit slightly above or below a
  level line.
- **Overall evaluation** badge derived from the criteria, replacing the tier badge. It
  mirrors the old tiers but reframed, with the maximum renamed to "START PRAYING, BOY".
  Fragmentary authors now get the difficulty of translating their surviving fragments
  instead of a "Not Comparable" verdict (noted on the badge).
- **`js/ratings.js`**: per-author difficulty data, the four-criteria definitions, the
  difficulty levels, and the evaluation scale.

### Changed
- Renamed the site to **"Latin Authors: Explore & Translate"** (title, header, page
  titles) and updated the home subtitle to match the new purpose.
- Author pages now show a "Difficulty profile" section (chart + a short criteria legend)
  in place of the tier badge and the "Why this tier" section.

### Removed
- All tier-list ranking from the app: the tier badge, the tier rationale section, and the
  tier parsing in `js/data.js`.
- Tier / ranking language is now stripped from displayed prose at render time (a scrubber
  in `js/data.js`): inline "**Lexicon: HIGH**"-style scoring callouts and any sentence
  mentioning a tier, an NC / "Not Comparable" verdict, or an uppercase HIGH/MEDIUM/LOW
  score. The source `archaic_era_draft.md` is never modified.

## [0.2.0] - 2026-06-14

Navigation pass: make the app browsable from anywhere, not just the home page.

### Added
- **Persistent era menu** in the header on every page (home, author detail, practice),
  extracted into a shared `js/menu.js` module so all pages reuse the same buttons.
- **Sticky header**: the whole header stays pinned to the top of the viewport while
  scrolling, so the era navigation is always reachable.
- **Breadcrumbs** on the inner pages, via a new `UI.renderBreadcrumb()` helper in `js/ui.js`:
  - Author detail: `Home / <Era> / <Author>`.
  - Practice: `Home / <Era> / <Author> / Practice` (the author segment links back to the
    detail page).
- **Deep-linkable eras**: the home page now reads `?era=<id>` from the URL, so clicking an
  era from any inner page opens that era's listing on the home page.

### Changed
- Moved the era-button rendering out of `js/home.js` into the shared `js/menu.js`.
- Combined-author detail pages now show both authors' dates
  (e.g. `c. 220-130 BC · 170-86 BC`) instead of only the first.
- The author detail tier section ("Why this tier") no longer repeats the tier line that is
  already shown in the badge.
- Author/work display names render a single dash instead of `--`.
- On narrow screens the header subtitle is hidden and padding trimmed so the pinned bar
  stays compact.

## [0.1.0] - 2026-06-14

Initial build of the Latin Authors Tier List web app.

### Added
- **Home page** (`index.html`): a five-era menu bar, an expandable era-description panel
  (Archaic open by default; the other four eras show "Coming soon"), and a responsive
  author-card grid populated from `archaic_era_draft.md`, preserving the file's order.
- **Author detail page** (`author.html`): portrait(s), Biography, Main Works, Style and
  Difficulty, a colored tier badge (S / A / B / C / D / NC), and a "Practice translation"
  button.
- **Translation practice page** (`practice.html`): the Latin excerpt shown prominently, a
  textarea to attempt a translation (no grading), and hidden-by-default
  "Show Italian / Show English / Show analysis" reveal toggles.
- **`js/data.js`**: loads and parses `archaic_era_draft.md` at runtime and exposes an
  era/author API. Handles combined entries (two authors → two portraits and two excerpts),
  varying section headings, stripping of embedded image/caption lines, and tier extraction.
- **`js/markdown.js`**: a compact Markdown-to-HTML renderer (headings, paragraphs,
  bold/italic, bullet lists, block quotes).
- **`js/ui.js`**: shared DOM helpers, including portrait rendering with a styled initials
  placeholder fallback (so a missing image never shows a broken icon) and query-string parsing.
- **Image lookup**: maps each author slug to the real portrait filename(s) in `images/`
  (handling the `.jpg`/`.jpeg` mix and the two combined entries with two portraits each).
- **`js/content.js`** (generated): an embedded copy of the markdown so the app works when
  opened directly via `file://` (where `fetch` is blocked). When served over http, the app
  fetches the live `archaic_era_draft.md` instead, keeping it the single source of truth.
- **Styling** (`css/styles.css`): a restrained ancient-Rome palette (warm stone, terracotta,
  deep red, muted gold) with a serif for Latin excerpts and a fully responsive layout.
- **`README.md`**: how to run the app (double-click, or serve with `python -m http.server`)
  and how `js/content.js` is regenerated.

### Notes
- Only the **Archaic Era** has content so far; the other four eras are placeholders.
- The app reads `archaic_era_draft.md` as the single source of truth and does not hardcode
  author content.
