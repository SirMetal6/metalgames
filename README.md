# MetalGames

Giochi da festa in italiano, da fare con gli amici passandosi un solo telefono.

**Gioca subito: <https://sirmetal6.github.io/metalgames/>**

- **Holy Sheep:** 378 frasi da completare, in 9 categorie. Le risposte e i punti si tengono a voce, come nel gioco da tavolo.
- **Classifica i tuoi amici:** uno ordina il gruppo di nascosto, gli altri provano a indovinare l'ordine. Da 3 a 10 giocatori.
- **Continua la canzone:** titolo, sfida e 30 secondi per cantare le parole giuste. Da 2 a 10 giocatori.
- **Impostore:** tutti conoscono la parola segreta, tranne uno. Da 3 a 12 giocatori.
- **La bomba:** rispondi al tema e passa il telefono prima che esploda.
- **Parole vietate:** fai indovinare la parola senza dire le quattro proibite. A squadre, 60 secondi a turno.
- **Non ho mai:** 107 frasi per scoprire i segreti degli amici.
- **Cosa preferisci?:** 70 dilemmi, e chi resta in minoranza prende un punto.

Niente account, pubblicità o server: nomi, punteggi e versi aggiunti restano sul telefono. Dopo la prima apertura funziona anche offline.

## Installarla sul telefono

- **iPhone:** apri il sito in Safari, tocca Condividi e poi "Aggiungi alla schermata Home".
- **Android:** apri il sito in Chrome, apri il menu e tocca "Aggiungi a schermata Home".

## Provarla sul computer

Non c'è nulla da compilare. Serve solo un piccolo server locale, per esempio quello di Ruby, già presente su macOS:

```bash
ruby -run -e httpd . -p 8123
```

Poi apri <http://localhost:8123>.

## Test

```bash
/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc -m tests/run.js
```

## Aggiungere contenuti

- Frasi di Holy Sheep: `js/data/sheep.js`. Ogni frase contiene un solo `___`.
- Domande per la classifica: `js/data/rank.js`.
- Altri giochi: `impostor.js`, `bomb.js`, `taboo.js`, `never.js` e `prefer.js`, sempre in `js/data`.
- Canzoni: `js/data/songs.js`, solo titolo e artista. I testi sono protetti da copyright e non vanno inseriti nel repository.

Se aggiungi un file, inseriscilo anche nell'elenco di `sw.js`, altrimenti non sarà disponibile offline.

## Note

Progetto amatoriale, non affiliato a PartyIn né ad ATM Gaming, editore del gioco da tavolo Holy Sheep. Le frasi sono originali.
