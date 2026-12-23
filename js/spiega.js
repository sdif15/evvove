/* La spiegazione che compare la prima volta che si incontra un mini-guaio: nome, cosa fare, e una manina che mostra il gesto sulla scena vera.
   Ogni riga: [nome, spiegazione, gesto]. Gesti: tocca, trascina, strofina, tieni, gira; i punti sono fissi o calcolati dalla scena. */
const Spiega = (() => {
const G = Mini.G, { K, TAU, clamp, lerp } = Mini, vicini = (L, n = 3) => L.slice(0, n).map(q => [q.x, q.y]);
const COME = {
  asciuga: ['Pavimento bagnato', 'Passa lo straccio avanti e indietro finché non resta neanche una goccia.', ['strofina', [90, 160], [270, 300]]],
  rubinetto: ['Il rubinetto', 'Appoggia il dito sulla manopola e falla girare in tondo, finché l’acqua si ferma.', ['gira', 180, 150, 86]],
  acchiappa: ['Bicchieri al volo', 'Muovi il vassoio a destra e a sinistra e prendi al volo tutto quello che cade.', ['trascina', [110, 360], [260, 360]]],
  vaso: ['Il vaso in frantumi', 'Trascina ogni coccio al suo posto: quando è giusto si incastra da solo.', S => ['trascina', [S.ps[0].x, S.ps[0].y], [S.ps[0].cx, S.ps[0].cy]]],
  spegni: ['Fiammelle', 'Tocca le fiamme una per una. Attento: a volte una si riaccende.', S => ['tocca', ...vicini(S.f)]],
  frena: ['La frenata', 'Tocca al momento giusto per fermare l’auto dentro il parcheggio.', ['tocca', [180, 300]]],
  cavi: ['I cavi', 'Trascina ogni cavo fino alla presa con lo stesso simbolo.', S => ['trascina', [90, S.y(0)], [262, S.y(S.Rr.indexOf(S.L[0]))]]],
  gallina: ['Galline in fuga', 'Tocca le galline mentre scappano per rimetterle nel recinto.', ['tocca', [120, 200], [240, 280]]],
  impila: ['Casse in bilico', 'La cassa va avanti e indietro: tocca per lasciarla cadere sopra le altre.', ['tocca', [180, 260]]],
  torta: ['Le fette', 'Fai scorrere il dito lungo le linee tratteggiate, da un bordo all’altro.', S => { const a = S.a[0], c = Math.cos(a) * 130, s = Math.sin(a) * 130; return ['trascina', [180 - c, 236 - s], [180 + c, 236 + s]]; }],
  messaggi: ['Audio infiniti', 'Cancella tutti gli audio di Giorgia, quelli con le ondine rosse. Lascia stare i messaggi scritti.', S => ['tocca', ...S.m.filter(m => m.a).slice(0, 3).map(m => [m.me ? 210 : 150, m.y])]],
  equilibrio: ['Vassoio in bilico', 'Il vassoio pende: porta il dito dal lato opposto per tenerlo dritto fino alla fine.', ['trascina', [110, 390], [250, 390]]],
  canta: ['Il ritornello', 'Tocca quando la nota arriva dentro il cerchio.', ['tocca', [104, 230]]],
  ordina: ['La comanda', 'Guarda bene l’ordine in cui si accendono, poi ripetilo.', S => ['tocca', ...[0, 1, 2].map(i => G.ordina.pos(S.seq ? S.seq[i] : i))]],
  spingi: ['Auto impantanata', 'Tocca più in fretta che puoi per spingere fuori l’auto.', ['tocca', [180, 260]]],
  trova: ['Le chiavi perse', 'Trova le chiavi d’oro in mezzo a tutto il resto e toccale. Se tocchi altro perdi tempo.', S => { const c = S.o.find(q => q.k === 'chiavi'), a = S.o.find(q => q.k !== 'chiavi'); return ['tocca', [a.x, a.y], [180, 240]]; }],
  salta: ['L’ostacolo', 'Tocca per saltare un attimo prima degli ostacoli.', ['tocca', [180, 260]]],
  palleggia: ['Palleggi', 'Tocca il pallone quando scende: non deve cadere finché dura il tempo.', ['tocca', [180, 150]]],
  detto: ['Il proverbio', 'Martina ha cambiato un proverbio: scegli il finale giusto.', ['tocca', [180, 306]]],
  mensola: ['La mensola storta', 'Tocca un chiodo a sinistra e uno a destra: se batti solo da un lato, i bicchieri scivolano.', ['tocca', [68, 200], [292, 200]]],
  nanana: ['Na na na', 'Giorgia canta una melodia: ascolta come sale e scende, poi scegli il disegno uguale.', ['tocca', [180, 298]]],
  para: ['Il portiere', 'Porta i guanti dove sta arrivando il pallone, prima che entri.', ['trascina', [120, 200], [250, 310]]],
  tira: ['Il rigore', 'Trascina dal pallone verso la porta e lascia. Il portiere si muove: tira dove non c’è.', ['trascina', [180, 372], [110, 240]]],
  sforna: ['Forno acceso', 'Tocca ogni pizza quando diventa dorata: né cruda né bruciata.', S => ['tocca', ...vicini(S.p)]],
  pesa: ['Due etti', 'Tieni premuto per aggiungere fette e lascia quando l’ago è nel verde.', ['tieni', [180, 340]]],
  rasa: ['La sfumatura', 'Segui la riga col rasoio dall’inizio alla fine, senza uscire.', S => ['trascina', ...S.P.filter((_, i) => i % 6 === 0)]],
  resto: ['Il resto', 'Tocca le monete fino ad arrivare alla cifra esatta, senza superarla.', ['tocca', G.resto.pos(0), G.resto.pos(2)]],
  schiva: ['Muletto in corsa', 'Tocca a destra o a sinistra per cambiare corsia ed evitare gli ostacoli.', ['tocca', [90, 300], [270, 300]]],
  raddrizza: ['Quadri storti', 'Prendi un quadro dal bordo e giralo finché è dritto.', S => ['gira', S.f[0].x, S.f[0].y, 58]],
  coppie: ['Le coppie', 'Memorizza le carte, poi scoprile a due a due e trova tutte quelle uguali.', S => ['tocca', ...[0, 4].map(i => G.coppie.pos(S, i).slice(0, 2))]],
  scatta: ['La foto di gruppo', 'Scatta solo quando sorridono tutti insieme.', ['tocca', [180, 402]]],

  vespa: ['Vespa volante', 'Ogni tocco è un saltello. Passa in mezzo ai palazzi senza toccare niente.', ['tocca', [180, 250]]],
  zanzare: ['Le zanzare', 'Schiaccia tutte le zanzare. L’ape invece non va toccata!', S => ['tocca', ...vicini(S.z)]],
  talpa: ['Becca Giorgia', 'Giorgia spunta dai vasi: toccala subito. Se spunta un altro, non toccare.', ['tocca', [66, 136], [180, 254], [294, 136]]],
  torre: ['La torre di vassoi', 'Tocca quando il vassoio è in fila con quello sotto: la parte che sporge cade.', ['tocca', [180, 230]]],
  fionda: ['La fionda', 'Tira indietro il pallone, mira con i puntini e lascia per buttare giù i barattoli.', ['trascina', [74, 318], [24, 376]]],
  freccette: ['Le freccette', 'Il mirino si muove da solo: tocca quando è vicino al centro. Hai tre freccette.', ['tocca', [180, 260]]],
  canestro: ['Canestro', 'Trascina la palla verso l’alto nella direzione del canestro e lascia.', ['trascina', [180, 372], [190, 230]]],
  smista: ['La differenziata', 'Tocca a sinistra se è vetro, a destra se è umido.', ['tocca', [78, 350], [282, 350]]],
  pinza: ['La macchina a pinza', 'Tocca quando la pinza è sopra un premio: scende e lo prende.', ['tocca', [180, 260]]],
  stella: ['Un, due, tre… stella!', 'Tieni premuto per correre. Appena Olga si gira, lascia e resta immobile.', ['tieni', [180, 340]]],
  labirinto: ['Il labirinto', 'Trascina Giorgia fino alla casetta rossa. Se sbagli strada, torna indietro.', S => ['trascina', G.labirinto.xy(S, 0), ...[1, 2].map(i => { let p = 0, da = -1; for (let k = 0; k < i; k++) { const n = [[1, 1], [2, S.k], [4, -1], [8, -S.k]].map(([b, d]) => S.m[p] & b ? p + d : -1).find(z => z >= 0 && z !== da); if (n == null) break; da = p; p = n; } return G.labirinto.xy(S, p); })]],
  tubi: ['I tubi', 'Tocca i tubi per girarli e porta l’acqua da sinistra fino a destra.', S => ['tocca', ...[0, S.C + 1].map(i => G.tubi.xy(S, i))]],
  puzzle: ['La foto strappata', 'Tocca due pezzi per scambiarli, finché la faccia torna intera.', S => ['tocca', ...[0, 1, 2, 3, 4, 5, 6, 7, 8].filter(i => S.p[i] !== i).slice(0, 2).map(i => { const [x, y] = G.puzzle.xy(i); return [x + 49, y + 54]; })]],
  intruso: ['L’intruso', 'Le facce sono tutte uguali tranne una: trovala e toccala.', S => ['tocca', G.intruso.xy(S, S.i).slice(0, 2)]],
  ombre: ['Di chi è l’ombra?', 'Guarda la sagoma e scegli il nome giusto.', ['tocca', [180, 340]]],
  chie: ['Chi è?', 'Leggi la frase e tocca la persona del gruppo che le somiglia.', ['tocca', G.chie.xy(1)]],
  ritmo: ['A ritmo', 'Le note scendono su tre corsie: tocca la corsia quando la nota è sul cerchio.', ['tocca', [80, 362], [180, 362], [280, 362]]],
  numeri: ['In ordine', 'Tocca i palloncini in ordine, partendo dal numero 1.', S => ['tocca', ...S.b.slice().sort((a, b) => a.v - b.v).slice(0, 3).map(b => [b.x, b.y])]],
  trenino: ['Il trenino', 'Scorri il dito per girare e raccogli gli amici. Non toccare i muri né la coda.', ['trascina', [110, 230], [230, 230]]],
  minigolf: ['Minigolf', 'Tira indietro e lascia: la pallina parte dalla parte opposta. Contano i colpi!', S => ['trascina', [S.p.x, S.p.y], [clamp(S.p.x + (S.p.x - S.b[0]) * .3, 30, 330), 424]]],
  bancone: ['Il bancone', 'Trascina verso destra e lascia: più è lungo il gesto, più scivola il bicchiere. Fermalo nella zona gialla.', ['trascina', [60, 340], [180, 340]]],
  spritz: ['Lo spritz perfetto', 'Tieni premuto per versare e lascia quando arrivi alla linea verde. Sono tre strati.', ['tieni', [180, 300]]],
  affetta: ['Affetta al volo', 'Passa il dito sopra quello che vola per tagliarlo. Il telefono no!', ['trascina', [90, 290], [270, 180]]],
  mattoni: ['Spacca mattoni', 'Sposta la barra col dito e fai rimbalzare la palla contro i mattoni.', ['trascina', [110, 400], [250, 400]]],
  scalata: ['Su per i balconi', 'Il salto è automatico: sposta il dito a destra e a sinistra per atterrare sui balconi.', ['trascina', [110, 320], [250, 320]]],
  attraversa: ['La strada', 'Ogni tocco è un passo avanti. Aspetta che le auto passino e arriva al traguardo.', ['tocca', [180, 330]]],
  passerella: ['La passerella', 'Tieni premuto per allungare l’asse e lascia quando arriva giusto al tetto di fronte.', ['tieni', [180, 300]]],
  pingpong: ['Ping pong', 'Muovi la racchetta a destra e a sinistra e rimanda la pallina.', ['trascina', [110, 388], [250, 388]]],
  serratura: ['La serratura', 'La lancetta gira: tocca quando passa sulla zona gialla. Poi cambia verso.', ['tocca', [180, 214]]],
  flipper: ['Il flipper', 'Tocca a sinistra e a destra per muovere le palette. Ogni respingente è un punto, ogni stella due.', ['tocca', [90, 380], [270, 380]]],
  hockey: ['Hockey da tavolo', 'Sposta il tuo disco rosso, colpisci il dischetto e segna in alto: il primo gol vince.', ['trascina', [140, 390], [210, 290]]],
  bowling: ['Il bowling', 'Primo tocco per la direzione, secondo per la forza. Hai due lanci per buttare giù i birilli.', ['tocca', [180, 372]]],
  tirasegno: ['Tiro a segno', 'Colpisci le galline che passano. Se vedi la faccia di un amico, fermati!', ['tocca', [120, 110], [250, 196]]],
  pugno: ['Il pugno', 'Tocca in fretta per caricare, poi colpisci quando la barra è nel verde.', ['tocca', [180, 370]]],
  astronave: ['Difesa spaziale', 'Muovi l’astronave col dito: spara da sola. Non far passare niente oltre la linea.', ['trascina', [100, 380], [260, 380]]],
  anelli: ['Fai centro', 'Trascina la palla in su e lascia: più è lungo il gesto, più va lontano. Punta ai numeri alti.', ['trascina', [180, 392], [186, 260]]],
};
const mano = (g, x, y, giu) => { g.save(); g.translate(x, y); if (giu > .5) { g.beginPath(); g.arc(0, 0, 20 + giu * 9, 0, TAU); g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,.95)'; g.stroke(); g.lineWidth = 3; g.strokeStyle = '#ff5a3c'; g.stroke(); } g.translate(3, 4 - giu * 3); g.rotate(-.28); g.scale(1.12 - giu * .1, 1.12 - giu * .1); const d = Mini.P2('M-7,4 q0,-9 7,-9 q7,0 7,9 v22 q2,-5 8,-4 q6,1 6,7 q3,-3 7,-1 q5,2 4,8 q5,-2 7,4 v18 q0,20 -20,22 h-12 q-12,0 -18,-12 l-15,-24 q-3,-8 4,-10 q6,-1 15,10z'); g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = K; g.stroke(d); g.fillStyle = '#fff'; g.fill(d); g.restore(); };
const lungo = (P, u) => { const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const t = u * L[L.length - 1]; let i = 1; while (i < P.length - 1 && L[i] < t) i++; const k = clamp((t - L[i - 1]) / (L[i] - L[i - 1] || 1), 0, 1); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; };
/* disegna la manina sopra la scena ferma */
const disegna = (g, S, t) => { g.fillStyle = 'rgba(43,26,47,.3)'; g.fillRect(-9, -9, 378, 458); let q = COME[S.id][2]; try { if (typeof q === 'function') q = S.gesto || (S.gesto = q(S)); } catch (e) { q = ['tocca', [180, 240]]; } const [tipo, ...P] = q; if (P.flat().some(n => typeof n !== 'number' || !isFinite(n)) || !P.length) return;
  if (tipo === 'gira') { const a = t * 3.4 - 1.2; g.beginPath(); g.arc(P[0], P[1], P[2], a - 2.2, a); g.lineWidth = 9; g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke(); return mano(g, P[0] + Math.cos(a) * P[2], P[1] + Math.sin(a) * P[2], 1); }
  if (tipo === 'tieni') { const u = (t % 2.6) / 2.6, giu = u > .15 && u < .75 ? 1 : 0; if (giu) { g.beginPath(); g.arc(P[0][0], P[0][1], 42, -Math.PI / 2, -Math.PI / 2 + TAU * (u - .15) / .6); g.lineWidth = 8; g.strokeStyle = '#ffc94d'; g.stroke(); } return mano(g, ...P[0], giu); }
  if (tipo === 'tocca') { const n = P.length, d = .85, i = Math.floor(t / d) % n, u = (t / d) % 1, a = P[(i + n - 1) % n], b = P[i], m = clamp(u / .45, 0, 1), k = m * m * (3 - 2 * m); return mano(g, lerp(a[0], b[0], k), lerp(a[1], b[1], k) + (n > 1 ? 0 : 8 * (1 - k)), u > .5 && u < .78 ? 1 : 0); }
  let Q = P; if (tipo === 'strofina') { const [[x0, y0], [x1, y1]] = P; Q = Array.from({ length: 7 }, (_, i) => [i % 2 ? x1 : x0, lerp(y0, y1, i / 6)]); }
  const dur = tipo === 'strofina' ? 3 : 1.5 + Q.length * .08, u = (t % (dur + .7)) / dur, v = clamp((u - .12) / .78, 0, 1), k = tipo === 'strofina' ? v : v * v * (3 - 2 * v), [x, y] = lungo(Q, k); if (k > 0) { g.beginPath(); for (let i = 0; i <= 24; i++) { const [a, b] = lungo(Q, k * i / 24); i ? g.lineTo(a, b) : g.moveTo(a, b); } g.lineWidth = 9; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke(); } mano(g, x, y, u > .06 && u < .94 ? 1 : 0); };
/* la scheda accanto alla scena */
const testo = id => Tasti.mouse(COME[id][1]);
const scheda = (box, id, nuovo, via) => { const kt = PC && Tasti.M[id]; box.innerHTML = `<span class="tag">${nuovo ? 'Nuovo minigioco' : 'Come si gioca'}</span><h3>${esc(COME[id][0])}</h3><p>${esc(testo(id))}</p>${kt ? `<p class="tast"><kbd>⌨</kbd> ${esc(kt.tip)}</p>` : ''}<button class="btn r" data-via>Via!</button>`; let fatto = 0; const ok = () => { if (fatto) return; fatto = 1; Sound.play('tap'); via(); }; box.via = ok; const b = $('[data-via]', box); b.onclick = ok; };
return { COME, mano: disegna, scheda, testo, nome: id => COME[id] ? COME[id][0] : id };
})();
