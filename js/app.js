import { ART, ICON } from './art.js';
import { h, screen } from './ui.js';
import sheep from './games/sheep.js';
import rank from './games/rank.js';
import songs from './games/songs.js';

const GAMES = [
  { path: 'holy-sheep', mount: sheep, art: ART.sheep, tone: 'red', title: 'Holy Sheep', text: 'Completate la frase e siate pecore: vince chi pensa uguale.' },
  { path: 'classifica', mount: rank, art: ART.rank, tone: 'bone', title: 'Classifica i tuoi amici', text: 'Dal più al meno. Gli altri devono indovinare il tuo ordine.' },
  { path: 'canzone', mount: songs, art: ART.songs, tone: 'dark', title: 'Continua la canzone', text: 'Titolo, sfida, trenta secondi. Non inventare le parole.' },
];

const root = document.getElementById('app');
let cleanup;

function home() {
  screen(root, {
    body: [
      h('div', { class: 'brand' }, h('span', { class: 'logo', svg: ICON.logo }), h('h1', {}, 'MetalGames')),
      h('p', { class: 'lead' }, 'Scegli un gioco e passa il telefono.'),
      h('nav', { class: 'games', 'aria-label': 'Giochi' }, GAMES.map(g =>
        h('a', { class: `game ${g.tone}`, href: `#/${g.path}` },
          h('span', { class: 'game-text' }, h('strong', {}, g.title), h('span', {}, g.text)),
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
