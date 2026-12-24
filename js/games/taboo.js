import { ART } from '../art.js';
import { pick, standings } from '../logic.js';
import { load, save, drop, isStrings } from '../store.js';
import { h, screen, button, iconButton, intro, chip, scoreTable, ask, countdown, celebrate } from '../ui.js';
import { TABOO } from '../data/taboo.js';

const TEAMS = ['Squadra rossa', 'Squadra nera'], SECONDS = 60, KEY = 'taboo-game';
const CARDS = new Map(TABOO.map(t => [t.word, t]));
const valid = s => ['ready', 'play', 'recap', 'end'].includes(s.phase) && Number.isInteger(s.turn) && Number.isInteger(s.rounds)
  && s.scores?.length === 2 && s.scores.every(Number.isInteger) && Number.isInteger(s.points);

export default function mount(root, home) {
  let s = load(KEY, null, valid), clock, word = null;
  // Dopo una ricarica il turno ricomincia: i punti si sommano solo a turno finito.
  if (s?.phase === 'play') s = { ...s, phase: 'ready' };

  const stop = () => { clock?.stop(); clock = undefined; };
  const go = patch => { stop(); s = { ...s, ...patch }; save(KEY, s); render(); };
  const quit = async () => {
    if (await ask('Interrompere la partita?', 'I punti fatti finora andranno persi.', 'Interrompi', 'Continua a giocare')) { stop(); drop(KEY); home(); }
  };
  const bar = text => [iconButton('close', 'Interrompi la partita', quit), h('span', { class: 'bar-title' }, text)];
  const start = rounds => go({ phase: 'ready', turn: 0, rounds, scores: [0, 0], points: 0 });

  function nextWord() {
    const r = pick([...CARDS.keys()], load('taboo-seen', [], isStrings), word);
    save('taboo-seen', r.seen);
    word = r.item;
  }

  function setup() {
    let rounds = load('taboo-rounds', 3, v => [2, 3, 5].includes(v));
    const chips = h('div', { class: 'chips' });
    const drawChips = () => chips.replaceChildren(...[2, 3, 5].map(n => chip(String(n), n === rounds, () => { rounds = n; save('taboo-rounds', n); drawChips(); })));
    drawChips();
    screen(root, {
      bar: iconButton('back', 'Torna ai giochi', home),
      body: [
        intro(ART.taboo, 'Parole vietate', [
          'Dividetevi in due squadre. Uno spiega la parola alla propria squadra.',
          'Le quattro parole sotto non si possono dire. Un avversario controlla lo schermo.',
          `Avete ${SECONDS} secondi: un punto per ogni parola indovinata, uno in meno se ne scappa una vietata.`,
        ]),
        h('h2', {}, 'Turni a squadra'), chips,
      ],
      actions: button('Inizia', () => start(rounds)),
    });
  }

  function play() {
    nextWord();
    const card = h('div');
    const score = h('span', { class: 'bar-title' });
    const draw = () => {
      score.textContent = `Punti del turno: ${s.points}`;
      card.replaceChildren(h('div', { class: 'song deal' }, h('h1', {}, word), h('ul', { class: 'banned' }, CARDS.get(word).banned.map(b => h('li', {}, b)))));
    };
    const answer = change => () => { s = { ...s, points: s.points + change }; nextWord(); draw(); };
    draw();
    clock = countdown(SECONDS, () => { navigator.vibrate?.([120, 80, 240]); finish(); });
    screen(root, {
      still: true, bar: [iconButton('close', 'Interrompi la partita', quit), score],
      body: [card, clock.nodes],
      actions: [
        h('div', { class: 'row' }, button('Vietata', answer(-1), 'ghost'), button('Passa', answer(0), 'ghost')),
        button('Indovinata', answer(1)),
      ],
    });
  }

  const finish = () => go({ phase: 'recap', scores: s.scores.map((x, i) => i === s.turn % 2 ? x + s.points : x) });

  function render() {
    if (!s) return setup();
    const team = TEAMS[s.turn % 2], total = s.rounds * 2, round = `Turno ${Math.min(s.turn + 1, total)} di ${total}`;
    switch (s.phase) {
      case 'ready': return screen(root, {
        tone: 'red', still: true, bar: bar(round),
        body: h('div', { class: 'prompt deal' }, h('p', { class: 'prompt-text' }, `Tocca alla ${team.toLowerCase()}`), h('p', { class: 'prompt-note' }, 'Chi spiega prende il telefono. Un avversario guarda insieme a lui.')),
        actions: button('Fai partire il tempo', () => go({ phase: 'play', points: 0 }), 'light'),
      });
      case 'play': return play();
      case 'recap': return screen(root, {
        bar: bar(round),
        body: [h('h1', {}, 'Tempo scaduto'),
          h('p', { class: 'lead' }, `${team}: ${s.points === 1 ? '1 punto' : `${s.points} punti`} in questo turno.`),
          scoreTable(standings(TEAMS, s.scores), points)],
        actions: button(s.turn + 1 >= total ? 'Vedi chi ha vinto' : 'Turno successivo', () => {
          const over = s.turn + 1 >= total;
          go({ phase: over ? 'end' : 'ready', turn: s.turn + 1, points: 0 });
          if (over) celebrate();
        }),
      });
      default: return screen(root, {
        bar: iconButton('close', 'Torna ai giochi', () => { drop(KEY); home(); }),
        body: [h('div', { class: 'stage small', svg: ART.taboo }),
          h('h1', {}, s.scores[0] === s.scores[1] ? 'Pareggio' : `Vince la ${TEAMS[s.scores[0] > s.scores[1] ? 0 : 1].toLowerCase()}`),
          scoreTable(standings(TEAMS, s.scores), points)],
        actions: [button('Rivincita', () => start(s.rounds)), button('Cambia i turni', () => { drop(KEY); s = null; render(); }, 'ghost')],
      });
    }
  }

  const points = x => x === 1 ? '1 punto' : `${x} punti`;
  render();
  return stop;
}
