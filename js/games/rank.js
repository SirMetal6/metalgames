import { ART, ICON } from '../art.js';
import { pick, toggleRank, scoreRanking, standings } from '../logic.js';
import { load, save, drop, isStrings } from '../store.js';
import { h, screen, button, iconButton, intro, playersEditor, loadPlayers, scoreTable, ask } from '../ui.js';
import { QUESTIONS } from '../data/rank.js';

const MIN = 3, MAX = 10, KEY = 'rank-game';
const PHASES = ['pass', 'rank', 'group', 'guess', 'result', 'end'];
const ints = (v, n) => Array.isArray(v) && v.length <= n && v.every(i => Number.isInteger(i) && i >= 0 && i < n);
const valid = s => PHASES.includes(s.phase) && isStrings(s.players) && s.players.length >= MIN && s.turn < s.players.length
  && s.scores?.length === s.players.length && typeof s.question === 'string'
  && ints(s.secret, s.players.length) && ints(s.guess, s.players.length);

export default function mount(root, home) {
  let s = load(KEY, null, valid);
  // Dopo una ricarica l'ordine segreto non deve comparire: si torna al passaggio del telefono.
  if (s?.phase === 'rank') s = { ...s, phase: 'pass' };

  const go = patch => { s = { ...s, ...patch }; save(KEY, s); render(); };
  const quit = async () => {
    if (await ask('Interrompere la partita?', 'I punti fatti finora andranno persi.', 'Interrompi', 'Continua a giocare')) { drop(KEY); home(); }
  };
  const bar = text => [iconButton('close', 'Interrompi la partita', quit), h('span', { class: 'bar-title' }, text)];

  function newQuestion() {
    const r = pick(QUESTIONS, load('rank-seen', [], isStrings), s?.question);
    save('rank-seen', r.seen);
    return r.item;
  }

  const start = (players = loadPlayers()) => go({
    phase: 'pass', players, scores: players.map(() => 0), turn: 0, question: newQuestion(), secret: [], guess: [],
  });

  function setup() {
    const begin = button('Inizia', () => start());
    const need = h('p', { class: 'hint center' });
    screen(root, {
      bar: iconButton('back', 'Torna ai giochi', home),
      body: [
        intro(ART.rank, 'Classifica i tuoi amici', [
          'A turno, uno legge la domanda e ordina di nascosto tutto il gruppo, sé compreso.',
          'Poi passa il telefono: gli altri provano a ricostruire il suo ordine.',
          'Ogni posizione giusta vale un punto. Alla fine si scopre chi è il più prevedibile.',
        ]),
        playersEditor({
          max: MAX, onchange: p => {
            const ok = p.length >= MIN && p.length <= MAX;
            begin.disabled = !ok;
            need.textContent = p.length > MAX ? `Qui si gioca al massimo in ${MAX}.` : ok ? '' : `Servono almeno ${MIN} giocatori.`;
          },
        }),
      ],
      actions: [need, begin],
    });
  }

  const pass = (title, text, label, next, turnText) => screen(root, {
    tone: 'red', bar: bar(turnText),
    body: h('div', { class: 'prompt' }, h('p', { class: 'prompt-text' }, title), h('p', { class: 'prompt-note' }, text)),
    actions: button(label, next, 'light'),
  });

  /** Si toccano i nomi in ordine: primo tocco, primo posto. */
  function ordering(field, turnText, help, confirmLabel, next, extra) {
    const order = s[field], full = order.length === s.players.length;
    const set = value => { const y = scrollY; go({ [field]: value }); scrollTo(0, y); };
    screen(root, {
      bar: bar(turnText),
      body: [
        h('h1', { class: 'question' }, s.question),
        h('p', { class: 'hint' }, help),
        h('div', { class: 'order' }, s.players.map((name, i) => {
          const at = order.indexOf(i);
          return h('button', {
            type: 'button', class: 'order-row', 'aria-pressed': String(at >= 0), 'data-i': i,
            'aria-label': at >= 0 ? `${name}, posizione ${at + 1}. Tocca per togliere.` : `${name}, senza posizione`,
            onclick: () => { set(toggleRank(order, i)); root.querySelector(`[data-i="${i}"]`)?.focus({ preventScroll: true }); },
          }, h('span', { class: 'badge' }, at >= 0 ? String(at + 1) : ''), h('span', {}, name));
        })),
        extra,
      ],
      actions: button(confirmLabel, next, 'primary', { disabled: !full }),
    });
  }

  function result() {
    const points = scoreRanking(s.secret, s.guess), n = s.players.length, last = s.turn === n - 1;
    screen(root, {
      bar: bar(`Turno ${s.turn + 1} di ${n}`),
      body: [
        h('div', { class: 'big-score' }, h('strong', {}, String(points)), h('span', {}, `su ${n} posizioni giuste`)),
        h('h1', { class: 'question' }, s.question),
        h('p', { class: 'hint' }, `L'ordine scelto da ${s.players[s.turn]}:`),
        h('ol', { class: 'reveal' }, s.secret.map((p, i) => {
          const hit = p === s.guess[i];
          return h('li', { class: hit ? 'hit' : '' }, h('span', { class: 'badge' }, String(i + 1)),
            h('span', { class: 'who' }, s.players[p], !hit && h('small', {}, `Voi avete detto ${s.players[s.guess[i]]}`)),
            hit && h('span', { class: 'mark', svg: ICON.check, role: 'img', 'aria-label': 'Indovinato' }));
        })),
      ],
      actions: button(last ? 'Vedi il risultato finale' : `Tocca a ${s.players[s.turn + 1]}`, () => last
        ? go({ phase: 'end' })
        : go({ phase: 'pass', turn: s.turn + 1, question: newQuestion(), secret: [], guess: [] })),
    });
  }

  function end() {
    const n = s.players.length, total = s.scores.reduce((a, b) => a + b, 0), pct = Math.round(100 * total / (n * n));
    const rows = standings(s.players, s.scores), top = rows.filter(r => r.place === 1);
    screen(root, {
      bar: iconButton('close', 'Torna ai giochi', () => { drop(KEY); home(); }),
      body: [
        h('div', { class: 'big-score' }, h('strong', {}, `${pct}%`), h('span', {}, 'di posizioni indovinate')),
        h('h1', {}, pct >= 60 ? 'Vi conoscete fin troppo bene' : pct >= 30 ? 'Vi conoscete abbastanza' : 'Ma vi siete mai parlati?'),
        h('p', { class: 'lead' }, total === 0 ? 'Nessuna posizione giusta in tutta la partita.' : top.length === 1 ? `Il voto più prevedibile è quello di ${top[0].name}.` : `I voti più prevedibili: ${top.map(r => r.name).join(', ')}.`),
        scoreTable(rows, x => `${x} su ${n}`),
      ],
      actions: [button('Un altro giro', () => start(s.players)), button('Cambia giocatori', () => { drop(KEY); s = null; render(); }, 'ghost')],
    });
  }

  function render() {
    if (!s) return setup();
    const who = s.players[s.turn], turnText = `Turno ${s.turn + 1} di ${s.players.length}`;
    switch (s.phase) {
      case 'pass': return pass(`Telefono a ${who}`, 'Gli altri non devono guardare lo schermo.', `Sono ${who}`, () => go({ phase: 'rank' }), turnText);
      case 'rank': return ordering('secret', `${who} sceglie`, 'Tocca i nomi in ordine, dal più al meno. Tocca di nuovo per togliere.', 'Conferma l\'ordine',
        () => go({ phase: 'group' }), button('Cambia domanda', () => go({ question: newQuestion(), secret: [] }), 'ghost'));
      case 'group': return pass('Telefono al gruppo', `Ora indovinate l'ordine di ${who}, che non può aiutarvi.`, 'Siamo pronti', () => go({ phase: 'guess' }), turnText);
      case 'guess': return ordering('guess', 'Il gruppo indovina', `Che ordine ha scelto ${who}? Toccate i nomi, dal più al meno.`, 'Scopri l\'ordine',
        () => go({ phase: 'result', scores: s.scores.map((x, i) => i === s.turn ? scoreRanking(s.secret, s.guess) : x) }));
      case 'result': return result();
      default: return end();
    }
  }

  render();
}
