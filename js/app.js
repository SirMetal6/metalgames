import { ART, ICON } from './art.js';
import { h, screen } from './ui.js';
import sheep from './games/sheep.js';
import rank from './games/rank.js';
import songs from './games/songs.js';
import impostor from './games/impostor.js';
import bomb from './games/bomb.js';
import taboo from './games/taboo.js';
import { never, prefer } from './games/cards.js';

// `text` compare solo sulle card larghe.
const GAMES = [
  { path: 'holy-sheep', mount: sheep, art: ART.sheep, tone: 'red', title: 'Holy Sheep', text: 'Completate la frase e siate pecore: vince chi pensa uguale.' },
  { path: 'classifica', mount: rank, art: ART.rank, tone: 'bone', title: 'Classifica i tuoi amici' },
  { path: 'canzone', mount: songs, art: ART.songs, tone: 'dark', title: 'Continua la canzone' },
  { path: 'impostore', mount: impostor, art: ART.impostor, tone: 'deep', title: 'Impostore', text: 'Tutti sanno la parola, tranne uno. Trovatelo prima che vi freghi.' },
  { path: 'bomba', mount: bomb, art: ART.bomb, tone: 'bone', title: 'La bomba' },
  { path: 'parole-vietate', mount: taboo, art: ART.taboo, tone: 'red', title: 'Parole vietate' },
  { path: 'non-ho-mai', mount: never, art: ART.never, tone: 'dark', title: 'Non ho mai' },
  { path: 'cosa-preferisci', mount: prefer, art: ART.prefer, tone: 'bone', title: 'Cosa preferisci?' },
];

const root = document.getElementById('app');
let cleanup;

function home() {
  screen(root, {
    body: [
      h('div', { class: 'brand' }, h('span', { class: 'logo', svg: ICON.logo }), h('h1', {}, 'MetalGames')),
      h('p', { class: 'lead' }, 'Scegli un gioco e passa il telefono.'),
      h('nav', { class: 'games', 'aria-label': 'Giochi' }, GAMES.map((g, i) =>
        h('a', { style: `--n:${i + 1}`, class: `game ${g.tone}${g.text ? ' wide' : ''}`, href: `#/${g.path}` },
          h('span', { class: 'game-text' }, h('strong', {}, g.title), g.text && h('span', {}, g.text)),
          h('span', { class: 'game-art', svg: g.art })))),
    ],
  });
}

function route() {
  cleanup?.();
  cleanup = undefined;
  const game = GAMES.find(g => `#/${g.path}` === location.hash);
  document.title = game ? `${game.title} · MetalGames` : 'MetalGames';
  if (game) cleanup = game.mount(root, () => { location.hash = '#/'; });
  else home();
}

addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
