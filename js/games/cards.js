// I giochi "a mazzo": regole, poi una carta alla volta. Il punteggio resta al gruppo.
import { ART } from '../art.js';
import { pick } from '../logic.js';
import { load, save, isStrings } from '../store.js';
import { h, screen, button, iconButton, intro } from '../ui.js';
import { NEVER } from '../data/never.js';
import { PREFER } from '../data/prefer.js';

function deckGame({ key, art, title, rules, cards, tone, next, draw }) {
  const ids = cards.map(String), byId = new Map(ids.map((id, i) => [id, cards[i]]));
  return function mount(root, home) {
    let history = [], at = -1, note = '';

    function setup() {
      screen(root, {
        bar: iconButton('back', 'Torna ai giochi', home),
        body: intro(art, title, rules),
        actions: button(`Inizia con ${cards.length} carte`, () => { add(); show(); }),
      });
    }

    function add() {
      const r = pick(ids, load(`${key}-seen`, [], isStrings), history[at]);
      save(`${key}-seen`, r.seen);
      history.push(r.item);
      at = history.length - 1;
      note = r.restarted ? 'Le avevate viste tutte: si ricomincia.' : '';
    }

    function show(back = false) {
      screen(root, {
        tone, still: true,
        bar: [iconButton('close', 'Torna alle regole', () => setup()), h('span', { class: 'bar-title' }, note || title)],
        body: draw(byId.get(history[at]), back ? 'deal back' : 'deal'),
        actions: h('div', { class: 'row' },
          iconButton('back', 'Carta precedente', () => { at--; note = ''; show(true); }, { disabled: at === 0 }),
          button(next, () => { if (at < history.length - 1) { at++; note = ''; } else add(); show(); }, tone === 'red' ? 'light' : 'primary')),
      });
    }

    setup();
  };
}

export const never = deckGame({
  key: 'never', art: ART.never, title: 'Non ho mai', cards: NEVER, tone: 'red', next: 'Prossima carta',
  rules: [
    'Ognuno alza dieci dita. A turno leggete la carta ad alta voce.',
    'Chi quella cosa l\'ha fatta abbassa un dito. Se volete, chiedete com\'è andata.',
    'Vince l\'ultimo che resta con almeno un dito alzato.',
  ],
  draw: (text, move) => h('div', { class: `prompt ${move}` }, h('p', { class: 'prompt-text' }, text)),
});

export const prefer = deckGame({
  key: 'prefer', art: ART.prefer, title: 'Cosa preferisci?', cards: PREFER, tone: '', next: 'Prossima scelta',
  rules: [
    'Leggete le due scelte e mettete il telefono al centro.',
    'Contate fino a tre e puntate tutti insieme: verso l\'alto per la prima, verso il basso per la seconda.',
    'Chi è in minoranza prende un punto. A cinque punti si paga pegno.',
  ],
  draw: ([a, b], move) => h('div', { class: `versus ${move}` },
    h('p', { class: 'choice red' }, a), h('span', { class: 'or' }, 'oppure'), h('p', { class: 'choice bone' }, b)),
});
