import { ART } from '../art.js';
import { pick } from '../logic.js';
import { load, save, isStrings } from '../store.js';
import { h, screen, button, iconButton, intro, chip } from '../ui.js';
import { SHEEP } from '../data/sheep.js';

const KEYS = Object.keys(SHEEP);
const CATEGORY = new Map(KEYS.flatMap(k => SHEEP[k].prompts.map(p => [p, SHEEP[k].label])));

export default function mount(root, home) {
  let chosen = load('sheep-categories', KEYS, isStrings).filter(k => KEYS.includes(k));
  if (!chosen.length) chosen = KEYS;
  let history = [], at = -1, note = '';

  const pool = () => chosen.flatMap(k => SHEEP[k].prompts);

  function setup(still = false) {
    const all = chosen.length === KEYS.length;
    const choose = next => { chosen = next; save('sheep-categories', chosen); const y = scrollY; setup(true); scrollTo(0, y); };
    screen(root, {
      still,
      bar: iconButton('back', 'Torna ai giochi', home),
      body: [
        intro(ART.sheep, 'Holy Sheep', [
          'Dividetevi in squadre da 2 o 3 e leggete la frase ad alta voce.',
          'La squadra di turno conta fino a tre e risponde insieme, senza accordarsi.',
          'Stessa risposta: un punto. Vince la prima squadra che arriva a 7.',
        ]),
        h('p', { class: 'hint' }, 'I punti li tenete voi, fuori dall\'app.'),
        h('h2', {}, 'Categorie'),
        h('div', { class: 'chips' },
          chip('Tutte', all, () => choose(KEYS)),
          KEYS.map(k => chip(SHEEP[k].label, !all && chosen.includes(k), () => {
            if (all) return choose([k]);
            const next = chosen.includes(k) ? chosen.filter(x => x !== k) : [...chosen, k];
            choose(next.length ? next : KEYS);
          }))),
      ],
      actions: button(`Inizia con ${pool().length} frasi`, () => { draw(); play(); }),
    });
  }

  function draw() {
    const r = pick(pool(), load('sheep-seen', [], isStrings), history[at]);
    save('sheep-seen', r.seen);
    history.push(r.item);
    at = history.length - 1;
    note = r.restarted ? 'Le avevate viste tutte: si ricomincia.' : '';
  }

  function play(back = false) {
    const [before, after] = history[at].split('___');
    screen(root, {
      tone: 'red', still: true,
      bar: [iconButton('close', 'Torna alle categorie', () => setup()), h('span', { class: 'bar-title' }, CATEGORY.get(history[at]))],
      body: h('div', { class: back ? 'prompt deal back' : 'prompt deal' },
        h('p', { class: 'prompt-text' }, before, h('span', { class: 'blank', role: 'img', 'aria-label': 'spazio vuoto' }), after),
        note && h('p', { class: 'prompt-note' }, note)),
      actions: h('div', { class: 'row' },
        iconButton('back', 'Frase precedente', () => { at--; note = ''; play(true); }, { disabled: at === 0 }),
        button('Prossima frase', () => { if (at < history.length - 1) { at++; note = ''; } else draw(); play(); }, 'light')),
    });
  }

  setup();
}
