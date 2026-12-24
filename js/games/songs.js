import { ART } from '../art.js';
import { pick, standings } from '../logic.js';
import { load, save, drop, isStrings } from '../store.js';
import { h, screen, button, iconButton, intro, chip, playersEditor, loadPlayers, scoreTable, ask } from '../ui.js';
import { SONGS, CHALLENGES } from '../data/songs.js';

const MIN = 2, MAX = 10, SECONDS = 30, KEY = 'songs-game', OWN = 'vostri';
const isVerse = v => v && ['title', 'start', 'next'].every(k => typeof v[k] === 'string');
const loadVerses = () => load('verses', [], v => Array.isArray(v) && v.every(isVerse));
const PHASES = ['ready', 'sing', 'end'];
const valid = s => PHASES.includes(s.phase) && isStrings(s.players) && s.players.length >= MIN && s.scores?.length === s.players.length
  && Number.isInteger(s.turn) && isStrings(s.packs) && s.song && typeof s.song.title === 'string' && typeof s.challenge === 'string';

export default function mount(root, home) {
  let s = load(KEY, null, valid);
  if (s?.phase === 'sing') s = { ...s, phase: 'ready' };
  let ticker, shown = false;

  const stop = () => { clearInterval(ticker); ticker = undefined; };
  const go = patch => { stop(); s = { ...s, ...patch }; save(KEY, s); render(); };
  const quit = async () => {
    if (await ask('Interrompere la partita?', 'I punti fatti finora andranno persi.', 'Interrompi', 'Continua a giocare')) { stop(); drop(KEY); home(); }
  };

  const packNames = () => [...Object.keys(SONGS), ...(loadVerses().length ? [OWN] : [])];
  const loadPacks = () => {
    const names = packNames(), kept = load('songs-packs', names, isStrings).filter(p => names.includes(p));
    return kept.length ? kept : names;
  };

  /** Pesca una canzone; i versi aggiunti dal gruppo portano con sé anche la soluzione. */
  function newSong(packs) {
    const cards = new Map();
    for (const p of packs) {
      if (p === OWN) loadVerses().forEach(v => cards.set(`${v.title}|${v.start}`, { title: v.title, artist: '', start: v.start, next: v.next }));
      else SONGS[p]?.songs.forEach(([title, artist]) => cards.set(`${title}|${artist}`, { title, artist }));
    }
    const r = pick([...cards.keys()], load('songs-seen', [], isStrings), s?.songId);
    save('songs-seen', r.seen);
    const challenge = CHALLENGES[Math.floor(Math.random() * CHALLENGES.length)];
    return { songId: r.item, song: cards.get(r.item), challenge };
  }

  const start = (players, rounds, packs) => go({ phase: 'ready', players, rounds, packs, scores: players.map(() => 0), turn: 0, ...newSong(packs) });

  function setup() {
    let packs = loadPacks(), rounds = load('songs-rounds', 3, v => [3, 5, 8].includes(v));
    const begin = button('Inizia', () => start(loadPlayers(), rounds, packs));
    const need = h('p', { class: 'hint center' });
    const packChips = h('div', { class: 'chips' }), roundChips = h('div', { class: 'chips' });
    const drawChips = () => {
      packChips.replaceChildren(...packNames().map(p => chip(p === OWN ? 'I vostri versi' : SONGS[p].label, packs.includes(p), () => {
        const next = packs.includes(p) ? packs.filter(x => x !== p) : [...packs, p];
        if (next.length) { packs = next; save('songs-packs', packs); drawChips(); }
      })));
      roundChips.replaceChildren(...[3, 5, 8].map(n => chip(String(n), n === rounds, () => { rounds = n; save('songs-rounds', n); drawChips(); })));
    };
    drawChips();
    screen(root, {
      bar: iconButton('back', 'Torna ai giochi', home),
      body: [
        intro(ART.songs, 'Continua la canzone', [
          'Chi è di turno legge titolo e sfida, poi fa partire il tempo.',
          `Ha ${SECONDS} secondi per cantare le parole giuste.`,
          'Il gruppo fa da giuria: se è andata bene, un punto.',
        ]),
        playersEditor({
          max: MAX, onchange: p => {
            const ok = p.length >= MIN && p.length <= MAX;
            begin.disabled = !ok;
            need.textContent = p.length > MAX ? `Qui si gioca al massimo in ${MAX}.` : ok ? '' : `Servono almeno ${MIN} giocatori.`;
          },
        }),
        h('h2', {}, 'Canzoni'), packChips,
        button('Aggiungi i vostri versi', versesScreen, 'ghost'),
        h('h2', {}, 'Canzoni a testa'), roundChips,
      ],
      actions: [need, begin],
    });
  }

  function versesScreen() {
    const verses = loadVerses();
    const field = (id, label, hint) => h('p', { class: 'stack' }, h('label', { for: id }, label), h('input', { id, name: id, type: 'text', maxlength: 160, autocomplete: 'off', placeholder: hint }));
    const error = h('p', { class: 'error', role: 'alert' });
    screen(root, {
      bar: [iconButton('back', 'Torna al gioco', setup), h('span', { class: 'bar-title' }, 'I vostri versi')],
      body: [
        h('p', { class: 'lead' }, 'Scrivete un verso da continuare. Resta solo su questo telefono.'),
        h('form', {
          onsubmit: e => {
            e.preventDefault();
            const data = new FormData(e.target), v = Object.fromEntries(['title', 'start', 'next'].map(k => [k, data.get(k).trim()]));
            if (!v.title || !v.start) { error.textContent = 'Servono almeno il titolo e il verso iniziale.'; return; }
            if (verses.some(x => x.title === v.title && x.start === v.start)) { error.textContent = 'Questo verso c\'è già.'; return; }
            const had = verses.length > 0, packs = loadPacks();
            save('verses', [...verses, v]);
            if (!had) save('songs-packs', [...packs, OWN]);
            versesScreen();
          },
        }, field('title', 'Titolo', 'Titolo della canzone'), field('start', 'Verso iniziale', 'Quello che si legge'), field('next', 'Come continua (facoltativo)', 'La soluzione da scoprire'),
          error, h('button', { type: 'submit', class: 'btn primary' }, 'Salva il verso')),
        verses.length ? h('ul', { class: 'players verses' }, verses.map((v, i) => h('li', {}, h('span', {}, h('strong', {}, v.title), h('small', {}, v.start)),
          iconButton('close', `Elimina ${v.title}`, () => { save('verses', verses.filter((_, j) => j !== i)); versesScreen(); }))))
          : h('p', { class: 'hint' }, 'Non avete ancora aggiunto versi.'),
      ],
    });
  }

  function turnScreen() {
    const n = s.players.length, who = s.players[s.turn % n], round = Math.floor(s.turn / n) + 1, singing = s.phase === 'sing';
    const answer = ok => {
      const scores = s.scores.map((x, i) => ok && i === s.turn % n ? x + 1 : x), turn = s.turn + 1;
      shown = false;
      if (turn >= n * s.rounds) go({ phase: 'end', scores, turn });
      else go({ phase: 'ready', scores, turn, ...newSong(s.packs) });
    };
    const time = h('div', { class: 'time', role: 'timer' }, String(SECONDS)), fill = h('span'), over = h('p', { class: 'hint center', role: 'status' });
    const solution = h('div');
    const drawSolution = () => solution.replaceChildren(shown ? h('p', { class: 'solution' }, s.song.next) : button('Mostra come continua', () => { shown = true; drawSolution(); }, 'ghost'));
    if (singing && s.song.next) drawSolution();

    screen(root, {
      bar: [iconButton('close', 'Interrompi la partita', quit), h('span', { class: 'bar-title' }, `Giro ${round} di ${s.rounds}`)],
      body: [
        h('p', { class: 'lead turn' }, 'Canta ', h('strong', {}, who)),
        h('div', { class: 'song' }, h('h1', {}, s.song.title), s.song.artist && h('p', {}, s.song.artist)),
        h('p', { class: 'challenge' }, s.song.start ? `Continua da qui: «${s.song.start}»` : s.challenge),
        singing && [time, h('div', { class: 'meter', 'aria-hidden': 'true' }, fill), over, solution],
      ],
      actions: singing
        ? h('div', { class: 'row even' }, button('Sbagliata', () => answer(false), 'ghost'), button('Giusta', () => answer(true)))
        : [button('Fai partire il tempo', () => go({ phase: 'sing' })), button('Cambia canzone', () => go(newSong(s.packs)), 'ghost')],
    });

    if (!singing) return;
    const deadline = Date.now() + SECONDS * 1000;
    const tick = () => {
      const left = Math.max(0, deadline - Date.now()), secs = Math.ceil(left / 1000);
      time.textContent = String(secs);
      time.classList.toggle('late', secs <= 5);
      fill.style.transform = `scaleX(${left / (SECONDS * 1000)})`;
      if (!left) { stop(); over.textContent = 'Tempo scaduto. Com\'è andata?'; navigator.vibrate?.([120, 80, 240]); }
    };
    ticker = setInterval(tick, 100);
    tick();
  }

  function end() {
    const rows = standings(s.players, s.scores), top = rows.filter(r => r.place === 1).map(r => r.name);
    const title = rows[0].score === 0 ? 'Meglio restare sotto la doccia' : top.length === 1 ? `Vince ${top[0]}` : `Pari merito: ${top.join(', ')}`;
    screen(root, {
      bar: iconButton('close', 'Torna ai giochi', () => { drop(KEY); home(); }),
      body: [h('div', { class: 'intro-art', svg: ART.songs }), h('h1', {}, title), scoreTable(rows, x => x === 1 ? '1 punto' : `${x} punti`)],
      actions: [
        button('Rivincita', () => { const packs = loadPacks(); start(s.players, s.rounds, packs); }),
        button('Cambia giocatori', () => { drop(KEY); s = null; render(); }, 'ghost'),
      ],
    });
  }

  function render() {
    if (!s) setup();
    else if (s.phase === 'end') end();
    else turnScreen();
  }

  render();
  return stop;
}
