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

/** Schermata: barra in alto, contenuto, azioni in basso. `tone` colora lo sfondo;
 *  `still` evita l'animazione d'ingresso quando si aggiorna la stessa schermata. */
export function screen(root, { bar, body, actions, tone = '', still = false }) {
  document.querySelectorAll('.picks').forEach(p => p.remove());
  document.body.dataset.tone = tone;
  document.querySelector('meta[name=theme-color]').content = tone === 'red' ? '#c91226' : '#100c0d';
  root.replaceChildren(...[
    bar && h('header', { class: 'bar' }, bar),
    h('div', { class: still ? 'body' : 'body enter' }, body),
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

/** Elenco giocatori più l'avviso sul numero minimo; accende `begin` quando si può partire. */
export function playersStep({ min, max, begin }) {
  const need = h('p', { class: 'hint center' });
  const editor = playersEditor({
    max, onchange: p => {
      const ok = p.length >= min && p.length <= max;
      begin.disabled = !ok;
      need.textContent = p.length > max ? `Qui si gioca al massimo in ${max}.` : ok ? '' : `Servono almeno ${min} giocatori.`;
    },
  });
  return { editor, need };
}

/** Conto alla rovescia sul tempo reale: resta giusto anche se il telefono si blocca. */
export function countdown(seconds, onend) {
  const time = h('div', { class: 'time', role: 'timer' }, String(seconds)), fill = h('span');
  const deadline = Date.now() + seconds * 1000;
  let ticker;
  const stop = () => clearInterval(ticker);
  const tick = () => {
    const left = Math.max(0, deadline - Date.now()), secs = Math.ceil(left / 1000);
    time.textContent = String(secs);
    time.classList.toggle('late', secs <= 5);
    fill.style.transform = `scaleX(${left / (seconds * 1000)})`;
    if (!left) { stop(); onend(); }
  };
  ticker = setInterval(tick, 100);
  return { nodes: [time, h('div', { class: 'meter', 'aria-hidden': 'true' }, fill)], stop };
}

export const intro = (art, title, rules) => [
  h('div', { class: 'intro' }, h('div', { class: 'intro-art', svg: art }), h('h1', {}, title)),
  h('ol', { class: 'rules' }, rules.map(r => h('li', {}, r))),
];

export const chip = (label, pressed, onclick) =>
  h('button', { type: 'button', class: 'chip', 'aria-pressed': String(pressed), onclick }, label);

export const scoreTable = (rows, unit) => h('ol', { class: 'scores' }, rows.map((r, i) =>
  h('li', { class: r.place === 1 ? 'first' : '', style: `--i:${i}` },
    h('span', { class: 'place' }, String(r.place)), h('span', { class: 'who' }, r.name), h('span', { class: 'points' }, unit(r.score)))));

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Numero che sale fino al valore finale. */
export function countUp(value, suffix = '') {
  const el = h('strong', {}, `${value}${suffix}`);
  if (calm() || !value) return el;
  const t0 = performance.now(), time = 700;
  const step = now => {
    const k = Math.min(1, Math.max(0, now - t0) / time);
    el.textContent = `${Math.round(value * (1 - (1 - k) ** 3))}${suffix}`;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  return el;
}

/** Pioggia di plettri per il finale di partita. Parte dopo il cambio di schermata, che pulisce quella vecchia. */
export const celebrate = () => queueMicrotask(rain);

function rain() {
  if (calm()) return;
  const layer = h('div', { class: 'picks', 'aria-hidden': 'true' });
  document.body.append(layer);
  const colors = ['#e3182d', '#f6e9df', '#ff7180', '#c9a88f'];
  const falls = Array.from({ length: 26 }, (_, i) => {
    const pick = h('i', { svg: '<svg viewBox="0 0 64 64"><path fill="currentColor" d="M32 60C22 60 4 28 4 17 4 7 18 4 32 4s28 3 28 13c0 11-18 43-28 43z"/></svg>' });
    pick.style.left = `${Math.random() * 100}%`;
    pick.style.color = colors[i % colors.length];
    layer.append(pick);
    const turn = Math.random() * 720 - 360, drift = Math.random() * 120 - 60;
    return pick.animate(
      [{ transform: 'translate(0, -40px) rotate(0)' }, { transform: `translate(${drift}px, ${innerHeight + 40}px) rotate(${turn}deg)` }],
      { duration: 1600 + Math.random() * 1200, delay: Math.random() * 500, easing: 'cubic-bezier(.3, .1, .7, 1)', fill: 'both' }).finished;
  });
  Promise.allSettled(falls).then(() => layer.remove());
}
