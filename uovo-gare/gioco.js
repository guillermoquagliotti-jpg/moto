/* Regole, contenuti e schermate del gioco. Il 3D sta in mondo.js. */
{
const RD=window.Date,Date={now:()=>(pausa||RD.now())-fermo};let pausa=0,fermo=0,attesa=false;
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),wait=ms=>new Promise(r=>setTimeout(r,ms)),rnd=n=>Math.floor(Math.random()*n);
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
/* pedine: a animale, c colore della base, h testa, f viso, n collo */
const TIN=[['Corallo','#ff6a5c'],['Giallo','#ffc928'],['Viola','#a583ff'],['Bianco','#ffffff'],['Celeste','#4fb8f0'],['Verde','#62c25a'],['Rosa','#ff8cc6'],['Arancio','#ff8f2e']];
const PETS=[['Oca','oca'],['Volpe','volpe'],['Panda','panda'],['Pinguino','pinguino'],['Coniglio','coniglio'],['Leone','leone'],['Gatto','gatto'],['Cane','cane'],['Maialino','maialino'],['Koala','koala'],['Tigre','tigre'],['Scimmia','scimmia'],['Elefante','elefante'],['Giraffa','giraffa'],['Rana','rana'],['Orso','orso'],['Mucca','mucca'],['Pulcino','pulcino']];
const PARTI={h:['In testa',['Niente','Berretto','Babbo Natale','Cilindro','Corona','Cowboy','Festa','Chef','Fiocco']],f:['Sul viso',['Niente','Tondi','Da sole','Cuori','Benda','Baffi']],n:['Al collo',['Niente','Sciarpa','Papillon','Cravatta','Fiori','Medaglia']]};
let LK=[{a:0,c:0,h:0,f:0,n:1},{a:1,c:4,h:5,f:0,n:0},{a:2,c:5,h:0,f:0,n:2},{a:3,c:1,h:3,f:0,n:0},{a:5,c:2,h:0,f:1,n:3},{a:4,c:6,h:8,f:0,n:0}],M3=null;const LK0=JSON.parse(JSON.stringify(LK));
const COL=[],AV=[],goose=i=>`<img class="av" src="${AV[i]}" alt="">`;
const art=(k,m=S.turn,o)=>`<div class="stg" style="--k:${T[k]?.[1]||'#ffd65c'}" data-k="${k}" data-m="${m}" ${o===undefined?'':`data-o="${o}"`}></div>`;
const K='stroke="#2a2140" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
const T={
mimo:['Mimo','#ff9d8f',`<g ${K}><path d="M14 42L20 60H42L48 42Z" fill="#fff"/><path d="M17 50H45M19 56H43" stroke-width="4"/><circle cx="31" cy="30" r="18" fill="#fff"/><path d="M10 18C10 4 48 0 52 14C50 20 18 22 10 18Z" fill="#2a2140"/><path d="M23 24V36M39 24V36" stroke-width="2.4"/></g><circle cx="23" cy="30" r="3.4" fill="#2a2140"/><circle cx="39" cy="30" r="3.4" fill="#2a2140"/><path d="M25 40C28 37 34 37 37 40C34 45 28 45 25 40Z" fill="#e0453a"/>`],
quiz:['Quiz','#ffd65c',`<g ${K}><path d="M6 46H54L58 58H2Z" fill="#6d5bd0"/><path d="M10 46C10 12 50 12 50 46Z" fill="#e0453a"/></g><path d="M17 38C18 28 23 24 29 23" fill="none" stroke="#ffb3a7" stroke-width="4" stroke-linecap="round"/><path d="M30 14V6M12 20L6 14M48 20L54 14" ${K}/>`],
tutti:['Telepatia','#8fdcae',`<g ${K}><path d="M4 8H36V32H20L11 41V32H4Z" fill="#fff"/><path d="M26 24H57V48H51V57L42 48H26Z" fill="#ffd23e"/></g><path d="M20 27C10 20 13 13 20 17C27 13 30 20 20 27ZM42 43C32 36 35 29 42 33C49 29 52 36 42 43Z" fill="#e0453a"/>`],
disegno:['Disegno','#8fd0f5',`<path d="M28 12C50 8 60 26 52 36C46 42 40 34 35 40C30 47 38 52 28 54C10 56 2 44 3 33C4 22 14 14 28 12Z" fill="#f2c88f" ${K}/><circle cx="15" cy="31" r="5" fill="#e0453a"/><circle cx="24" cy="21" r="5" fill="#ffd23e"/><circle cx="37" cy="20" r="5" fill="#1fa0ae"/><circle cx="17" cy="43" r="5" fill="#8a63e0"/><path d="M58 4L34 32L30 40L39 36L60 8Z" fill="#fff" ${K}/>`],
oca:['Oca','#fff3d6',`<svg x="1" y="-1" width="56" height="62" viewBox="-2 -16 124 142" style="color:#fff"><use href="#goose" x="-2" y="-16" width="124" height="142"/></svg>`],
vietate:['Vietate','#ff9fc7',`<path d="M4 8H56V42H32L20 55V42H4Z" fill="#fff" ${K}/><path d="M14 20H46M14 30H36" stroke="#b9b3c9" stroke-width="5" stroke-linecap="round"/><g transform="rotate(-38 32 26)"><rect x="2" y="20" width="60" height="12" rx="3" fill="#e0453a" ${K}/></g>`],
duello:['Duello','#ffa04d',`<g ${K}><g transform="rotate(42 30 32)"><path d="M26 40V4L30 -4L34 4V40Z" fill="url(#blade)"/><path d="M18 40H42" stroke-width="8"/><path d="M19 40H41" stroke="#ffd23e" stroke-width="4"/><path d="M30 44V56" stroke-width="8"/><path d="M30 45V55" stroke="#b5512e" stroke-width="4"/></g><g transform="rotate(-42 30 32)"><path d="M26 40V4L30 -4L34 4V40Z" fill="url(#blade)"/><path d="M18 40H42" stroke-width="8"/><path d="M19 40H41" stroke="#ffd23e" stroke-width="4"/><path d="M30 44V56" stroke-width="8"/><path d="M30 45V55" stroke="#b5512e" stroke-width="4"/></g></g>`],
gara:['Gara','#7cc4ff',`<g ${K}><path d="M10 4V57" stroke-width="5"/><path d="M12 6H54V36H12Z" fill="#fff"/></g><path d="M12 6H22.5V16H33V6H43.5V16H54V26H43.5V36H33V26H22.5V36H12V26H22.5V16H12Z" fill="#2a2140" fill-rule="evenodd"/>`],
bomba:['Bomba','#ff8a6b',`<path d="M40 16C44 6 52 6 55 11" fill="none" ${K}/><circle cx="26" cy="36" r="21" fill="#453a66" ${K}/><rect x="31" y="10" width="13" height="10" rx="2" transform="rotate(35 37 15)" fill="#6d5bd0" ${K}/><path d="M14 32C15 25 19 22 24 21" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M56 2L58 8L64 9L59 13L60 19L55 15L50 18L52 12L48 8L54 8Z" fill="#ffd23e" stroke="#e0453a" stroke-width="2"/>`],
famosi:['Famosi','#7fd8d0',`<g ${K}><path d="M30 2L38 20L58 22L43 35L48 55L30 44L12 55L17 35L2 22L22 20Z" fill="#ffd23e"/><path d="M14 26H46V31C46 37 34 37 32 30H28C26 37 14 37 14 31Z" fill="#2a2140"/></g>`],
canta:['Canta','#f7a8f0',`<g ${K}><path d="M24 30L6 52L11 57L33 39Z" fill="#6d5bd0"/><circle cx="37" cy="24" r="14" fill="#cfd6e6"/><path d="M27 15L47 33M36 10L50 23M24 24L38 38" stroke-width="2"/><path d="M6 20V6L18 3V16" fill="none"/></g><circle cx="3" cy="21" r="4.5" fill="#2a2140"/><circle cx="15" cy="17" r="4.5" fill="#2a2140"/>`],
emoji:['Emoji','#ffe36e',`<circle cx="30" cy="30" r="27" fill="#ffc928" ${K}/><path d="M15 24C17 19 23 19 25 24M35 24C37 19 43 19 45 24" fill="none" stroke="#2a2140" stroke-width="4" stroke-linecap="round"/><path d="M14 33H46C45 49 15 49 14 33Z" fill="#fff" ${K}/>`],
ordine:['In ordine','#b8dd6a',`<g ${K}><rect x="4" y="38" width="16" height="18" rx="3" fill="#e0453a"/><rect x="22" y="24" width="16" height="32" rx="3" fill="#ffd23e"/><rect x="40" y="8" width="16" height="48" rx="3" fill="#1fa0ae"/></g><path d="M8 24L26 8M26 8H16M26 8V17" fill="none" ${K}/>`],
abile:['Abilità','#8ea2ff',`<g ${K}><path d="M3 32H27L23 57H7Z" fill="#fff"/><path d="M33 32H57L53 57H37Z" fill="#fff"/><path d="M18 7H42L38 32H22Z" fill="#ffd23e"/><circle cx="49" cy="10" r="8.5" fill="#e0453a"/></g><path d="M6 40H24M36 40H54" stroke="#e0453a" stroke-width="4"/>`],
imprevisto:['Sorpresa','#c4aefc',`<g ${K}><path d="M8 28H52V57H8Z" fill="#1fa0ae"/><path d="M4 18H56V30H4Z" fill="#37c0cd"/><path d="M25 18H35V57H25Z" fill="#ffd23e"/><path d="M30 18C10 18 12 0 22 4C28 7 30 12 30 18C30 12 32 7 38 4C48 0 50 18 30 18Z" fill="#ff5f7e"/></g>`]};
const PATS=['mimo gara quiz bomba disegno oca famosi tutti imprevisto ordine vietate gara duello canta emoji','mimo gara abile quiz bomba disegno oca famosi tutti imprevisto abile ordine vietate gara duello canta emoji','mimo abile gara quiz abile bomba disegno oca abile famosi tutti imprevisto abile ordine vietate abile duello canta emoji'].map(x=>x.split(' '));
const PAT=()=>PATS[(gioca()?S.ab:CF.ab)||0],cas=i=>PAT()[(i-1)%PAT().length];

const W={
mimo:`Dormire|Nuotare|Guidare la macchina|Lavarsi i denti|Mangiare un gelato|Telefonare|Farsi la doccia|Suonare la chitarra|Suonare il pianoforte|Suonare la batteria|Giocare a basket|Giocare a calcio|Giocare a tennis|Giocare a golf|Boxe|Sciare|Andare in bicicletta|Andare in moto|Correre|Saltare la corda|Ballare|Cantare|Piangere|Ridere|Starnutire|Avere freddo|Avere caldo|Avere mal di pancia|Stirare|Cucinare|Tagliare la pizza|Bere il caffè|Bere con la cannuccia|Stappare una bottiglia|Fare una foto|Leggere un libro|Scrivere al computer|Truccarsi|Farsi la barba|Pettinarsi|Mettersi le scarpe|Mettersi i pantaloni|Allacciare la cintura|Dipingere|Pescare|Remare|Volare|Gatto|Cane|Scimmia|Elefante|Serpente|Coniglio|Gallina|Pinguino|Cavallo|Mucca|Granchio|Canguro|Leone|Rana|Zanzara|Farfalla|Giraffa|Coccodrillo|Squalo|Re|Ballerina|Soldato|Robot|Zombie|Fantasma|Vampiro|Babbo Natale|Neonato|Persona anziana|Cameriere|Dentista|Parrucchiere|Barista|Pizzaiolo|Pugile|Mago|Direttore d'orchestra|Vigile urbano|Portiere di calcio|Cowboy|Pirata|Supereroe|Orologio|Ombrello|Telefono|Ascensore|Aereo|Treno|Lavatrice|Bacio|Abbraccio|Selfie|Matrimonio|Yoga|Karate|Bowling|Scale|Pioggia|Sonno|Spaghetti|Banana|Hamburger|Sollevare pesi|Lanciare i dadi|Giocare a carte|Bussare alla porta|Aprire la porta con la chiave|Pagare con la carta|Mettersi il profumo|Lavare i piatti|Passare l'aspirapolvere`,
disegno:`Avere la testa tra le nuvole|Prendere due piccioni con una fava|Fare un buco nell'acqua|Cercare un ago in un pagliaio|Piovere sul bagnato|Mettere il carro davanti ai buoi|Avere le mani bucate|Essere al verde|Perdere la testa|Costare un occhio della testa|Avere un nodo alla gola|Mettere le corna|Chiudere un occhio|Rompere il ghiaccio|Vuotare il sacco|Dormire sugli allori|Avere il pollice verde|Lacrime di coccodrillo|Acqua in bocca|Gettare la spugna|Avere grilli per la testa|In bocca al lupo|Il lupo perde il pelo ma non il vizio|Can che abbaia non morde|Una rondine non fa primavera|Tutte le strade portano a Roma|Vedere le stelle|Fare il passo più lungo della gamba|Essere tra l'incudine e il martello|Tirare la cinghia|Gelosia|Nostalgia|Ritardo|Segreto|Fortuna|Libertà|Silenzio|Vertigini|Insonnia|Noia|Vendetta|Coincidenza|Eco|Déjà vu|Jet lag|Karma|Inflazione|Democrazia|Gravità|Riciclaggio|Dieta|Trasloco|Divorzio|Pensione|Smart working|Colloquio di lavoro|Riunione di condominio|Sciopero dei treni|Coda in autostrada|Esame di guida|Multa per divieto di sosta|Batteria scarica|Password dimenticata|Wi-Fi lento|Cintura di sicurezza|Effetto serra|Buco nero|Macchina del tempo|Dogana|Contrabbando|Ipnosi|Allergia al polline|Mal d'auto|Colpo di scena|Lista d'attesa|Saldi di fine stagione|Compagnia telefonica|Addio al nubilato|Cena aziendale|Vicino rumoroso|Codice a barre|Testamento|Caccia al ladro|Naufragio|Mercato nero|Occhiali appannati|Montagna di debiti|Primo appuntamento|Fuso orario|Dopo sbornia`,
famosi:`Leonardo da Vinci|Cristoforo Colombo|Giulio Cesare|Cleopatra|Napoleone|Dante Alighieri|Albert Einstein|Galileo Galilei|Mozart|Vincent van Gogh|Garibaldi|Marco Polo|Sherlock Holmes|Harry Potter|Pinocchio|Cenerentola|Biancaneve|Cappuccetto Rosso|Peter Pan|Dracula|Frankenstein|Robin Hood|Zorro|Tarzan|King Kong|Babbo Natale|La Befana|James Bond|Batman|Superman|Spider-Man|Topolino|Homer Simpson|Super Mario|Shrek|Darth Vader|Indiana Jones|Rocky Balboa|Fantozzi|Il commissario Montalbano|Don Camillo|Mary Poppins|Jack Sparrow|Terminator|E.T.|Barbie|Lara Croft|Asterix|Lupin III|Doraemon|Michael Jackson|Elvis Presley|Freddie Mercury|Madonna|Luciano Pavarotti|Lucio Battisti|Vasco Rossi|Laura Pausini|Tiziano Ferro|Marilyn Monroe|Charlie Chaplin|Sophia Loren|Roberto Benigni|Totò|Alberto Sordi|Diego Armando Maradona|Michael Jordan|LeBron James|Roberto Baggio|Francesco Totti|Valentino Rossi|Federica Pellegrini|Alberto Tomba|Usain Bolt|Muhammad Ali|Jannik Sinner|Steve Jobs|Gianni Versace|Antonino Cannavacciuolo|Piero Angela|Mike Bongiorno|Ulisse|Ercole|Zeus|Medusa|Romeo|Don Chisciotte|Il Gatto con gli stivali|Aladino|Il Grinch`,
canta:`Nel blu dipinto di blu (Volare)|Azzurro|Albachiara|L'italiano|Felicità|Bella ciao|'O sole mio|Con te partirò|La solitudine|50 Special|Certe notti|Gloria|Ti amo|Sarà perché ti amo|Il ballo del qua qua|Tanti auguri a te|Jingle Bells|Tu scendi dalle stelle|Fra Martino campanaro|Fratelli d'Italia|Un'estate al mare|Vamos a la playa|Maracaibo|Acqua azzurra, acqua chiara|La canzone del sole|Una musica può fare|Sapore di sale|Il cielo in una stanza|Marina|Tuca tuca|A far l'amore comincia tu|La macarena|Despacito|Waka Waka|We Will Rock You|We Are the Champions|Bohemian Rhapsody|Billie Jean|Thriller|Yellow Submarine|Let It Be|Hey Jude|Stayin' Alive|Dancing Queen|Mamma Mia|Y.M.C.A.|I Will Survive|Eye of the Tiger|The Final Countdown|Seven Nation Army|Smoke on the Water|Every Breath You Take|Wonderwall|Zombie|All I Want for Christmas Is You|Last Christmas|Happy|Shape of You|Marcia nuziale|La cucaracha|Zitti e buoni|Musica leggerissima|Sigla di Quark (Aria sulla quarta corda)|Il tema di Star Wars|Il tema de Lo squalo|Il tema della Pantera Rosa|Il tema di Mission: Impossible|Sigla della Champions League`,
bomba:`Marche di automobili|Gusti di gelato|Cose che si trovano in bagno|Animali con quattro zampe|Città italiane|Capitali europee|Sport con la palla|Formati di pasta|Cose rosse|Cose che si portano al mare|Mestieri|Strumenti musicali|Frutti|Verdure|Cantanti italiani|Squadre di calcio|Film famosi|Serie TV|Parti del corpo|Cose che volano|Cose che fanno rumore|Cocktail|Dolci|Ingredienti per la pizza|Cose da mettere in valigia|Marche di abbigliamento|Parole che iniziano con "tra"|Parole che finiscono in "zione"|Nomi di donna con la A|Nomi di uomo con la M|Cose che si comprano in farmacia|Cose che si trovano in garage|Personaggi dei cartoni|Fiumi, laghi e mari|Regioni italiane|Cose che si rompono facilmente|Cose che puzzano|Scuse per non uscire|Cose che si fanno a Capodanno|Cose che costano troppo`,
};
for(const k in W)W[k]=W[k].split('|');
W.abile="t|Canestro|Appoggiate un bicchiere a terra. Da tre passi bisogna centrarlo con la pallina: tre tentativi.|bp|0\nt|Canestro cieco|Qualcuno fa canestro con le braccia, a tre passi. Girati di spalle, bisogna centrarlo senza guardare: tre tentativi.|p|0\nt|Su e giù|Piramide di 6 bicchieri, poi di nuovo tutti in una pila sola. Tutto in 20 secondi.|b|20\nt|Mano sbagliata|Piramide di 6 bicchieri usando soltanto la mano meno abile. 25 secondi.|b|25\nt|Moneta al volo|Braccio piegato, moneta appoggiata sul gomito: si abbassa il braccio di scatto e si prende la moneta con la stessa mano. Tre tentativi.|m|0\nt|In piedi!|Una moneta deve restare dritta sul bordo, senza appoggi. 20 secondi.|m|20\nt|Trottola|Fate girare una moneta sul tavolo: deve girare per almeno 6 secondi. Due tentativi.|m|6\nt|Sull'orlo|Fate scivolare una moneta sul tavolo: deve fermarsi a meno di un dito dal bordo opposto, senza cadere. Tre tentativi.|m|0\nt|Fenicottero|In equilibrio su una gamba sola, occhi chiusi, per 20 secondi. Chi appoggia il piede o apre gli occhi è fuori.||20\nt|Giro di bottiglia|Bottiglia di plastica chiusa, piena per un terzo: va lanciata con un giro in aria e deve atterrare in piedi. Cinque tentativi.|o|0\nt|Penna acrobata|Lanciate la penna in aria, battete le mani due volte e riprendetela. Tre prese di fila.|e|20\nt|Portamento|Libro sulla testa, senza mani: dieci passi, mezzo giro e ritorno.|x|0\nt|Colazione in viaggio|Cucchiaio tenuto in bocca, pallina nel cucchiaio, mani dietro la schiena: dieci passi senza farla cadere.|kp|0\nt|Naso d'acciaio|Un cucchiaino appeso alla punta del naso, senza mani, per 5 secondi. Avete 30 secondi per riuscirci.|k|30\nt|Colpo secco|Carta sopra il bicchiere, moneta sopra la carta. Fate volare via la carta con un colpo: la moneta deve cadere nel bicchiere. Tre tentativi.|bcm|0\nt|Castello|Un castello di carte di due piani, in 45 secondi.|c|45\nt|Al buio|A occhi chiusi, disegnate una casa con porta, due finestre e camino. Gli altri decidono se si riconosce.|fe|30\nt|Dita ribelli|Una mano fa il segno della vittoria, l'altra il segno OK. Scambiateli dieci volte senza sbagliare.||20\nt|Tigre contro tigre|Ripetete per tre volte, senza sbagliare: «Tigre contro tigre». Avete 6 secondi.||6\nt|Senza mani|Seduti a terra a gambe incrociate: bisogna alzarsi in piedi senza appoggiare le mani. Due tentativi.||0\nt|Colpo di tappo|Un foglio piegato in quattro dall'altra parte del tavolo. Con uno schiocco delle dita, il tappo deve fermarsi sopra il foglio. Tre tentativi.|tf|0\nt|Pila di tappi|Una torre di 6 tappi con una mano sola, in 20 secondi.|t|20\nt|Rovescio|Dite i mesi dell'anno al contrario, da dicembre a gennaio, senza errori. 15 secondi.||15\nt|Lancio nel mazzo|Tre passi da un libro aperto a terra: su cinque carte lanciate, almeno una deve fermarsi sul libro.|cx|0\nc|Schiena contro schiena|Seduti a terra, schiena contro schiena, braccia intrecciate: alzatevi insieme senza usare le mani.||20\nc|Un passo in più|Lanciatevi la pallina. Dopo ogni presa, un passo indietro tutti e due. Servono sei prese di fila.|p|0\nc|Ricevitore|Uno lancia da tre passi, l'altro prende la pallina al volo con il bicchiere. Tre prese su cinque.|bp|0\nc|Guida cieca|Uno è bendato e l'altro lo guida solo a voce: deve toccare un oggetto scelto dagli altri, dall'altra parte della stanza. Prima liberate il passaggio.|s|45\nc|Testa a testa|Reggete un foglio tra le due fronti, senza mani, e fate un giro completo su voi stessi. Il foglio non deve cadere.|f|0\nc|Due mani in due|Una mano a testa, l'altra dietro la schiena: costruite insieme una piramide di 6 bicchieri in 30 secondi.|b|30\nc|Ponte di penne|Due penne, ognuna retta solo dalle punte degli indici, uno per lato. Accovacciatevi e rialzatevi senza farle cadere.|e|0\nc|La somma fa sette|Mani dietro la schiena. Al tre mostrate le dita di una mano: insieme devono fare 7. Cinque tentativi, senza accordarsi.||0\nc|Una penna in due|Tenete la stessa penna in due e, senza parlare, scrivete CIAO. Si deve leggere bene.|fe|30\ns|Pollici in guerra|Mani agganciate, vince chi blocca il pollice dell'altro per tre secondi.||0\ns|Prendi il bicchiere|Un bicchiere in mezzo a voi. Gli altri chiamano «testa», «spalle», «ginocchia» e voi vi toccate. Quando dicono «bicchiere», vince chi lo afferra. Al meglio di tre.|b|0\ns|Soffio|Uno per lato del tavolo, pallina al centro. Solo soffiando, bisogna farla cadere dal lato dell'altro.|p|0\ns|Zecca di Stato|Chi costruisce la torre di monete più alta in 30 secondi? Vale quella ancora in piedi alla fine.|m|30\ns|Palmo contro palmo|In piedi, faccia a faccia, a un braccio di distanza. Potete toccarvi solo i palmi, piano: chi muove un piede perde. Al meglio di tre.||0\ns|Lancio della carta|Un tiro a testa: vince chi fa volare la carta più lontano.|c|0\ns|Cinque monete|Bicchiere a due passi, cinque monete a testa: chi ne mette dentro di più? In caso di parità, tiri a oltranza.|bm|0\ns|Ruba la coda|Un foglio infilato nella tasca di dietro o nella cintura: vince chi sfila per primo quello dell'altro. Senza spinte.|f|0\ns|Equilibristi|Una carta appoggiata sul dorso della mano, braccio teso. Con l'altra mano provate a far cadere la carta dell'altro.|c|0\nm|Prove di volo|Avete 60 secondi per costruire un aereo di carta. Poi un lancio a testa: vince chi va più lontano.|f|60\nm|La striscia infinita|Strappate un foglio per ricavarne la striscia più lunga possibile, tutta intera. Se si rompe, conta il pezzo più lungo.|f|45\nm|Fenicotteri in fila|Tutti su una gamba sola, a occhi chiusi. Vince l'ultimo che resta su.||0\nm|Sedia invisibile|Schiena al muro, ginocchia piegate come su una sedia. Vince chi resiste di più.||0\nm|Plank|In appoggio sui gomiti, corpo dritto. Vince chi resiste di più.||0\nm|Caccia lampo|Il primo che riporta qui tre cose: una rossa, una morbida e una che comincia per S. Camminando, non correndo.||0\nm|Bocce di monete|Una moneta a testa, lanciata verso il muro: vince quella che si ferma più vicino.|m|0\nm|Capolavoro in testa|Foglio appoggiato sulla testa: disegnate un'oca senza guardare. Alla fine votate la più bella, ma non la propria.|fe|30\nm|Palleggi di carta|Tenete in aria la pallina colpendola col palmo, uno alla volta. Vince chi fa più tocchi.|p|0\nm|Torre libera|La torre più alta con quello che c'è sul tavolo, niente vetro. Un pezzo di tavolo a testa.||60".split('\n').map(x=>x.split('|'));
W.vietate=`Ansia:paura,agitazione,stress,nervoso,preoccupato|Abitudine:sempre,routine,fare,giorno,vizio|Coraggio:paura,eroe,forza,leone,osare|Invidia:gelosia,verde,altri,avere,vizio|Compromesso:accordo,mezzo,litigare,trattare,due|Pettegolezzo:parlare,dire,segreto,gossip,persone|Imbarazzo:rosso,vergogna,figuraccia,disagio,timido|Scusa:perdono,dispiace,errore,ritardo,colpa|Puntualità:orario,ritardo,orologio,tempo,arrivare|Sospetto:dubbio,colpevole,indizio,polizia,fiducia|Pigrizia:divano,voglia,fare,dormire,bradipo|Ironia:ridere,battuta,scherzo,contrario,sarcasmo|Nostalgia:passato,ricordo,mancare,triste,casa|Sconto:prezzo,saldi,meno,percentuale,negozio|Mutuo:casa,banca,soldi,rata,prestito|Eredità:morto,soldi,parenti,testamento,lasciare|Garanzia:prodotto,anni,rotto,riparare,scontrino|Fattura:pagare,IVA,cliente,documento,lavoro|Colloquio:lavoro,assumere,domande,curriculum,azienda|Riunione:lavoro,ufficio,parlare,tavolo,colleghi|Stagista:lavoro,giovane,imparare,azienda,gratis|Trasloco:casa,scatoloni,cambiare,camion,mobili|Caparra:soldi,anticipo,affitto,casa,prenotare|Sala d'attesa:medico,aspettare,sedie,riviste,turno|Ricetta:cucina,ingredienti,medico,piatto,farmacia|Digestivo:amaro,cena,mangiare,bere,stomaco|Aperitivo:spritz,cena,bere,stuzzichini,bar|Lievito:pane,pizza,crescere,impasto,farina|Al dente:pasta,cottura,scolare,duro,acqua|Avanzi:frigo,cibo,mangiare,ieri,resto|Tupperware:contenitore,plastica,cibo,frigo,coperchio|Carta da parati:muro,casa,disegni,colla,stanza|Zanzariera:finestra,insetti,estate,rete,pungere|Termosifone:caldo,casa,inverno,riscaldamento,muro|Tapparella:finestra,buio,luce,abbassare,sole|Citofono:suonare,porta,casa,palazzo,rispondere|Pianerottolo:scale,porta,palazzo,vicini,piano|Amministratore:condominio,riunione,palazzo,spese,capo|Rotonda:strada,auto,girare,incrocio,precedenza|Retromarcia:indietro,auto,cambio,parcheggio,guidare|Frizione:auto,pedale,cambio,freno,marcia|Telepass:autostrada,casello,pagare,fila,auto|Autogrill:autostrada,panino,sosta,benzina,viaggio|Bagaglio a mano:aereo,valigia,piccolo,cabina,volo|Scalo:aereo,viaggio,volo,fermata,aeroporto|Souvenir:ricordo,viaggio,calamita,regalo,comprare|Fuso orario:ora,mondo,jet lag,orologio,viaggio|Bassa marea:mare,acqua,luna,alta,spiaggia|Valanga:neve,montagna,scendere,sci,pericolo|Eclissi:sole,luna,buio,cielo,coprire|Ombra:sole,luce,scuro,corpo,seguire|Eco:voce,montagna,ripetere,suono,urlare|Scintilla:fuoco,elettrico,amore,accendere,luce|Ruggine:ferro,metallo,vecchio,acqua,arancione|Calamita:frigo,attrarre,ferro,metallo,magnete|Labirinto:uscita,perdersi,strada,Minotauro,muri|Trailer:film,cinema,anteprima,video,vedere|Sottotitoli:film,leggere,lingua,scritte,schermo|Spoiler:film,finale,serie,rivelare,sapere|Colonna sonora:film,musica,canzoni,cinema,sottofondo|Comparsa:film,attore,recitare,sfondo,ruolo|Replica:copia,televisione,ripetere,spettacolo,ancora|Algoritmo:computer,social,matematica,calcolo,video|Screenshot:telefono,schermo,foto,salvare,immagine|Notifica:telefono,messaggio,avviso,suono,app|Influencer:social,Instagram,seguaci,famoso,pubblicità|Allenatore:squadra,sport,giocatori,panchina,calcio|Fuorigioco:calcio,arbitro,attaccante,gol,linea|Supplementari:partita,tempo,pareggio,minuti,calcio|Riserva:panchina,giocatore,benzina,squadra,sostituto|Tifoso:squadra,stadio,calcio,urlare,sciarpa|Alibi:polizia,colpevole,delitto,scusa,innocente|Testimone:matrimonio,tribunale,vedere,processo,amico|Ricatto:soldi,minaccia,segreto,foto,pagare|Superstizione:sfortuna,gatto,credere,fortuna,specchio|Destino:futuro,scritto,fato,caso,cambiare|Coincidenza:caso,treno,uguale,succedere,insieme|Anniversario:anno,matrimonio,festa,data,coppia|Luna di miele:matrimonio,viaggio,sposi,coppia,vacanza|Single:solo,coppia,fidanzato,sposato,libero|Terzo incomodo:coppia,tre,solo,candela,uscire`.split('|').map(s=>{const[a,b]=s.split(':');return[a,b.split(',')]});
W.quiz=`Quanti cuori ha un polpo?|3|1|2|8
Qual è la capitale dell'Australia?|Canberra|Sydney|Melbourne|Perth
Su quale pianeta un giorno dura più di un anno?|Venere|Mercurio|Marte|Nettuno
In che anno cadde il Muro di Berlino?|1989|1987|1991|1985
Quanti tasti ha un pianoforte standard?|88|76|92|100
Contando i territori d'oltremare, quale Paese ha più fusi orari?|Francia|Russia|Stati Uniti|Cina
Quale elemento chimico ha simbolo W?|Tungsteno|Vanadio|Zinco|Uranio
Quale fiume attraversa Budapest?|Danubio|Reno|Elba|Vistola
Quale animale fa la cacca a cubetti?|Vombato|Koala|Canguro|Tapiro
Dopo il Vaticano, qual è lo Stato più piccolo del mondo?|Monaco|San Marino|Malta|Liechtenstein
Quante regioni italiane hanno lo statuto speciale?|5|3|4|7
Qual è la regione italiana più estesa?|Sicilia|Piemonte|Sardegna|Lombardia
Qual è la lingua ufficiale del Suriname, in Sudamerica?|Olandese|Spagnolo|Portoghese|Francese
Di che colore è la scatola nera degli aerei?|Arancione|Nera|Gialla|Bianca
Qual è il lago più profondo del mondo?|Bajkal|Tanganica|Superiore|Titicaca
Quanti minuti regolamentari dura una partita NBA?|48|40|60|44
Qual è il gas più abbondante nell'aria?|Azoto|Ossigeno|Anidride carbonica|Argon
Chi fu il secondo uomo a camminare sulla Luna?|Buzz Aldrin|Michael Collins|Jurij Gagarin|Alan Shepard
In quale città si trova il museo del Prado?|Madrid|Barcellona|Lisbona|Siviglia
Quale uccello sa volare all'indietro?|Colibrì|Falco|Rondine|Gufo
Qual è la moneta della Polonia?|Złoty|Euro|Corona|Fiorino
Di che colore è la pelle dell'orso polare, sotto il pelo?|Nera|Bianca|Rosa|Grigia
Qual è la capitale della Turchia?|Ankara|Istanbul|Smirne|Antalya
Qual è la capitale del Canada?|Ottawa|Toronto|Montréal|Vancouver
In che anno l'Italia vinse il Mondiale di calcio in Spagna?|1982|1978|1990|1986
Di che colore è il sangue del polpo?|Blu|Rosso|Verde|Giallo
Quale museo ospita la Mole Antonelliana?|Museo del Cinema|Museo Egizio|Museo dell'Automobile|Museo del Risorgimento
Chi ha composto Le quattro stagioni?|Vivaldi|Verdi|Rossini|Paganini
Quanto impiega la luce del Sole ad arrivare sulla Terra?|Circa 8 minuti|Circa 8 secondi|Circa 1 ora|Circa 1 giorno
A quale famiglia appartiene Giulietta, in Shakespeare?|Capuleti|Montecchi|Visconti|Scaligeri
Con quale formaggio si fa la cacio e pepe tradizionale?|Pecorino romano|Parmigiano|Grana|Provolone
Quanti lati ha un dodecagono?|12|10|20|22
In quale Paese si trova Machu Picchu?|Perù|Bolivia|Messico|Cile
Qual è l'osso più lungo del corpo umano?|Femore|Tibia|Omero|Perone
Chi ha scritto Il nome della rosa?|Umberto Eco|Italo Calvino|Alberto Moravia|Primo Levi
Quante corde ha un violino?|4|5|6|3
Qual è la montagna più alta d'Africa?|Kilimangiaro|Monte Kenya|Atlante|Ruwenzori
Che cosa misura l'ohm?|Resistenza elettrica|Potenza|Pressione|Frequenza
Quale stretto separa la Spagna dal Marocco?|Gibilterra|Bosforo|Dardanelli|Messina
Quale legume è la base dell'hummus?|Ceci|Lenticchie|Fagioli|Fave
Quale mammifero sa davvero volare?|Pipistrello|Scoiattolo volante|Lemure|Petauro
Quanti sono i segni zodiacali?|12|10|13|14
Quale città ha ospitato le Olimpiadi estive del 2024?|Parigi|Tokyo|Los Angeles|Londra
Chi ha dipinto L'urlo?|Edvard Munch|Gustav Klimt|Salvador Dalí|Paul Klee
Qual è la capitale della Nuova Zelanda?|Wellington|Auckland|Christchurch|Hamilton
Qual è la capitale del Brasile?|Brasilia|Rio de Janeiro|San Paolo|Salvador
Quale oceano è il più grande?|Pacifico|Atlantico|Indiano|Artico
Quale vitamina produce la pelle con il sole?|D|C|A|B12
Quante corde ha una chitarra classica?|6|5|7|8
Chi ha scritto I promessi sposi?|Alessandro Manzoni|Giovanni Verga|Ugo Foscolo|Luigi Pirandello
In quale città è ambientato Romeo e Giulietta?|Verona|Venezia|Padova|Mantova
Qual è il metallo liquido a temperatura ambiente?|Mercurio|Piombo|Stagno|Zinco
Quale Paese ha la forma di uno stivale?|Italia|Grecia|Croazia|Portogallo
Quale organo produce l'insulina?|Pancreas|Fegato|Milza|Rene
Quanti gradi ha un angolo retto?|90|45|180|60
Qual è il formaggio del tiramisù?|Mascarpone|Ricotta|Robiola|Stracchino
Da quale Paese viene la paella?|Spagna|Portogallo|Messico|Argentina
Quale cereale serve per il sushi?|Riso|Orzo|Miglio|Farro
Qual è l'ingrediente principale del guacamole?|Avocado|Lime|Peperone|Cetriolo
Di quale regione è tipica la 'nduja?|Calabria|Puglia|Sicilia|Basilicata
Di quale regione è tipico il pesto con basilico e pinoli?|Liguria|Toscana|Sicilia|Marche
Quanti set servono per vincere una partita maschile dello Slam?|3|2|4|5
Quanto vale un tiro da oltre l'arco nel basket?|3 punti|2 punti|4 punti|1 punto
Quanti giocatori ha in campo una squadra di rugby a 15?|15|13|11|14
In quale sport si usa il termine birdie?|Golf|Tennis|Badminton|Cricket
Quale nazione ha vinto più Mondiali di calcio maschili fino al 2022?|Brasile|Germania|Italia|Argentina
Di che colore è la maglia del leader al Giro d'Italia?|Rosa|Gialla|Verde|Rossa
In quale città si corre il Gran Premio d'Italia di Formula 1?|Monza|Imola|Mugello|Maranello
Chi canta Albachiara?|Vasco Rossi|Ligabue|Zucchero|Antonello Venditti
Quale gruppo ha inciso Yellow Submarine?|The Beatles|The Rolling Stones|Queen|Pink Floyd
Di quale Paese erano gli ABBA?|Svezia|Danimarca|Norvegia|Finlandia
Chi ha diretto Pulp Fiction?|Quentin Tarantino|Martin Scorsese|Steven Spielberg|Francis Ford Coppola
Chi interpreta Jack in Titanic?|Leonardo DiCaprio|Brad Pitt|Johnny Depp|Matt Damon
Qual è il mestiere di Super Mario?|Idraulico|Falegname|Muratore|Cuoco
Come si chiama il cane di Topolino?|Pluto|Pippo|Rex|Milou
Quale casa di Hogwarts è quella di Harry Potter?|Grifondoro|Serpeverde|Tassorosso|Corvonero
Chi uccise la Medusa?|Perseo|Teseo|Ercole|Achille
Chi volò troppo vicino al Sole?|Icaro|Dedalo|Orfeo|Fetonte
Quale imperatore fece costruire un vallo in Britannia?|Adriano|Nerone|Augusto|Cesare
In quale anno l'Italia divenne una Repubblica?|1946|1948|1945|1861
In quale anno arrivarono le monete e banconote in euro?|2002|1999|2001|2004
Qual è il deserto caldo più grande del mondo?|Sahara|Gobi|Kalahari|Atacama
Quale isola è divisa tra Haiti e Repubblica Dominicana?|Hispaniola|Cuba|Giamaica|Porto Rico
Quale fiume passa per Il Cairo?|Nilo|Tigri|Giordano|Niger
Quanti cromosomi ha di solito una cellula umana?|46|23|48|44
Quale animale dorme anche in piedi?|Cavallo|Cane|Lontra|Maiale
Quale animale è simbolo del WWF?|Panda gigante|Koala|Tigre|Orso polare
Che cosa misura la scala Richter?|Terremoti|Vento|Temperatura|Rumore
Quanti byte ci sono, circa, in un megabyte?|Un milione|Mille|Un miliardo|Centomila
Quanti chicchi d'uva si mangiano in Spagna a mezzanotte di Capodanno?|12|7|24|10
Di quale città è tipico il pandoro?|Verona|Milano|Torino|Bologna
Con quale vitigno si fa il Barolo?|Nebbiolo|Barbera|Dolcetto|Sangiovese
Quale frutta secca va nel pesto alla genovese?|Pinoli|Mandorle|Nocciole|Pistacchi
Chi ha composto le musiche di Per un pugno di dollari?|Ennio Morricone|Nino Rota|Nicola Piovani|Piero Piccioni
Chi era Farrokh Bulsara?|Freddie Mercury|Elton John|Cat Stevens|George Michael
Quale cocktail si fa con rum bianco, lime, menta e soda?|Mojito|Daiquiri|Caipirinha|Margarita
Da quale pianta si ricava la tequila?|Agave|Canna da zucchero|Mais|Aloe
Qual è la spezia più cara al mondo?|Zafferano|Vaniglia|Cardamomo|Cannella
Nel libro di Collodi, chi inghiotte Geppetto?|Un pesce-cane|Una balena|Un'orca|Un capodoglio
Quale dei sette nani Disney non ha la barba?|Cucciolo|Pisolo|Mammolo|Eolo
Su quale isola morì Napoleone?|Sant'Elena|Elba|Corsica|Malta`.split('\n').map(s=>s.split('|'));
W.formato=['c','l','s','c','l','s'];
W.emoji=`🦁👑|Il re leone|Film
🚢🧊💔|Titanic|Film
🐠🔍|Alla ricerca di Nemo|Film
👻🚫🔫|Ghostbusters|Film
🦈🏖️😱|Lo squalo|Film
🧙‍♂️💍🌋|Il Signore degli Anelli|Film
👽🚲🌕|E.T.|Film
🦖🏝️🚁|Jurassic Park|Film
👩‍🦰🛵🏛️|Vacanze romane|Film
🏠👦🎄|Mamma, ho perso l'aereo|Film
🐀👨‍🍳🇫🇷|Ratatouille|Film
🎈🏠👴|Up|Film
🥊🇺🇸🏆|Rocky|Film
🤵🔫🍸|James Bond|Film
👠👿👜|Il diavolo veste Prada|Film
🤡🃏|Joker|Film
🏴‍☠️🌊⚓|Pirati dei Caraibi|Film
🐼🥋|Kung Fu Panda|Film
🍎👸7️⃣|Biancaneve|Fiaba
🐺👧🧺|Cappuccetto Rosso|Fiaba
👠🎃🕛|Cenerentola|Fiaba
🤥👃🐋|Pinocchio|Fiaba
🐷🐷🐷🐺|I tre porcellini|Fiaba
🦢🐥😢|Il brutto anatroccolo|Fiaba
🐸💋🤴|Il principe ranocchio|Fiaba
🍝🥚🥓|Carbonara|Piatto
🍚🌼🟡|Risotto alla milanese|Piatto
☕🍰🧀|Tiramisù|Piatto
🍆🧀🍅|Parmigiana|Piatto
🍝🌿🥜|Pasta al pesto|Piatto
🐺👄🍀|In bocca al lupo|Modo di dire
🐦🐦🫘|Prendere due piccioni con una fava|Modo di dire
👁️💰|Costare un occhio della testa|Modo di dire
💧👄🤫|Acqua in bocca|Modo di dire
🐊😢|Lacrime di coccodrillo|Modo di dire
🧊🔨|Rompere il ghiaccio|Modo di dire
😴🎣❌🐟|Chi dorme non piglia pesci|Proverbio
🍎📅👨‍⚕️❌|Una mela al giorno toglie il medico di torno|Proverbio
🛣️🛣️🛣️➡️🏛️|Tutte le strade portano a Roma|Proverbio
🐕🗣️❌🦷|Can che abbaia non morde|Proverbio
🌅🌅👄🥇|Il mattino ha l'oro in bocca|Proverbio
🐱🏃🐭💃|Quando il gatto non c'è i topi ballano|Proverbio
🌹❌🌵|Non c'è rosa senza spine|Proverbio
🗼📐🇮🇹|Pisa|Città
🚣🎭🌉|Venezia|Città
🏛️⚔️🐺|Roma|Città
🌋🍕⚽|Napoli|Città
🍫🚗🐂|Torino|Città
👩‍❤️‍👨🏟️🎶|Verona|Città`.split('\n').map(x=>x.split('|'));
W.ordine=`Dall'invenzione più antica|Stampa a caratteri mobili|Macchina a vapore di Watt|Telefono|Televisione
Dall'evento più antico|Scoperta dell'America|Rivoluzione francese|Unità d'Italia|Prima guerra mondiale
Dall'evento più antico|Uomo sulla Luna|Caduta del Muro di Berlino|Euro in tasca|Primo iPhone
Dal più vicino al Sole|Mercurio|Venere|Terra|Marte
Dal più vicino al Sole|Giove|Saturno|Urano|Nettuno
Dalla città più popolosa|Roma|Milano|Napoli|Torino
Dalla montagna più alta|Everest|K2|Monte Bianco|Etna
Dal fiume più lungo|Po|Adige|Tevere|Arno
Da nord a sud|Bolzano|Bologna|Roma|Palermo
Da nord a sud|Trieste|Genova|Perugia|Bari
Da nord a sud|Oslo|Londra|Madrid|Il Cairo
Dal Paese più esteso|Russia|Canada|Brasile|India
Dall'animale più pesante|Balenottera azzurra|Elefante africano|Cavallo|Lupo
Dal più veloce nella corsa|Ghepardo|Cavallo|Usain Bolt|Tartaruga
Dalla gravidanza più lunga|Elefante|Essere umano|Cane|Topo
Dal periodo più breve|Lustro|Decennio|Secolo|Millennio
Dal film più vecchio|Via col vento|La dolce vita|Titanic|Avatar
Dal social più vecchio|Facebook|WhatsApp|Instagram|TikTok
Dalla console più vecchia|Game Boy|PlayStation|Wii|Nintendo Switch
Dalla regione più estesa|Sicilia|Piemonte|Sardegna|Lombardia
Dal lago più grande|Garda|Maggiore|Como|Trasimeno
Da chi è nato prima|Giulio Cesare|Dante|Leonardo da Vinci|Garibaldi
Da chi è nato prima|Giotto|Michelangelo|Caravaggio|Modigliani
Dal meno alcolico|Birra|Vino|Limoncello|Grappa
Dal punto più debole nel poker|Coppia|Tris|Colore|Poker
Dallo strumento più piccolo|Violino|Viola|Violoncello|Contrabbasso
Da chi ha meno giocatori in campo|Basket|Pallavolo|Calcio|Rugby a 15
Dalla pasta più sottile|Capelli d'angelo|Spaghetti|Bucatini|Paccheri
Dalla gara più corta|100 metri|1500 metri|Mezza maratona|Maratona
Dal più freddo|Azoto liquido|Ghiaccio|Corpo umano|Acqua bollente`.split('\n').map(x=>x.split('|'));
W.lampo=`La Danimarca comprende la Groenlandia nel suo Regno|V
Il Giappone ha più di mille isole|V
Il Mar Morto è il punto più profondo degli oceani|F|È un lago salato
Un ragno è un insetto|F|È un aracnide
Le lumache hanno i denti|V
Lo squalo è un mammifero|F|È un pesce
Il delfino è un mammifero|V
La Torre di Pisa pendeva già durante la costruzione|V
Leonardo dipinse la Cappella Sistina|F|La volta è di Michelangelo
La Gioconda si trova agli Uffizi|F|È al Louvre
Il basket è nato negli Stati Uniti|V
Una maratona è lunga 40 km esatti|F|42,195 km
Il cioccolato bianco contiene polvere di cacao|F|Solo burro di cacao
Il peperoncino è piccante per la capsaicina|V
L'acqua bolle a meno di 100 gradi in alta montagna|V
Il suono viaggia più veloce della luce|F|È il contrario
Il diamante è fatto di carbonio|V
La Luna brilla di luce propria|F|Riflette quella del Sole
Marte è chiamato il pianeta rosso|V
Il Portogallo confina con la Francia|F|Solo con la Spagna
La Svizzera fa parte dell'Unione Europea|F
San Marino è una repubblica|V
Il monopattino elettrico è stato inventato nell'Ottocento|F|I primi sono del Novecento
Verdi ha composto l'Aida|V
I Queen sono un gruppo americano|F|Sono britannici
Le banane, per la botanica, sono bacche|V
Le fragole, per la botanica, sono bacche|F|Sono falsi frutti
I pipistrelli sono ciechi|F|Ci vedono
La Muraglia cinese si vede a occhio nudo dalla Luna|F|È troppo stretta
Il miele ben conservato può durare secoli|V
I pinguini vivono anche al Polo Nord|F|Solo nell'emisfero sud, o quasi
Gli squali esistono da prima degli alberi|V
Cleopatra visse più vicina allo sbarco sulla Luna che alla Grande Piramide|V
Il pomodoro è originario dell'Italia|F|Viene dalle Americhe
L'ananas cresce sugli alberi|F|Cresce da una pianta bassa
D'estate la Torre Eiffel si allunga di qualche centimetro|V
I gatti sentono bene il sapore dolce|F|Non hanno il recettore giusto
I fulmini non cadono mai due volte nello stesso punto|F|Succede spesso
Usiamo solo il 10% del cervello|F|Lo usiamo tutto
Il Vaticano ha una sua squadra di calcio|V
Istanbul si trova su due continenti|V
La Russia confina con la Norvegia|V
I gemelli identici hanno le stesse impronte digitali|F|Sono diverse
Napoleone era alto meno di un metro e mezzo|F|Era alto quasi 1,70
Einstein fu bocciato in matematica|F|Era bravissimo
Venere ruota al contrario rispetto alla Terra|V
Il colore rosso fa infuriare i tori|F|Reagiscono al movimento
Le ostriche possono cambiare sesso|V
Il Monte Bianco è più alto del Cervino|V
La Sardegna è più grande della Sicilia|F|È il contrario
Roma è più a nord di New York|V
Torino è più a nord di Venezia|F|Venezia è un po' più a nord
I cammelli tengono l'acqua nelle gobbe|F|Contengono grasso
L'arachide è un legume|V
Il Canada ha la costa più lunga del mondo|V
L'Australia è più larga del diametro della Luna|V`.split('\n').map(x=>x.split('|'));
W.stima=`Quanti gradini ha, circa, la Scalinata di Trinità dei Monti?|136|gradini
In che anno nacque Leonardo da Vinci?|1452|
In che anno uscì il film Titanic?|1997|
In che anno fu fondata Google?|1998|
Quanti km ci sono in una maratona, arrotondando?|42|km
Quante carte ha un mazzo francese, senza jolly?|52|carte
Quanti pezzi ci sono all'inizio su una scacchiera?|32|pezzi
Quanti minuti ci sono in un giorno?|1440|minuti
Quanto è alto il Colosseo, circa?|48|metri
Quanti Stati formano gli USA?|50|Stati
Quante province aveva l'Italia nel 1861, circa?|59|province
In che anno fu inaugurata la Torre Eiffel?|1889|
In che anno nacque la Ferrari come costruttore?|1947|
Quanti secondi ci sono in un'ora?|3600|secondi
A quanti km/h viaggia il suono nell'aria, circa?|1235|km/h
Quanto è alta la Torre Eiffel, antenne comprese?|330|metri
Quante ossa ha un adulto?|206|ossa
Quanto è alto il Monte Bianco, circa?|4806|metri
In che anno Bell brevettò il telefono?|1876|
Quanto è lunga l'autostrada A1 Milano-Napoli, circa?|760|km
Quanto è alta la Mole Antonelliana, circa?|167|metri
Quanti comuni ci sono in Italia, circa?|7900|comuni
Quanti Paesi fanno parte dell'ONU?|193|Paesi
Quanto è lungo il Po?|652|km
Quanto dista in media la Luna dalla Terra?|384400|km
In che anno affondò il Titanic?|1912|
Quanto è alto l'Everest?|8849|metri
Quanto è alto il Burj Khalifa di Dubai?|828|metri
In che anno si tenne il primo Festival di Sanremo?|1951|
In che anno uscì il primo iPhone?|2007|
Quanti elementi ha la tavola periodica?|118|elementi
Quanti giorni terrestri dura un anno su Mercurio?|88|giorni
Quanti canti ha la Divina Commedia?|100|canti
Quanto è alta la Statua della Libertà, basamento compreso?|93|metri
Quanti mesi dura la gravidanza dell'elefante, circa?|22|mesi
Quanto è profonda la Fossa delle Marianne, circa?|10935|metri`.split('\n').map(x=>x.split('|'));
W.tutti=`Una marca di automobili|Una squadra di calcio|Un film di Natale|Un nome da cane|Un cocktail|Qualcosa che si dice quando si sbatte il mignolo|Una cosa che non si presta|Il primo tra noi che arriva tardi|Una cosa da comprare se si vince alla lotteria|Una paura comune|Un piatto che cucina la nonna|Una parola inglese che usano tutti|Un gioco da tavolo|Una cosa che sta nel cassetto disordinato|Una stagione|Un formato di pasta|Una capitale europea|Un attore famoso|Una bugia che dicono tutti|Un animale pericoloso|Una cosa che si fa in macchina da soli|Una serie TV|Un vizio|Una cosa morbida|Chi di noi vincerebbe un reality|Un dolce|Un oggetto che comincia con la P|Un gusto di gelato|Una città italiana|Un animale della fattoria|Un condimento per la pasta|Una cosa che si porta in spiaggia|Un regalo che nessuno vuole|Una scusa per arrivare in ritardo|Un colore|Un numero da 1 a 10|Una cosa che si trova sempre in frigo|Un lavoro da film|Il primo tra noi che si addormenterebbe stasera|Una materia scolastica|Un superpotere|Una meta per le vacanze|Uno sport|Un ingrediente della pizza|Una cosa che si perde sempre|Un mezzo di trasporto|Chi di noi sopravvivrebbe di più su un'isola deserta|Un piatto delle feste|Qualcosa di rosso|Una cosa da fare di domenica|Un attrezzo da cucina|Il più rumoroso del gruppo|Un cantante italiano|Un frutto|Qualcosa che punge`.split('|');
W.duello=['R','R','R','R',...`Serie TV, una a testa: chi si blocca per 3 secondi o ripete perde.|Formati di pasta, uno a testa: chi si blocca per 3 secondi o ripete perde.|Restate seri mentre l'altro prova a farvi ridere, 20 secondi a testa: chi ride perde.|Contate alla rovescia da 50 togliendo 3 ogni volta, un numero a testa: chi sbaglia perde.|Chi tiene più a lungo la posizione della sedia contro il muro?|Dite l'alfabeto al contrario, partendo dalla Z: vince chi arriva più lontano senza errori.|Fate il verso di un animale scelto dagli altri. Decidono loro chi vince.|Pari o dispari, al meglio di 5.|Sport olimpici, uno a testa: chi si blocca per 4 secondi o ripete perde.|Parlate per 30 secondi del formaggio senza dire "ehm": chi si blocca prima perde.|Fissatevi negli occhi: il primo che ride o distoglie lo sguardo perde.|Sasso, carta, forbici: vince chi arriva prima a 3.|Città italiane, una a testa: chi si blocca per 3 secondi o ripete perde.|Restate in equilibrio su una gamba con gli occhi chiusi: vince chi resiste di più.|Marche di automobili, una a testa: chi si blocca per 3 secondi o ripete perde.|Imitate un personaggio famoso scelto dagli altri. Decidono loro chi vince.|Trattenete una nota cantata: vince chi dura di più.|Cose che si trovano in cucina, una a testa: chi si blocca per 3 secondi o ripete perde.|Raccontate la barzelletta peggiore che sapete. Gli altri scelgono la migliore.|Dite "trentatré trentini entrarono a Trento tutti e trentatré trotterellando": vince chi lo dice più veloce senza errori.|Animali che iniziano con la C, uno a testa: chi si blocca per 5 secondi o ripete perde.|Braccia tese in avanti, immobili: il primo che le abbassa perde.`.split('|')];

const TEMA=new Set;for(const k in window.PIU||{}){if(k==='tema')PIU.tema.forEach(x=>{W.quiz.push(x);TEMA.add(x)});else W[k].push(...PIU[k])}
for(const k of['lampo','stima'])W[k].forEach(x=>{if(/2026|2027|Capodanno|San Silvestro|spumante/.test(x[0]+x[2]))TEMA.add(x)});
let S=null,saved=null,hist=[],busy=false,snd=true,N=40,ac;
const cp=x=>JSON.parse(JSON.stringify(x)),lista=p=>p.length<2?p[0]||'':p.slice(0,-1).join(', ')+' e '+p.at(-1),nm=i=>lista(S.teams[i].p),ID=()=>S.teams.map((_,i)=>i),oth=i=>ID().filter(j=>j!==i),solo=()=>S.teams.every(t=>t.p.length===1),tocca=t=>{const a=t.p[t.perf%t.p.length];t.perf=(t.perf+1)%t.p.length;return a};
const put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}},get=k=>{try{return localStorage.getItem(k)}catch{return null}};
function save(){saved=cp(S);put('dx-stato',JSON.stringify(saved))}
let VI={n:0};try{const v=JSON.parse(get('dx-visti')||'null');if(v&&v.n>=0)VI=v}catch{}
const KY={},fir=k=>KY[k]=KY[k]||(()=>{const c={};return W[k].map(x=>{const s=JSON.stringify(x);let q=5381;for(let i=0;i<s.length;i++)q=(q*33^s.charCodeAt(i))>>>0;c[q]=(c[q]||0)+1;return q.toString(36)+(c[q]>1?'_'+c[q]:'')})})();
function draw(k,ok){const f=S?.decks?.[k];if(f&&f.length)return W[k][f.pop()];const K0=fir(k),v=VI[k]=VI[k]||{};let l=W[k].map((_,i)=>i);if(ok){const b=l.filter(i=>ok(W[k][i]));if(b.length)l=b}
 let c=l.filter(i=>!v[K0[i]]);if(!c.length)c=l.sort((x,y)=>v[K0[x]]-v[K0[y]]).slice(0,Math.max(1,Math.ceil(l.length*.3)));
 if(festa()&&rnd(5)<3){const t=c.filter(i=>TEMA.has(W[k][i]));if(t.length)c=t}
 const i=c[rnd(c.length)];v[K0[i]]=++VI.n;put('dx-visti',JSON.stringify(VI));return W[k][i]}
const SX={"nota":[0.2007,1.3],"tic":[1.6207,0.12],"toc":[1.8607,0.12],"clic":[2.1007,0.012],"ok":[2.2323,0.5],"indietro":[2.8523,0.091],"spunta":[3.0637,0.141],"apri":[3.3245,0.387],"vento":[3.832,0.55],"agita":[4.502,1.668],"dado":[6.2901,1.4],"salto":[7.8101,0.16],"bene":[8.0901,1.9],"male":[10.1101,2.2],"errore":[12.4301,0.42],"oggetto":[12.9701,2.0],"scudo":[15.0901,1.7],"scoppio":[16.9101,2.4],"rullo":[19.4301,4.2],"fanfara":[23.7501,2.8],"applauso":[26.6701,4.7],"tempo":[31.4901,2.1],"conta":[33.7101,0.9],"via":[34.7301,1.4],"fretta":[36.2501,1.8],"domanda":[38.1701,1.4]};
let sbuf=null,sz=0,fxl=2,ult3={},mg=null;const FXV=[0,.45,1];
async function caricaSuoni(){if(sbuf||!ac)return;sbuf=0;try{const r=await fetch('sfx.mp3'),b=await r.arrayBuffer();const x=await new Promise((o,n)=>{const p=ac.decodeAudioData(b,o,n);p&&p.catch&&p.catch(n)});const c=x.getChannelData(0),L=Math.floor(x.sampleRate*.28);let mx=0,mi=0;for(let i=0;i<L;i++){const v=Math.abs(c[i]);if(v>mx){mx=v;mi=i}}for(let i=0;i<L;i++)if(Math.abs(c[i])>mx*.5){mi=i;break}sz=mi/x.sampleRate;sbuf=x;
 const r2=await fetch('mare.mp3'),b2=await r2.arrayBuffer(),y=await new Promise((o,n)=>{const p=ac.decodeAudioData(b2,o,n);p&&p.catch&&p.catch(n)});const s=ac.createBufferSource();mg=ac.createGain();mg.gain.value=0;s.buffer=y;s.loop=true;s.loopStart=.12;s.loopEnd=16.12;s.connect(mg).connect(ac.destination);s.start(0,.12);onde()}catch(e){console.warn('suoni',e);sbuf=null}}
const onde=()=>{if(mg)mg.gain.setTargetAtTime($('ov').hidden&&$('mezz').hidden?.05*FXV[fxl]:0,ac.currentTime,.4)};
function sfx(k,v=1,f=1){if(!snd||!fxl||!sbuf||!SX[k])return false;const t=ac.currentTime;if(t-(ult3[k]||-1)<.028)return true;ult3[k]=t;const s=ac.createBufferSource(),q=ac.createGain();q.gain.value=.6*v*FXV[fxl];s.buffer=sbuf;s.playbackRate.value=Math.max(.35,Math.min(3.2,f));s.connect(q).connect(ac.destination);s.start(t,sz+SX[k][0],SX[k][1]);return true}
function beep(f=600,d=.12,t='triangle'){if(!snd||!fxl)return;if(t==='sawtooth'?sfx(f<100?'scoppio':'errore',f<100?.8:.7,f<100?1:Math.max(.8,f/150)):t==='square'?sfx('tempo'):d<=.055?sfx('tic',.8,f/700):sfx('nota',d<.1?.6:.85,f/523))return;try{audio();const o=ac.createOscillator(),q=ac.createGain();o.type=t;o.frequency.value=f;q.gain.setValueAtTime(.12,ac.currentTime);q.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(q).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch{}}
const yay=()=>sfx('bene'),boo=()=>sfx('male');
addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||b.disabled||b.id==='die'||b.closest('.rx,.pal'))return;sfx(b.classList.contains('go')||b.classList.contains('pr')?'ok':['no','x','-1'].includes(b.dataset.v)?'indietro':b.hasAttribute('aria-pressed')?'spunta':'clic')},{passive:true,capture:true});

const DIM={28:1,40:1,54:1};const type=i=>i>0&&i<S.n-1?cas(i):null;
function side(){M3&&M3.stato(S);$('teams').className=S.teams.length>4?'fitte':S.teams.length>3?'quattro':'';$('teams').innerHTML=S.teams.map((t,i)=>`<div class="tm ${i===S.turn?'on':''}" style="--c:${COL[i]}"><u class="rk r${1+S.teams.filter(x=>x.pos>t.pos).length}">${1+S.teams.filter(x=>x.pos>t.pos).length}°</u>${goose(i)}<span>${esc(nm(i))}<em><i style="width:${t.pos/(S.n-1)*100}%;background:${COL[i]}"></i></em>${(t.og||[]).length||t.st?.lento||t.st?.fretta?`<s>${(t.og||[]).map(ogi).join('')}${t.st?.lento?`<q>${ogi('fango')}</q>`:''}${t.st?.fretta?`<q>${ogi('fretta')}</q>`:''}</s>`:''}</span><b>${t.pos}</b></div>`).join('');{const o=S.teams[S.turn].og||[];$('ogg').innerHTML=busy?'':S.att?`<p>${S.att.k==='fatto'?'Dispetto fatto':S.att.k==='scelto'?'Dado truccato: '+S.att.v:OG[S.att.k][0]+' pronto'}</p>`:o.map(k=>`<button data-o="${k}" aria-label="${OG[k][0]}">${ogi(k)}</button>`).join('')}$('bUndo').disabled=busy||!hist.length;$('bNew').disabled=$('bMus').disabled=busy;$('die').disabled=busy;queueMicrotask(riposo);
 if(!busy)$('msg').textContent=S.teams[S.turn].pos===S.n-1?`${nm(S.turn)}: toccate il dado per la prova finale`:`Tocca a ${nm(S.turn)}: tirate il dado`}
const PIP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function face(n){$('die').innerHTML=`<svg viewBox="0 0 100 100" width="112" height="112">${PIP[n].map(p=>`<circle cx="${26+p%3*24}" cy="${26+Math.floor(p/3)*24}" r="9.5" fill="#e0453a"/><circle cx="${24+p%3*24}" cy="${24+Math.floor(p/3)*24}" r="3" fill="#fff" opacity=".6"/>`).join('')}</svg>`}
async function move(i,d,passi){const t=S.teams[i],el=$('num');M3?.focus(i);const m=Math.min(Math.abs(d),d>0?S.n-1-t.pos:t.pos);if(!m)return;if(d<0)sta(i,'ind',m);if(!passi&&d<=-2&&para(i))return parata(i);
 el.className=passi?'':d>0?'piu':'meno';el.textContent=passi?m:(d>0?'+':'−')+Math.abs(d);el.hidden=false;if(!passi){d>0?sfx('nota',1,1.5):sfx('errore',.7);await wait(420)}
 for(let k=m;k--;){t.pos+=Math.sign(d);sfx('salto',1,d>0?.85+t.pos*.012:.7);place();side();await wait(260);if(passi)el.textContent=k||''}
 el.hidden=true;if(d>0)M3?.festa(i)}

/* legenda */
/* oggetti: si vincono con gare e sorprese, se ne usa uno per turno */
const OG={
doppio:['Doppio dado','Due dadi, e si sommano.',`<g ${K}><rect x="3" y="22" width="33" height="33" rx="8" fill="#fff"/><rect x="25" y="4" width="32" height="32" rx="8" fill="#ffd23e"/></g><g fill="#2a2140"><circle cx="12" cy="31" r="3.4"/><circle cx="19.5" cy="38.5" r="3.4"/><circle cx="27" cy="46" r="3.4"/><circle cx="35" cy="14" r="3.4"/><circle cx="47" cy="26" r="3.4"/></g>`],
scelto:['Dado truccato','Il numero del dado si sceglie, da 1 a 6.',`<g ${K}><rect x="6" y="10" width="44" height="44" rx="11" fill="#a583ff"/><path d="M28 17L32 27L43 28L35 35L37 46L28 40L19 46L21 35L13 28L24 27Z" fill="#ffd23e"/></g>`],
turbo:['Turbo','Aggiunge 3 al dado.',`<g ${K}><path d="M30 2C44 12 46 28 42 42H18C14 28 16 12 30 2Z" fill="#fff"/><path d="M18 30L7 44L18 46ZM42 30L53 44L42 46Z" fill="#e0453a"/><circle cx="30" cy="22" r="6" fill="#3fd0ff"/><path d="M22 44C22 54 30 58 30 58C30 58 38 54 38 44Z" fill="#ffb32e"/></g>`],
scudo:['Scudo','Si attiva da solo: annulla la prossima penalità da 2 o più, o il prossimo dispetto.',`<g ${K}><path d="M30 3L54 11C55 34 46 50 30 57C14 50 5 34 6 11Z" fill="#3fa9ff"/><path d="M30 11V49C41 43 47 32 47 17Z" fill="#a8d8ff"/></g>`],
fango:['Fango','Dispetto: al prossimo tiro un avversario può fare solo da 1 a 3.',`<path d="M8 34C2 26 10 18 18 20C18 8 32 4 36 14C46 8 56 16 50 26C60 30 56 44 46 42C44 54 30 56 26 46C16 52 4 44 8 34Z" fill="#9a5a34" ${K}/><ellipse cx="24" cy="27" rx="6" ry="3.6" fill="#c98a5c"/><circle cx="41" cy="24" r="3" fill="#c98a5c"/>`],
fretta:['Fretta','Dispetto: un avversario avrà 20 secondi in meno alla prossima prova a tempo.',`<g ${K}><path d="M14 6L4 16M46 6L56 16" stroke-width="6"/><circle cx="30" cy="33" r="23" fill="#fff"/><path d="M30 18V33L41 39" fill="none" stroke-width="5"/></g>`],
ladro:['Ladro','Due caselle rubate a un avversario.',`<g ${K}><path d="M4 22C14 14 46 14 56 22C58 38 48 44 38 36C33 32 27 32 22 36C12 44 2 38 4 22Z" fill="#2a2140"/></g><ellipse cx="19" cy="27" rx="7" ry="5" fill="#fff"/><ellipse cx="41" cy="27" rx="7" ry="5" fill="#fff"/><circle cx="21" cy="27" r="2.8" fill="#2a2140"/><circle cx="43" cy="27" r="2.8" fill="#2a2140"/>`]};
const ogi=k=>`<svg class="oi" viewBox="-3 -3 66 66" aria-hidden="true">${OG[k][2]}</svg>`;
W.ogg=['doppio','doppio','doppio','scelto','scelto','turbo','turbo','scudo','scudo','fango','fango','fretta','ladro','ladro'];
async function ricevi(l){for(const i of l){const t=S.teams[i],k=draw('ogg'),pieno=t.og.length>=3;if(!pieno)t.og.push(k);sfx('oggetto');TV={chi:[i]};await show(`<div class="ogc">${ogi(k)}</div><h2>${OG[k][0]}</h2><p><b>${esc(nm(i))}</b>: ${pieno?'tasche piene, il massimo è 3. Questo va perso.':OG[k][1]}</p>${btn(1,'Avanti','go')}`,'#ffe9a8')}hide();side()}
function para(i){const t=S.teams[i],k=t.og.indexOf('scudo');if(k<0)return false;t.og.splice(k,1);return true}
async function parata(i){const e=$('num');M3?.focus(i);e.className='scu';e.textContent='Scudo!';e.hidden=false;sfx('scudo');side();await wait(1000);e.hidden=true}
async function usa(k){if(busy||S.att||S.win!=null)return;const t=S.teams[S.turn],bg='#ffe9a8';let v;
 const testa=`<div class="ogc">${ogi(k)}</div><h2>${OG[k][0]}</h2><p>${OG[k][1]}</p>`,no=btn('no','Tienilo per dopo');
 if(k==='scudo')v=await show(testa+btn('no','Chiudi','go'),bg);
 else if(k==='scelto')v=await show(`${testa}<div class="row">${[1,2,3,4,5,6].map(n=>`<button data-v="${n}" class="nu">${n}</button>`).join('')}</div>${no}`,bg);
 else if(['fango','fretta','ladro'].includes(k))v=await show(`${testa}<p>A chi?</p><div class="row">${oth(S.turn).map(i=>tb(i)).join('')}</div>${no}`,bg);
 else v=await show(`${testa}<div class="row">${no}${btn('si','Usalo adesso','go')}</div>`,bg);
 hide();if(v==='no')return;
 t.og.splice(t.og.indexOf(k),1);sta(S.turn,'ogg');
 if(['doppio','turbo'].includes(k))S.att={k};else if(k==='scelto')S.att={k,v:+v};
 else{const i=+v;busy=true;S.att={k:'fatto'};side();if(para(i))await parata(i);else if(k==='ladro'){await move(i,-2);await move(S.turn,2)}else{S.teams[i].st[k==='fango'?'lento':'fretta']=1;M3?.focus(i);const e=$('num');e.className='meno';e.textContent=OG[k][0]+'!';e.hidden=false;beep(180,.4,'sawtooth');await wait(1000);e.hidden=true}busy=false}
 save();side()}
const durata=n=>{const t=S.teams[S.turn];if(!t.st.fretta)return n;delete t.st.fretta;last='';return n-20};

/* gare: tre colonne, una coppia per colonna, tutte insieme */
const GARE={
corsa:['Corsa pazza','Toccate la vostra colonna più in fretta che potete: vince chi taglia per primo il traguardo.',async g=>{g.tocca(i=>{g.v[i]++;g.A.pos[i]=g.v[i]/45;beep(300+g.v[i]*9,.03);if(g.v[i]>=45)g.fine()});await g.attendi(25000);return g.v},v=>v+' tocchi'],
stella:['Un, due, tre, stella','Con il verde toccate per correre. Con il rosso fermi: ogni tocco vi riporta indietro.',async g=>{let via=true,buono=0;const gira=()=>{if(g.finito)return;via=!via;g.dice(via?'VIA!':'STOP!',via?'#3ecf4a':'#ff4b3a');beep(via?700:200,.2);buono=Date.now()+(tuttiTel()?750:260);setTimeout(gira,via?1100+rnd(1900):1000+rnd(1300))};g.dice('VIA!','#3ecf4a');setTimeout(gira,1800);g.tocca(i=>{if(via)g.v[i]++;else if(Date.now()>buono){g.v[i]=Math.max(0,g.v[i]-6);g.scuoti(i)}g.A.pos[i]=g.v[i]/34;if(g.v[i]>=34)g.fine()});await g.attendi(45000);return g.v},v=>v+' passi'],
palloncino:['Gonfia il palloncino','Ogni tocco lo gonfia. Vince il più grande, ma se scoppia siete fuori. Avete 10 secondi.',async g=>{g.A.pos=g.z(.8);const lim=g.v.map(()=>15+rnd(26));g.A.bal=g.z(.25);g.tocca(i=>{if(g.v[i]<0)return;g.v[i]++;if(g.v[i]>=lim[i]){g.v[i]=-1;g.A.bal[i]=0;g.scuoti(i);g.scrivi(i,'Bum!');beep(90,.4,'sawtooth');if(g.v.every(x=>x<0))g.fine()}else{g.A.bal[i]=.25+g.v[i]*.036;beep(240+g.v[i]*16,.04)}});g.conto(10);await g.attendi(10000);return g.v.map(x=>x<=0?null:x)},v=>v==null?'scoppiato':v+' soffi'],
centro:['Centro!','Fermate la freccia più vicino possibile al centro. Tre giri, sempre più veloci.',async g=>{g.A.pos=g.z(.8);const tot=g.z(0);for(let k=0;k<3;k++){g.dice('Giro '+(k+1),'#6d5bd0');const st=g.z(null),t0=Date.now(),vel=1.5-k*.35;g.campi.forEach(c=>c.innerHTML='<div class="mira"><b></b><i></i></div>');const fr=g.campi.map(c=>c.querySelector('i')),x=()=>.5-.5*Math.cos((Date.now()-t0)/1000/vel*Math.PI*2);const it=setInterval(()=>{const y=x();st.forEach((s,i)=>{if(s===null)fr[i].style.top=y*100+'%'})},16);g.riapri();g.tocca(i=>{if(st[i]!==null)return;st[i]=x();fr[i].style.top=st[i]*100+'%';beep(700,.08);const p=Math.max(0,Math.round(100-Math.abs(st[i]-.5)*200));tot[i]+=p;g.scrivi(i,'+'+p);if(st.every(s=>s!==null))g.fine()});await g.attendi(8000);clearInterval(it);await wait(1100);ID().forEach(i=>g.scrivi(i,''))}return tot},v=>v+' punti'],
uova:['Caccia alle uova','Toccate le uova: +1, quelle d\'oro +3. Le bombe tolgono 2. Avete 15 secondi.',async g=>{g.A.pos=g.z(.62);const it=setInterval(()=>{const u=Math.random(),tp=u<.24?'b':u<.34?'o':'u',x=12+rnd(62),y=4+rnd(70);g.campi.forEach((c,i)=>{const e=document.createElement('div');e.className='uo '+tp;e.style.left=x+'%';e.style.top=y+'%';e.innerHTML=tp==='b'?`<svg viewBox="-3 -6 66 70">${T.bomba[2]}</svg>`:`<svg viewBox="0 0 60 70"><path d="M30 4C46 4 55 28 55 42C55 57 44 66 30 66C16 66 5 57 5 42C5 28 14 4 30 4Z" fill="${tp==='o'?'#ffc928':'#fff'}" ${K}/><ellipse cx="22" cy="26" rx="6" ry="10" fill="#fff" opacity=".8" transform="rotate(20 22 26)"/>${tp==='u'?'<circle cx="38" cy="34" r="5" fill="#ff8cc6"/><circle cx="24" cy="50" r="5" fill="#3fd0ff"/><circle cx="42" cy="51" r="4" fill="#ffc928"/>':''}</svg>`;e.onpointerdown=v=>{v.stopPropagation();if(e.dataset.p||g.finito)return;e.dataset.p=1;const d=tp==='b'?-2:tp==='o'?3:1;g.v[i]=Math.max(0,g.v[i]+d);g.scrivi(i,g.v[i]);d<0?(beep(120,.25,'sawtooth'),g.scuoti(i)):beep(d>1?1200:800,.07);e.classList.add('preso');setTimeout(()=>e.remove(),160)};c.append(e);setTimeout(()=>e.remove(),1300)})},560);g.conto(15);await g.attendi(15000);clearInterval(it);return g.v},v=>v+' punti'],
orologio:['Orologio mentale','',async g=>{g.A.pos=g.z(.8);const ob=g.ob*1000,t0=Date.now(),st=g.z(null);const it=setInterval(()=>{const s=(Date.now()-t0)/1000;g.dice(s<2.5?s.toFixed(1):'?','#6d5bd0')},80);g.tocca(i=>{if(st[i]!==null||Date.now()-t0<700)return;st[i]=Date.now()-t0;beep(700,.1);g.scrivi(i,'Fatto');if(st.every(s=>s!==null))g.fine()});await g.attendi(ob*2);clearInterval(it);g.dice(g.ob+' secondi','#6d5bd0');st.forEach((s,i)=>g.scrivi(i,s===null?'Mai':(s/1000).toFixed(2)));await wait(1800);g.st=st;return st.map(s=>s===null?null:-Math.abs(s-ob))},v=>v==null?'nessun tocco':'errore di '+(-v/1000).toFixed(2)+' s']};
/* ---------- corse e gare coi sensori dei telefoni ---------- */
const SCE={kart:'kart',cavalli:'cavalli'},SENS={kart:'moto',spuma:'moto',equilibrio:'moto',soffia:'mic'},SOLOTEL=['soffia','spuma','equilibrio'];
/* gara giocata sul telefono, che manda da solo il punteggio da 0 a 100 */
const sulTel=(g,k,s,fa,extra={})=>{const gd=k+Date.now();g.vista((t,i)=>t===g.tg[i]?{k:'mini',gid:gd,g:k,s,...extra,cb:a=>{if(g.finito)return;const p=Math.max(0,Math.min(100,+a.p||0));fa(i,p,a);g.v[i]=p;if(p>=100)g.fine()}}:{k:'attesa',t:GARE[k][0],s:'Fate il tifo!'})};
const pc=v=>v>=100?'traguardo!':Math.round(v)+'%';
Object.assign(GARE,{
kart:['Gran Premio dell\'uovo','Tre giri. Il kart accelera da solo, voi sterzate. Le uova gialle danno un turbo o una macchia d\'olio, le frecce a terra danno slancio.',async g=>{const n=ID().length,K=KART.gara(n,3,(e,i)=>{const u={turbo:()=>sfx('vento',.8,1.5),pad:()=>sfx('vento',.6,1.3),olio:()=>beep(150,.2),uovo:()=>beep(900,.1),testacoda:()=>{beep(110,.45,'sawtooth');g.scuoti(i)},urto:()=>beep(180,.05),muro:()=>beep(130,.07),giro:()=>{sfx('nota',.8,1.2);const gi=K.k[i].gi+1;if(K.pos()[0]===i)g.dice(gi>=3?'Ultimo giro!':'Giro '+gi,'#6d5bd0'),setTimeout(()=>{if(!g.finito)g.dice('')},1500)},fine:()=>{sfx('applauso',.5);if(!g.pr){g.pr=1;g.dice('Traguardo!','#3ecf4a');setTimeout(()=>g.fine(),6500)}if(K.k.every(c=>c.fine))setTimeout(()=>g.fine(),900)}}[e];u&&u();if(e==='uovo'||e==='turbo'||e==='olio')agg()});g.A.K=K;g.A.via=true;
 const gd='k'+Date.now();function agg(){if(g.tg)g.vista((t,i)=>t===g.tg[i]?{k:'volante',gid:gd,og:K.k[i].og,s:'Inclina il telefono per sterzare',guida:x=>K.k[i].in=x,tap:()=>K.usa(i)}:{k:'attesa',t:GARE.kart[0],s:'Fate il tifo!'})}agg();
 if(!g.tg)g.zn.forEach((z,i)=>{const giu={};const f=()=>{const v=Object.values(giu);K.k[i].in=v.length?Math.max(-1,Math.min(1,v.reduce((a,b)=>a+b,0))):0;if(v.includes(1)&&v.includes(-1))K.usa(i)};z.onpointerdown=e=>{e.preventDefault();const r=z.getBoundingClientRect();giu[e.pointerId]=e.clientX<r.left+r.width/2?-1:1;f()};z.onpointerup=z.onpointercancel=z.onpointerleave=e=>{delete giu[e.pointerId];f()}});
 let ul=performance.now();const it=setInterval(()=>{const w=performance.now();let d=Math.min(.25,(w-ul)/1000);ul=w;for(;d>0;d-=1/60)K.passo(Math.min(d,1/60));K.pos().forEach((i,p)=>g.scrivi(i,K.k[i].fine?'Arrivo!':(p+1)+'°'))},16);
 await g.attendi(120000);clearInterval(it);g.A.via=false;return K.k.map(c=>c.fine?1e5-Math.round(c.fine*100):Math.max(1,Math.round(c.s/KART.L/3*100)))},v=>v>1e3?((1e5-v)/100).toFixed(1)+' s':v+'% di gara'],
cavalli:['Il palio','Toccate a tempo, quando il cerchio si chiude: più siete precisi, più il cavallo corre. I colpi d\'oro valgono il doppio.',async g=>{g.A.pos=g.z(0);const su=(i,p)=>{const d=p-g.v[i];if(d>=5&&g.A.oro)g.A.oro[i]=.7;if(d>0)beep(200+(i*40),.03);g.A.pos[i]=p/100;g.scrivi(i,ID().filter(j=>g.v[j]>p&&j!==i).length+1+'°')};
 if(g.tg){sulTel(g,'cavalli','Tocca quando il cerchio si chiude',su);await g.attendi(60000);return g.v}
 const T0=Date.now(),P=620,ult=g.z(-1);const it=setInterval(()=>{const f=(Date.now()-T0)%P;g.dice(f<300?'ORA!':'…',f<300?'#3ecf4a':'#6d5bd0')},30);g.tocca(i=>{const f=Date.now()-T0-130,b=Math.round(f/P),d=Math.abs(f-b*P);if(ult[i]===b)return;ult[i]=b;const p=Math.max(0,Math.min(100,g.v[i]+(d<110?3:d<200?2:-1)));if(d>=200)g.scuoti(i);su(i,p);g.v[i]=p;if(p>=100)g.fine()});await g.attendi(60000);clearInterval(it);return g.v},pc],
soffia:['Soffia!','Soffiate nel microfono del telefono, in basso, da vicino. Vince chi fa scoppiare per primo il palloncino.',async g=>{g.A.pos=g.z(.8);g.A.bal=g.z(.25);sulTel(g,'soffia','Soffia forte sul microfono, in basso',(i,p)=>{g.A.bal[i]=p>=100?0:.25+p/100*1.3;g.scrivi(i,p>=100?'Bum!':Math.round(p)+'%');if(p>=100){beep(90,.4,'sawtooth');g.scuoti(i)}});await g.attendi(45000);return g.v},v=>v>=100?'scoppiato!':Math.round(v)+'%'],
spuma:['Salta il tappo','Scuotete il telefono come una bottiglia di spumante. Il primo tappo che salta vince. Tenetelo stretto!',async g=>{g.A.pos=g.z(.72);g.A.bot=g.z(0);sulTel(g,'spuma','Scuoti! E tienilo ben stretto',(i,p)=>{g.A.bot[i]=p/100;g.scrivi(i,p>=100?'Pop!':Math.round(p)+'%');if(p>=100){sfx('applauso',.5);beep(700,.12)}});await g.attendi(45000);if(g.v.some(x=>x>=100))await wait(900);return g.v},v=>v>=100?'tappo saltato!':Math.round(v)+'%'],
equilibrio:['Occhio all\'uovo!','Telefono piatto come un cucchiaio: tenete l\'uovo in equilibrio e il vostro animale avanza. Se cade, si perde terreno.',async g=>{g.A.pos=g.z(0);g.A.uovo=g.z(0);sulTel(g,'equilibrio','Tieni l\'uovo al centro',(i,p,a)=>{if(a.c&&a.c!==g['c'+i]){g['c'+i]=a.c;g.scuoti(i);beep(140,.25,'sawtooth')}g.A.pos[i]=p/100;g.A.uovo[i]=Math.max(-1,Math.min(1,+a.x||0));g.scrivi(i,Math.round(p)+'%')});await g.attendi(60000);return g.v},pc]});
W.gara=Object.keys(GARE);
/* permesso per movimento o microfono: su iPhone serve un tocco di chi gioca */
async function permessi(g0,html,bg,tg,k){const R={};const st=()=>tg.map((t,i)=>`<span class="tb sta ${R[t.id]?'si':''}">${goose(i)}${esc(t.pl)}</span>`).join('');TV={per:(t,i)=>t===tg[i]?R[t.id]?{k:'attesa',t:'Pronto!',s:'Aspetta gli altri'}:{k:'pronto',sens:SENS[k]||'',t:GARE[k][0],s:{kart:'Tieni il telefono come un volante',spuma:'Tieni stretto il telefono',equilibrio:'Tieni il telefono piatto, come un cucchiaio',soffia:'Il microfono è in basso. Il suono non viene registrato né inviato.',cavalli:'Tocca a tempo, quando il cerchio si chiude'}[k]||g0,cb:a=>{if(R[t.id])return;R[t.id]=1;sfx('nota',.7,1+Object.keys(R).length*.12);const e=$('stt');if(e)e.innerHTML=st();rispec&&rispec();if(tg.every(x=>R[x.id]))setTimeout(()=>res('ok'),450)}}:{k:'attesa',t:GARE[k][0],s:`Gioca ${tg[i]?.pl||'un altro'}: fai il tifo!`}};await show(`${html}<div class="row" id="stt">${st()}</div>${btn(1,'Parti lo stesso')}`,bg)}
/* solo gare, senza tabellone */
async function libere(){const v=TEL.vivi().map(t=>t.nm).filter(Boolean),u=[...new Set(v)].slice(0,6),no=u.length>1?u:nomi().slice(0,6),prima=S;TEL.vivi().forEach(t=>t.pl='');S={teams:no.map(p=>({p:[p],pos:0,og:[],st:{},perf:0,vit:0})),turn:0,win:null,n:N,decks:{},lib:true};busy=true;
 for(;;){for(const t of TEL.vivi())if(t.nm&&S.teams.length<6&&!S.teams.some(x=>TEL.pari(x.p[0],t.nm)))S.teams.push({p:[t.nm],pos:0,og:[],st:{},perf:0,vit:0});M3&&M3.aspetto(LK.slice(0,S.teams.length));S.apri=false;TEL.vivi().forEach(t=>t.pl||chiSei(t));S.apri=true;const tl=tuttiTel(),ks=Object.keys(GARE).filter(k=>tl||!SOLOTEL.includes(k)).sort((a,b)=>(b in SCE)+(b in SENS)-(a in SCE)-(a in SENS));TV={chi:ID()};const k=await show(`<h2>Gare veloci</h2><div class="row vitt">${S.teams.map((t,i)=>`<span class="tb sta" style="--c:${COL[i]}">${goose(i)}${esc(t.p[0])} <b>${t.vit}</b></span>`).join('')}</div><div class="scegli">${ks.map(k=>`<button data-v="${k}" class="${SCE[k]?'go':''}">${GARE[k][0]}</button>`).join('')}</div>${tl?'':'<p class="cre">Con un telefono a testa ci sono anche soffio, spumante ed equilibrio.</p>'}${btn('x','Torna al menu')}`,'#9fd8f5','menu');S.apri=false;if(k==='x')break;if(!GARE[k])continue;try{await gara(k)}catch(e){console.error(e.stack)}}
 hide();S=prima;busy=false;TEL.vivi().forEach(t=>{t.pl='';saluta(t)});home()}
/* tre gare si giocano per intero sul telefono, cosi il ritardo della rete non conta */
const LOC={centro:'Tocca quando la barra è al centro. Tre giri.',uova:'Uova +1, dorate +3, bombe −2. Hai 15 secondi.',orologio:'Tocca quando credi sia il momento giusto.'};
async function gara(forza){const k=forza||draw('gara',x=>tuttiTel()||!SOLOTEL.includes(x)),[tit,sp,gioca30,fmt]=GARE[k],bg=T.gara[1],ob=5+rnd(5),chi=S.teams.map(tocca),tg=tuttiTel()?chi.map((n,i)=>perf(esc(n),i)):null;let gioca3=gioca30,vis=()=>({k:'attesa',t:'Pronti…',s:tit});
 if(tg&&LOC[k])gioca3=async g=>{g.A.pos=g.z(.75);const fin=g.z(0),gd='m'+Date.now();vis=(t,i)=>t===tg[i]?{k:'mini',gid:gd,g:k,s:k==='orologio'?`Tocca dopo ${ob} secondi esatti`:LOC[k],cb:a=>{if(g.finito)return;const p=+a.p||0;g.v[i]=k==='orologio'?p:Math.max(0,Math.min(300,p));g.scrivi(i,k==='orologio'?'Fatto':g.v[i]);beep(500+i*60,.07);g.A.pos[i]=k==='orologio'?.75:Math.min(1,g.v[i]/(k==='uova'?26:290));if(a.fin){fin[i]=1;if(fin.every(Boolean))g.fine()}}}:{k:'attesa',t:tit,s:'Fate il tifo!'};rispec&&rispec();if(k==='uova')g.conto(15);await g.attendi(k==='uova'?17500:k==='centro'?22000:ob*2000+2000);if(k!=='orologio')return g.v;g.dice(ob+' secondi','#6d5bd0');ID().forEach(i=>g.scrivi(i,g.v[i]?(g.v[i]/1000).toFixed(2):'Mai'));await wait(1800);return g.v.map(s=>s?-Math.abs(s-ob*1000):null)};
 const intro=`${art('gara')}<h2>${tit}</h2><p>${k==='orologio'?`Toccate quando secondo voi sono passati <b>${ob} secondi</b>. Il cronometro sparisce quasi subito: vince chi ci va più vicino.`:sp}</p><p>${tg?'Ognuno col suo telefono':'iPad sul tavolo, una colonna a testa'}: <b>${chi.map(esc).join('</b>, <b>')}</b>. ${S.lib?'':'Chi vince avanza di 2 e prende un oggetto.'}</p>`;if(tg)await permessi(sp,intro,bg,tg,k);else await show(intro+btn(1,'Tutti pronti','go'),bg);
 if(tg)TV={per:(t,i)=>vis(t,i)};
 show(`<div class="stg pieno" data-k="${SCE[k]||'arena'}" data-m="0"></div><div class="zone" style="--nz:${chi.length}">${chi.map((a,i)=>`<div class="zn" style="--c:${COL[i]}"><div class="campo"></div><div class="pun"></div><div class="nome">${goose(i)}${esc(a)}</div></div>`).join('')}</div><div id="cen"></div>`,'#8fdcff','rx ar'+(SCE[k]?' lib':''));musica('sfida',.8);
 const zn=[...O.querySelectorAll('.zn')],cen=$('cen'),vuota={pos:ID().map(()=>0),bal:ID().map(()=>0),p:[]};let ok=null,cb=null;
 const g={tg,zn,vista(f){vis=f;rispec&&rispec()},v:ID().map(()=>0),z:x=>ID().map(()=>x),finito:false,ob,A:M3?.arena()||vuota,campi:zn.map(z=>z.querySelector('.campo')),dice(t,c){if(tg&&k==='stella'&&(t==='VIA!'||t==='STOP!')){g.st=t==='VIA!'?'vi':'st';setTimeout(()=>rispec&&rispec(),0)}cen.textContent=t;cen.style.background=c;cen.hidden=!t},scrivi(i,t){zn[i].querySelector('.pun').textContent=t},scuoti(i){zn[i].classList.remove('scu2');void zn[i].offsetWidth;zn[i].classList.add('scu2')},tocca(f){cb=f;if(!tg||LOC[k])return;const gd='t'+Date.now(),L0={corsa:'Corri!',stella:'Corri!',palloncino:'Gonfia!'}[k];g.st='vi';vis=(t,i)=>t===tg[i]?{k:'tap',gid:gd,l:k==='stella'&&g.st==='st'?'Fermo!':L0,f:k==='stella'?g.st:'',s:tit,tap:n=>{for(let q=0;q<n&&!g.finito&&cb;q++)cb(i)}}:{k:'attesa',t:tit,s:'Fate il tifo!'};rispec&&rispec()},riapri(){g.finito=false},fine(){if(g.finito)return;g.finito=true;ok&&ok()},attendi(ms){return new Promise(r=>{ok=r;if(g.finito)return r();setTimeout(()=>{if(ok===r)g.fine()},ms)})},conto(s){const e=Date.now()+s*1000,it=setInterval(()=>{const l=Math.ceil((e-Date.now())/1000);if(g.finito||l<0)return clearInterval(it);g.dice(l,l<=3?'#ff4b3a':'#6d5bd0')},100)}};
 zn.forEach((z,i)=>z.onpointerdown=e=>{e.preventDefault();if(!g.finito&&cb){z.classList.add('giu');setTimeout(()=>z.classList.remove('giu'),70);cb(i)}});
 if(!['corsa','stella','equilibrio','cavalli'].includes(k))g.A.pos=g.z(.8);
 for(const n of[3,2,1]){g.dice(n,'#ff8f2e');sfx('conta');await wait(750)}g.dice('Via!','#3ecf4a');sfx('via');setTimeout(()=>{if(cen.textContent==='Via!')cen.hidden=true},700);
 const v=await gioca3(g);g.finito=true;vis=()=>({k:'attesa',t:'Fine!',s:'Guarda lo schermo'});rispec&&rispec();const buoni=v.filter(x=>x!==null),mx=buoni.length?Math.max(...buoni):null,w=ID().filter(i=>mx!==null&&v[i]===mx&&(k==='orologio'||mx>0));
 w.forEach(i=>g.A.p[i]?.play('dance'));w.length?(yay(),sfx('applauso',.7)):boo();g.dice(w.length?'Fine!':'Tutti fuori!','#ff8f2e');await wait(1500);
 await show(`<h2>${w.length?(w.length>1?'Pari! Vincono ':solo()?'Vince ':'Vincono ')+esc(lista(w.map(nm)))+'!':'Nessun vincitore'}</h2><div class="classifica">${ID().sort((a,b)=>(v[b]??-1e9)-(v[a]??-1e9)).map(i=>`<div style="--c:${COL[i]}">${goose(i)}<b>${esc(nm(i))}</b><span>${fmt(v[i])}</span></div>`).join('')}</div>${btn(1,'Avanti','go')}`,bg);
 if(S.lib){w.forEach(i=>S.teams[i].vit++);return}hide();for(const i of w){sta(i,'gare');await move(i,2)}if(w.length)await ricevi(w)}
const SP={abile:'Prova dal vivo con gli oggetti che avete in casa: a turno, in coppia, uno contro uno oppure tutti insieme.',gara:'Minigioco tutti insieme: kart, cavalli, soffio, equilibrio e altri. Chi vince avanza di 2 e prende un oggetto.',bomba:'La bomba passa di mano in mano: chi ce l\'ha quando scoppia perde 1, gli altri avanzano di 1.',famosi:'Descrivete 4 personaggi in 60 secondi senza dirne il nome.',canta:'Canticchiate 2 canzoni a bocca chiusa: bisogna indovinare il titolo.',emoji:'Giocano tutti: chi capisce per primo gli emoji? Tre rebus.',ordine:'Quattro cose da mettere nell\'ordine giusto.',mimo:'Uno mima e si indovina: 3 parole in 60 secondi.',quiz:'Domanda classica, vero o falso lampo, oppure una stima a cui rispondono tutti.',tutti:'In due bisogna dire la stessa cosa nello stesso momento.',disegno:'Uno disegna sull\'iPad e si indovina, in 75 secondi.',oca:'Avanzate ancora dello stesso numero uscito col dado.',vietate:'Descrivete 3 parole senza usare le 5 vietate.',duello:'Uno contro uno: chi vince +2, chi perde −1.',imprevisto:'Succede qualcosa a caso, di bello o di brutto.'};
function legenda(){const k=[...new Set(PAT())];$('lg').style.setProperty('--nl',k.length);$('lg').classList.toggle('quindici',k.length>14);$('lg').innerHTML=k.map(k=>`<button data-k="${k}"><i style="background:${T[k][1]}"><svg viewBox="-3 -6 66 70" aria-hidden="true">${T[k][2]}</svg></i>${T[k][0]}</button>`).join('')}
$('lg').onclick=async e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(!k||busy)return;await show(`${art(k)}<h2>${T[k][0]}</h2><p>${SP[k]}</p>${btn(1,'Chiudi','go')}`,T[k][1]);hide()};

/* schermate */
const O=$('ov');let res,tick;
let TV=null,rispec=null;
const tOn=()=>gioca()&&TEL.attivo(),sq=i=>TEL.vivi().filter(t=>t.pl&&S.teams[i].p.some(n=>TEL.pari(n,t.pl))),sqDi=t=>S.teams.findIndex(x=>x.p.some(n=>TEL.pari(n,t.pl))),perf=(a,i)=>tOn()?TEL.vivi().find(t=>t.pl&&esc(t.pl)===a)||sq(i)[0]:null,tuttiTel=()=>tOn()&&ID().every(i=>sq(i).length);
const riga2=b=>[b.dataset.v??b.id,b.textContent.trim().replace(/\s+/g,' '),b.classList.contains('go')?'go':'',b.hasAttribute('aria-pressed')?b.getAttribute('aria-pressed')==='true':null,b.disabled],premi2=b=>{if(b&&b.isConnected&&!b.disabled){sfx(b.classList.contains('go')?'ok':'clic');b.click();setTimeout(()=>rispec&&rispec(),70)}};
/* ogni schermata con pulsanti si comanda anche dal telefono di chi tocca; tv dice chi e se qualcosa e segreto */
function specchio(tv){if(!tOn())return;const tit=(O.querySelector('h2')?.textContent||'').trim(),B=[...O.querySelectorAll('button')].filter(b=>!b.closest('.pal')&&!['cu','cc'].includes(b.id)&&b.dataset.qui===undefined),chi=tv?.chi||(S.win!=null?ID():[S.turn]);
 for(const t of TEL.vivi()){if(!t.pl){chiSei(t);continue}const i=sqDi(t),C=COL[i]||'#ffd21f';let w=tv?.per&&tv.per(t,i,B.map(riga2)),cb;
  if(w)cb=w.cb||(a=>premi2(B.find(b=>(b.dataset.v??b.id)===String(a.i))));
  else if(tv?.pren&&tv.pren.includes(i)&&B.some(b=>b.dataset.v===String(i))){w={k:'pren',t:tit,s:tv.sp||'Il primo che si prenota risponde.',i};cb=()=>premi2(B.find(b=>b.dataset.v===String(i)))}
  else{const l=tv?.pren?(i===S.turn||tv.pren.length===S.teams.length?B.filter(b=>b.dataset.v==='-1'):[]):chi.includes(i)?B:[];if(l.length){const R=l.map(b=>{const x=riga2(b);x[0]='#'+B.indexOf(b);return x});w={k:'bott',t:tit||'Tocca a te',b:R};cb=a=>premi2(B[+String(a.i).slice(1)])}else w={k:'attesa',t:tit||'Guarda lo schermo',s:chi.length===1&&S.win==null?`Tocca a ${nm(chi[0])}`:'Guarda lo schermo'}}
  const{cb:_,...v}=w;delete v.tap;delete v.dis;delete v.guida;TEL.manda(t,{c:C,...v},cb,{tap:w.tap,dis:w.dis,guida:w.guida})}}
function chiSei(t){if(!gioca())return;const p=S.teams.flatMap(x=>x.p),m=p.find(n=>TEL.pari(n,t.nm)&&!TEL.vivi().some(x=>x!==t&&TEL.pari(x.pl,n)));if(m){t.pl=m;rispec?rispec():riposo();return}if(S.lib){TEL.manda(t,{k:'attesa',t:`Ci sei, ${t.nm}!`,s:S.teams.length<6?'Entri dalla prossima gara.':'Siete già in sei: fai il tifo.'});if(S.apri&&t.nm&&S.teams.length<6)res('');return}TEL.manda(t,{k:'chi',b:p.map((n,i)=>[i,n])},a=>{const n=p[+a.i];if(n){t.pl=n;t.nm=n;rispec?rispec():riposo()}})}
/* fra un turno e l'altro: dado e oggetti a chi tocca */
function riposo(){if(!tOn()||busy||!O.hidden)return;const t0=S.teams[S.turn];TEL.vivi().forEach(t=>{if(!t.pl)return chiSei(t);const i=sqDi(t),c=COL[i];if(i===S.turn)TEL.manda(t,{k:'dado',c,g2:hist.length,t:'Tocca a te!',s:S.att?'Oggetto pronto. Tira il dado!':t0.pos===S.n-1?'Prova finale: tocca il dado':'Tocca il dado per tirare',og:S.att?[]:[...new Set(t0.og)].map(k=>[k,OG[k][0],OG[k][1].replace(/<[^>]*>/g,'')])},a=>{if(busy||S.turn!==i)return;if(a.i==='dado')turn();else if(t0.og.includes(a.i))usa(a.i)});else TEL.manda(t,{k:'attesa',c,t:`Tocca a ${nm(S.turn)}`,s:`Siete sulla casella ${S.teams[i].pos} di ${S.n-1}`})})}
const guardate=(t='Guarda lo schermo')=>{if(tOn())TEL.tutti(x=>x.pl?{k:'attesa',c:COL[sqDi(x)],t,s:'Tutti gli occhi sullo schermo'}:null)};
/* a ogni domanda risponde un compagno diverso */
let giroQ=0;const diTurno=i=>{const l=sq(i).sort((a,b)=>a.id<b.id?-1:1);return l[giroQ%l.length]};
/* domanda a cui rispondono piu telefoni insieme, in segreto */
function raccogli(html,bg,vista,chi,sec,extra=''){giroQ++;return new Promise(async fine=>{const R={},ids=TEL.vivi().filter(chi).map(t=>t.id),st=()=>ids.map(id=>{const t=TEL.T[id];return`<span class="tb sta ${R[id]?'si':''}">${goose(sqDi(t))}${esc(t.pl)}</span>`}).join('');
 TV={per:(t,i)=>ids.includes(t.id)?{...vista(t,i),...(sec?{fine:fineT}:{}),cb:a=>{if(R[t.id])return;R[t.id]={...a,q:Object.keys(R).length};sfx('nota',.7,1+Object.keys(R).length*.12);const e=$('stt');if(e)e.innerHTML=st();if(Object.keys(R).length===ids.length)setTimeout(()=>res('tutti'),350)}}:{k:'attesa',t:(x=>x?`Risponde ${x.pl}`:'Stanno rispondendo gli altri')(sq(i).find(x=>ids.includes(x.id))),s:sq(i).some(x=>ids.includes(x.id))?'Dagli una mano, a bassa voce':'Guarda lo schermo'}};const fineT=sec?Date.now()+sec*1000:0;
 const p=show(`${sec?CLK+BAR:''}${html}<div class="row" id="stt">${st()}</div>${btn('basta','Basta così')}${extra}`,bg);if(sec)timer(fineT,sec,()=>res('t'));await p;clearInterval(tick);fine(R)})}
const segreto=(a,html,t)=>t?`<div class="big word sul">Guarda il telefono, ${a}!</div><button data-qui>Mostra qui la parola</button>`:html,quiQui=(html,t)=>{const b=O.querySelector('[data-qui]');if(b)b.onclick=()=>{const w=O.querySelector('.sul');if(w)w.outerHTML=html;b.remove()}};
new MutationObserver(()=>{clearTimeout(rispec?.t);if(rispec)rispec.t=setTimeout(()=>rispec&&rispec(),120)}).observe($('ov'),{subtree:true,childList:true,attributes:true,attributeFilter:['disabled','aria-pressed']});
function show(h,bg='#f8ebcb',cls=''){const tv=TV;TV=null;rispec=()=>specchio(tv);queueMicrotask(()=>rispec&&rispec());clearInterval(tick);if(O.hidden){O.classList.remove('iris');void O.offsetWidth;O.classList.add('iris')}if(O.hidden)sfx('vento',.5,1.15);O.hidden=false;onde();O.style.backgroundColor=bg;M3&&M3.sgancia();O.innerHTML=`<div class="${cls}">${h}</div>`;O.scrollTop=0;const sl=O.querySelector('.stg');if(sl&&M3)try{M3.scena(sl,sl.dataset.k,+sl.dataset.m,sl.dataset.o?+sl.dataset.o:undefined)}catch(e){console.warn(e)}if(vuole!=='fine')$('clk')?musica('sfida',.75):musica('isola',.45);return new Promise(r=>{res=r;O.onclick=e=>{const b=e.target.closest('[data-v]');if(b&&!b.disabled)r(b.dataset.v)}})}
const velo=()=>{if(O.hidden)return;const v=$('vel');v.style.background=O.style.backgroundColor||'#ffe9a8';v.className='';void v.offsetWidth;v.className='va'};
const hide=()=>{clearInterval(tick);velo();setTimeout(onde,30);musica('isola');M3&&M3.sgancia();O.hidden=true;O.innerHTML='';rispec=null;if(busy)guardate();else queueMicrotask(riposo)},btn=(v,l,c='')=>`<button data-v="${v}" class="${c}">${l}</button>`,tb=(i,l='')=>`<button data-v="${i}" class="tb">${goose(i)}<span>${l}${esc(nm(i))}</span></button>`;
const CLK='<div class="clk" id="clk" role="timer"></div>',BAR='<div class="bar"><i id="tb"></i></div>';
function timer(end,tot,cb){let last=99;const f=()=>{const l=Math.max(0,end-Date.now()),s=Math.ceil(l/1000);const c=$('clk');if(!c)return;c.textContent=s;c.classList.toggle('hot',s<=10);if($('tb'))$('tb').style.width=l/tot/10+'%';if(s!==last&&s<=5&&s>0)beep(880,.08);last=s;if(!l){clearInterval(tick);sfx('tempo');cb()}};clearInterval(tick);tick=setInterval(f,200);f()}
const roles=()=>{const t=S.teams[S.turn],a=tocca(t),b=t.p.filter(x=>x!==a),so=solo();return[esc(a),so?'gli altri':esc(lista(b)),so||b.length>1?'indovinano':'indovina']};
const ris=()=>solo()?'Obiettivo raggiunto: +2 a chi recita. Chi indovina di più prende +1.':'Se il tempo scade, le altre squadre possono rubare il punto.';

const PW={
mimo:{t:'Mimo',n:3,f:(a,b,v)=>`<b>${a}</b> mima, <b>${b}</b> ${v}. Niente suoni e niente parole.`,no:'Passa'},
vietate:{t:'Parole vietate',n:3,f:(a,b,v)=>`<b>${a}</b> descrive, <b>${b}</b> ${v}. ${solo()?'Le parole vietate le controlla chi descrive: serve onestà!':'Un avversario guarda lo schermo e controlla che non si dicano le parole vietate; la sua squadra può comunque rubare.'}`,no:'Passa o vietata detta'},
famosi:{t:'Chi sono?',n:4,f:(a,b,v)=>`<b>${a}</b> descrive un personaggio, vero o inventato, <b>${b}</b> ${v}. Vietato dire anche solo un pezzo del nome.`,no:'Passa'},
canta:{t:'Canticchia',n:2,f:(a,b,v)=>`<b>${a}</b> canticchia a bocca chiusa o fischietta, <b>${b}</b> ${v} il titolo. Niente parole del testo. Se non conosci la canzone, passa.`,no:'Passa'}};
async function words(k,fin){const[a,b,vb]=roles(),tf=perf(a,S.turn),so=solo(),pts=S.teams.map(()=>0),bg=T[k][1],c=PW[k],vi=k==='vietate',du=durata(60);
 if(tf)TV={per:(t,i,B)=>t===tf?{k:'bott',t:c.t,s:`Pronto, ${t.pl}? Appena tocchi parte il tempo.`,b:B}:i===S.turn||so?{k:'attesa',t:c.t,s:`${tf.pl} descrive o mima, tu indovini`}:null};
 await show(`${art(k)}<h2>${fin?'Prova finale: ':''}${c.t}</h2><p>${c.f(a,b,vb)}</p><p>Obiettivo: ${c.n} in ${du} secondi${du<60?', colpa della fretta':''}. ${tf?`La parola arriva sul telefono di ${a}${vi&&!so&&tOn()?' e degli avversari, che controllano':''}.`:`Solo ${a} ${vi&&!so?'e il controllore ':''}deve vedere lo schermo.`} ${ris()}</p>${btn(1,`Sono ${a}, via!`,'go')}`,bg);
 let n=0,w,out=false;const end=Date.now()+du*1000;
 while(n<c.n){w=draw(k);const W0=w,cor=`<div class="big word">${esc(vi?w[0]:w)}</div>${vi?`<div class="vt">${w[1].map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}`;if(tf)TV={per:(t,i,B)=>t===tf?{k:'parola',w:vi?W0[0]:W0,vt:vi?W0[1]:undefined,b:B,fine:end,t:`${n} su ${c.n}`}:vi&&!so&&i!==S.turn?{k:'parola',ctrl:1,w:W0[0],vt:W0[1],b:[['no','Vietata detta!','go']],fine:end}:{k:'attesa',t:i===S.turn||so?'Indovina!':'Ascolta bene',s:so||i===S.turn?'Dillo ad alta voce':'Se non ce la fanno, puoi rubare',fine:end}};const p=show(`${CLK}${BAR}<p>Indovinate: <b>${n} su ${c.n}</b></p>${segreto(a,cor,tf)}${so?`<p>Chi l'ha indovinata?</p><div class="row">${oth(S.turn).map(i=>tb(i)).join('')}</div>${btn('no','Passa')}`:`<div class="row">${btn('no',c.no)}${btn('si','Indovinata','go')}</div>`}`,bg);
  quiQui(cor);timer(end,du,()=>res('t'));const r=await p;if(r==='t'){out=true;break}if(r==='si'){n++;beep(780)}else if(r!=='no'&&so){n++;pts[+r]++;beep(780)}}
 if(so)return{pts,ok:!out,w:vi?w[0]:w};if(!out)return S.turn;return steal(vi?w[0]:w,a)}
/* bomba: il tempo e nascosto, il ticchettio accelera */
async function bomba(){const bg=T.bomba[1];
 await show(`${art('bomba')}<h2>Bomba: giocano tutti</h2><p>Dite una parola adatta alla categoria, poi toccate${tuttiTel()?': la bomba salta di telefono in telefono':" e passate l'iPad a chi viene dopo"}. Non si ripete.</p><p>Chi ha la bomba quando scoppia torna indietro di 1, tutti gli altri avanzano di 1.</p>${btn(1,'Accendi la miccia','go')}`,bg);
 const c=draw('bomba'),t0=Date.now(),end=t0+25000+rnd(30000);let h=S.turn;
 for(;;){TV={per:(t,i,B)=>i===h?{k:'bomba',t:c,b:B,g2:h}:{k:'attesa',t:c,s:i===(h+1)%S.teams.length?'Preparatevi: poi tocca a voi!':`La bomba è di ${nm(h)}`}};const p=show(`<p>La bomba è di</p><div class="row"><span class="tb" style="font-weight:800;font-size:24px;padding:8px 20px;border-radius:18px">${goose(h)}${esc(nm(h))}</span></div><div class="big word">${esc(c)}</div><button data-v="ok" class="go" id="boom">Detta! Passa la bomba</button>`,bg);
  musica('sfida',.6);let u=0;clearInterval(tick);tick=setInterval(()=>{const n=Date.now();if(n>=end){clearInterval(tick);res('boom');return}const f=(n-t0)/(end-t0);if(n>u){u=n+950-f*720;beep(f>.8?980:700,.05)}},60);
  if(await p==='boom')break;h=(h+1)%S.teams.length}
 clearInterval(tick);sfx('scoppio');await show(`<h2>Boom!</h2><p>La bomba è scoppiata in mano a <b>${esc(nm(h))}</b>: indietro di 1. Tutti gli altri avanzano di 1.</p>${btn(1,'Avanti','go')}`,bg);
 hide();await move(h,-1);for(const i of oth(h))await move(i,1)}
async function emoji(){const bg=T.emoji[1],pt=S.teams.map(()=>0);
 await show(`${art('emoji')}<h2>Emoji: giocano tutti</h2><p>Tre rebus. ${tuttiTel()?'Chi si prenota per primo sul telefono e dà la risposta giusta':'Chi urla per primo la risposta giusta'} prende il punto. Se sbaglia, su quel rebus non risponde più nessuno.</p><p>Chi ne indovina di più avanza di 2.</p>${btn(1,'Mostra il primo','go')}`,bg);
 for(let j=0;j<3;j++){const[e,a,c]=draw('emoji'),r=+await(TV={pren:ID(),sp:'Sai la risposta? Prenotati, poi dilla.'},show)(`<p>Rebus ${j+1} di 3: <b>${esc(c)}</b></p><div class="emo">${e}</div><p>Chi ha risposto per primo?</p><div class="row">${[S.turn,...oth(S.turn)].map(i=>tb(i)).join('')}</div>${btn(-1,'Nessuno lo sa')}`,bg);
  if(r>=0)TV={chi:oth(r)};const g=await show(`<div class="emo">${e}</div><h2>${esc(a)}</h2>${r<0?btn('x','Avanti','go'):`<p><b>${esc(nm(r))}</b>: risposta giusta?</p><div class="row">${btn('no','No')}${btn('si','Sì, punto','go')}</div>`}`,bg);if(g==='si'){pt[r]++;beep(780)}}
 const m=Math.max(...pt),w=m?ID().filter(i=>pt[i]===m):[];if(!m)last='Nessun rebus indovinato.';return w}
async function ordine(){const bg=T.ordine[1],[q,...ok]=draw('ordine');let mix;do mix=shuf(ok);while(mix.join()===ok.join());
 const gioca2=async(i,ruba)=>{let sc=[];for(;;){TV={chi:[i]};const v=await show(`${ruba?'':art('ordine')}<h2>${esc(q)}</h2><p>${ruba?'Prova a rubare':'Tocca a'}: <b>${esc(nm(i))}</b>. Toccate le risposte in ordine, dalla prima all'ultima.</p><div class="opts">${mix.map((o,j)=>`<button data-v="${j}" ${sc.includes(j)?'disabled':''}>${sc.includes(j)?`<b>${sc.indexOf(j)+1}.</b> `:''}${esc(o)}</button>`).join('')}</div><div class="row"><button data-v="via" ${sc.length?'':'disabled'}>Ricomincia</button><button data-v="ok" class="go" ${sc.length===4?'':'disabled'}>Conferma</button></div>`,bg);beep(620,.05);if(v==='via')sc=[];else if(v==='ok')return sc.map(j=>mix[j]).join()===ok.join();else if(sc.length<4)sc.push(+v)}};
 let w=S.turn;if(!await gioca2(w)){boo();TV={pren:oth(S.turn)};w=+await show(`<h2>Ordine sbagliato!</h2><p>Chi vuole rubare? Il primo che si prenota ha un solo tentativo.</p><div class="row">${oth(S.turn).map(i=>tb(i)).join('')}</div>${btn(-1,'Nessuno')}`,bg);if(w>=0&&!await gioca2(w,true)){boo();w=-1}}
 if(w>=0)yay();await show(`<h2>${w>=0?`Esatto! Punto a ${esc(nm(w))}`:'Nessuno prende il punto'}</h2><p>${esc(q)}</p><ol>${ok.map(o=>`<li>${esc(o)}</li>`).join('')}</ol>${btn(1,'Avanti','go')}`,bg);return w}
async function steal(w,a){const r=await show(`<h2>Tempo scaduto!</h2><p>Le altre squadre hanno <b>un tentativo a testa</b> per indovinare l'ultima parola. ${a} dice se è giusta, senza mostrare lo schermo.</p><p>Chi l'ha indovinata?</p><div class="row">${oth(S.turn).map(i=>tb(i)).join('')}</div>${btn(-1,'Nessuno')}`,'#f8ebcb');last=`L'ultima parola era «${w}».`;return+r}
let last='';

const PAL=['#2a2140','#e0453a','#ff9a1f','#ffd23e','#2f9e5b','#2380d1','#8a4f2a'];
async function sketch(fin){const[a,b,vb]=roles(),tf=perf(a,S.turn),so=solo(),w=draw('disegno'),bg=T.disegno[1],du=durata(75);
 if(tf)TV={per:(t,i,B)=>t===tf?{k:'bott',t:'Disegno',s:'Appena tocchi compare la parola e parte il tempo.',b:B}:i===S.turn||so?{k:'attesa',t:'Disegno',s:`${tf.pl} disegna, tu indovini`}:null};
 await show(`${art('disegno')}<h2>${fin?'Prova finale: ':''}Disegno</h2><p><b>${a}</b> disegna ${tf?'sul suo telefono':"sull'iPad"}, <b>${b}</b> ${vb}. Vietati lettere, numeri e parole.</p><p>Avete ${du} secondi. ${ris()}</p>${btn(1,`Sono ${a}, mostra la parola`,'go')}`,bg);
 if(!tf)await show(`<p>Solo ${a} deve leggere</p><div class="big word">${esc(w)}</div>${btn(1,'Letta, inizio a disegnare','go')}`,bg);
 let dtel=null,ferm=false;const gd='d'+Date.now(),fineD=Date.now()+du*1000;if(tf)TV={per:(t,i,B)=>t===tf?{k:'dis',gid:gd,w,b:B,fine:ferm?0:fineD,stop:ferm?1:0,dis:d=>dtel&&dtel(d)}:{k:'attesa',t:i===S.turn||so?'Indovina!':'Guarda bene',s:so||i===S.turn?'Dillo ad alta voce':'Se non ce la fanno, puoi rubare',fine:ferm?0:fineD}};
 const p=show(`<div class="top">${CLK}<p id="dm">Disegna ${a}, ${vb} ${b}</p><div class="row" id="db"><button id="cu">Annulla tratto</button><button id="cc">Cancella tutto</button>${so?oth(S.turn).map(i=>tb(i)).join(''):btn('si','Indovinato','go')}</div></div><canvas id="cv"></canvas><div class="row pal">${PAL.map((c,i)=>`<button data-c="${c}" aria-label="Colore ${i+1}" aria-pressed="${!i}" style="background:${c}"></button>`).join('')}<button data-w aria-pressed="false">Tratto grosso</button></div>`,bg,'draw');
 const c=$('cv'),x=c.getContext('2d');let L=[],cur=null,on=true,col=PAL[0],fat=1;const sty=l=>{x.strokeStyle=l.c;x.lineWidth=6*l.w*(devicePixelRatio||1)};
 O.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{col=b.dataset.c;O.querySelectorAll('[data-c]').forEach(e=>e.setAttribute('aria-pressed',e===b))});O.querySelector('[data-w]').onclick=e=>{fat=fat===1?4:1;e.currentTarget.setAttribute('aria-pressed',fat>1)};
 const paint=()=>{const r=c.getBoundingClientRect(),d=devicePixelRatio||1;c.width=r.width*d;c.height=r.height*d;const z=Math.min(c.width,c.height*1.4);x.setTransform(1,0,0,1,tf?(c.width-z)/2:0,0);x.lineCap=x.lineJoin='round';for(const l of L){sty(l);x.beginPath();l.forEach(([u,v],i)=>i?x.lineTo(u*z,v*z):x.moveTo(u*z,v*z));if(l.length<2)x.lineTo(l[0][0]*z+.1,l[0][1]*z);x.stroke()}};
 const pt=e=>{const r=c.getBoundingClientRect(),z=Math.min(r.width,r.height*1.4);return[(e.clientX-r.left)/z,(e.clientY-r.top)/z]};
 if(tf){O.querySelector('.pal').style.display='none';$('cu').hidden=$('cc').hidden=true;const ok1=q=>Array.isArray(q)&&q.length===2&&q.every(n=>typeof n==='number'&&n>=0&&n<=1.2),sty2=(l,d)=>Object.assign(l,{c:/^#[0-9a-f]{6}$/.test(d.c)?d.c:PAL[0],w:d.w>1?4:1});dtel=d=>{if(!on)return;if(Array.isArray(d.all))L=d.all.slice(0,400).map(l=>sty2((l.p||[]).filter(ok1),l)).filter(l=>l.length);else if(d.i>=0&&d.i<400&&Array.isArray(d.p)){const l=L[d.i]=L[d.i]||[];sty2(l,d);d.p.filter(ok1).forEach((q,j)=>l[(d.o|0)+j]=q);if(l.includes(undefined))L[d.i]=sty2(l.filter(Boolean),d);for(let j=0;j<d.i;j++)L[j]=L[j]||sty2([[0,0]],{c:'#ffffff'})}paint()}}
 c.onpointerdown=e=>{if(!on||cur||tf)return;e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch{}cur=e.pointerId;L.push(Object.assign([pt(e)],{c:col,w:fat}));paint()};
 c.onpointermove=e=>{if(e.pointerId!==cur)return;L.at(-1).push(pt(e));const d=devicePixelRatio||1,l=L.at(-1),r=c.getBoundingClientRect(),z=Math.min(r.width,r.height*1.4)*d;sty(l);x.beginPath();x.moveTo(l.at(-2)[0]*z,l.at(-2)[1]*z);x.lineTo(l.at(-1)[0]*z,l.at(-1)[1]*z);x.stroke()};
 c.onpointerup=c.onpointercancel=e=>{if(e.pointerId===cur)cur=null};
 $('cu').onclick=()=>{L.pop();paint()};$('cc').onclick=()=>{L=[];paint()};
 const ro=new ResizeObserver(paint);ro.observe(c);
 timer(tf?fineD:Date.now()+du*1000,du,()=>{on=false;ferm=true;cur=null;if(so)return res('t');$('dm').textContent='Tempo! Un tentativo a testa per le altre squadre. Chi ha indovinato?';$('db').innerHTML=oth(S.turn).map(i=>tb(i)).join('')+btn(-1,'Nessuno')});
 const r=await p;ro.disconnect();last=`La parola era «${w}».`;if(so){const pts=S.teams.map(()=>0);if(r!=='t')pts[+r]=1;return{pts,ok:r!=='t'}}return r==='si'?S.turn:+r}

async function quiz(){const f=draw('formato');return f==='l'?lampo():f==='s'?stima():classico()}
const VF=`<div class="opts">${btn('V','Vero')}${btn('F','Falso')}</div>`;
async function lampo(){const bg=T.quiz[1];
 await show(`${art('quiz')}<h2>Vero o falso lampo</h2><p>${esc(nm(S.turn))}: 5 affermazioni in 40 secondi. Servono almeno 4 risposte giuste. Se non bastano, un avversario può rubare.</p>${btn(1,'Via!','go')}`,bg);
 const end=Date.now()+40000,rr=[];let ok=0;
 for(let i=0;i<5;i++){const q=draw('lampo'),p=show(`${CLK}${BAR}<p>${i+1} di 5</p><h2>${esc(q[0])}</h2>${VF}`,bg);timer(end,40,()=>res('t'));const a=await p;if(a==='t')break;const g=a===q[1];g?(ok++,beep(780)):beep(180,.2);rr.push([q,g])}
 const win=ok>=4,rec=rr.map(([q,g])=>`<li>${g?'Giusta':'<b>Sbagliata</b>'}: ${esc(q[0])}. <b>${q[1]==='V'?'Vero':'Falso'}</b>${q[2]?` (${esc(q[2])})`:''}</li>`).join('');
 if(win)yay();
 const s=+await(win?0:TV={pren:oth(S.turn)},show)(`<h2>${ok} giuste su 5: ${win?'prova superata!':'non basta'}</h2><ul>${rec}</ul>${win?btn(S.turn,'Avanti','go'):`<p>Chi vuole rubare? Il primo che si prenota ha una sola affermazione.</p><div class="row">${oth(S.turn).map(i=>tb(i)).join('')}</div>${btn(-1,'Nessuno')}`}`,bg);
 if(win||s<0)return s;
 TV={chi:[s]};const q=draw('lampo'),a=await show(`<p>Prova a rubare: <b>${esc(nm(s))}</b></p><h2>${esc(q[0])}</h2>${VF}`,bg),g=a===q[1];g?yay():boo();
 await show(`<h2>${g?'Esatto, punto rubato!':'Sbagliato!'}</h2><p>${esc(q[0])}: <b>${q[1]==='V'?'vero':'falso'}</b>${q[2]?`. ${esc(q[2])}`:''}</p>${btn(1,'Avanti','go')}`,bg);return g?s:-1}
async function stima(){const bg=T.quiz[1],[q,v,u]=draw('stima'),V=+v,g=[],f=n=>(u?n.toLocaleString('it-IT'):n)+(u?' '+u:'');
 await show(`${art('quiz')}<h2>Chi si avvicina di più? Giocano tutti</h2><p>${solo()?'Ognuno':'Ogni squadra'} scrive un numero in segreto, ${tuttiTel()?'sul telefono':"passandosi l'iPad"}. Chi si avvicina di più avanza di 2. Vietato cercare!</p>${btn(1,'Mostra la domanda','go')}`,bg);
 if(tuttiTel()){const R=await raccogli(`${art('quiz')}<h2>${esc(q)}</h2><p>Scrivete il numero sul telefono${u?`, in ${esc(u)}`:''}.</p>`,bg,()=>({k:'scrivi',num:1,t:q,s:u?`Risposta in ${u}`:'Scrivi un numero'}),t=>diTurno(sqDi(t))===t,60);for(const id in R){const n=+String(R[id].x).replace(/\D/g,'');if(isFinite(n))g.push([sqDi(TEL.T[id]),n])}if(!g.length){last='Nessuna risposta in tempo.';return[]}}
 else for(const i of[S.turn,...oth(S.turn)]){let n;TV={per:()=>({k:'attesa',t:'Si risponde sullo schermo'})};do{await show(`<h2>${esc(q)}</h2><p>Scrive <b>${esc(nm(i))}</b>, gli altri non guardino.${u?` Risposta in ${esc(u)}.`:''}</p><input id="st" inputmode="numeric" autocomplete="off" aria-label="La vostra stima" style="max-width:320px;height:72px;font-size:34px;text-align:center">${btn(1,'Conferma','go')}`,bg);const t=$('st').value.replace(/\D/g,'');n=t?+t:NaN}while(isNaN(n));$('st').blur();g.push([i,n])}
 const m=Math.min(...g.map(x=>Math.abs(x[1]-V))),w=g.filter(x=>Math.abs(x[1]-V)===m).map(x=>x[0]);yay();
 await show(`<h2>${esc(q)}</h2><div class="big word">${f(V)}</div><div class="row">${g.map(([i,n])=>`<span class="tb" style="padding:10px 18px;border-radius:16px;background:${w.includes(i)?'#17803d':'#fff'};color:${w.includes(i)?'#fff':'inherit'};font-weight:800">${goose(i)}${esc(nm(i))}: ${f(n)}</span>`).join('')}</div>${btn(1,'Avanti','go')}`,bg);return w}
/* quiz con i telefoni: rispondono tutti insieme, conta anche la velocita */
async function insieme(q,ok,op,bg){const R=await raccogli(`${art('quiz')}<h2>${esc(q)}</h2><p>Rispondono tutti, ognuno sul suo telefono. Il più veloce tra i giusti prende 2, gli altri giusti 1.</p><div class="opts">${op.map(o=>`<button disabled>${esc(o)}</button>`).join('')}</div>`,bg,()=>({k:'scelta',t:q,s:'Scegli in fretta, ma bene',b:op.map((o,i)=>[i,o])}),t=>diTurno(sqDi(t))===t,20);
 const v=Object.entries(R).map(([id,a])=>[sqDi(TEL.T[id]),op[+a.i],Math.max(150,+a.ms||9e4)]),g=v.filter(x=>x[1]===ok).sort((a,b)=>a[2]-b[2]);g.length?yay():boo();
 await show(`<h2>${esc(q)}</h2><div class="big word">${esc(ok)}</div><div class="row">${ID().map(i=>{const x=v.find(y=>y[0]===i),k=g.findIndex(y=>y[0]===i);return`<span class="tb sta ${k>=0?'si':''}">${goose(i)}${esc(nm(i))}: ${x?esc(x[1]):'niente'}${k>=0?` <b>+${k?1:2}</b>`:''}</span>`}).join('')}</div>${btn(1,'Avanti','go')}`,bg);return{giri:g.map((x,k)=>[x[0],k?1:2])}}
async function classico(fin){const[q,ok,...w]=draw('quiz'),op=shuf([ok,...w]),bg=T.quiz[1];let who=S.turn,bad=[];
 if(!fin&&tuttiTel())return insieme(q,ok,op,bg);
 const scr=(h,rev)=>(TV={chi:[who<0?S.turn:who]},show)(`${art('quiz')}<h2>${esc(q)}</h2>${h}<div class="opts">${op.map((o,i)=>`<button data-v="${i}" ${bad.includes(i)||rev?'disabled':''} class="${rev&&o===ok?'ok':''}">${esc(o)}</button>`).join('')}</div>${rev?btn('ok','Avanti','go'):''}`,bg);
 let r=+await scr(`<p>Tocca a <b>${esc(nm(who))}</b>.${solo()?'':' Consultatevi pure, ma gli altri vi sentono.'}</p>`);
 if(op[r]!==ok){boo();bad.push(r);
  TV={pren:oth(S.turn)};const s=+await show(`<h2>Sbagliato!</h2><p>«${esc(op[r])}» non è la risposta. Chi vuole rubare? Il primo che si prenota risponde.</p><div class="row">${oth(S.turn).map(i=>tb(i)).join('')}</div>${btn(-1,'Nessuno')}`,bg);
  if(s<0)who=-1;else{who=s;r=+await scr(`<p>Prova a rubare: <b>${esc(nm(who))}</b></p>`);if(op[r]!==ok){boo();who=-1}}}
 if(who>=0)yay();await scr(`<p>${who>=0?`Esatto! Punto a <b>${esc(nm(who))}</b>`:'Nessuno prende il punto'}</p>`,true);return who}

const stesse=(a,b)=>{const n=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/^(il|lo|la|i|gli|le|un|uno|una|l'|un')\s*/,'').replace(/[^a-z0-9]/g,'');const x=n(a),y=n(b);return!!x&&(x===y||(Math.min(x.length,y.length)>3&&x.slice(0,-1)===y.slice(0,-1)))};
async function tutti(){const w=draw('tutti'),on=new Set,bg=T.tutti[1];
 if(solo()){const me=S.turn,o=oth(me).length===1?oth(me)[0]:+await show(`${art('tutti')}<h2>Telepatia</h2><p><b>${esc(nm(me))}</b>, con chi sei più in sintonia? Se dite la stessa cosa avanzate di 2 tutti e due.</p><div class="row">${oth(me).map(i=>tb(i)).join('')}</div>`,bg);
  if(tOn()&&sq(me).length&&sq(o).length){const R=await raccogli(`<h2>${esc(nm(me))} e ${esc(nm(o))}</h2><p>Scrivete in segreto, ognuno sul suo telefono</p><div class="big word">${esc(w)}</div>`,bg,()=>({k:'scrivi',t:w,s:'Scrivi quello che scriverà l\'altro'}),t=>[sq(me)[0],sq(o)[0]].includes(t),40),x=i=>R[sq(i)[0]?.id]?.x||'niente',u=stesse(x(me),x(o));
   TV={chi:oth(me).filter(i=>i!==o).length?oth(me).filter(i=>i!==o):[me]};const v=await show(`<h2>${u?'Telepatia!':'Mmm…'}</h2><p>${esc(w)}</p><div class="due3"><div class="big word">${esc(x(me))}</div><div class="big word">${esc(x(o))}</div></div><p>Vale come la stessa cosa?</p><div class="row">${btn('no','No',u?'':'go')}${btn('si','Sì, +2 a testa',u?'go':'')}</div>`,bg);hide();if(v==='si'){yay();await move(me,2);await move(o,2)}else last='Nessuna telepatia stavolta.';return}
  const v=await show(`<h2>${esc(nm(me))} e ${esc(nm(o))}</h2><p>Contate fino a tre e dite insieme</p><div class="big word">${esc(w)}</div><div class="row">${btn('no','Cose diverse')}${btn('si','Stessa cosa!','go')}</div>`,bg);hide();if(v==='si'){yay();await move(me,2);await move(o,2)}else last='Nessuna telepatia stavolta.';return}
 if(tOn()&&ID().every(i=>sq(i).length>1)){const R=await raccogli(`${art('tutti')}<h2>Telepatia: giocano tutti</h2><p>Scrivete in segreto, ognuno sul suo telefono. Chi nella squadra coincide avanza di 2.</p><div class="big word">${esc(w)}</div>`,bg,()=>({k:'scrivi',t:w,s:'Scrivi quello che scriveranno i tuoi compagni'}),()=>true,45),P=ID().map(i=>sq(i).map(t=>[t.pl,R[t.id]?.x||'niente']));P.forEach((l,i)=>{if(l.some((a,x)=>l.some((b,y)=>y>x&&a[1]!=='niente'&&stesse(a[1],b[1]))))on.add(i)});on.size?yay():boo();
  const p=show(`<h2>${esc(w)}</h2><div class="fin tele">${P.map((l,i)=>`<div style="--c:${COL[i]};--i:${i}"><u></u>${goose(i)}<span><b>${l.map(x=>esc(x[1])).join(' · ')}</b><small>${esc(nm(i))}</small></span><button data-t="${i}" aria-pressed="${on.has(i)}" aria-label="${esc(nm(i))}">${on.has(i)?'Valida':'Non valida'}</button></div>`).join('')}</div><p>Il gioco ha controllato da solo. Se non siete d'accordo, toccate per cambiare.</p>${btn(1,'Conferma','go')}`,bg);O.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const i=+b.dataset.t;on.has(i)?on.delete(i):on.add(i);b.setAttribute('aria-pressed',on.has(i));b.textContent=on.has(i)?'Valida':'Non valida'});await p;hide();for(const i of on){sta(i,'ok');await move(i,2)}last=on.size?'':'Nessuna telepatia stavolta.';return}
 const p=show(`${art('tutti')}<h2>Telepatia: giocano tutti</h2><p>Una squadra alla volta: contate fino a tre e dite insieme</p><div class="big word">${esc(w)}</div><p>Senza accordarsi e senza ripetere la risposta di un'altra squadra.${S.teams.some(t=>t.p.length>2)?' Basta che due di voi coincidano.':''} Toccate chi ha detto la stessa cosa: avanza di 2.</p><div class="row">${ID().map(i=>`<button class="tb" data-t="${i}" aria-pressed="false">${goose(i)}${esc(nm(i))}</button>`).join('')}</div>${btn(1,'Conferma','go')}`,bg);
 O.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const i=+b.dataset.t;on.has(i)?on.delete(i):on.add(i);b.setAttribute('aria-pressed',on.has(i))});
 await p;hide();for(const i of on)await move(i,2);last=on.size?'':'Nessuna telepatia stavolta.'}

/* prove dal vivo: oggetti di casa, cronometro sullo schermo, decide chi guarda */
const OGC={b:'6 bicchieri di plastica',p:'Pallina, anche di carta',m:'Monete',c:'Mazzo di carte',f:'Fogli di carta',e:'Penne',k:'Cucchiai',t:'Tappi di plastica',o:'Bottiglia di plastica',x:'Un libro',s:'Sciarpa per bendarsi'},OGN={b:'bicchieri di plastica',p:'una pallina, anche di carta',m:'monete',c:'carte da gioco',f:'fogli',e:'penne',k:'cucchiai',t:'tappi di plastica',o:'una bottiglia di plastica',x:'un libro',s:'una sciarpa'};
const FO={t:'A turno',c:'In coppia',s:'Uno contro uno',m:'Tutti insieme'};
const fattibile=q=>[...q[3]].every(o=>!CF.no.includes(o))&&!(q[0]==='c'&&solo()&&S.teams.length<3);
function pesca(no){return draw('abile',q=>fattibile(q)&&q!==no)}
async function abile(){const bg=T.abile[1],me=S.turn,due=t=>t.p.length===2?lista(t.p):'due di '+lista(t.p);let q=null;
 for(;;){q=pesca(q);const ob=[...q[3]].map(o=>OGN[o]);
  if(await show(`${art('abile')}<h2>${esc(q[1])}</h2><p><span class="fo">${FO[q[0]]}</span></p><p style="font-size:22px">${esc(q[2])}</p>${ob.length?`<p>Serve: <b>${esc(lista(ob))}</b></p>`:''}<div class="row">${btn('x','Cambia prova')}${btn('v','Ci siamo','go')}</div>`,bg)==='v')break}
 const[f,tit,txt,,sec]=q,s=+sec;let o=-1,testa;
 if(f==='s'){o=oth(me).length===1?oth(me)[0]:+await show(`<h2>${esc(tit)}</h2><p><b>${esc(nm(me))}</b>, chi viene sfidato? Chi vince avanza di 2, chi perde torna indietro di 1.</p><div class="row">${oth(me).map(i=>tb(i)).join('')}</div>`,bg);testa=`<b>${esc(tocca(S.teams[me]))}</b> contro <b>${esc(tocca(S.teams[o]))}</b>`}
 else if(f==='c'&&solo()){o=+await show(`<h2>${esc(tit)}</h2><p><b>${esc(nm(me))}</b>, con chi la fai? Se ci riuscite avanzate di 2 tutti e due.</p><div class="row">${oth(me).map(i=>tb(i)).join('')}</div>`,bg);testa=`<b>${esc(nm(me))}</b> e <b>${esc(nm(o))}</b>`}
 else{const l=[me,...oth(me)].sort((a,b)=>(a-me+S.teams.length)%S.teams.length-(b-me+S.teams.length)%S.teams.length).map(i=>f==='c'?due(S.teams[i]):tocca(S.teams[i]));testa=f==='m'?`Giocano tutti insieme: <b>${esc(lista(l))}</b>`:`${f==='c'?'Una coppia':'Uno'} alla volta: <b>${l.map(esc).join('</b>, <b>')}</b>`}
 const cr=s?`<div class="cro"><div class="clk" id="crn">${s}</div><button id="cra">Avvia il tempo</button></div>`:'',multi=f==='t'||(f==='c'&&!solo()),on=new Set;
 const fin=multi?`<p>Toccate chi ci è riuscito: avanza di 2.</p><div class="row">${ID().map(i=>`<button class="tb" data-t="${i}" aria-pressed="false">${goose(i)}${esc(nm(i))}</button>`).join('')}</div>${btn('ok','Conferma','go')}`
  :f==='c'?`<div class="row">${btn('no','Non riuscita')}${btn('si','Riuscita!','go')}</div>`
  :`<p>${f==='m'?'Chi ha vinto? Avanza di 2 e prende un oggetto.':'Chi ha vinto?'}</p><div class="row">${(f==='s'?[me,o]:ID()).map(i=>tb(i)).join('')}</div>${btn(-1,f==='s'?'Pareggio':'Nessuno')}`;
 const p=show(`<h2>${esc(tit)}</h2><p style="font-size:21px">${esc(txt)}</p><p>${testa}</p>${cr}${fin}`,bg);
 O.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const i=+b.dataset.t;on.has(i)?on.delete(i):on.add(i);b.setAttribute('aria-pressed',on.has(i));beep(620,.05)});
 if(s)$('cra').onclick=()=>{const n=$('crn'),a=$('cra'),ferma2=()=>{clearInterval(tick);n.classList.remove('hot');a.textContent='Riparti da '+s;a.dataset.on='';musica('isola',.45)};if(a.dataset.on){ferma2();n.textContent=s;return}
  a.dataset.on=1;a.textContent='Ferma';musica('sfida',.75);beep(880,.25);const end=Date.now()+s*1000;let ul=99;clearInterval(tick);n.textContent=s;tick=setInterval(()=>{const l=Math.max(0,Math.ceil((end-Date.now())/1000));n.textContent=l;n.classList.toggle('hot',l<=5);if(l!==ul&&l<=5&&l>0)beep(760,.08);ul=l;if(!l){ferma2();n.textContent='Tempo!';beep(990,.5,'square')}},100)};
 const v=await p;hide();
 if(multi){if(on.size){yay();for(const i of on){sta(i,'ok');await move(i,2)}}else last='Stavolta non ci è riuscito nessuno.';return}
 if(f==='c'){if(v==='si'){yay();await move(me,2);await move(o,2)}else last='Prova non riuscita.';return}
 const w=+v;if(w<0)return;yay();await move(w,2);if(f==='s')await move(w===me?o:me,-1);else await ricevi([w])}

async function duello(){const bg=T.duello[1],me=S.turn;
 const o=oth(me).length===1?oth(me)[0]:+await show(`${art('duello')}<h2>Duello</h2><p><b>${esc(nm(me))}</b>, chi viene sfidato? Chi vince avanza di 2, chi perde torna indietro di 1.</p><div class="row">${oth(me).map(i=>tb(i)).join('')}</div>`,bg);
 const d=draw('duello',x=>S.teams.length>2||!/altri/.test(x));const A=S.teams[me],B=S.teams[o],a=esc(tocca(A)),b=esc(tocca(B));let v;
 if(d==='R'&&tOn()&&sq(me).length&&sq(o).length){const tA=perf(a,me),tB=perf(b,o),sc=[0,0];await show(`${art('duello',me,o)}<h2>${a} contro ${b}</h2><p>Riflessi! Quando il telefono diventa <b>verde</b>, toccate più in fretta che potete. Chi tocca sul rosso perde il giro. Vince chi arriva a 2.</p>${btn(1,'Pronti','go')}`,bg);
  for(let gi=1;sc[0]<2&&sc[1]<2;gi++){const dl=1600+rnd(3600),gd='r'+Date.now(),Q={};TV={per:t=>t===tA||t===tB?{k:'rif',gid:gd,d:dl,s:`Giro ${gi}`,cb:x=>{if(Q[t.id]!==undefined)return;Q[t.id]=x.ms<0?1e6:Math.max(80,+x.ms||1e6);if(Object.keys(Q).length===2)setTimeout(()=>res('ok'),300)}}:{k:'attesa',t:`${tA.pl} contro ${tB.pl}`}};const p=show(`<h2>Giro ${gi}</h2><p class="big" style="font-size:64px">${a} ${sc[0]} – ${sc[1]} ${b}</p><p>Occhi sul telefono: quando è verde, toccate!</p>`,bg),h=setTimeout(()=>res('t'),dl+7000);await p;clearTimeout(h);
   const qa=Q[tA.id]??2e6,qb=Q[tB.id]??2e6,f=x=>x>=2e6?'niente':x>=1e6?'troppo presto':x+' ms';if(qa!==qb)sc[qa<qb?0:1]++;yay();if(sc[0]<2&&sc[1]<2)await show(`<h2>${qa===qb?'Pari, si rifà':`Giro a ${qa<qb?a:b}`}</h2><p>${a}: <b>${f(qa)}</b>, ${b}: <b>${f(qb)}</b></p><p class="big" style="font-size:54px">${sc[0]} – ${sc[1]}</p>${btn(1,'Prossimo giro','go')}`,bg)}
  v=sc[0]===2?me:o;await show(`${art('vesti',v)}<h2>Vince ${v===me?a:b}!</h2>${btn(1,'Avanti','go')}`,bg)}
 else if(d==='R'){await show(`${art('duello',me,o)}<h2>${a} contro ${b}</h2><p>Riflessi! iPad piatto sul tavolo, uno per lato. Quando lo schermo diventa <b>verde</b>, toccate la vostra metà. Chi tocca sul rosso perde il giro. Vince chi arriva a 2.</p>${btn(1,'Pronti','go')}`,bg);
  const sc=[0,0];while(sc[0]<2&&sc[1]<2){const p=show(`<button data-v="1">${b}: aspetta</button><button data-v="0">${a}: aspetta</button>`,'#c9281c','rx');let g=false;const h=setTimeout(()=>{g=true;O.firstChild.classList.add('gog');O.querySelectorAll('button').forEach(x=>x.textContent='Tocca!')},1500+rnd(4000));
   O.onpointerdown=e=>{const x=e.target.closest('[data-v]');if(x)res(x.dataset.v)};const r=+await p;O.onpointerdown=null;clearTimeout(h);const win=g?r:1-r;sc[win]++;g?beep(800):boo();
   if(sc[0]<2&&sc[1]<2){await wait(350);await show(`<h2>${g?'Giro a':'Troppo presto! Giro a'} ${win?b:a}</h2><p class="big" style="font-size:54px">${a} ${sc[0]} – ${sc[1]} ${b}</p>${btn(1,'Prossimo giro','go')}`,bg)}}
  v=sc[0]===2?me:o;await wait(350);await show(`${art('vesti',v)}<h2>Vince ${v===me?a:b}!</h2>${btn(1,'Avanti','go')}`,bg)}
 else v=+await show(`<h2>${a} contro ${b}</h2><p style="font-size:26px">${esc(d)}</p><p>Chi ha vinto?</p><div class="row">${tb(me)}${tb(o)}</div>${btn(-1,'Pareggio')}`,bg);
 hide();if(v>=0){sta(v,'duelli');yay();await move(v,2);await move(v===me?o:me,-1)}}

const lead=()=>ID().sort((a,b)=>S.teams[b].pos-S.teams[a].pos);
const IMP=[
['Vento a favore','Avanti di 3.',()=>move(S.turn,3)],
['Vento contrario','Indietro di 3.',()=>move(S.turn,-3)],
['Briciole per gli altri','Tutti gli altri avanzano di 2.',async()=>{for(const i of oth(S.turn))await move(i,2)}],
['Grande rimonta','Chi è più indietro avanza di 4.',()=>move(lead().at(-1),4)],
['Oca raffreddata','Chi è in testa torna indietro di 3.',()=>move(lead()[0],-3)],
['Scambio di nidi','Scambio di posto con chi sta subito davanti. Chi è primo scambia con il secondo.',async()=>{const l=lead(),k=l.indexOf(S.turn),o=l[k?k-1:1],a=S.teams[S.turn],b=S.teams[o];[a.pos,b.pos]=[b.pos,a.pos];place();side();await wait(700)}],
['Ali veloci','Un altro tiro di dado.',()=>'again'],
['Baule','Dentro c\'è un oggetto per voi.',()=>ricevi([S.turn])],['Baule','Dentro c\'è un oggetto per voi.',()=>ricevi([S.turn])],['Baule doppio','Due oggetti in un colpo solo.',()=>ricevi([S.turn,S.turn])],
['Mercatino','Un oggetto per ogni pedina.',()=>ricevi([S.turn,...oth(S.turn)])],
['Pozza di fango','Al prossimo tiro il dado fa solo da 1 a 3. Lo scudo protegge.',async()=>{if(para(S.turn))return parata(S.turn);S.teams[S.turn].st.lento=1}],
['Che fretta!','Alla prossima prova a tempo ci sono 20 secondi in meno. Lo scudo protegge.',async()=>{if(para(S.turn))return parata(S.turn);S.teams[S.turn].st.fretta=1}],
['Tasche bucate','Un oggetto a caso va perso, se ce n\'è uno.',async()=>{const o=S.teams[S.turn].og;if(o.length)o.splice(rnd(o.length),1);side()}],
['Pioggia d\'oro','Tutti avanzano di 2.',async()=>{for(const i of[S.turn,...oth(S.turn)])await move(i,2)}],
['Marea alta','Tutti tornano indietro di 2.',async()=>{for(const i of[S.turn,...oth(S.turn)])await move(i,-2)}],
['Furto con destrezza','Due caselle rubate a chi è in testa. Chi è primo le ruba al secondo.',async()=>{const l=lead(),o=l[0]===S.turn?l[1]:l[0];await move(o,-2);await move(S.turn,2)}],
['Testa o croce','Un avversario lancia una moneta. Chiamata giusta: avanti di 4. Sbagliata: indietro di 2.','moneta'],
['Regalo','Si sceglie un avversario: avanti di 2 entrambi.','regalo']];
W.imprevisto=IMP;
async function sorpresa(){const[t,d,f]=draw('imprevisto');await show(`${art('imprevisto')}<h2>${t}</h2><p style="font-size:24px">${d}</p>${btn(1,'Va bene','go')}`,T.imprevisto[1]);if(f==='moneta'){const g=await show(`<h2>Chiamata giusta?</h2><div class="row">${btn('no','No')}${btn('si','Sì','go')}</div>`,T.imprevisto[1]);hide();return move(S.turn,g==='si'?4:-2)}if(f==='regalo'){const g=+await show(`<h2>A chi lo fate?</h2><div class="row">${oth(S.turn).map(i=>tb(i)).join('')}</div>`,T.imprevisto[1]);hide();await move(S.turn,2);return move(g,2)}hide();return f()}

const sta=(i,k,n=1)=>{const t=S.teams[i];t.k=t.k||{};t.k[k]=(t.k[k]||0)+n};
async function prova(k,fin){last='';let w;if(k==='disegno')w=await sketch(fin);else if(k==='quiz')w=await(fin?classico(true):quiz());else if(k==='emoji')w=await emoji();else if(k==='ordine')w=await ordine();else w=await words(k,fin);
 hide();if(w?.giri){if(!w.giri.length)last='Nessuna risposta giusta.';for(const[i,d]of w.giri){sta(i,'ok');await move(i,d)}return-1}if(w?.pts){if(w.w&&!w.ok)last=`L'ultima era «${w.w}».`;sta(S.turn,w.ok?'ok':'no');if(w.ok){yay();await move(S.turn,2)}const b=Math.max(...w.pts);if(b>0)for(const i of ID())if(w.pts[i]===b)await move(i,1);return-1}if(Array.isArray(w)){if(w.length)yay();for(const i of w){sta(i,'ok');await move(i,2)}return-1}if(w>=0){sta(w,w===S.turn?'ok':'ruba');yay();if(!(fin&&w===S.turn))await move(w,2)}return w}
const DIR={0:0};
async function finale(){const so=solo(),l0=(so?['quiz','ordine']:['mimo','vietate','disegno','famosi']).filter(x=>x!==S.teams[S.turn].fin),k=l0[rnd(l0.length)];S.teams[S.turn].fin=k;if(so)await show(`${art('quiz')}<h2>Prova finale!</h2><p><b>${esc(nm(S.turn))}</b>, una sola domanda: se rispondi bene l'uovo d'oro è tuo.</p>${btn(1,'Fuori la domanda','go')}`,T.quiz[1]);
 const w=await prova(k,true);if(w===S.turn)S.win=S.turn;else last=`${last} ${nm(S.turn)}: si riprova al prossimo turno.`}
let ta;function annuncia(){const e=$('tu');clearTimeout(ta);e.hidden=true;void e.offsetWidth;e.style.setProperty('--c',COL[S.turn]);e.classList.toggle('lungo',nm(S.turn).length>17);e.innerHTML=`${goose(S.turn)}<div><small>Tocca a</small>${esc(nm(S.turn))}!</div>`;e.hidden=false;sfx('domanda');ta=setTimeout(()=>{e.hidden=true},1900)}
const BREVE={mimo:'Zitti e muoversi',gara:'Tutti in gara, insieme',quiz:'Chi lo sa?',bomba:'Passatela, presto!',disegno:'Matita in mano',famosi:'Descrivere senza dire il nome',tutti:'Stesso pensiero, stesso istante',imprevisto:'Cosa ci sarà dentro?',ordine:'Dal primo all\'ultimo',vietate:'Occhio a cosa dite',duello:'Uno contro uno',canta:'A bocca chiusa',emoji:'Che cosa vogliono dire?',abile:'Tutti in piedi',oca:'Avanti ancora!'},UOVO='<path d="M30 0C44 0 54 22 54 37C54 52 43 61 30 61C17 61 6 52 6 37C6 22 16 0 30 0Z" fill="url(#egg)" stroke="#2a2140" stroke-width="3"/>';
async function cartello(ic,t,st,c,ms=1450){const e=$('car');e.className='';e.innerHTML=`<div class="cb" style="--k:${c}"><svg viewBox="-3 -6 66 70">${ic}</svg><div><b>${t}</b><small>${st}</small></div></div>`;e.hidden=false;guardate(t);sfx('vento');setTimeout(()=>sfx('nota',.8,1.3),180);await wait(ms);e.className='esce';sfx('vento',.6,1.3);await wait(270);e.hidden=true;e.innerHTML=''}
/* se una squadra ha gia fatto da poco quel tipo di prova, la casella ne propone un'altra */
function varia(k){const t=S.teams[S.turn],u=t.ult||[],no=x=>u.slice(0,x==='abile'?1:4).includes(x)||x===S.ulti;if(!k||k==='oca'||!no(k))return k;
 const uso=S.uso||{},l=[...new Set(PAT())].filter(x=>x!=='oca'&&x!=='imprevisto'&&!no(x));if(!l.length)return k;const mi=Math.min(...l.map(x=>uso[x]||0)),c=l.filter(x=>(uso[x]||0)===mi);return c[rnd(c.length)]}
const segna=k=>{if(!k||k==='oca')return;const t=S.teams[S.turn];t.ult=[k,...(t.ult||[])].slice(0,4);S.ulti=k;S.uso=S.uso||{};S.uso[k]=(S.uso[k]||0)+1};
async function turn(){if(attesa){$('msg').textContent='Si riparte dopo il brindisi!';return}
 if(busy||S.win!=null)return;hist.push(cp(saved));if(hist.length>12)hist.shift();busy=true;last='';$('tu').hidden=true;M3?.focus(S.turn);side();$('msg').textContent='';beep();guardate('Il dado rotola!');
 try{let again=true;while(again&&S.win==null){again=false;let kk=null;const t=S.teams[S.turn];
  if(t.pos<S.n-1){$('die').disabled=true;const at=S.att,sl=t.st.lento,ff=sl?3:6,fort=!at&&!sl&&rnd(8)===0;S.att=null;delete t.st.lento;
   if(fort||sl){const e=$('bn');e.innerHTML=fort?`${ogi('doppio')}Turno fortunato!`:`${ogi('fango')}Nel fango: da 1 a 3`;e.style.background=fort?'#ffd23e':'#b5713d';e.hidden=false;fort?yay():boo();await wait(1300);e.hidden=true}
   const d1=at?.k==='scelto'?at.v:1+rnd(ff),d2=at?.k==='doppio'||fort?1+rnd(ff):0,n=d1+d2+(at?.k==='turbo'?3:0);
   sfx('agita');if(M3)await M3.roll(d1,d2);face(d1);
   M3?.mark(Math.min(t.pos+n,S.n-1));await wait(120);await move(S.turn,n,true);
   while(type(t.pos)==='oca'){$('msg').textContent=`Oca! Avanzate di altri ${n}`;yay();M3?.mark(Math.min(t.pos+n,S.n-1));await wait(900);await move(S.turn,n,true)}
   const ty=type(t.pos);M3?.gesto(S.turn,'gesture-positive');await wait(350);kk=varia(ty);if(kk)await cartello(T[kk][2],T[kk][0],kk!==ty?'Quella l\'avete già fatta: si cambia!':BREVE[kk],T[kk][1]);else{sfx('rullo',.8);await cartello(UOVO,'Il nido!','L\'uovo d\'oro è a un passo','#ffd23e',1900)}M3?.mark(-1)}
  const k=kk||type(t.pos);segna(k);
  if(t.pos===S.n-1)await finale();else if(k==='tutti')await tutti();else if(k==='bomba')await bomba();else if(k==='gara')await gara();else if(k==='abile')await abile();else if(k==='duello')await duello();else if(k==='imprevisto')again=(await sorpresa())==='again';else await prova(k)}}
 finally{$('bn').hidden=true;hide();M3?.mark(-1)}
 if(S.win==null&&!S.sprint&&S.teams.some(t=>t.pos>=S.n-7)){S.sprint=1;sfx('fretta');await cartello(UOVO,'Sprint finale!',`${esc(nm(lead()[0]))}: mancano ${S.n-1-S.teams[lead()[0]].pos} caselle`,'#ff8f5a',1900)}
 busy=false;if(S.win!=null){save();return over()}
 const l=last;S.turn=(S.turn+1)%S.teams.length;save();side();if(l)$('msg').textContent=`${l} Tocca a ${nm(S.turn)}.`;if(attesa)$('msg').textContent='Dado fermo: preparate i bicchieri, si riparte dopo il brindisi!';else annuncia()}
const TIT=[['ruba','Ladro di punti','punti rubati','punto rubato'],['gare','Dita d\'acciaio','gare vinte','gara vinta'],['duelli','Re del ring','duelli vinti','duello vinto'],['ok','Mente brillante','prove superate','prova superata'],['ogg','Collezionista','oggetti usati','oggetto usato'],['ind','Montagne russe','caselle perse','casella persa']];
function premi(){const o={},us=new Set,l=[];S.teams.forEach((t,i)=>TIT.forEach(([k],j)=>{const v=t.k?.[k]||0;if(v)l.push([v/(1+Math.max(0,...S.teams.map((x,q)=>q===i?0:x.k?.[k]||0))),i,j,v])}));l.sort((a,b)=>b[0]-a[0]).forEach(([,i,j,v])=>{if(!o[i]&&!us.has(j)){o[i]=[TIT[j][1],`${v} ${TIT[j][v===1?3:2]}`];us.add(j)}});ID().forEach(i=>o[i]=o[i]||['Spirito olimpico','l\'importante è partecipare']);return o}
function registra(){if(S.reg)return;S.reg=1;save();let a;try{a=JSON.parse(get('dx-albo')||'null')}catch{}a=a&&a.v?a:{v:{},p:[]};S.teams.forEach((t,i)=>t.p.forEach(n=>{const x=a.v[n]=a.v[n]||[0,0];x[1]++;if(i===S.win)x[0]++}));a.p.unshift([RD.now(),nm(S.win),S.teams.length]);a.p=a.p.slice(0,20);put('dx-albo',JSON.stringify(a))}
async function over(){registra();side();if(!S.vista){S.vista=1;save();sfx('rullo');show(`<div class="attesa2">L'uovo d'oro<br>va a…</div>`,'#1c1046','buio');await wait(2050);fanfara();sfx('applauso');
  await show(`${[...Array(44)].map((_,i)=>`<i class="cf" style="left:${rnd(100)}%;background:${[...COL,'#1fa0ae','#fff'][i%8]};animation-delay:-${rnd(30)/10}s"></i>`).join('')}${art('vince',S.win)}<h2>${solo()?'Vince':'Vincono'} ${esc(nm(S.win))}!</h2><p>L'uovo d'oro è ${solo()?'suo':'loro'}.</p>${btn('c','Classifica e premi','go')}`,'#ffd65c')}
 const pr=premi(),cl=[S.win,...lead().filter(i=>i!==S.win)];sfx('fretta',.7);const v=await show(`<h2>Classifica finale</h2><div class="fin">${cl.map((i,q)=>`<div style="--c:${COL[i]};--i:${q}"><u>${q+1}°</u>${goose(i)}<span><b>${esc(nm(i))}</b><small>${i===S.win?'Uovo d\'oro':'Casella '+S.teams[i].pos} · ${pr[i][1]}</small></span><span class="co">${pr[i][0]}</span></div>`).join('')}</div><div class="row">${btn('r','Rivincita','go')}${btn('a','Albo d\'oro')}${btn('n','Menu principale')}</div>`,'#a9dcff');
 if(v==='a'){await albo();return over()}hide();if(r2(v))begin(S.teams.map(t=>t.p));else home()}
const r2=v=>v==='r';
async function albo(){let a;try{a=JSON.parse(get('dx-albo')||'null')}catch{}const l=a?Object.entries(a.v).sort((x,y)=>y[1][0]-x[1][0]||x[1][1]-y[1][1]).slice(0,12):[];await show(`<h2>Albo d'oro</h2>${l.length?`<div class="alb">${l.map(([n,[v,p]])=>`<div><span>${esc(n)}</span><span>${v} ${v===1?'vittoria':'vittorie'} su ${p}</span></div>`).join('')}</div><p class="cre">Ultima partita: ${new RD(a.p[0][0]).toLocaleDateString('it-IT')}, ${a.p[0][2]>1?'vittoria di':''} ${esc(a.p[0][1])}.</p>`:'<p>Ancora nessuna partita finita. Il primo uovo d\'oro è tutto da conquistare.</p>'}${btn('ok','Chiudi','go')}`,'#ffd65c');hide()}
/* come si gioca */
const PASSI=[['famosi','Conquistate l\'uovo d\'oro','Risalite l\'isola casella dopo casella. Vince chi arriva al nido e supera la prova finale.'],['gara','Tirate il dado','A ogni turno si tira e si avanza. La casella d\'arrivo decide la prova, uguale per squadre e singoli.'],['mimo','Superate la prova','Prova riuscita: avanti di 2. A squadre, se sbagliate, gli altri possono rubarvi il punto.'],['imprevisto','Usate gli oggetti','Doppio dado, scudo, fango, ladro. Si toccano sotto il dado prima di tirare, uno per turno.'],['quiz','Occhio al finale','Nel nido vi aspetta l\'ultima prova. Se la sbagliate si riprova al turno dopo, e intanto gli altri arrivano.']];
async function guida(){for(let i=0;i<PASSI.length;){const[k,t,d]=PASSI[i],v=await show(`${art(k,0,1)}<h2>${t}</h2><p>${d}</p><div class="pun2">${PASSI.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div><div class="row">${i?btn('x','Indietro'):btn('s','Salta')}${btn('a',i===PASSI.length-1?'Ho capito':'Avanti','go')}</div>`,T[k][1]);if(v==='s')break;i+=v==='x'?-1:1}hide()}

/* musica: brani originali, in ciclo senza stacchi. Parte al primo tocco. */
const GEN=[['Lounge','isola2',100,'Funk rilassato, tromba in sordina'],['Tech house','g-techhouse',60.9524,'Cassa dritta e basso, da serata'],['Lo-fi','g-lofi',73.8462,'Lento e morbido, per chiacchierare'],['Synthwave','g-synthwave',76.8000,'Sintetizzatori anni 80'],['Reggaeton','g-reggaeton',61.2766,'Ritmo latino estivo'],['Bossa nova','g-bossa',72.7273,'Chitarra e piano, da aperitivo']],VOL=[0,.16,.42],LIV=['no','bassa','sì'],BR={};let gen=0,liv=2,suona=null,vuole='isola',nodo=null,vg=null,abbassa=1;
function audio(){try{ac=ac||new(window.AudioContext||webkitAudioContext)();if(ac.state!=='running')ac.resume();caricaSuoni()}catch{}return ac}
const pezzo=n=>n==='isola'?GEN[gen][1]:n+'2',giro=k=>k==='sfida2'?33.1034:(GEN.find(g=>g[1]===k)||[])[2];
async function brano(n){if(BR[n]!==undefined)return BR[n];for(const g of GEN)if(g[1]!==n&&g[1]!==suona&&BR[g[1]]&&n!=='sfida2'&&n!=='vittoria2')delete BR[g[1]];BR[n]=null;try{const r=await fetch(n+'.mp3'),b=await r.arrayBuffer();BR[n]=await new Promise((ok,no)=>{const p=ac.decodeAudioData(b,ok,no);p&&p.catch&&p.catch(no)})}catch(e){console.warn('musica',e);delete BR[n];return null}return BR[n]}
function volume(s=.5){if(vg&&ac){const g=vg.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(VOL[liv]*abbassa,t+s)}}
async function musica(n,b=1){vuole=n;abbassa=b;if(!ac||!liv)return volume();const k=pezzo(n);if(suona===k)return volume();const x=await brano(k);if(!x||vuole!==n||pezzo(n)!==k||suona===k||!liv)return;ferma(.6);suona=k;vg=ac.createGain();vg.gain.value=0;nodo=ac.createBufferSource();nodo.buffer=x;nodo.loop=true;nodo.loopStart=.1;nodo.loopEnd=.1+giro(k);nodo.connect(vg).connect(ac.destination);nodo.start(0,.1);volume(.9)}
function ferma(s=.4){if(!nodo)return;const a=nodo,g=vg.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+s);a.stop(t+s+.05);nodo=vg=suona=null}
async function fanfara(){if(!ac||!liv)return;const x=await brano('vittoria2');if(!x)return;ferma(.2);vuole='fine';const g=ac.createGain(),a=ac.createBufferSource();g.gain.value=VOL[liv]*1.3;a.buffer=x;a.connect(g).connect(ac.destination);a.start();setTimeout(()=>{if(vuole==='fine')musica('isola',.6)},6400)}
function etM(){$('bMus').textContent='Musica';$('bMus2').textContent=liv?'Musica':'Musica: no'}
$('bMus').onclick=$('bMus2').onclick=async()=>{if(busy)return;audio();
 for(;;){const p=show(`<h2>Che musica mettiamo?</h2><p>Tocca un genere per ascoltarlo. Nelle prove a tempo parte sempre il brano della sfida.</p><div class="opts gen">${GEN.map(([n,,,d],i)=>`<button data-v="g${i}" aria-pressed="${!!liv&&i===gen}"><b>${n}</b><small>${d}</small></button>`).join('')}</div><p>Volume</p><div class="seg" style="width:min(420px,100%)">${[['0','Spenta'],['1','Bassa'],['2','Normale']].map(([k,n])=>`<button data-v="v${k}" aria-pressed="${liv===+k}">${n}</button>`).join('')}</div>${btn('ok','Fatto','go')}`,'#bfe9f2');musica('isola',1);
  const v=await p;if(v==='ok')break;if(v[0]==='g'){gen=+v[1];if(!liv)liv=2}else{liv=+v[1];if(!liv)ferma()}etM();put('dx-musica',liv);put('dx-genere',gen)}
 hide()};
{const g=get('dx-genere');if(g!==null&&GEN[+g])gen=+g;const m=get('dx-musica');if(m!==null&&LIV[+m])liv=+m;etM()}
for(const e of['pointerup','touchend','click'])addEventListener(e,()=>{const a=audio();if(a&&liv&&!suona&&vuole!=='fine')musica(vuole,abbassa)},{passive:true});
document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend():ac.resume()});addEventListener('contextmenu',e=>e.preventDefault());addEventListener('gesturestart',e=>e.preventDefault());

/* guardaroba */
const lkok=a=>Array.isArray(a)&&(a.forEach(l=>{if(l&&l.a>17)l.a=l.a===18?17:l.a%18}),1)&&a.length>=3&&a.length<=6&&a.every(l=>l&&PETS[l.a]&&TIN[l.c]&&'hfn'.split('').every(k=>PARTI[k][1][l[k]]))&&new Set(a.map(l=>l.c)).size===a.length;
const riempi=a=>{a=a.map(l=>({...l}));while(a.length<6){const l={...LK0[a.length]};if(a.some(x=>x.c===l.c))l.c=TIN.findIndex((_,j)=>!a.some(x=>x.c===j));a.push(l)}return a},tinta=(i,c)=>{const w=LK.findIndex((q,k)=>k!==i&&q.c===c);if(w>=0)LK[w].c=LK[i].c;LK[i].c=c},quanti=()=>gioca()?S.teams.length:taglie().length;
function vesti(){LK.forEach((l,i)=>{COL[i]=TIN[l.c][1];if(M3)AV[i]=M3.ritratto(l);const b=$('bg'+i);if(b){b.style.setProperty('--c',COL[i]);b.innerHTML=goose(i)+'<span>Cambia</span>'}});M3&&M3.aspetto(LK.slice(0,quanti()))}
const gioca=()=>S&&(S.lib||!$('play').hidden),chi=i=>gioca()?nm(i):lista(gruppi()[i]);
async function guardaroba(i){let y=0;
 for(;;){const l=LK[i],th=(q,z)=>`<img src="${M3.ritratto(q,208,z)}" alt="">`;
  const p=show(`<div class="seg" style="grid-template-columns:repeat(${quanti()>3&&innerWidth<900?3:quanti()},minmax(0,1fr))">${[...Array(quanti()).keys()].map(j=>`<button data-v="t${j}" aria-pressed="${j===i}">${esc(chi(j))}</button>`).join('')}</div><div class="ew"><div class="ep">${art('vesti',i)}<div class="row">${btn('r','A caso')}${btn('ok','Fatto','go')}</div></div><div class="eo" id="eo"><h3>Colore di maglia e base</h3><div class="sw">${TIN.map(([n,c],j)=>`<button data-v="c${j}" aria-label="${n}" aria-pressed="${l.c===j}" style="background:${c}" ${LK.some((q,w)=>w!==i&&w<quanti()&&q.c===j)?'disabled':''}></button>`).join('')}</div><h3>Animale</h3><div class="pt">${PETS.map(([n],j)=>`<button data-v="a${j}" aria-pressed="${l.a===j}">${th({a:j,c:0,h:0,f:0,n:0},'tutto')}<span>${n}</span></button>`).join('')}</div>${'hfn'.split('').map(k=>`<h3>${PARTI[k][0]}</h3><div class="pt">${PARTI[k][1].map((n,j)=>`<button data-v="${k}${j}" aria-pressed="${l[k]===j}">${th({a:l.a,c:0,h:0,f:0,n:0,[k]:j},k==='n'?'collo':'testa')}<span>${n}</span></button>`).join('')}</div>`).join('')}</div></div>`,'#bfe9f2','ed');
  M3.misura();$('eo').scrollTop=y;const v=await p;y=$('eo')?.scrollTop||0;beep(620,.06);
  if(v==='ok')break;if(v[0]==='t'){i=+v[1];y=0;continue}
  if(v==='r'){const lib=TIN.map((_,j)=>j).filter(j=>!LK.some((q,w)=>w!==i&&w<quanti()&&q.c===j));tinta(i,lib[rnd(lib.length)]);Object.assign(LK[i],{a:rnd(PETS.length),h:rnd(9),f:rnd(6),n:rnd(6)})}
  else if(v[0]==='c')tinta(i,+v.slice(1));else l[v[0]]=+v.slice(1);
  vesti();put('dx-look',JSON.stringify(LK))}
 hide();if(gioca()){board();side()}else M3.aspetto(LK.slice(0,quanti()))}

$('ogg').onclick=e=>{const k=e.target.closest('[data-o]')?.dataset.o;if(k)usa(k)};

/* avvio */
/* chi gioca: singoli (2-6) o squadre da 2 a 4 persone (4-12 giocatori, 2-6 squadre) */
let CF={solo:false,g:6,s:3,ab:0,no:'',fe:null};const NM=Array(12).fill('');
const limiti=()=>CF.solo?[2,6]:[4,12],lims=()=>[Math.max(2,Math.ceil(CF.g/4)),Math.min(6,Math.floor(CF.g/2))],stringi=(v,[a,b])=>Math.max(a,Math.min(b,v));
const assesta=()=>{CF.g=stringi(CF.g,limiti());CF.s=stringi(CF.s,lims())};
const taglie=()=>CF.solo?Array(CF.g).fill(1):[...Array(CF.s)].map((_,i)=>Math.floor(CF.g/CF.s)+(i<CF.g%CF.s?1:0));
const nomi=()=>NM.slice(0,CF.g).map((n,i)=>n.trim()||`Giocatore ${i+1}`),gruppi=()=>{const a=nomi();let k=0;return taglie().map(n=>a.slice(k,k+=n))};
const keep=()=>put('dx-nomi',JSON.stringify([NM,N,CF]));
const auto=()=>{const d=new RD,k=(d.getMonth()+1)*100+d.getDate();return k>=1229||k===101},festa=()=>CF.fe==null?auto():!!CF.fe;
function vestiFesta(){const f=festa();document.body.classList.toggle('notte',f);['bFes','bFes2'].forEach(i=>$(i).setAttribute('aria-pressed',f));M3?.notte(f);if(f&&get('dx-capp')!=='1'){put('dx-capp','1');LK.forEach(l=>{if(!l.h)l.h=6});put('dx-look',JSON.stringify(LK));return true}}
async function capodanno(){if(busy)return;for(;;){const v=await show(`<h2>Capodanno</h2><p>Isola di notte con luci e fuochi, domande sul 2026 e sulle tradizioni.</p><div class="seg" style="grid-template-columns:1fr 1fr;width:min(420px,100%)"><button data-v="1" aria-pressed="${festa()}">Isola di notte</button><button data-v="0" aria-pressed="${!festa()}">Isola di giorno</button></div><p>Il 31 dicembre, dalle 23:50, in alto parte il conto dei minuti. Alle 23:58 il dado si ferma e a mezzanotte si brinda. Poi si riprende da dove eravate.</p>${btn('p','Prova il conto alla rovescia')}${btn('ok','Fatto','go')}`,'#2b2a6b');
  if(v==='1'||v==='0'){CF.fe=+v;keep();if(vestiFesta())vesti();continue}hide();if(v==='p')await mezzanotte(RD.now()+13000,true);break}}
/* mezzanotte: il gioco si mette in pausa, conto alla rovescia, fuochi e ripresa */
const alle12=()=>{const d=new RD;return d.getMonth()===11&&d.getDate()===31?new RD(d.getFullYear()+1,0,1).getTime()-d.getTime():Infinity};let inCorso=false,fatto=false;
async function mezzanotte(fine,prova){if(inCorso)return;inCorso=true;pausa=RD.now();const e=$('mezz'),an=new RD(fine+(prova?2e10:1000)).getFullYear(),chi2=S&&gioca()?S.teams.flatMap(t=>t.p):nomi();if(TEL.attivo())TEL.sospendi({k:'mezza',fine:RD.now()+(fine-RD.now())});e.hidden=false;e.className='';e.innerHTML=`<canvas id="fuo"></canvas><div class="mt"><p>${prova?'Prova':'Tutti in piedi, bicchieri pronti!'}</p><div id="mn"></div></div>`;musica('sfida',.8);
 await new Promise(ok=>{let u=-1;const it=setInterval(()=>{const l=Math.ceil((fine-RD.now())/1000);if(l<=0){clearInterval(it);return ok()}if(l===u)return;u=l;const n=$('mn');n.textContent=l;n.className=l<=10?'gr':'';void n.offsetWidth;n.classList.add('pop');l<=10?sfx('conta',1.2,1+(10-l)*.07):sfx('toc',.7)},60)});
 e.className='si';e.querySelector('.mt').innerHTML=`<h2>Buon ${an}!</h2><p>Auguri ${esc(lista(chi2))}</p><button id="mok">${S&&gioca()?'Riprendi la partita':'Torna al gioco'}</button>`;const stop=fuochi($('fuo'));fanfara();sfx('applauso');
 await new Promise(ok=>{setTimeout(()=>{$('mok').onclick=ok},1200)});stop();e.hidden=true;e.innerHTML='';fermo+=RD.now()-pausa;pausa=0;inCorso=false;attesa=false;TEL.riprendi();if(vuole==='fine')vuole='isola';musica(O.hidden?'isola':$('clk')?'sfida':'isola',.6);if(gioca()&&!busy)side()}
function fuochi(c){const x=c.getContext('2d'),q=Math.min(1.5,devicePixelRatio||1),C2=['#ff5a7a','#ffd23e','#5fe3ff','#a583ff','#7dff9a','#ff9a3e','#ffffff'];let P=[],va=true,pr=0,la=0;const dim=()=>{c.width=innerWidth*q;c.height=innerHeight*q};dim();
 const giro2=ms=>{if(!va)return;requestAnimationFrame(giro2);const dt=Math.min(.05,(ms-la)/1000||.016);la=ms;if(c.width!==Math.round(innerWidth*q)&&Math.abs(c.width-innerWidth*q)>2)dim();x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.16)';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='lighter';
  if((pr-=dt)<0&&P.length<900){pr=.28+Math.random()*.5;const X=c.width*(.1+Math.random()*.8),Y=c.height*(.1+Math.random()*.45),k=C2[rnd(7)],k2=C2[rnd(7)],n=70+rnd(50),v=c.height*(.16+Math.random()*.2),an2=rnd(3)===0;for(let i=0;i<n;i++){const a=Math.random()*6.283,w=v*(an2?(.92+Math.random()*.08):Math.sqrt(Math.random()));P.push({x:X,y:Y,u:Math.cos(a)*w,w:Math.sin(a)*w,l:1.1+Math.random()*.9,k:i%3?k:k2})}sfx('scoppio',.28,.9+Math.random()*.6)}
  P=P.filter(p=>(p.l-=dt)>0);for(const p of P){p.u*=1-dt*1.5;p.w=p.w*(1-dt*1.5)+c.height*.09*dt;p.x+=p.u*dt;p.y+=p.w*dt;x.globalAlpha=Math.min(1,p.l*1.3);x.fillStyle=p.k;x.beginPath();x.arc(p.x,p.y,(1.3+p.l)*q,0,7);x.fill()}x.globalAlpha=1};requestAnimationFrame(giro2);return()=>{va=false}}
setInterval(()=>{const l=alle12(),z=$('mz');if(inCorso||fatto||CF.fe===0||l>600500){z.hidden=true;if(!inCorso)attesa=false;return}
 z.hidden=false;const s=Math.ceil(l/1000);z.textContent=`Mezzanotte tra ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
 if(l<=120000&&!attesa){attesa=true;if(!busy&&gioca()){$('tu').hidden=true;$('msg').textContent='Dado fermo: preparate i bicchieri, si riparte dopo il brindisi!'}}
 if(l<=30500){fatto=true;z.hidden=true;mezzanotte(RD.now()+l)}},500);
$('bFes').onclick=$('bFes2').onclick=capodanno;
function abil(){document.querySelectorAll('#abi [data-ab]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.ab===CF.ab));$('abo').hidden=!CF.ab;const n=Object.keys(OGC).length-CF.no.length;$('abo').textContent=`Oggetti per le prove: ${n} su ${Object.keys(OGC).length}`}
async function oggettiCasa(){const p=show(`<h2>Cosa avete in casa?</h2><p>Togliete quello che manca: usciranno solo prove che potete fare. Circa un quarto non richiede oggetti.</p><div class="opts ogl">${Object.entries(OGC).map(([k,n])=>`<button data-o="${k}" aria-pressed="${!CF.no.includes(k)}">${n}</button>`).join('')}</div>${btn('ok','Fatto','go')}`,T.abile[1]);
 O.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const k=b.dataset.o;CF.no=CF.no.includes(k)?CF.no.replace(k,''):CF.no+k;b.setAttribute('aria-pressed',!CF.no.includes(k));beep(620,.05)});await p;keep();hide();abil()}
function modulo(){abil();const t=taglie();let k=0;const step=(id,et,v,[a,b])=>`<div class="stp"><span>${et}</span><button data-s="${id}-1" aria-label="Meno ${et}" ${v<=a?'disabled':''}>−</button><b>${v}</b><button data-s="${id}1" aria-label="Più ${et}" ${v>=b?'disabled':''}>+</button></div>`;
 document.querySelectorAll('#modo button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.m==='solo')===CF.solo));
 $('conta').innerHTML=step('g','Giocatori',CF.g,limiti())+(CF.solo?'':step('s','Squadre',CF.s,lims()));
 $('pairs').className=(CF.solo?'sol ':'')+(t.length>3?'tanti':'');
 $('pairs').innerHTML=t.map((n,i)=>`<div class="pair"><button class="bg" id="bg${i}" aria-label="Personalizza la pedina ${i+1}"></button><div class="nms">${[...Array(n)].map(()=>{const j=k++;return`<input id="n${j}" maxlength="14" autocomplete="off" aria-label="Giocatore ${j+1}" placeholder="Giocatore ${j+1}" value="${esc(NM[j])}">`}).join('')}</div></div>`).join('');
 t.forEach((_,i)=>$('bg'+i).onclick=()=>guardaroba(i));$('pairs').querySelectorAll('input').forEach(e=>e.oninput=()=>{NM[+e.id.slice(1)]=e.value;keep()});
 $('mix').hidden=CF.solo;$('mix').textContent='Mescola le squadre a caso';seg();vesti()}
const SVGD=document.querySelector('defs').outerHTML+$('goose').outerHTML;
const ICO={"tel":"<span class=\"ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3zM11 17.500h2\"/></svg></span>", "play": "<span class=\"ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 5l12 7-12 7z\" fill=\"#fff\"/></svg></span>", "piu": "<span class=\"ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg></span>", "lib": "<span class=\"ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1zM12 6v14\"/></svg></span>", "cop": "<span class=\"ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 4h10v6a5 5 0 0 1-10 0zM7 6H4c0 4 1 5 3 5M17 6h3c0 4-1 5-3 5M12 15v4M8 20h8\"/></svg></span>", "ing": "<span class=\"ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"3.4\"/><path d=\"M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2\"/></svg></span>", "men": "<span class=\"ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 7h16M4 12h16M4 17h16\"/></svg></span>", "ind": "<span class=\"ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10\" transform=\"translate(0 -3)\"/></svg></span>", "gri": "<span class=\"ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z\"/></svg></span>", "usc": "<span class=\"ic\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M10 4H5v16h5M14 8l4 4-4 4M18 12H9\"/></svg></span>"};
/* sala: codice QR ed elenco dei telefoni */
async function qr(){if(!window.qrcode)await new Promise((o,n)=>{const s=document.createElement('script');s.src='lib/qrcode.js';s.onload=o;s.onerror=n;document.head.append(s)});const z=window.qrcode(0,'M');z.addData(TEL.indirizzo());z.make();return z.createSvgTag({cellSize:4,margin:0,scalable:true})}
const elenco=()=>{const v=TEL.vivi();return`<p class="stc">${TEL.errore?esc(TEL.errore):!TEL.collegato?'Mi collego a internet…':v.length?`${v.length} ${v.length===1?'telefono collegato':'telefoni collegati'}`:'Pronto: aspetto i telefoni'}</p><div class="row">${v.map(t=>`<span class="tb sta si">${esc(t.pl||t.nm||'…')}</span>`).join('')}</div>`};
function saluta(t){if(t&&!gioca()&&t.nm)TEL.manda(t,{k:'attesa',t:`Ci sei, ${t.nm}!`,s:'Aspetta che inizi la partita.'})}
TEL.su(t=>{if(t){if(gioca()){if(!t.pl)chiSei(t);else if(rispec)rispec();else riposo()}else saluta(t)}const e=$('sale');if(e)e.innerHTML=elenco();if($('nTel'))$('nTel').textContent=TEL.attivo()?TEL.vivi().length:''});
async function sala(){TEL.avvia(get('dx-tel2')||'');put('dx-tel2',TEL.code);let q='';try{q=await qr()}catch{}const inP=gioca(),v=await show(`<h2>Telefoni</h2><div class="sala"><div class="qr">${q}</div><div><p>Inquadrate il codice con la fotocamera e scrivete il nome.</p><p class="cod">${TEL.code}</p><p class="cre">Senza fotocamera: ${esc(TEL.indirizzo().replace(/^https?:\/\//,'').replace(/#.*/,''))}</p></div></div><div id="sale">${elenco()}</div><div class="row">${inP?'':btn('u','Gioca con questi nomi','go')+btn('v','Solo gare veloci')}${btn('ok',inP?'Torna alla partita':'Chiudi',inP?'go':'')}</div><p class="cre">Le parole segrete arrivano solo sui telefoni: lo schermo può stare sulla TV. Basta un telefono per squadra, meglio uno a testa.</p>`,'#9fd8f5','menu');hide();
 if(v==='u'){const n=TEL.vivi().map(t=>t.nm).filter(Boolean),u=[...new Set(n)];u.slice(0,12).forEach((x,i)=>NM[i]=x);for(let i=u.length;i<12;i++)NM[i]='';if(u.length>1){CF.g=Math.min(12,u.length);if(CF.g<4)CF.solo=true;if(!CF.solo)CF.s=Math.max(2,Math.floor(CF.g/2));else CF.g=Math.min(6,CF.g);assesta()}keep();setup()}else if(v==='v')await libere();else if(inP)riposo()}
if(get('dx-tel2'))TEL.avvia(get('dx-tel2'));
/* menu principale, pausa, impostazioni */
function home(){$('play').hidden=true;$('setup').hidden=true;$('home').hidden=false;const c=saved&&saved.win==null&&saved.teams?.length>1;$('vm').innerHTML=(c?`<button class="pr" data-m="c" style="--i:0">${ICO.play}<span>Continua<small>Tocca a ${esc(lista(saved.teams[saved.turn].p))}</small></span></button>`:'')+`<button class="${c?'':'pr'}" data-m="n" style="--i:1">${c?ICO.piu:ICO.play}<span>Nuova partita</span></button><button data-m="t" style="--i:2">${ICO.tel}<span>Telefoni come joystick<small>Con lo schermo sulla TV</small></span></button><button data-m="v" style="--i:2">${ICO.play}<span>Gare veloci<small>Kart, cavalli e le altre, senza tabellone</small></span></button><button data-m="g" style="--i:2">${ICO.lib}<span>Come si gioca</span></button><div class="due2"><button data-m="a" style="--i:3">${ICO.cop}<span>Albo d'oro</span></button><button data-m="i" style="--i:4">${ICO.ing}<span>Opzioni</span></button></div>`;vesti();M3?.titolo(N);M3?.misura()}
$('tap').onclick=()=>{audio();$('home').classList.add('pronto');setTimeout(()=>sfx('via',.8),250);M3?.misura();try{document.documentElement.requestFullscreen&&0}catch{}};
$('vm').onclick=async e=>{const m=e.target.closest('[data-m]')?.dataset.m;if(!m)return;if(m==='c'){S=cp(saved);N=S.n;enter()}else if(m==='n')setup();else if(m==='t')await sala();else if(m==='v')await libere();else if(m==='g')await guida();else if(m==='a')await albo();else await opzioni()};
function passo(n){$('p1').hidden=n!==1;$('p2').hidden=n!==2;$('form').scrollTop=0}
$('av1').onclick=()=>passo(2);$('in2').onclick=()=>passo(1);$('in1').onclick=home;
function setup(){$('play').hidden=true;$('home').hidden=true;$('setup').hidden=false;passo(1);modulo();M3?.titolo(N);M3?.misura()}
let GQ=get('dx-gra')||'auto';{const x=get('dx-fx');if(x!==null&&FXV[+x]!==undefined)fxl=+x}
async function opzioni(){for(;;){const sg=(p,l,c)=>`<div class="seg">${l.map(([k,n])=>`<button data-v="${p}${k}" aria-pressed="${String(k)===String(c)}">${n}</button>`).join('')}</div>`;const p=show(`<h2>Opzioni</h2><div class="rig"><span>Musica</span>${sg('v',[[0,'Spenta'],[1,'Bassa'],[2,'Normale']],liv)}<span>Genere</span><div class="seg gn">${GEN.map(([n],i)=>`<button data-v="g${i}" aria-pressed="${i===gen}">${n}</button>`).join('')}</div><span>Effetti</span>${sg('f',[[0,'Spenti'],[1,'Bassi'],[2,'Normali']],fxl)}<span>Grafica</span>${sg('q',[['auto','Automatica'],['alta','Massima'],['fluida','Più fluida']],GQ)}<span>Atmosfera</span><div class="seg" style="grid-template-columns:1fr 1fr"><button data-v="n0" aria-pressed="${!festa()}">Giorno</button><button data-v="n1" aria-pressed="${festa()}">Capodanno</button></div></div><div class="row">${festa()?btn('p','Prova la mezzanotte'):''}${btn('ok','Fatto','go')}</div><p class="cre">Un gioco dello Studio Guille, realizzato con Claude. Personaggi, isola, musiche e prove originali. Parte degli effetti sonori: Kenney (CC0). Motore 3D: three.js.</p>`,'#9fd8f5','menu');musica('isola',1);
  const v=await p,k=v.slice(1);if(v==='ok')break;if(v==='p'){hide();await mezzanotte(RD.now()+13000,true);continue}if(v[0]==='v'){liv=+k;if(!liv)ferma();put('dx-musica',liv)}else if(v[0]==='g'){gen=+k;if(!liv)liv=2;put('dx-genere',gen);put('dx-musica',liv)}else if(v[0]==='f'){fxl=+k;put('dx-fx',fxl);sfx('bene')}else if(v[0]==='q'){GQ=k;put('dx-gra',k);M3?.grafica(k)}else if(v[0]==='n'){CF.fe=+k;keep();if(vestiFesta())vesti()}etM()}hide()}
async function pausaMenu(){if(busy)return;const v=await show(`<h2>Pausa</h2><div class="vv"><button data-v="r">${ICO.play}Riprendi</button><button data-v="t">${ICO.tel}Telefoni</button><button data-v="g">${ICO.lib}Regole</button><button data-v="o">${ICO.ing}Opzioni</button><button data-v="e">${ICO.usc}Menu principale</button></div><p class="cre">La partita resta salvata: la riprendete con «Continua».</p>`,'#a583ff','menu');hide();if(v==='t')await sala();else if(v==='g')await $('bRules').onclick();else if(v==='o')await opzioni();else if(v==='e')home()}
$('bMen').onclick=pausaMenu;$('bLeg').onclick=()=>{const l=$('lg');l.hidden=!l.hidden;$('bLeg').setAttribute('aria-pressed',!l.hidden);M3?.misura()};
function begin(p){const decks={};S={v:1,dv:4,n:N,ab:CF.ab,turn:rnd(p.length),teams:p.map(p=>({p,pos:0,perf:rnd(p.length),og:['doppio'],st:{}})),decks,win:null};hist=[];save();enter();M3?.volo();const x=S;setTimeout(()=>{if(S===x&&!busy&&gioca()&&O.hidden)annuncia()},matchMedia('(prefers-reduced-motion:reduce)').matches?200:4100)}
function board(){M3?.aspetto(LK.slice(0,S.teams.length));M3?.gioco(S)}
function place(){M3?.place()}
function enter(){busy=false;S.teams.forEach(t=>{t.og=t.og||['doppio'];t.st=t.st||{}});$('setup').hidden=true;$('home').hidden=true;$('play').hidden=false;face(6);side();legenda();disponi();board();TEL.vivi().forEach(t=>{if(t.pl&&!S.teams.some(x=>x.p.some(n=>TEL.pari(n,t.pl))))t.pl=''});riposo();if(S.win!=null)over()}
/* in verticale la legenda sta sopra il pannello del dado */
function disponi(){const v=innerHeight>innerWidth||innerWidth<=760,t=$('tira').getBoundingClientRect();$('lg').style.bottom=v?innerHeight-t.top+10+'px':''}
$('teams').onclick=e=>{const d=e.target.closest('.tm');if(d&&!busy)guardaroba([...$('teams').children].indexOf(d))};
const seg=()=>{const f=(.4+.2*taglie().length)*(1+.08*CF.ab);document.querySelectorAll('#len button').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.n===N);b.textContent=Math.round({28:30,40:45,54:60}[b.dataset.n]*f/5)*5+' min'})};
const cambia=()=>{assesta();keep();modulo();M3?.misura()};
$('modo').onclick=e=>{const m=e.target.dataset?.m;if(m){CF.solo=m==='solo';if(CF.solo)CF.g=Math.min(6,CF.g);cambia()}};
$('conta').onclick=e=>{const v=e.target.dataset?.s;if(!v)return;const p=CF.g/CF.s;CF[v[0]]+=+v.slice(1);if(v[0]==='g'&&!CF.solo&&CF.g%2===0&&p<=2.5)CF.s=CF.g/2;cambia()};
$('abi').onclick=e=>{const v=e.target.dataset?.ab;if(v===undefined||+v===CF.ab)return;CF.ab=+v;keep();abil();seg();M3?.titolo(N)};$('abo').onclick=oggettiCasa;
$('len').onclick=e=>{const n=+e.target.dataset?.n;if(n&&n!==N){N=n;seg();keep();M3?.titolo(N)}};
$('mix').onclick=()=>{const a=shuf(nomi());a.forEach((n,i)=>NM[i]=n);keep();modulo()};
$('start').onclick=async()=>{const p=gruppi();if(get('dx-tut')!=='1'){put('dx-tut','1');await guida()}begin(p)};
$('die').onclick=turn;
$('bUndo').onclick=()=>{if(busy||!hist.length)return;S=hist.pop();save();side();board()};
$('bSnd').onclick=()=>{snd=!snd;$('bSnd').textContent=`Suoni: ${snd?'sì':'no'}`};
$('bNew').onclick=async()=>{if(busy)return;const r=await show(`<h2>Chiudere questa partita?</h2><p>Le posizioni attuali andranno perse.</p><div class="row">${btn('n','Continua a giocare')}${btn('s','Nuova partita','go')}</div>`);hide();if(r==='s')home()};
$('bRules').onclick=async()=>{if(busy)return;await show(`<h2>Regole</h2><ul><li>Tirate il dado e fate la prova della casella su cui arrivate.</li><li>Prova superata: avanzate di 2. A squadre, se fallite gli altri possono rubare il punto.</li><li><b>Tutti contro tutti:</b> chi mima, descrive o disegna lo fa per tutti. Obiettivo raggiunto: +2 a chi recita, +1 a chi ha indovinato di più.</li><li>Le caselle raggiunte con i bonus non fanno partire una nuova prova.</li><li><b>Oca:</b> avanzate ancora dello stesso numero.</li><li><b>Quiz:</b> può uscire una domanda classica, il vero o falso lampo o una stima a cui rispondono tutti.</li><li><b>Telepatia:</b> a squadre giocano tutti, da soli si sceglie con chi tentare.</li><li><b>Oggetti:</b> toccateli sotto il dado prima di tirare, uno per turno, massimo 3 in tasca. Si vincono con le gare e le sorprese; si parte con un doppio dado.</li><li><b>Turno fortunato:</b> ogni tanto il doppio dado arriva da solo.</li><li><b>Bomba ed Emoji:</b> giocano tutti, anche se non è il loro turno.</li><li><b>Abilità:</b> prove dal vivo con oggetti di casa, se le avete attivate all'inizio. Chi ci riesce avanza di 2. Il cronometro si può far ripartire per ogni persona.</li><li><b>Duello:</b> chi vince fa +2, chi perde −1.</li><li>Nel nido vi aspetta la prova finale: superatela e vincete, altrimenti riprovate al turno dopo.</li><li><b>Pedine:</b> toccate un nome accanto al tabellone per cambiare la sua pedina.</li><li><b>Tabellone:</b> trascinate il dito per girarlo, toccate la legenda in basso per sapere cosa fa una casella.</li><li>Avete toccato il pulsante sbagliato? «Annulla turno» riporta tutto a prima dell'ultimo tiro.</li></ul>${btn(1,'Chiudi','go')}`);hide()};
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(gioca())disponi();M3?.misura()},120)});
function start(d){if(d?.v?.n>VI.n)VI=d.v;try{const m=d?.c?[d.f,N,d.c]:JSON.parse(get('dx-nomi')||'null');if(m){m[0].forEach((n,i)=>{if(i<12)NM[i]=n||''});if(DIM[m[1]])N=m[1];if(m[2])CF={solo:!!m[2].solo,g:+m[2].g||6,s:+m[2].s||3,ab:[0,1,2].includes(m[2].ab)?m[2].ab:0,no:String(m[2].no||''),fe:m[2].fe===0||m[2].fe===1?m[2].fe:null}}}catch{}
 let k=d?.l;if(!k)try{k=JSON.parse(get('dx-look')||'null')}catch{}if(lkok(k))LK=riempi(k);
 
 assesta();vestiFesta();modulo();let s=d?.s;if(!s)try{s=JSON.parse(get('dx-stato')||'null')}catch{}
 if(s?.v===1&&s.win==null&&DIM[s.n]&&s.teams?.length>1&&s.teams.length<7){S=s;if(s.dv!==4){s.decks={};s.dv=4}N=s.n;seg();save()}home()}
/* schermo sempre acceso durante il gioco, dove e permesso */
let wl=null;const sveglio=async()=>{try{if(!wl||wl.released)wl=await navigator.wakeLock.request('screen')}catch{}};addEventListener('pointerup',sveglio,{passive:true});
const hot=window.claude?.hot;hot?.snapshot?.(()=>({s:saved,f:NM,c:CF,l:LK,v:VI}));
const avvia=d=>{start(d)};
(async()=>{try{M3=creaMondo($('c3'),{notte0:false,T,PIP,TIN,PETS,defs:SVGD,tag:$('tag'),num:$('num'),colpo:()=>sfx('dado'),tipo:(i,n)=>i>0&&i<n-1?cas(i):null,chiave:()=>(gioca()?S.ab:CF.ab)||0,occupato:()=>busy,coperto:()=>!O.hidden,nome:nm,
  sicuro:(W,H)=>{if(!$('home').hidden){const r=$('vm').getBoundingClientRect(),v=H>W||W<=760;return v?{x:0,y:H*.16,w:W,h:Math.max(200,r.top+30-H*.16)}:{x:Math.min(r.right-60,W*.4),y:0,w:W-Math.min(r.right-60,W*.4),h:H}}if(!gioca()){const f=$('form').getBoundingClientRect(),v=H>W;return v?{x:0,y:0,w:W,h:Math.max(200,Math.min(H,f.top+60))}:{x:0,y:0,w:Math.max(200,f.left),h:H}}const v=H>W||W<=760,l=$('lg').hidden?{top:v?$('tira').getBoundingClientRect().top-6:H-10}:$('lg').getBoundingClientRect(),t=$('teams').getBoundingClientRect();return v?{x:0,y:t.bottom,w:W,h:Math.max(120,l.top-t.bottom)}:{x:0,y:0,w:$('side').getBoundingClientRect().left,h:Math.max(120,l.top)}}});
  const cons=['Lo scudo si attiva da solo: tenetelo per i momenti brutti.','Il ladro funziona meglio contro chi è in testa.','Toccate il nome di una squadra per cambiarle pedina.','Trascinate il dito sull\'isola per guardarla da un altro lato.','La bomba premia chi parla in fretta, non chi parla bene.'];let ci=rnd(5);const ti=()=>$('ct').textContent=cons[ci++%5];ti();const tit=setInterval(ti,2600),t0=RD.now();await M3.carica(p=>{$('cb').style.width=p*62+'%'});modulo();M3.titolo(N);M3.grafica(GQ);await M3.scalda(p=>{$('cb').style.width=62+p*38+'%'});$('cb').style.width='100%';if(!navigator.webdriver)await wait(Math.max(300,3300-(RD.now()-t0)));clearInterval(tit);$('carica').classList.add('via');setTimeout(()=>$('carica').hidden=true,navigator.webdriver?0:480);
  if(hot?.ready)hot.ready(avvia);else avvia(hot?.data??{})}
 catch(e){console.error(e);$('ct').textContent='Il 3D non parte su questo dispositivo. Usate la versione precedente del gioco.'}})();
}
