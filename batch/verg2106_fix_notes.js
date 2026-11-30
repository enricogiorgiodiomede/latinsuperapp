/*
 * verg2106_fix_notes.js - v2.1.6: corrects statements in the notes of v2.1.3 (Ecl. 7),
 * v2.1.4 (Georgics I) and v2.1.5 (Aeneid I) that a re-reading found wrong or
 * unsupported. Edits the part files; the sync scripts then copy them to the bank.
 * Every replacement must match exactly once, or nothing is written.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const EDITS = {
  'verg2103_frags_a.js': [
    ['later in the poem Corydon swears by the thyme of **Hybla** in Sicily (v. 37)', 'later in the poem Corydon calls Galatea sweeter than the thyme of **Hybla** in Sicily (v. 37)'],
    ['più avanti nel carme Coridone giura sul timo di **Ibla** in Sicilia (v. 37)', 'più avanti nel carme Coridone chiama Galatea più dolce del timo di **Ibla** in Sicilia (v. 37)'],
    ['and since this poem was probably written after Eclogue 9 (Varus was consul in 39 BC), the reading suggests', 'and if this poem was written after Eclogue 9, which cannot be proved, the reading suggests'],
    ['e poiché questo carme fu probabilmente scritto dopo l\'Egloga 9 (Varo fu console nel 39 a.C.), la lettura suggerisce', 'e se questo carme fu scritto dopo l\'Egloga 9, cosa che non si può dimostrare, la lettura suggerisce']
  ],
  'verg2104_frags_a.js': [
    ['four indirect questions (*quid faciat ... quo sidere ... quae cura ... qui cultus ... quanta experientia*), one for each book, all hanging', 'a chain of five indirect questions (*quid faciat ... quo sidere ... quae cura ... qui cultus ... quanta experientia*), all hanging'],
    ['quattro interrogative indirette (*quid faciat ... quo sidere ... quae cura ... qui cultus ... quanta experientia*), una per libro, tutte dipendenti', 'una catena di cinque interrogative indirette (*quid faciat ... quo sidere ... quae cura ... qui cultus ... quanta experientia*), tutte dipendenti'],
    ['written by Virgil\'s old friend **Varro** a few years earlier', 'written by the great scholar **Varro** a few years earlier'],
    ['scritto pochi anni prima dal vecchio amico di Virgilio **Varrone**', 'scritto pochi anni prima dal grande erudito **Varrone**'],
    [' Perseus runs *panditur ipse* and *eris nam* together as single words, a slip of its electronic text; the page is right.', ' Perseus sets the two parentheses of vv. 34-39 between dashes instead of brackets.'],
    [' Perseus unisce *panditur ipse* ed *eris nam* in una parola sola, una svista del suo testo elettronico; la pagina ha ragione.', ' Perseus chiude le due parentesi dei vv. 34-39 tra lineette invece che tra parentesi tonde.'],
    ['where Perseus prints *at prius*: both readings are found in the manuscripts, and the page\'s is kept.', 'where Perseus prints *at prius*; the page is kept.'],
    ['dove Perseus stampa *at prius*: entrambe le lezioni si trovano nei manoscritti, e si mantiene quella della pagina.', 'dove Perseus stampa *at prius*; si mantiene la pagina.'],
    ['and of *ille* and *ut* (vv. 129-135), which turn Jupiter\'s acts and their purposes into two lists.', 'and the repeated *ut* (vv. 133 and 135), which gives Jupiter\'s acts their purpose.'],
    ['e quelle di *ille* e di *ut* (vv. 129-135), che trasformano gli atti di Giove e i loro scopi in due elenchi.', 'e la ripetizione di *ut* (vv. 133 e 135), che dà uno scopo agli atti di Giove.'],
    ['*lammina* is an old spelling of the same word, found in the manuscripts of Virgil and Horace, and is kept.', '*lammina* is another spelling of the same word, and is kept.'],
    ['*lammina* è una grafia antica della stessa parola, che si trova nei manoscritti di Virgilio e di Orazio, ed è mantenuta.', '*lammina* è un\'altra grafia della stessa parola, ed è mantenuta.'],
    ['as a line some editors suspect; most editions keep it, and so does the app.', 'as suspect; the page has it, and the app keeps it.'],
    ['come un verso sospettato da alcuni editori; la maggior parte delle edizioni lo conserva, e così l\'app.', 'come sospetto; la pagina lo ha, e l\'app lo conserva.']
  ],
  'verg2104_frags_b.js': [
    ['the heavy spondees of v. 330, *terra tremit*, where the line seems to shake.', 'and v. 330, *terra tremit*, where the repeated *t* and *r* make the line seem to shake.'],
    ['gli spondei pesanti del v. 330, *terra tremit*, dove il verso sembra tremare.', 'e il v. 330, *terra tremit*, dove il ripetersi di *t* e *r* fa sembrare che il verso tremi.'],
    ['And the last line is a **chiasmus** of sound with an **anaphora**, *nunc nemora ... nunc litora*, ending on the verb *plangunt*,', 'And the last line joins an **anaphora**, *nunc nemora ... nunc litora*, to a final verb, *plangunt*,'],
    ['and had mocked the idea of a god who hurls his bolts at deserted mountains instead of at the guilty', 'and had mocked the idea of a god who spares the guilty, strikes the innocent and wastes his bolts on deserted places'],
    ['e aveva deriso l\'idea di un dio che scaglia i suoi fulmini su monti deserti invece che sui colpevoli', 'e aveva deriso l\'idea di un dio che risparmia i colpevoli, colpisce gli innocenti e spreca i fulmini su luoghi deserti'],
    ['Virgil takes Lucretius\'s own words, *terra tremit*, *pavor*, *mortalia corda*, and gives the thunderbolt back to Jupiter, striking exactly those mountains.', 'Virgil echoes him (Lucretius\'s *tellus contremit* and *pavore* become *terra tremit* and *pavor*) and gives the thunderbolt back to Jupiter, who strikes lonely mountains.'],
    ['Virgilio prende le parole stesse di Lucrezio, *terra tremit*, *pavor*, *mortalia corda*, e restituisce il fulmine a Giove, che colpisce proprio quei monti.', 'Virgilio lo riecheggia (il *tellus contremit* e il *pavore* di Lucrezio diventano *terra tremit* e *pavor*) e restituisce il fulmine a Giove, che colpisce monti solitari.'],
    ['whose name means "thunder-struck".', 'whose name comes from the Greek word for thunderbolt.'],
    ['il cui nome significa "colpiti dal fulmine".', 'il cui nome viene dalla parola greca per fulmine.'],
    ['which darkened and chilled the skies of the Mediterranean.', 'which may have darkened and chilled the skies of the Mediterranean.'],
    ['che oscurò e raffreddò i cieli del Mediterraneo.', 'che potrebbe aver oscurato e raffreddato i cieli del Mediterraneo.'],
    ['the *curved* sickles and the *rigid* sword, in a **chiasmus** of adjectives and nouns.', 'the *curved* sickles and the *rigid* sword, with adjectives and nouns interlaced (*curvae rigidum falces ... ensem*, a **synchysis**).'],
    ['le falci *ricurve* e la spada *rigida*, in un **chiasmo** di aggettivi e sostantivi.', 'le falci *ricurve* e la spada *rigida*, con aggettivi e sostantivi intrecciati (*curvae rigidum falces ... ensem*, una **sinchisi**).']
  ],
  'verg2105_frags_a.js': [
    ['it starts with *Troiae* and ends with *Romae*, the whole poem compressed between two names.', '*Troiae* is in its first line and *Romae* is its last word, the whole poem compressed between two names.'],
    ['comincia con *Troiae* e finisce con *Romae*, tutto il poema compresso tra due nomi.', '*Troiae* è nel primo verso e *Romae* è l\'ultima parola, tutto il poema compresso tra due nomi.'],
    ['Virgil wraps the history of three wars in the future tenses of prophecy (*verteret*, *venturum*)', 'Virgil wraps the history of three wars in the language of prophecy, a future seen from the past (*verteret*, *venturum*)'],
    ['Virgilio avvolge la storia di tre guerre nei futuri della profezia (*verteret*, *venturum*)', 'Virgilio avvolge la storia di tre guerre nella lingua della profezia, un futuro visto dal passato (*verteret*, *venturum*)'],
    ['The Trojans have just sailed from Sicily, in sight of Italy at last, in the seventh year of their wanderings.', 'The Trojans have just sailed from Sicily, on the last leg of the voyage to Italy, in the seventh year of their wanderings.'],
    ['I Troiani sono appena salpati dalla Sicilia, finalmente in vista dell\'Italia, nel settimo anno del loro vagare.', 'I Troiani sono appena salpati dalla Sicilia, per l\'ultimo tratto del viaggio verso l\'Italia, nel settimo anno del loro vagare.'],
    ['*Aeneae*: of Aeneas, a Greek genitive.', '*Aeneae*: of Aeneas, a genitive.'],
    ['*Aeneae*: di Enea, un genitivo greco.', '*Aeneae*: di Enea, un genitivo.']
  ],
  'verg2105_frags_b.js': [
    ['Look at the **chiasmus** of v. 278, *nec metas rerum nec tempora*, the limits of space and time denied together;', 'Look at the **anaphora** of *nec* in v. 278, *nec metas rerum nec tempora*, the limits of space and time denied together;'],
    ['Si notino il **chiasmo** del v. 278, *nec metas rerum nec tempora*, i limiti di spazio e di tempo negati insieme;', 'Si notino l\'**anafora** di *nec* al v. 278, *nec metas rerum nec tempora*, i limiti di spazio e di tempo negati insieme;'],
    ['The line *Romanos rerum dominos gentemque togatam* was a favourite of Augustus himself: according to Suetonius, he quoted it', 'The line *Romanos rerum dominos gentemque togatam* was known to Augustus himself: according to Suetonius, he quoted it'],
    ['Il verso *Romanos rerum dominos gentemque togatam* era uno dei preferiti di Augusto stesso: secondo Svetonio, lo citò', 'Il verso *Romanos rerum dominos gentemque togatam* era ben noto ad Augusto stesso: secondo Svetonio, lo citò'],
    ['Look at the **anaphora** of *aere ... aere ... aenis* (vv. 448-449), bronze three times, the splendour of a new city;', 'Look at the **polyptoton** of *aerea ... aere ... aenis* (vv. 448-449), bronze three times, the splendour of a new city, in a line (v. 448) that is **hypermetric**: the *-que* of *nexaeque* spills over into *aere*;'],
    ['Si notino l\'**anafora** di *aere ... aere ... aenis* (vv. 448-449), il bronzo tre volte, lo splendore di una città nuova;', 'Si notino il **poliptoto** di *aerea ... aere ... aenis* (vv. 448-449), il bronzo tre volte, lo splendore di una città nuova, in un verso (il 448) che è **ipermetro**: il *-que* di *nexaeque* trabocca in *aere*;'],
    ['the founder of Troy\'s royal house; a Greek dative.', 'the founder of Troy\'s royal house; a dative.'],
    ['il fondatore della casa reale di Troia; un dativo greco.', 'il fondatore della casa reale di Troia; un dativo.']
  ]
};
const out = {};
let n = 0, bad = 0;
for (const file of Object.keys(EDITS)) {
  const p = path.join(__dirname, file);
  let s = fs.readFileSync(p, 'utf8');
  for (const [a, b] of EDITS[file]) {
    const c = s.split(a).length - 1;
    if (c !== 1) { bad++; console.log(c + ' matches in ' + file + ': ' + a.slice(0, 80)); continue; }
    s = s.replace(a, () => b);
    n++;
  }
  out[p] = s;
}
if (bad) { console.error(bad + ' edit(s) did not match: nothing written'); process.exit(1); }
for (const p of Object.keys(out)) fs.writeFileSync(p, out[p]);
console.log(n + ' corrections written');
