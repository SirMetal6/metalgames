import { ICON } from './art.js';
import { checkName, MAX_NAME } from './logic.js';
import { load, save, isStrings } from './store.js';

/** Crea un elemento. Il testo passa sempre da textContent, quindi i nomi sono sicuri. */
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === false) continue;
    if (k === 'svg') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...children.flat(Infinity).filter(c => c !== null && c !== undefined && c !== false));
  return el;
}

export const button = (label, onclick, kind = 'primary', props = {}) =>
  h('button', { type: 'button', class: `btn ${kind}`, onclick, ...props }, label);

export const iconButton = (name, label, onclick, props = {}) =>
  h('button', { type: 'button', class: 'icon-btn', 'aria-label': label, svg: ICON[name], onclick, ...props });

/** Schermata: barra in alto, contenuto, azioni in basso. `tone` colora lo sfondo. */
export function screen(root, { bar, body, actions, tone = '' }) {
  document.body.dataset.tone = tone;
  document.querySelector('meta[name=theme-color]').content = tone === 'red' ? '#c91226' : '#100c0d';
  root.replaceChildren(...[
    bar && h('header', { class: 'bar' }, bar),
    h('div', { class: 'body' }, body),
    actions && h('footer', { class: 'actions' }, actions),
  ].filter(Boolean));
  scrollTo(0, 0);
  root.focus({ preventScroll: true });
}

export function ask(title, text, yes, no) {
  return new Promise(resolve => {
    const dialog = h('dialog', { 'aria-labelledby': 'ask-title' },
      h('h2', { id: 'ask-title' }, title), h('p', {}, text),
      h('div', { class: 'dialog-actions' },
        button(yes, () => dialog.close('yes')),
        button(no, () => dialog.close(), 'ghost')));
    dialog.addEventListener('close', () => { dialog.remove(); resolve(dialog.returnValue === 'yes'); });
    document.body.append(dialog);
    dialog.showModal();
  });
}

export const loadPlayers = () => load('players', [], isStrings);

/** Elenco dei giocatori, condiviso tra i giochi. `onchange` riceve i nomi aggiornati. */
export function playersEditor({ max, onchange }) {
  let players = loadPlayers();
  const listEl = h('ul', { class: 'players' });
  const error = h('p', { class: 'error', role: 'alert' });
  const input = h('input', {
    type: 'text', id: 'player-name', placeholder: 'Nome', maxlength: MAX_NAME,
    autocomplete: 'off', autocapitalize: 'words', enterkeyhint: 'done',
  });
  const update = () => {
    save('players', players);
    listEl.replaceChildren(...players.map((name, i) => h('li', {}, h('span', {}, name),
      iconButton('close', `Togli ${name}`, () => { players = players.filter((_, j) => j !== i); error.textContent = ''; update(); }))));
    onchange(players);
  };
  const form = h('form', {
    class: 'add', onsubmit: e => {
      e.preventDefault();
      const r = players.length >= max ? { error: `Potete essere al massimo in ${max}.` } : checkName(input.value, players);
      error.textContent = r.error;
      if (r.error) return;
      players = [...players, r.name];
      input.value = '';
      update();
      input.focus();
    },
  }, h('label', { for: 'player-name' }, 'Chi gioca?'),
    h('div', { class: 'field' }, input, h('button', { class: 'btn small', type: 'submit' }, 'Aggiungi')));
  update();
  return h('section', {}, form, error, listEl);
}

export const intro = (art, title, rules) => [
  h('div', { class: 'intro-art', svg: art }),
  h('h1', {}, title),
  h('ol', { class: 'rules' }, rules.map(r => h('li', {}, r))),
];

export const chip = (label, pressed, onclick) =>
  h('button', { type: 'button', class: 'chip', 'aria-pressed': String(pressed), onclick }, label);

export const scoreTable = (rows, unit) => h('ol', { class: 'scores' }, rows.map(r =>
  h('li', { class: r.place === 1 ? 'first' : '' },
    h('span', { class: 'place' }, String(r.place)), h('span', { class: 'who' }, r.name), h('span', { class: 'points' }, unit(r.score)))));
