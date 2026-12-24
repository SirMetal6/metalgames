// Solo titolo e artista: nessun testo di canzone, perché è protetto da copyright.
const list = text => text.trim().split('\n').map(line => line.split(' | '));

export const SONGS = {
  italiane: { label: 'Italiane', songs: list(`
Azzurro | Adriano Celentano
Nel blu, dipinto di blu | Domenico Modugno
Albachiara | Vasco Rossi
Vita spericolata | Vasco Rossi
Certe notti | Ligabue
Piccola stella senza cielo | Ligabue
La canzone del sole | Lucio Battisti
Il mio canto libero | Lucio Battisti
Sarà perché ti amo | Ricchi e Poveri
Felicità | Al Bano e Romina Power
Gloria | Umberto Tozzi
Ti amo | Umberto Tozzi
L'italiano | Toto Cutugno
Il cielo in una stanza | Gino Paoli
Sapore di sale | Gino Paoli
Caruso | Lucio Dalla
L'anno che verrà | Lucio Dalla
Attenti al lupo | Lucio Dalla
Centro di gravità permanente | Franco Battiato
La cura | Franco Battiato
Non sono una signora | Loredana Bertè
Gianna | Rino Gaetano
Ma il cielo è sempre più blu | Rino Gaetano
Gli anni | 883
Hanno ucciso l'uomo ragno | 883
Come mai | 883
L'ombelico del mondo | Jovanotti
A te | Jovanotti
La solitudine | Laura Pausini
Strani amori | Laura Pausini
Più bella cosa | Eros Ramazzotti
50 Special | Lùnapop
Zitti e buoni | Måneskin
Soldi | Mahmood
Brividi | Mahmood e Blanco
Rolls Royce | Achille Lauro
Una vita in vacanza | Lo Stato Sociale
Roma-Bangkok | Baby K e Giusy Ferreri
Andiamo a comandare | Fabio Rovazzi
Musica leggerissima | Colapesce e Dimartino
Cenere | Lazza
Notte prima degli esami | Antonello Venditti
Generale | Francesco De Gregori
La donna cannone | Francesco De Gregori
Il pescatore | Fabrizio De André
Bocca di rosa | Fabrizio De André
Via con me | Paolo Conte
Perdere l'amore | Massimo Ranieri
Almeno tu nell'universo | Mia Martini
Maledetta primavera | Loretta Goggi
Tanti auguri | Raffaella Carrà
A far l'amore comincia tu | Raffaella Carrà`) },
  internazionali: { label: 'Internazionali', songs: list(`
Dancing Queen | ABBA
Mamma Mia | ABBA
Billie Jean | Michael Jackson
Beat It | Michael Jackson
Like a Virgin | Madonna
I Will Survive | Gloria Gaynor
Girls Just Want to Have Fun | Cyndi Lauper
Take On Me | a-ha
Wake Me Up Before You Go-Go | Wham!
Last Christmas | Wham!
I Wanna Dance with Somebody | Whitney Houston
I Will Always Love You | Whitney Houston
Every Breath You Take | The Police
Let It Be | The Beatles
Hey Jude | The Beatles
Imagine | John Lennon
Wannabe | Spice Girls
I Want It That Way | Backstreet Boys
...Baby One More Time | Britney Spears
My Heart Will Go On | Céline Dion
Viva la vida | Coldplay
Yellow | Coldplay
Rolling in the Deep | Adele
Someone Like You | Adele
Umbrella | Rihanna
Single Ladies | Beyoncé
Poker Face | Lady Gaga
Bad Romance | Lady Gaga
Shape of You | Ed Sheeran
Perfect | Ed Sheeran
Shake It Off | Taylor Swift
Firework | Katy Perry
Happy | Pharrell Williams
Lose Yourself | Eminem
Blinding Lights | The Weeknd
Someone You Loved | Lewis Capaldi
Flowers | Miley Cyrus
Despacito | Luis Fonsi
Waka Waka | Shakira
Macarena | Los del Río`) },
  rock: { label: 'Rock e metal', songs: list(`
Bohemian Rhapsody | Queen
We Will Rock You | Queen
We Are the Champions | Queen
Don't Stop Me Now | Queen
Enter Sandman | Metallica
Nothing Else Matters | Metallica
Master of Puppets | Metallica
Highway to Hell | AC/DC
Back in Black | AC/DC
Thunderstruck | AC/DC
The Trooper | Iron Maiden
The Number of the Beast | Iron Maiden
Fear of the Dark | Iron Maiden
Paranoid | Black Sabbath
Crazy Train | Ozzy Osbourne
Breaking the Law | Judas Priest
Ace of Spades | Motörhead
Chop Suey! | System of a Down
Toxicity | System of a Down
In the End | Linkin Park
Numb | Linkin Park
Smells Like Teen Spirit | Nirvana
Come as You Are | Nirvana
Sweet Child o' Mine | Guns N' Roses
Welcome to the Jungle | Guns N' Roses
Livin' on a Prayer | Bon Jovi
It's My Life | Bon Jovi
The Final Countdown | Europe
Eye of the Tiger | Survivor
Rock and Roll All Nite | Kiss
I Was Made for Lovin' You | Kiss
Smoke on the Water | Deep Purple
Stairway to Heaven | Led Zeppelin
Another Brick in the Wall | Pink Floyd
Wish You Were Here | Pink Floyd
Wind of Change | Scorpions
Zombie | The Cranberries
Californication | Red Hot Chili Peppers
Boulevard of Broken Dreams | Green Day
Seven Nation Army | The White Stripes
Killing in the Name | Rage Against the Machine
Du hast | Rammstein`) },
};

export const CHALLENGES = [
  'Un amico canta l\'inizio del ritornello. Tu vai avanti.',
  'Un amico canta un verso a sua scelta. Tu canta quello dopo.',
  'Canta il ritornello dall\'inizio alla fine.',
  'Canta l\'inizio della prima strofa.',
  'Recita il ritornello senza cantarlo, come una poesia.',
  'Canta un pezzo a scelta per almeno dieci secondi, senza inventare parole.',
  'Canta il ritornello con la voce più metal che hai.',
];
