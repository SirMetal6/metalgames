# MetalGames: piano

**Obiettivo:** costruire la web app descritta nella [specifica](design.md).
**Tecnica:** moduli ES, CSS, localStorage, service worker. Esecuzione diretta, senza build.

- [x] **Logica** `js/logic.js`: `pick(pool, seen, last, rand)`, `toggleRank(order, i)`, `scoreRanking(secret, guess)`, `checkName(raw, players)`, `standings(names, scores)`. Test in `tests/run.js`.
- [x] **Contenuti** `js/data/*.js`: 300+ prompt unici con un solo spazio vuoto; domande; canzoni senza versi.
- [x] **Interfaccia** `js/ui.js`, `js/art.js`, `js/store.js`, `js/app.js`, `css/style.css`: home, percorsi `#/`, giocatori, dialoghi.
- [x] **Giochi** `js/games/{sheep,rank,songs}.js`: ognuno esporta una funzione che restituisce la schermata.
- [x] **Offline** `manifest.webmanifest`, `sw.js`, icone.
- [x] **Prova** a 375x812 e 320x568 di ogni partita completa.

## Casi da controllare
1. Nomi vuoti, doppi o lunghi: rifiutati con un messaggio chiaro.
2. Ricarica a metà partita: la partita riprende e l'ordine segreto non compare.
3. Prompt finiti: il mazzo riparte senza ripetere subito l'ultimo.
4. localStorage non disponibile o corrotto: l'app funziona comunque.
5. Timer con schermo bloccato: conta il tempo reale.
