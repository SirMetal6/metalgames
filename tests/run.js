// macOS: /System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc -m tests/run.js
// Node:  node tests/run.js
import { pick, toggleRank, scoreRanking, checkName, standings, chooseImpostors } from '../js/logic.js';
import { SHEEP } from '../js/data/sheep.js';
import { QUESTIONS } from '../js/data/rank.js';
import { SONGS, CHALLENGES } from '../js/data/songs.js';

import { WORDS } from '../js/data/impostor.js';
import { TOPICS } from '../js/data/bomb.js';
import { TABOO } from '../js/data/taboo.js';
import { NEVER } from '../js/data/never.js';
import { PREFER } from '../js/data/prefer.js';

const log = typeof print === 'function' ? print : console.log;
let failed = 0;
const eq = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) failed++;
  log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ` got ${JSON.stringify(got)} want ${JSON.stringify(want)}`}`);
};

let seen = [], last = null, drawn = [];
for (let i = 0; i < 3; i++) { const r = pick(['a', 'b', 'c'], seen, last); seen = r.seen; last = r.item; drawn.push(r.item); }
eq('pick: nessuna ripetizione', drawn.slice().sort(), ['a', 'b', 'c']);
let repeated = false;
for (let i = 0; i < 200; i++) if (pick(['a', 'b', 'c'], ['a', 'b', 'c'], 'b').item === 'b') repeated = true;
eq('pick: ripartendo non ripete l\'ultimo', repeated, false);
eq('pick: conserva i visti fuori dal gruppo', pick(['a'], ['a', 'z'], 'a').seen, ['z', 'a']);
eq('pick: gruppo vuoto', pick([], [], null).item, null);
eq('toggleRank: aggiunge', toggleRank([2], 0), [2, 0]);
eq('toggleRank: toglie e scala', toggleRank([2, 0, 1], 0), [2, 1]);
eq('scoreRanking', [scoreRanking([0, 1, 2], [0, 2, 1]), scoreRanking([0, 1], [0, 1])], [1, 2]);
eq('checkName: pulisce', checkName('  Anna   Maria ', []).name, 'Anna Maria');
eq('checkName: vuoto', !!checkName('   ', []).error, true);
eq('checkName: doppio', !!checkName('LUCA', ['Luca']).error, true);
eq('checkName: lungo', !!checkName('x'.repeat(17), []).error, true);
eq('standings: pari merito', standings(['A', 'B', 'C'], [1, 3, 3]).map(r => r.name + r.place), ['B1', 'C1', 'A3']);

const all = Object.values(SHEEP).flatMap(c => c.prompts);
log(`     prompt Holy Sheep: ${all.length}, domande: ${QUESTIONS.length}, canzoni: ${Object.values(SONGS).flatMap(p => p.songs).length}`);
eq('almeno 300 prompt', all.length >= 300, true);
const dup = list => list.filter((x, i) => list.indexOf(x) !== i);
eq('prompt unici', dup(all.map(p => p.toLowerCase())), []);
eq('un solo spazio vuoto', all.filter(p => p.split('___').length !== 2), []);
eq('domande uniche', dup(QUESTIONS), []);
const songs = Object.values(SONGS).flatMap(p => p.songs);
eq('canzoni complete', songs.filter(s => s.length !== 2 || !s[0] || !s[1]), []);
eq('canzoni uniche', dup(songs.map(s => s.join('|'))), []);
eq('sfide presenti', CHALLENGES.length > 3, true);
log(`     impostore: ${WORDS.length}, bomba: ${TOPICS.length}, vietate: ${TABOO.length}, non ho mai: ${NEVER.length}, preferisci: ${PREFER.length}`);
eq('impostore: parole uniche con categoria', [dup(WORDS), WORDS.filter(w => w.split('|').length !== 2)], [[], []]);
eq('bomba: temi unici', dup(TOPICS), []);
eq('vietate: uniche, con quattro divieti', [dup(TABOO.map(t => t.word)), TABOO.filter(t => new Set(t.banned).size !== 4 || t.banned.includes(t.word.toLowerCase())).map(t => t.word)], [[], []]);
eq('non ho mai: frasi uniche e ben formate', [dup(NEVER), NEVER.filter(n => !/^Non (ho|sono) mai /.test(n))], [[], []]);
eq('preferisci: due scelte diverse', [dup(PREFER.map(p => p.join('|'))), PREFER.filter(p => p.length !== 2 || p[0] === p[1])], [[], []]);
eq('impostori: numero giusto e distinti', [chooseImpostors(3, 1).length, new Set(chooseImpostors(8, 2)).size, chooseImpostors(4, 2, () => 0)], [1, 2, [0, 1]]);
log(failed ? `${failed} test falliti` : 'Tutti i test passano');
if (failed) throw new Error('test falliti');
