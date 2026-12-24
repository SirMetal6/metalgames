// "categoria: parole". La categoria è l'indizio facoltativo per l'impostore.
export const WORDS = `Cibo: pizza, lasagne, sushi, gelato, hamburger, tiramisù, popcorn, kebab, carbonara, anguria, cioccolato, cotoletta, polenta
Animali: pecora, squalo, pinguino, elefante, gatto, pipistrello, giraffa, cammello, polpo, gallina, serpente, coccodrillo
Luoghi: spiaggia, aeroporto, cimitero, palestra, supermercato, ospedale, castello, discoteca, biblioteca, stadio, autogrill, prigione
Musica: chitarra, batteria, concerto, karaoke, microfono, assolo, cuffie, vinile, tournée, coro, festival, discografia
Oggetti: ombrello, specchio, valigia, candela, telecomando, forbici, orologio, cuscino, scala, aspirapolvere, occhiali, accendino
Mestieri: dentista, pompiere, idraulico, cuoco, astronauta, parrucchiere, poliziotto, giardiniere, insegnante, pilota, barista, chirurgo
Personaggi: vampiro, pirata, strega, zombie, Babbo Natale, cavaliere, fantasma, sirena, supereroe, robot, mago, ninja
Sport e giochi: calcio, sci, tennis, boxe, scacchi, bowling, nuoto, briscola, surf, golf, nascondino, rugby
Feste ed eventi: matrimonio, Capodanno, compleanno, Halloween, laurea, Carnevale, San Valentino, Pasqua, funerale, addio al celibato, Ferragosto, battesimo`
  .split('\n').flatMap(line => {
    const [category, words] = line.split(': ');
    return words.split(', ').map(word => `${category}|${word}`);
  });
