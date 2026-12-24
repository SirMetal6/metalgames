import { ART } from '../art.js';
import { pick, chooseImpostors } from '../logic.js';
import { load, save, drop, isStrings } from '../store.js';
import { h, screen, button, iconButton, intro, chip, playersStep, loadPlayers, ask, celebrate } from '../ui.js';
import { WORDS } from '../data/impostor.js';

const MIN = 3, MAX = 12, MANY = 6, KEY = 'impostor-game';
const PHASES = ['pass', 'word', 'talk', 'reveal'];
const valid = s => PHASES.includes(s.phase) && isStrings(s.players) && s.players.length >= MIN && typeof s.card === 'string'
  && Number.isInteger(s.turn) && s.turn < s.players.length && Array.isArray(s.impostors) && s.impostors.every(i => i in s.players);

export default function mount(root, home) {
  let s = load(KEY, null, valid);
  // La parola non deve ricomparire da sola dopo una ricarica.
  if (s?.phase === 'word') s = { ...s, phase: 'pass' };

  const go = patch => { s = { ...s, ...patch }; save(KEY, s); render(); };
  const quit = async () => {
    if (await ask('Interrompere la partita?', 'La parola di questa partita andrà persa.', 'Interrompi', 'Continua a giocare')) { drop(KEY); home(); }
  };
  const bar = text => [iconButton('close', 'Interrompi la partita', quit), h('span', { class: 'bar-title' }, text)];

  function start(players) {
    const r = pick(WORDS, load('impostor-seen', [], isStrings), s?.card);
    save('impostor-seen', r.seen);
    const two = players.length >= MANY && load('impostor-two', false);
    go({
      phase: 'pass', players, card: r.item, turn: 0, hint: load('impostor-hint', true),
      impostors: chooseImpostors(players.length, two ? 2 : 1), first: Math.floor(Math.random() * players.length),
    });
  }

  function setup() {
    const begin = button('Inizia', () => start(loadPlayers()));
    const options = h('div');
    const drawOptions = () => {
      const two = load('impostor-two', false), hint = load('impostor-hint', true);
      const set = (key, value) => () => { save(key, value); drawOptions(); };
      options.replaceChildren(
        h('h2', {}, 'Impostori'),
        h('div', { class: 'chips' }, chip('Uno', !two, set('impostor-two', false)), chip(`Due, se siete almeno ${MANY}`, two, set('impostor-two', true))),
        h('h2', {}, 'Indizio per l\'impostore'),
        h('div', { class: 'chips' }, chip('Vede la categoria', hint, set('impostor-hint', true)), chip('Non vede nulla', !hint, set('impostor-hint', false))));
    };
    drawOptions();
    const step = playersStep({ min: MIN, max: MAX, begin });
    screen(root, {
      bar: iconButton('back', 'Torna ai giochi', home),
      body: [
        intro(ART.impostor, 'Impostore', [
          'Il telefono fa il giro: tutti leggono la stessa parola, tranne l\'impostore.',
          'A turno dite una sola parola collegata, senza essere troppo chiari.',
          'Discutete e votate. L\'impostore vince se non lo trovate o se indovina la parola.',
        ]),
        step.editor, options,
      ],
      actions: [step.need, begin],
    });
  }

  const big = (title, text) => h('div', { class: 'prompt deal' }, h('p', { class: 'prompt-text' }, title), text && h('p', { class: 'prompt-note' }, text));

  function render() {
    if (!s) return setup();
    const n = s.players.length, who = s.players[s.turn], [category, raw] = s.card.split('|'), word = raw[0].toUpperCase() + raw.slice(1), bad = s.impostors.includes(s.turn);
    switch (s.phase) {
      case 'pass': return screen(root, {
        tone: 'red', still: true, bar: bar(`${s.turn + 1} di ${n}`),
        body: big(`Telefono a ${who}`, 'Gli altri non devono guardare lo schermo.'),
        actions: button(`Sono ${who}`, () => go({ phase: 'word' }), 'light'),
      });
      // Stessi colori per tutti: chi guarda da lontano non deve capire nulla.
      case 'word': return screen(root, {
        still: true, bar: bar(who),
        body: big(bad ? 'Sei l\'impostore' : word, bad
          ? (s.hint ? `Categoria: ${category}. Fingi di conoscere la parola.` : 'Fingi di conoscere la parola.')
          : `Categoria: ${category}. Non farla capire all'impostore.`),
        actions: button(s.turn === n - 1 ? 'Nascondi e inizia' : 'Nascondi e passa', () => go(s.turn === n - 1 ? { phase: 'talk' } : { phase: 'pass', turn: s.turn + 1 })),
      });
      case 'talk': return screen(root, {
        bar: bar('Discussione'),
        body: [
          h('h1', { class: 'question' }, `Comincia ${s.players[s.first]}`),
          h('p', { class: 'lead' }, 'Una parola a testa, poi un altro giro se serve. Quando siete pronti, puntate il dito tutti insieme.'),
          h('div', { class: 'stage', svg: ART.impostor }),
        ],
        actions: button(s.impostors.length > 1 ? 'Scopri gli impostori' : 'Scopri l\'impostore', () => { go({ phase: 'reveal' }); celebrate(); }),
      });
      default: return screen(root, {
        bar: iconButton('close', 'Torna ai giochi', () => { drop(KEY); home(); }),
        body: [
          h('p', { class: 'lead' }, s.impostors.length > 1 ? 'Gli impostori erano' : 'L\'impostore era'),
          h('h1', { class: 'huge' }, s.impostors.map(i => s.players[i]).join(' e ')),
          h('div', { class: 'song' }, h('p', {}, 'La parola era'), h('h2', {}, word)),
        ],
        actions: [button('Un\'altra parola', () => start(s.players)), button('Cambia giocatori', () => { drop(KEY); s = null; render(); }, 'ghost')],
      });
    }
  }

  render();
}
