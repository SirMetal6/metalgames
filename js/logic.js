// Funzioni pure, senza DOM: sono quelle coperte dai test.

/** Pesca da `pool` senza ripetere gli elementi in `seen`; a mazzo finito riparte. */
export function pick(pool, seen, last, rand = Math.random) {
  if (!pool.length) return { item: null, seen, restarted: false };
  const used = new Set(seen);
  let left = pool.filter(x => !used.has(x));
  let restarted = false;
  if (!left.length) {
    restarted = true;
    const inPool = new Set(pool);
    seen = seen.filter(x => !inPool.has(x));
    left = pool.length > 1 ? pool.filter(x => x !== last) : pool;
  }
  const item = left[Math.floor(rand() * left.length)];
  return { item, seen: [...seen, item], restarted };
}

/** Aggiunge l'indice in fondo alla classifica, oppure lo toglie se c'è già. */
export const toggleRank = (order, i) =>
  order.includes(i) ? order.filter(x => x !== i) : [...order, i];

/** Quante posizioni coincidono. */
export const scoreRanking = (secret, guess) =>
  secret.filter((x, i) => x === guess[i]).length;

export const MAX_NAME = 16;

export function checkName(raw, players) {
  const name = raw.trim().replace(/\s+/g, ' ');
  if (!name) return { name, error: 'Scrivi un nome.' };
  if (name.length > MAX_NAME) return { name, error: `Il nome può avere al massimo ${MAX_NAME} caratteri.` };
  if (players.some(p => p.toLowerCase() === name.toLowerCase()))
    return { name, error: `${name} c'è già. Aggiungi un'iniziale per distinguerlo.` };
  return { name, error: '' };
}

/** Classifica dei punteggi, con pari merito. */
export function standings(names, scores) {
  return names
    .map((name, i) => ({ name, score: scores[i], place: 1 + scores.filter(s => s > scores[i]).length }))
    .sort((a, b) => b.score - a.score);
}

/** Estrae `count` indici distinti tra `players` giocatori. */
export function chooseImpostors(players, count, rand = Math.random) {
  const left = Array.from({ length: players }, (_, i) => i);
  return Array.from({ length: count }, () => left.splice(Math.floor(rand() * left.length), 1)[0]);
}
