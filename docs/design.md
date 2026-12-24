# MetalGames: design

**Stato:** approvato il 24 dicembre 2026.

## Intento
Web app da festa in italiano, per telefono, ispirata a PartyIn. Un gruppo di amici usa un solo telefono e se lo passa. Tema scuro, rosso come colore principale, aspetto pulito e curato.

## Giochi
- **Holy Sheep:** almeno 300 prompt originali divisi per categoria, uno alla volta a tutto schermo, senza ripetizioni finché non finiscono. Risposte e punti restano fuori dall'app.
- **Classifica i tuoi amici:** 3-10 giocatori. Uno ordina di nascosto tutto il gruppo secondo una domanda, poi il gruppo prova a indovinare l'ordine. Un punto per ogni posizione esatta.
- **Continua la canzone:** titolo, artista e sfida con timer di 30 secondi. Giudica il gruppo, l'app segna i punti. Si possono aggiungere versi propri, salvati solo sul telefono.

### Aggiunti dopo la prima versione
- **Impostore:** parola segreta mostrata a turno; uno o due impostori, con categoria facoltativa come indizio.
- **La bomba:** tempo casuale tra 15 e 50 secondi. Il ritmo non rivela quanto manca.
- **Parole vietate:** due squadre, 60 secondi, quattro parole proibite.
- **Non ho mai** e **Cosa preferisci?:** mazzi di carte, punteggio tenuto dal gruppo.

## Vincoli
- Nessun testo di canzone protetto da copyright nel repository.
- Nessun account, server, tracciamento o dipendenza esterna.
- Installabile sulla schermata Home e utilizzabile offline.
- Funziona in una sottocartella (GitHub Pages): solo percorsi relativi.

## Approcci
- **Sito statico in JavaScript puro (scelto):** nessuna build, gratis su GitHub Pages, funziona offline.
- React con Vite: comodo per app più grandi, ma aggiunge build e dipendenze non necessarie qui.
- Stanze online con server: ognuno col proprio telefono, ma servono connessione e gestione. Escluso dalla scelta "un solo telefono".
