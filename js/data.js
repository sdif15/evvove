// Testi, abilità, livelli: tutto quello che si può cambiare senza toccare il motore.

// La r moscia: si scrive normale e ci pensa questa funzione.
const moscia = s => s.replace(/R/g, 'V').replace(/r/g, 'v');
const MOSCI = { giorgia: 1, matteo: 1 };
const parla = (id, s) => MOSCI[id] ? moscia(s) : s;

const GIORGIA_DICE = {
  guaio: ['Ops… era già rotto!', 'Non sono stata io!', 'Tranquilli, è tutto sotto controllo!', 'Ma chi l’ha messo qui?', 'Vabbè, così è pure più bello!', 'Si aggiusta, si aggiusta…', 'Giuro, l’ho solo sfiorato!', 'Olgaaa! Corri!', 'Ragazzi, non guardate di qua.', 'Era per terra da prima!', 'Errore mio. Forse.', 'L’idea però era carina!', 'Volevo aiutare, giuro!', 'Aspetta, si spegneva da qui?'],
  riparato: ['Bravi, stavo per farlo io!', 'Vedi? Tutto a posto!', 'Grazie! Ve ne preparo un altro!', 'Però che squadra!', 'Uff, era il mio preferito!'],
  scaduto: ['Ecco, ora è grave.', 'Errore! Errore grosso!', 'Io vado un attimo in bagno…', 'Questo costava caro, vero?'],
  ferma: ['Uffa, ero ispirata!', 'Un attimo, sto parlando!'],
};

/* Le abilità. `run` è il nome dell'effetto in level.js, `cd` la ricarica in secondi. */
const AMICI = {
  luca: { dote: 'scorza', due: { ab: 'Quella volta che…', cd: 26, run: 'siesta', what: 'Racconta una delle sue storie: per 10 secondi tutto rallenta.' }, ab: 'Muletto in arrivo', cd: 26, run: 'muletto', what: 'Attraversa la scena col muletto e porta via 2 guai.',
    bio: 'Solare e chiacchierone. Guida i muletti e ha una storia per tutto.',
    say: ['Permesso! Una volta al magazzino…', 'Vi ho mai raccontato di quella volta che…', 'Carico, sollevo e intanto vi racconto!'] },
  roxy: { dote: 'cassa', due: { ab: 'Un giro per Giorgia', cd: 28, run: 'duetto', what: 'Offre da bere a Giorgia: per 9 secondi non combina guai.' }, ab: 'Treno da Roma', cd: 30, run: 'doppio', what: 'Arriva da Roma, si accende e per 10 secondi i punti valgono doppio.',
    bio: 'Studia a Roma, quindi non c’è sempre. A volte sta sulle sue, poi arriva il vino e si accende.',
    say: ['Sono scesa apposta da Roma!', 'Un calice e sono dei vostri!', 'Oggi stavo sulle mie. Ora non più.'] },
  manu: { dote: 'fiato', due: { ab: 'Ripasso lampo', cd: 24, run: 'rimanda', what: 'Tutti i guai in corso ripartono da zero.' }, ab: 'Sparta!', cd: 28, run: 'sparta', what: 'Per 12 secondi i mini-guai durano il 60% in più.',
    bio: 'Laureato in biotecnologie, studia per la magistrale. Si allena con Sparta: supera tutto, tranne quell’ostacolo.',
    say: ['Questa! È! Sparta!', 'Riparo tutto, tranne quell’ostacolo.', 'Finisco il capitolo e arrivo. Finito!'] },
  sdif: { dote: 'mani', due: { ab: 'Piano B', cd: 34, run: 'carica', what: 'Ricarica subito le abilità degli altri due.' }, ab: 'Ci penso io', cd: 16, run: 'risolvi', what: 'Ripara subito il guaio più urgente. Si ricarica in fretta.',
    bio: 'Sdif, o Sasy. Si adatta a tutto e risolve qualsiasi cosa: se serve qualcuno, serve lui.',
    say: ['Ci penso io.', 'Fatto. Il prossimo?', 'Dammi due minuti. Anzi, uno.'] },
  gianni: { dote: 'cassa', due: { ab: 'Barzelletta lunga', cd: 28, run: 'show', what: 'Ridono tutti e il caos scende di 25 punti.' }, ab: 'Battuta delle sue', cd: 26, run: 'scudo', what: 'Sdrammatizza: per 12 secondi i guai che scadono non fanno danni.',
    bio: 'Laureato e già al lavoro. Sorride sempre e ha una battuta a doppio senso pronta per ogni occasione.',
    say: ['Ne so una… però non davanti ai bambini!', 'Questa la capite tra cinque minuti.', 'Ridiamoci su, che è meglio!'] },
  ciro: { dote: 'fiato', due: { ab: 'Muro!', cd: 26, run: 'scudo', what: 'Per 12 secondi i guai che scadono non fanno danni.' }, ab: 'Schiacciata', cd: 24, run: 'schiacciata', what: 'Una schiacciata che ripara un guaio e rimbalza su un altro.',
    bio: 'Pallavolista in serie B e futuro fisioterapista. Allegro e solare anche al quinto set.',
    say: ['Alzala che schiaccio!', 'Punto! E palla ancora in gioco.', 'Dopo vi sistemo anche la schiena.'] },
  matteo: { dote: 'carica', due: { ab: 'Tiro da tre', cd: 24, run: 'schiacciata', what: 'Canestro: ripara un guaio e rimbalza su un altro.' }, ab: 'Duetto stonato', cd: 28, run: 'duetto', what: 'Canta con Giorgia: per 9 secondi lei non combina guai.',
    bio: 'Basket nel sangue, fisioterapista e brindisi facile. Anche lui ha la r moscia, e canta con Giorgia. Non bene.',
    say: ['Giorgia, parte il ritornello!', 'Da tre punti… e in re minore!', 'Un brindisi e si ricomincia!'] },
  mariarita: { dote: 'scorza', due: { ab: 'Passata di straccio', cd: 26, run: 'doppiorisolvi', what: 'Due guai puliti in un colpo solo.' }, ab: 'Lo show', cd: 28, run: 'show', what: 'Parte l’imitazione e il caos scende di 25 punti.',
    bio: 'Tempi comici assurdi, regina delle imitazioni trash napoletane. Fino a giugno fa la bidella a Milano.',
    say: ['Uè, ma che è ’stu burdell’?!', 'Scendo da Milano e trovo questo?!', 'Aggio appena passat’ ’o straccio!'] },
  annarosa: { dote: 'carica', due: { ab: 'Tutto esaurito', cd: 24, run: 'ferma', what: 'Non entra più nessuno: guai congelati per 8 secondi.' }, ab: 'Pronta in un attimo', cd: 24, run: 'rimanda', what: 'Rimette in ordine e tutti i guai in corso ripartono da zero.',
    bio: 'Sempre pronta a prepararsi per uscire. Sistema i tavoli di un locale, quindi sistema anche questo.',
    say: ['Cinque minuti e sono pronta!', 'Tavolo per quanti?', 'Mi cambio e vi sistemo tutto.'] },
  olga: { dote: 'occhio', due: { ab: 'Cassetta degli attrezzi', cd: 26, run: 'doppiorisolvi', what: 'Senza dire niente, ripara i due guai più urgenti.' }, ab: 'Ombra della gemella', cd: 30, run: 'ombra', what: 'Segue Giorgia in silenzio e ripara i suoi prossimi 3 guai.',
    bio: 'Gemella di Giorgia, ma non sono uguali. Parla poco e ripara tanto: di solito tocca a lei.',
    say: ['…', 'Già fatto.', '(sospiro)'] },
  marika: { dote: 'scorza', due: { ab: 'Largo ai soccorsi', cd: 26, run: 'ferma', what: 'Si fermano tutti: guai congelati per 8 secondi.' }, ab: 'Ho ragione io', cd: 28, run: 'ragione', what: 'I tuoi prossimi 2 errori contano come riparazioni riuscite.',
    bio: 'Infermiera, metà camionista e metà principessa. Lo spasso del gruppo, e ha sempre ragione lei.',
    say: ['Ho ragione io. Punto.', 'Largo, che sono infermiera!', 'L’ho detto io, quindi è giusto.'] },
  kekka: { dote: 'mani', due: { ab: 'Sguardo fulminante', cd: 30, run: 'duetto', what: 'Giorgia resta immobile e per 9 secondi non combina guai.' }, ab: 'Ferma là!', cd: 24, run: 'ferma', what: 'Si fa rispettare: tutti i guai restano congelati per 8 secondi.',
    bio: 'La più piccola, ma si fa rispettare. Non c’è sempre, ma quando c’è si sente.',
    say: ['Ferma. Là.', 'Non lo ripeto due volte.', 'Chi ha toccato? Lo so già.'] },
  francy: { dote: 'cassa', due: { ab: 'Cambio look', cd: 28, run: 'doppio', what: 'Per 10 secondi i punti valgono doppio.' }, ab: 'Restyling', cd: 26, run: 'triplo', what: 'I prossimi 3 guai riparati valgono il triplo.',
    bio: 'Studia moda: per un consiglio c’è, per divertirsi pure. Bionda dentro e fuori.',
    say: ['Questo buco fa tanto couture!', 'Con una cintura è perfetto.', 'Aspetta… ah no, ho capito!'] },
  martina: { dote: 'occhio', due: { ab: 'Abbraccio forte', cd: 28, run: 'show', what: 'Ti vuole bene davvero: il caos scende di 25 punti.' }, ab: 'Detto a modo suo', cd: 18, run: 'caso', what: 'Dice un proverbio e succede qualcosa a caso. Di solito funziona.',
    bio: 'I proverbi li cambia a modo suo, i conti pure. Ma ti vuole bene davvero.',
    say: ['Chi dorme non piglia Pasquale!', 'Meglio un uovo oggi che due piccioni!', 'Tanto va la gatta al lardo che ingrassa!', 'L’erba del vicino è sempre in giardino!'] },
  paolo: { dote: 'occhio', due: { ab: 'Ordine del giorno', cd: 26, run: 'rimanda', what: 'Si riparte dal punto uno: tutti i guai tornano da zero.' }, ab: 'Dibattito pacifico', cd: 28, run: 'dibattito', what: 'Si discute con calma: per 9 secondi il caos scende invece di salire.',
    bio: 'Forse un futuro in politica. Gli piace discutere di tutto, sempre in maniera pacifica.',
    say: ['Chiedo la parola!', 'Mettiamola ai voti.', 'Con rispetto, dissento. E riparo.'] },
  anna: { dote: 'mani', due: { ab: 'Notte sui libri', cd: 28, run: 'sparta', what: 'Per 12 secondi i mini-guai durano il 60% in più.' }, ab: 'Siesta a Toledo', cd: 26, run: 'siesta', what: '¡Olé! Per 10 secondi tutto va a metà velocità.',
    bio: 'L’Erasmus a Toledo le ha cambiato la vita. Studia molto, pensa troppo, ma esce di più.',
    say: ['¡Tranquilos, chicos!', 'A Toledo si faceva così.', 'Ci ho pensato. Troppo. Però funziona.'] },
  raffaele: { dote: 'fiato', due: { ab: 'Trenino!', cd: 28, run: 'doppio', what: 'Tutti in fila: per 10 secondi i punti valgono doppio.' }, ab: 'Anima della festa', cd: 34, run: 'carica', what: 'Dà fastidio a tutti e ricarica subito le abilità degli altri due.',
    bio: 'Fratello di Sdif e anima della festa. Sorride sempre e infastidisce tutti per gioco. Preda preferita: Marika.',
    say: ['Sveglia! Che facce sono?!', 'Marikaaa, dove sei?', 'Musica! Si riparte!'] },
};
/* Crescita: dal livello 1 al 5. Ogni livello ricarica prima l'abilità; al 3 arriva una dote sempre attiva, al 5 una seconda abilità tra cui scegliere. */
const LIV_DOTE = 3, LIV_SECONDA = 5, RICARICA = 1.7;
const DOTI = { mani: ['Mani d’oro', 'I mini-guai durano il 12% in più.'], cassa: ['Porta fortuna', 'Un quarto di cornetti in più a fine livello.'], scorza: ['Pelle dura', 'Gli errori fanno salire il caos la metà.'], fiato: ['Fiato lungo', 'Si corre il 25% più veloci.'], carica: ['Partenza sprint', 'Le abilità cominciano già quasi cariche.'], occhio: ['Occhio lungo', 'I guai scadono più tardi.'] };
const abilita = (id, alt) => { const A = AMICI[id]; return A && alt && A.due ? { ...A.due, say: A.say } : A; };
// Coppie che insieme rendono di più: abilità ricaricate il 25% prima.
const INTESE = [
  ['mariarita', 'marika', 'Queste due insieme fanno faville'], ['manu', 'ciro', 'Si allenano a vicenda'], ['kekka', 'paolo', 'Lui discute, lei decide'],
  ['sdif', 'raffaele', 'Affare di famiglia'], ['raffaele', 'marika', 'Lui la infastidisce, lei ha ragione'], ['francy', 'annarosa', 'Pronte per uscire'], ['ciro', 'matteo', 'Spogliatoio e fisioterapia'], ['martina', 'mariarita', 'Comicità involontaria'],
];

// Frasi legate al guaio appena combinato
const GUAI_DICE = {
  mensola: ['La mensola era storta già da prima!', 'Ho appoggiato una cosa sola. Una!', 'I bicchieri? Quali bicchieri?'], nanana: ['Dai, è quella di Geolier: na na na!', 'Fa così: na na na… la sapete!', 'Ma come non la riconoscete?!'],
  acchiappa: ['Ho sentito un crac. Voi?', 'Erano tanti bicchieri, ora meno!'], vaso: ['Duemila anni e si rompe oggi?', 'Era in saldo, vero?'], frena: ['Parcheggio io, tranquilli!', 'Il freno è quello a sinistra?'], messaggi: ['Vi mando un audio breve. Undici minuti.'], gallina: ['Volevano uscire, me l’hanno detto!'],
  sforna: ['Cinque minuti in più non fanno niente!', 'Croccante è più buona!'], pesa: ['Un etto, due etti… che differenza fa?'], resto: ['Il resto? Tenga tutto lei!'], rasa: ['Gli ho dato solo una spuntatina!'], para: ['Ho lasciato la porta aperta. Letteralmente.'], tira: ['Ho tirato io il rigore. Nel bar.'], schiva: ['Guido io il muletto!'], raddrizza: ['Io li vedo dritti!'], coppie: ['Le ho rimesse in ordine. Più o meno.'], scatta: ['Tutti fermi! No, aspettate, rifacciamo!'], cavi: ['Rosso con blu, no?'], rubinetto: ['Chiudeva da sé, credevo!'], spegni: ['Un po’ di atmosfera!'], asciuga: ['Si asciuga da solo!'], torta: ['Ne ho assaggiato un angolino!'],
};

/* I dodici luoghi. Ogni luogo ha tre livelli (mattina, sera, maxi-guaio) più uno da giocare come Giorgia.
   `minis` è diverso per ognuno dei tre livelli: ognuno ha i suoi mini-guai. */
const LUOGHI = [
  { id: 'cortile', name: 'Il cortile della festa', sub: 'Sera di compleanno', sblocca: ['olga', 'luca'], minis: ['asciuga spegni torre messaggi zanzare'.split(' '), 'torta acchiappa talpa scatta numeri vespa'.split(' '), 'bancone puzzle canestro spegni messaggi intruso'.split(' ')], mod: [[], ['folla'], ['maxi']], caccia: ['raffaele', 'sdif'],
    intro: [['giorgia', 'Alla festa ci penso io! Voi rilassatevi.'], ['olga', '…'], ['sdif', 'Ok. Squadra, prepariamoci.']] },
  { id: 'casa', name: 'Casa di Giorgia', sub: 'La cucina con la mensola', sblocca: ['marika', 'raffaele'], minis: ['mensola rubinetto trova tubi intruso'.split(' '), 'nanana zanzare serratura puzzle asciuga labirinto'.split(' '), 'mensola tubi smista coppie rubinetto torre fionda'.split(' ')], mod: [[], ['caffe'], ['maxi', 'vetro']], caccia: ['olga', 'marika'],
    intro: [['giorgia', 'Appoggio solo i bicchieri sulla mensola.'], ['olga', 'Quella storta?'], ['giorgia', 'È storta perché ti metti lì a guardarla!']] },
  { id: 'piazza', name: 'Piazza IV Novembre', sub: 'Davanti al municipio', sblocca: ['paolo', 'kekka', 'roxy'], minis: ['frena cavi vespa attraversa tirasegno ordina'.split(' '), 'scatta trenino talpa chie cavi bowling'.split(' '), 'messaggi vespa attraversa numeri canestro trova pugno'.split(' ')], mod: [['folla'], ['pioggia'], ['maxi', 'coppia']], caccia: ['paolo', 'kekka', 'sdif'],
    intro: [['giorgia', 'Parcheggio un secondo in piazza, torno subito!'], ['raffaele', 'Ha detto “parcheggio”? Tutti dietro a qualcosa!']] },
  { id: 'negozi', name: 'I negozi del corso', sub: 'Pane, salumi, barba e capelli', sblocca: ['martina', 'sdif'], minis: ['pesa resto pinza affetta rasa trova'.split(' '), 'smista frena freccette acchiappa ordina ombre'.split(' '), 'pesa pinza intruso resto rasa affetta bancone'.split(' ')], mod: [[], ['caffe', 'folla'], ['maxi', 'catena']], caccia: ['martina', 'luca', 'raffaele'],
    intro: [['giorgia', 'Do una mano in salumeria. E dal barbiere. E in tabaccheria.'], ['sdif', 'Tutto oggi?'], ['giorgia', 'Tutto adesso!']] },
  { id: 'chiesa', name: 'Chiesa della Trasfigurazione', sub: 'Il giorno della festa patronale', sblocca: ['mariarita'], minis: ['canta impila cavi ritmo pugno tirasegno'.split(' '), 'raddrizza spegni pinza scalata stella coppie'.split(' '), 'ritmo scatta talpa impila mattoni tirasegno chie'.split(' ')], mod: [['coppia'], ['buio'], ['maxi', 'folla']], caccia: ['mariarita', 'olga', 'manu'],
    intro: [['giorgia', 'Mi hanno fatto accendere le luminarie. Tutte.'], ['sdif', 'E chi è stato quel genio?']] },
  { id: 'museo', name: 'Museo dell’Agro Atellano', sub: 'Via Roma, tra i vasi antichi', sblocca: ['anna'], minis: ['vaso raddrizza labirinto ombre equilibrio trova'.split(' '), 'tubi trova coppie passerella serratura puzzle'.split(' '), 'vaso ombre labirinto stella raddrizza rubinetto intruso'.split(' ')], mod: [['vetro'], ['buio'], ['maxi', 'vetro']], caccia: ['anna', 'paolo', 'olga'],
    intro: [['giorgia', 'Che carino questo vaso. Quanti anni avrà?'], ['olga', 'Duemilaquattrocento.'], ['giorgia', 'Aveva.']] },
  { id: 'montegrappa', name: 'Parcheggio Montegrappa', sub: 'Il torneo di calcetto brasiliano', sblocca: ['ciro', 'matteo'], minis: ['para tira palleggia canestro schiva hockey'.split(' '), 'salta bowling para pingpong minigolf messaggi'.split(' '), 'tira canestro fionda palleggia pugno trenino hockey'.split(' ')], mod: [['folla'], ['caffe', 'coppia'], ['maxi', 'pioggia']], caccia: ['ciro', 'matteo', 'raffaele', 'sdif'],
    intro: [['giorgia', 'Ho iscritto una squadra al calcetto brasiliano. La nostra.'], ['raffaele', 'Grande! Quando si gioca?'], ['giorgia', 'Adesso. Gradinate piene.'], ['olga', '(sospiro)']] },
  { id: 'casale', name: 'Casale di Teverolaccio', sub: 'Orti, galline e tramonto', sblocca: ['gianni'], minis: ['gallina impila schiva zanzare scalata tirasegno'.split(' '), 'spingi rubinetto fionda vespa passerella tubi'.split(' '), 'gallina labirinto zanzare stella asciuga minigolf talpa'.split(' ')], mod: [['pioggia'], ['catena', 'caffe'], ['maxi', 'buio']], caccia: ['luca', 'gianni', 'kekka', 'manu'],
    intro: [['giorgia', 'Ho aperto il cancello, così le galline prendono aria.'], ['luca', 'Mi ricorda di quella volta che…'], ['sdif', 'Dopo, Luca. Dopo.']] },
  { id: 'pizzeria', name: 'La pizzeria', sub: 'Forno acceso e sala piena', sblocca: ['annarosa'], minis: ['sforna affetta ordina torre equilibrio smista'.split(' '), 'resto acchiappa bancone spegni pesa freccette'.split(' '), 'sforna affetta pinza ordina torre flipper serratura'.split(' ')], mod: [['caffe'], ['folla', 'catena'], ['maxi', 'coppia']], caccia: ['annarosa', 'marika', 'matteo', 'sdif'],
    intro: [['giorgia', 'Al forno ci sto io. Quanto può essere difficile?'], ['marika', 'Io chiamo già l’ambulanza. Ah no, sono io.']] },
  { id: 'locale', name: 'Il locale sul corso', sub: 'Ora dello spritz', sblocca: ['francy'], minis: ['spritz flipper canta bancone mattoni nanana'.split(' '), 'detto freccette astronave ritmo equilibrio anelli'.split(' '), 'spritz hockey mensola flipper pingpong chie messaggi'.split(' ')], mod: [['coppia'], ['buio', 'folla'], ['maxi', 'vetro']], caccia: ['annarosa', 'francy', 'gianni', 'kekka'],
    intro: [['giorgia', 'Metto io la musica! È quella di Geolier: na na na…'], ['francy', 'Ma quale?!'], ['giorgia', 'Na na na, dai!']] },
  { id: 'palestra', name: 'Palestra Sparta', sub: 'Dove c’è quell’ostacolo', sblocca: ['manu'], minis: ['salta spingi pugno canestro scalata pingpong'.split(' '), 'palleggia bowling equilibrio anelli vespa attraversa'.split(' '), 'salta mattoni schiva passerella hockey spingi coppie'.split(' ')], mod: [['catena'], ['caffe', 'vetro'], ['maxi', 'buio']], caccia: ['manu', 'ciro', 'olga', 'raffaele', 'marika'],
    intro: [['manu', 'Regola numero uno: non toccare niente.'], ['giorgia', 'Ho toccato tutto. Era la regola due?']] },
  { id: 'finale', name: 'Il gran finale', sub: 'Tutta Succivo in piazza', sblocca: [], minis: ['canta ritmo cavi torta trenino astronave detto'.split(' '), 'nanana gallina spritz para ombre flipper numeri serratura'.split(' '), 'mensola sforna vaso stella mattoni chie fionda spritz vespa'.split(' ')], mod: [['coppia', 'folla'], ['buio', 'caffe', 'catena'], ['maxi', 'coppia']], caccia: ['olga', 'sdif', 'kekka', 'paolo', 'manu'],
    intro: [['giorgia', 'Stasera canto in piazza! Ho sistemato io il palco.'], ['matteo', 'E io faccio la seconda voce!'], ['olga', 'Prendo la cassetta degli attrezzi.']] },
];
/* nelle scene online il tempo non rallenta mentre ripari: lì escono solo i mini-guai svelti */
const SVELTI = 'asciuga spegni messaggi torta rubinetto cavi frena gallina vaso mensola trova spingi scatta raddrizza rasa resto acchiappa sforna zanzare torre fionda freccette puzzle tubi pinza spritz bowling anelli numeri'.split(' ');
const FINALE_STELLE = 40; // stelle che servono per aprire il gran finale
const MODI = { folla: ['Folla', 'La gente passa davanti: se la tocchi, perdi tempo.', '#ffc94d'], caffe: ['Tre caffè', 'Giorgia corre e combina guai più in fretta.', '#ff8b3d'], maxi: ['Maxi-guaio', 'Un guaio enorme da riparare in più fasi.', '#ff5a3c'], vetro: ['Vietato sbagliare', 'Pochi errori concessi, poi si perde.', '#8fd0ee'], pioggia: ['Pioggia', 'Perdite ovunque e meno tempo per ogni guaio.', '#8fd0ee'], coppia: ['Doppio guaio', 'Giorgia ha un complice.', '#ff9db4'], catena: ['Effetto domino', 'Un guaio scaduto ne fa scoppiare un altro.', '#c9b2f2'], buio: ['Blackout', 'Luci spente: non sai che guaio ti aspetta.', '#a99bc4'] };
const TURNI = ['Mattina', 'Sera', 'Maxi-guaio'];
const STADI = 3, MAX_STELLE = LUOGHI.length * STADI * 3;
const chiave = (i, s) => LUOGHI[i].id + '-' + s;
function stadio(i, s) { const L = LUOGHI[i], q = Math.min(1, i / 11 * .84 + s * .08), r = v => Math.round(v * 100) / 100, mod = L.mod[s]; return { ...L, minis: L.minis[s], i, s, key: chiave(i, s), mod, sera: s === 1 && !['cortile', 'montegrappa', 'locale', 'finale'].includes(L.id), time: Math.round(62 + i * 1.6 + s * 9), every: r(4.05 - 1.35 * q), life: r(16.6 - 3.5 * q), d: r(q * .95), goal: GOAL[i * 3 + s], maxi: i > 5 ? [.68, .34] : [.55] }; }
const GOAL = [1950, 2350, 3450, 2150, 2900, 3150, 2200, 2500, 4300, 2300, 3100, 3800, 2800, 2800, 3950, 2150, 2950, 3650, 2600, 3950, 3900, 2700, 3650, 4000, 3300, 3350, 4800, 3550, 3450, 4400, 3150, 3750, 4650, 3800, 4500, 5400];
const stadioG = i => { const L = LUOGHI[i]; return { ...L, minis: [...new Set(L.minis.flat())], i, key: 'g-' + L.id, mod: [], time: 60, every: 3, life: 60, d: .5, gd: i / 11 }; };
const LIV_MAX = 5, COSTO = [60, 120, 210, 340]; // potenziamenti degli amici
const VESTITI = [ // il guardaroba di Giorgia
  { id: 'pizzo', name: 'Pizzo verde', c: 0, o: {} },
  { id: 'gialla', name: 'Camicia gialla', c: 90, o: { top: { k: 'shirt', c: '#f2b84b', sl: 'long' } } },
  { id: 'calcetto', name: 'Da calcetto', c: 140, o: { top: { k: 'tee', c: '#3458b0', sl: 'short' }, bottom: { t: 'skirt', c: '#fff' }, shoe: '#ff5a3c' } },
  { id: 'cantante', name: 'Da palco', c: 200, o: { top: { k: 'vneck', c: '#8f5bb5', sl: 'long' }, bottom: { t: 'skirt', c: '#2b2433' }, earring: 'hoop' } },
  { id: 'natale', name: 'Di Natale', c: 200, dic: 1, o: { top: { k: 'crew', c: '#c23b3b', sl: 'long' }, bottom: { t: 'pants', c: '#2f6b46' } } },
  { id: 'bicchieri', name: 'Regina dei bicchieri', c: 0, sp: '20 bicchieri', o: { top: { k: 'vneck', c: '#ffc94d', sl: 'short' }, bottom: { t: 'skirt', c: '#ff8b3d' }, earring: 'hoop', shoe: '#ffc94d' } },
  { id: 'pizzaiola', name: 'Pizzaiola', c: 260, o: { top: { k: 'polo', c: '#fff6e6', sl: 'short' }, bottom: { t: 'pants', c: '#e0483c' } } },
];
/* Missioni a più livelli: `v` legge il contatore, `t` sono i traguardi, `p` i cornetti. */
const MISSIONI = [
  { id: 'fix', n: 'Pronto intervento', d: 'Ripara {n} guai', t: [25, 100, 300, 800], p: [30, 60, 120, 260] },
  { id: 'sala', n: 'Re della sala giochi', d: 'Vinci {n} medaglie in sala giochi', t: [4, 18, 40, 54], p: [40, 100, 220, 400] },
  { id: 'combo', n: 'Non ne sbagli una', d: 'Fai una serie da {n}', t: [8, 15, 25], p: [30, 80, 180] },
  { id: 'maxi', n: 'Guastafeste', u: 'Ripara un maxi-guaio', d: 'Ripara {n} maxi-guai', t: [1, 6, 15], p: [40, 90, 200] },
  { id: 'stelle', n: 'Cielo di Succivo', d: 'Raccogli {n} stelle', t: [10, 35, 70, 108], p: [40, 90, 180, 400] },
  { id: 'pot', n: 'Lavoro di squadra', d: 'Usa {n} abilità', t: [15, 80, 250], p: [30, 80, 180] },
  { id: 'gio', n: 'Nei panni di Giorgia', u: 'Vinci un livello come Giorgia', d: 'Vinci {n} livelli come Giorgia', t: [1, 6, 12], p: [40, 120, 260] },
  { id: 'nobec', n: 'Io? Mai vista', u: 'Come Giorgia, vinci senza farti mai beccare', d: 'Come Giorgia, vinci {n} volte senza farti mai beccare', t: [1, 5, 12], p: [50, 130, 280] },
  { id: 'mar', n: 'Fiato lungo', d: 'Fai {n} punti in una maratona', t: [1500, 4000, 7000], p: [40, 110, 240] },
  { id: 'giorno', n: 'Un guaio al giorno', u: 'Vinci un guaio del giorno', d: 'Vinci {n} guai del giorno', t: [1, 7, 21], p: [40, 140, 320] },
  { id: 'amici', n: 'Più siamo, peggio è', u: 'Gioca una partita con gli amici', d: 'Gioca {n} partite con gli amici', t: [1, 5, 20], p: [40, 90, 200] },
  { id: 'vari', n: 'Tuttofare', d: 'Ripara {n} tipi diversi di guaio', t: [10, 30, 67], p: [40, 100, 300] },
  { id: 'prova', n: 'Tutti in campo', d: 'Schiera {n} amici diversi', t: [6, 12, 17], p: [40, 90, 180] },
  { id: 'mensola', n: 'La mensola maledetta', d: 'Salva i bicchieri {n} volte', t: [3, 10, 25], p: [40, 90, 200] },
  { id: 'nanana', n: 'Ma quale canzone?', d: 'Indovina {n} volte la canzone', t: [3, 10, 25], p: [40, 90, 200] },
  { id: 'ami', n: 'Amici per davvero', d: 'Conquista {n} cuori sfidando gli amici in giro', t: [3, 18, 51], p: [40, 120, 300] },
  { id: 'bic', n: 'Il servizio completo', d: 'Trova {n} bicchieri nascosti per Succivo', t: [4, 12, 20], p: [30, 90, 250] },
  { id: 'sem', n: 'Imprendibile', u: 'Come Giorgia, semina chi ti insegue', d: 'Come Giorgia, semina {n} volte chi ti insegue', t: [1, 15, 60], p: [30, 90, 240] },
  { id: 'tosta', n: 'Tosta davvero', u: 'Vinci un livello in difficoltà tosta', d: 'Vinci {n} livelli in difficoltà tosta', t: [1, 10, 36], p: [50, 180, 500] },
];

const DETTI = [ // Martina li dice così: scegli come finiscono davvero
  ['Chi dorme…', 'non piglia pesci', ['non piglia Pasquale', 'russa anche', 'fa tardi al lavoro']],
  ['Tanto va la gatta al lardo…', 'che ci lascia lo zampino', ['che poi ingrassa', 'che finisce il lardo', 'che la porti dal veterinario']],
  ['Meglio un uovo oggi…', 'che una gallina domani', ['che due piccioni', 'che la dieta domani', 'che sodo mai']],
  ['L’erba del vicino…', 'è sempre più verde', ['è sempre in giardino', 'va tagliata', 'non è affar mio']],
  ['Non tutte le ciambelle…', 'riescono col buco', ['escono dal forno', 'hanno lo zucchero', 'sono per te']],
  ['Can che abbaia…', 'non morde', ['non dorme', 'vuole uscire', 'ha fame']],
  ['Chi va piano…', 'va sano e va lontano', ['arriva tardi', 'trova traffico', 'guida come nonno']],
  ['A caval donato…', 'non si guarda in bocca', ['si dice grazie', 'serve la stalla', 'non si fa benzina']],
  ['Una rondine…', 'non fa primavera', ['non fa rumore', 'fa il nido sul balcone', 'costa poco']],
  ['Il lupo perde il pelo…', 'ma non il vizio', ['ma si mette il cappello', 'in primavera', 'sul divano nuovo']],
  ['Chi troppo vuole…', 'nulla stringe', ['paga il conto', 'chieda permesso', 'ingrassa']],
  ['Tra il dire e il fare…', 'c’è di mezzo il mare', ['c’è di mezzo Giorgia', 'passa il tempo', 'c’è il caffè']],
];

const DISPETTI = { // cosa puoi mandare agli amici nella sfida
  capovolto: ['Sottosopra', 'Schermo capovolto'], tremarella: ['Tremarella', 'Trema tutto'], testona: ['Giorgia davanti', 'Giorgia ti passa davanti'], nebbia: ['Nebbia', 'Nebbia sullo schermo'],
};
