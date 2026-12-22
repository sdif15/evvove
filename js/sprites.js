// Icone dei guai e degli oggetti (SVG in un riquadro -50..50) e cache delle immagini già disegnate per il canvas.
const Icons = (() => {
const { p, l, f, r, c, g, rep, B } = { ...Places.bits, B: Places.B }, K = Cast.INK;
const bic = (x, y, s, col = '#ff8b3d') => g(x, y, s, p('M-20,-34 h40 q2,40 -20,44 q-22,-4 -20,-44z', '#eaf6ff', 4) + p('M-17,-18 h34 q-1,22 -17,26 q-16,-4 -17,-26z', col, 2.6) + l('M0,10 V34 M-14,36 H14', K, 7) + l('M0,10 V34 M-14,36 H14', '#eaf6ff', 2.4) + c(17, -34, 9, '#ffc94d', 3));
const fuoco = p('M0,44 c-30,0 -38,-24 -26,-44 c4,8 10,8 10,0 c0,-20 12,-28 10,-46 c20,10 24,26 22,36 c6,-2 8,-8 8,-14 c18,22 18,68 -24,68z', '#ff5a3c', 5) + f('M0,40 c-16,0 -20,-14 -12,-26 c4,6 8,2 8,-6 c12,8 20,32 4,32z', '#ffd84a');
const O = {
  /* oggetti */
  chiavi: c(-16, -14, 17, '#ffc94d', 5) + c(-16, -14, 7, '#fff3dc', 4) + p('M-4,-6 L34,30 l-7,7 l-8,-7 l-6,6 l-7,-7 l5,-6 l-20,-19z', '#ffc94d', 5) + c(-28, 26, 9, '#c9b2f2', 4),
  occhiali: r(-40, -14, 34, 28, '#7b4a22', 12, 6) + r(6, -14, 34, 28, '#7b4a22', 12, 6) + l('M-6,-4 q6,-6 12,0', K, 6) + l('M-32,-4 l8,-6 M14,-4 l8,-6', '#e8a95a', 4),
  telefono: r(-20, -40, 40, 80, K, 9, 5) + r(-15, -31, 30, 60, '#8fd0ee', 3, 0) + r(-10, -24, 20, 9, '#fff', 4, 0) + r(-8, -10, 20, 9, '#bfe07a', 4, 0) + c(0, 34, 2.4, '#fff', 0),
  scatto: l('M-46,-16 h22 M-48,2 h16 M-44,20 h12', K, 11) + l('M-46,-16 h22 M-48,2 h16 M-44,20 h12', '#fff', 5) + g(10, 0, .95, p('M-34,-18 q12,10 24,-6 q14,22 46,24 q8,2 6,20 h-76z', '#ff5a3c', 5) + p('M-36,18 h80 v9 h-80z', '#fff', 4) + l('M-8,-8 l7,-7 M2,1 l7,-7 M13,7 l6,-7', '#fff', 4.5)),
  scarpa: p('M-38,-14 q12,10 24,-6 q14,22 50,24 q8,2 6,20 h-80z', '#ff5a3c', 5) + p('M-40,18 h84 v9 h-84z', '#fff', 4) + l('M-10,-6 l7,-7 M0,2 l7,-7', '#fff', 4),
  borsa: l('M-20,-12 q0,-30 20,-30 q20,0 20,30', K, 10) + l('M-20,-12 q0,-30 20,-30 q20,0 20,30', '#7fbf2f', 4) + p('M-34,-14 h68 l6,50 h-80z', '#7fbf2f', 5) + r(-8, -4, 16, 12, '#ffc94d', 3, 4),
  caffe: p('M-30,-16 h50 q2,42 -25,42 q-27,0 -25,-42z', '#fff', 5) + l('M20,-8 q18,0 14,14 q-4,10 -18,8', K, 10) + l('M20,-8 q18,0 14,14 q-4,10 -18,8', '#fff', 3.4) + `<ellipse cx="-5" cy="-16" rx="25" ry="7" fill="#6b4226" stroke="${K}" stroke-width="4"/>` + l('M-14,-30 q-6,-8 0,-14 M2,-30 q-6,-8 0,-14', '#9a8aa0', 4) + r(-38, 28, 66, 7, '#fff', 3, 4),
  pizza: p('M-36,-26 q36,-20 72,0 l-34,66z', '#ffc94d', 5) + p('M-40,-24 q40,-26 80,0 l-4,9 q-36,-22 -72,0z', '#d98a4a', 4) + [[-12, -6], [12, -8], [0, 12]].map(([x, y]) => c(x, y, 7, '#e0483c', 3)).join('') + l('M-2,-8 l5,4 M8,6 l-5,4', '#4f9a4e', 5),
  gelato: p('M-20,2 h40 l-20,42z', '#e2a55c', 5) + l('M-10,8 l14,16 M10,8 l-14,16', '#a56a30', 3) + c(-11, -10, 15, '#ff9db4', 4.4) + c(12, -10, 15, '#bfe07a', 4.4) + c(0, -28, 15, '#fff3dc', 4.4) + c(5, -44, 5, '#e0483c', 3),
  spritz: bic(0, 0, 1), vino: bic(0, 0, 1, '#b0305a').replace('#ffc94d', '#b0305a'),
  cornetto: p('M-42,16 q-6,-20 14,-30 q26,-24 56,0 q20,10 14,30 q-8,10 -16,0 q-26,-22 -52,0 q-8,10 -16,0z', '#e8a24c', 5) + l('M-18,-22 l4,18 M0,-27 v18 M18,-22 l-4,18', '#a8642a', 4),
  libro: p('M-38,-28 q20,-10 38,2 q18,-12 38,-2 v56 q-20,-10 -38,2 q-18,-12 -38,-2z', '#fff', 5) + l('M0,-26 V30 M-28,-16 q10,-4 20,0 M-28,-4 q10,-4 20,0 M8,-16 q10,-4 20,0 M8,-4 q10,-4 20,0', '#8a7a96', 3.4),
  pallone: c(0, 0, 36, '#fff', 5) + l('M0,0 L0,-36 M0,0 L31,18 M0,0 L-31,18', K, 3.6) + l('M-13,-33 q-10,16 -26,22 M34,-12 q-18,-4 -26,-22 M0,36 q14,-12 32,-10', K, 3.6) + f('M0,0 L31,18 A36,36 0 0 0 0,-36z', '#ffc94d', 'opacity=".55"'),
  piatto: `<ellipse cx="0" cy="0" rx="42" ry="14" fill="#fff" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="-2" rx="24" ry="6" fill="#dcecf5"/>`,
  /* guai */
  asciuga: f('M-42,22 q-8,-20 18,-22 q8,-16 26,-6 q30,-6 32,14 q14,10 -4,20 q-30,14 -62,4 q-14,0 -10,-10z', '#4fa8e0') + l('M-42,22 q-8,-20 18,-22 q8,-16 26,-6 q30,-6 32,14 q14,10 -4,20 q-30,14 -62,4 q-14,0 -10,-10z', K, 5) + p('M-4,-44 q18,20 8,30 q-10,8 -18,-2 q-6,-10 10,-28z', '#8fd0ee', 4.4) + l('M-24,18 q10,-6 20,0', '#fff', 4),
  rubinetto: p('M-34,-18 h36 q24,0 24,26 v6 h-20 v-4 q0,-8 -8,-8 h-32z', '#c3cad8', 5) + r(-40, -24, 12, 32, '#8d97ad', 2, 5) + r(-14, -32, 10, 16, '#8d97ad', 2, 4.4) + l('M-28,-34 h38', K, 13) + l('M-28,-34 h38', '#ff5a3c', 6) + p('M16,20 q14,18 0,24 q-14,-6 0,-24z', '#4fa8e0', 4),
  acchiappa: `<g transform="rotate(24)">${bic(4, -8, .86)}</g>` + l('M-40,-20 l8,8 M-42,4 h10 M30,-40 l-6,8', '#ff5a3c', 5),
  vaso: g(0, 18, .8, B.vaso()) + l('M-4,-42 l9,18 -13,12 16,14 -9,22', K, 9) + l('M-4,-42 l9,18 -13,12 16,14 -9,22', '#fff3dc', 4),
  spegni: fuoco,
  frena: p('M-44,14 q0,-16 14,-18 l12,-18 h34 l14,18 q16,2 16,18 v10 h-90z', '#ff5a3c', 5) + p('M-14,-16 h12 v14 h-20z', '#bfe4f5', 3.4) + p('M4,-16 h10 l10,14 h-20z', '#bfe4f5', 3.4) + c(-24, 24, 10, K, 0) + c(24, 24, 10, K, 0) + c(-24, 24, 4, '#c3cad8', 0) + c(24, 24, 4, '#c3cad8', 0) + l('M-46,-30 l-2,-12 M-34,-34 l4,-12', '#ffc94d', 5),
  cavi: l('M-42,-26 q30,0 22,24 q-8,26 24,22', K, 12) + l('M-42,-26 q30,0 22,24 q-8,26 24,22', '#8fd0ee', 5) + l('M42,-30 q-34,6 -24,28 q10,20 -30,34', K, 12) + l('M42,-30 q-34,6 -24,28 q10,20 -30,34', '#ff5a3c', 5) + p('M6,12 l14,-6 8,16 -14,8z', '#ffc94d', 4) + p('M30,-6 l-10,16 8,0 -6,14 18,-20 -9,0 6,-10z', '#ffd84a', 3.4),
  gallina: p('M-30,10 q-14,-10 -10,-24 q14,2 18,8 q10,-2 16,-14 q-2,-18 14,-20 q14,0 15,16 l10,6 -10,5 q2,36 -27,39 q-24,0 -26,-16z', '#fff', 5) + p('M2,-40 q-2,-10 5,-8 q3,-7 8,-1 q7,-2 5,8z', '#e0483c', 3.6) + c(13, -26, 3.4, K, 0) + p('M23,-24 l12,5 -11,4z', '#ffc94d', 3) + l('M-6,26 v14 M8,26 v14 M-12,40 h10 M3,40 h10', '#e8902c', 4.4) + l('M-18,4 q12,10 22,-4', K, 4),
  impila: r(-34, 6, 34, 32, '#d9a066', 3, 5) + r(2, 6, 34, 32, '#d9a066', 3, 5) + `<g transform="rotate(14 4 -14)">${r(-14, -34, 34, 32, '#e8b880', 3, 5)}${l('M-8,-28 L14,-8 M14,-28 L-8,-8', '#a56a30', 4)}</g>` + l('M-28,12 L-6,32 M-6,12 L-28,32 M8,12 L30,32 M30,12 L8,32', '#a56a30', 4),
  torta: p('M-38,4 h76 v26 q-38,14 -76,0z', '#fff3dc', 5) + `<ellipse cx="0" cy="4" rx="38" ry="12" fill="#fff" stroke="${K}" stroke-width="5"/>` + l('M-38,14 q9,10 19,2 q9,10 19,2 q9,10 19,0 q10,8 19,-4', '#3a6fae', 5) + l('M-14,-2 v-18 M0,-4 v-20 M14,-2 v-18', '#ff5a3c', 6) + [-14, 0, 14].map(x => p(`M${x},${x ? -32 : -38} q7,9 0,14 q-7,-5 0,-14z`, '#ffc94d', 3)).join(''),
  messaggi: r(-26, -42, 52, 84, K, 10, 5) + r(-20, -33, 40, 64, '#fff3dc', 4, 0) + r(-16, -27, 26, 12, '#fff', 5, 2.6) + r(-10, -10, 26, 12, '#bfe07a', 5, 2.6) + r(-16, 7, 28, 14, '#ff9db4', 5, 2.6) + p('M22,-46 h20 v24 h-14 l-8,8z', '#ff5a3c', 4) + l('M32,-41 v8 M32,-28 v.5', '#fff', 5),
  equilibrio: l('M0,4 V40 M-14,40 H14', K, 9) + `<g transform="rotate(-16)">${`<ellipse cx="0" cy="4" rx="42" ry="8" fill="#c3cad8" stroke="${K}" stroke-width="5"/>`}${bic(-18, -22, .56)}${bic(12, -22, .56, '#b0305a')}</g>`,
  canta: l('M10,12 L-26,42', K, 14) + l('M10,12 L-26,42', '#8d97ad', 6) + c(16, -2, 19, '#c3cad8', 5) + l('M4,-10 l22,18 M10,-18 l22,18 M0,2 l18,14', K, 2.6) + l('M-34,-10 V-36 l18,-6 V-16', K, 5) + c(-39, -9, 6, K, 0) + c(-21, -15, 6, K, 0),
  ordina: r(-28, -36, 56, 76, '#fff', 4, 5) + r(-14, -44, 28, 14, '#ff5a3c', 4, 4) + l('M-16,-18 h32 M-16,-4 h32 M-16,10 h20', '#8a7a96', 5) + p('M12,30 L36,-2 l10,8 L22,38 l-13,4z', '#ffc94d', 4),
  spingi: `<g transform="rotate(-18)">${p('M-34,6 q0,-14 12,-15 l10,-14 h28 l12,14 q12,2 12,15 v8 h-74z', '#8fd0ee', 5)}${c(-16, 16, 9, K, 0)}${c(22, 16, 9, K, 0)}</g>` + l('M-48,44 L48,14', K, 6) + l('M-44,2 h14 M-46,14 h12', '#ff5a3c', 5),
  trova: c(-8, -8, 26, '#dff1ff', 6) + l('M12,12 L36,36', K, 15) + l('M12,12 L36,36', '#c98a5a', 6) + g(-8, -8, .42, c(-12, -8, 17, '#ffc94d', 8) + c(-12, -8, 6, '#fff', 0) + l('M0,0 L30,26 M18,16 l8,-8', K, 14) + l('M0,0 L30,26 M18,16 l8,-8', '#ffc94d', 6)),
  salta: l('M-30,40 V-14 M30,40 V-14', K, 13) + l('M-30,40 V-14 M30,40 V-14', '#fff', 5) + r(-42, -26, 84, 18, '#fff', 4, 5) + rep(4, i => f(`M${-38 + i * 21},-23 h10 l-4,12 h-10z`, '#ff5a3c')) + l('M-20,-34 q20,-22 40,0 m0,0 l-2,-10 m2,10 l-10,0', '#ffc94d', 5),
  palleggia: g(0, -4, .82, c(0, 0, 36, '#fff', 6) + l('M0,0 L0,-36 M0,0 L31,18 M0,0 L-31,18 M-13,-33 q-10,16 -26,22 M34,-12 q-18,-4 -26,-22 M0,36 q14,-12 32,-10', K, 4) + f('M0,0 L31,18 A36,36 0 0 0 0,-36z', '#ffc94d', 'opacity=".6"')) + l('M-18,40 h36 M-30,32 l-8,6 M30,32 l8,6', '#ff5a3c', 5),
  mensola: `<g transform="rotate(16)">${r(-42, 8, 84, 12, '#c98a5a', 2, 5)}${[-30, -4, 22].map(x => p(`M${x - 8},-16 h18 l-3,24 h-12z`, '#eaf6ff', 4)).join('')}</g>` + l('M-40,-34 v14 M-46,-34 h12', K, 5) + l('M24,-40 l6,-8 M36,-30 l10,-4', '#ff5a3c', 5),
  nanana: p('M-44,-34 h70 v44 h-40 l-14,14 v-14 h-16z', '#fff', 5) + ['M-32,-14 v14 M-32,-10 q6,-6 10,0 v10', 'M-10,-14 v14 M-10,-10 q6,-6 10,0 v10'].map(d => l(d, '#ff5a3c', 5)).join('') + l('M24,34 V6 l20,-6 V28', K, 5) + c(18, 35, 7, K, 0) + c(38, 29, 7, K, 0),
  para: p('M-34,34 v-34 q-8,-16 2,-20 q8,0 10,14 v-26 q0,-10 8,-10 q8,0 8,10 v-6 q0,-10 8,-10 q8,0 8,10 v8 q0,-8 8,-8 q8,0 8,8 v44 q0,20 -20,20 h-20 q-14,0 -20,-10z', '#7fbf2f', 5) + l('M-14,8 h30 M-14,20 h30', '#fff', 5) + r(-30, 30, 50, 14, '#fff', 3, 4),
  tira: l('M-44,-6 V-42 H44 V-6', K, 11) + l('M-44,-6 V-42 H44 V-6', '#fff', 5) + g(0, 16, .72, c(0, 0, 36, '#fff', 6) + p('M0,-14 l14,10 -5,16 h-18 l-5,-16z', K, 0) + l('M0,-14 V-34 M14,-4 L33,-10 M9,12 L20,30 M-9,12 L-20,30 M-14,-4 L-33,-10', K, 5)),
  sforna: p('M-42,38 V-6 A42,38 0 0 1 42,-6 V38Z', '#d98a5b', 5) + p('M-26,38 V2 A26,24 0 0 1 26,2 V38Z', K, 0) + p('M-14,36 q-6,-14 6,-24 q2,8 8,6 q0,-12 8,-18 q12,16 6,36z', '#ff5a3c', 0) + p('M-5,36 q-2,-8 6,-12 q8,4 6,12z', '#ffc94d', 0),
  pesa: r(-40, 8, 80, 32, '#ff5a3c', 6, 5) + c(0, 24, 11, '#fff', 4) + l('M0,24 l6,-6', K, 4) + r(-44, -2, 88, 11, '#c3cad8', 4, 5) + [-18, 4].map(x => `<ellipse cx="${x + 6}" cy="${-14 - (x > 0 ? 8 : 0)}" rx="24" ry="9" fill="#e08a7a" stroke="${K}" stroke-width="4"/>`).join(''),
  rasa: `<g transform="rotate(-24)">${r(-14, -18, 28, 56, '#4b5688', 8, 5)}${r(-17, -32, 34, 15, '#c3cad8', 3, 5)}${rep(4, i => l(`M${-11 + i * 7.4},-32 v-9`, K, 4))}${r(-6, 0, 12, 18, '#ffc94d', 4, 3.4)}</g>` + l('M-42,20 q8,8 0,18 M36,-34 q8,-4 8,-12', K, 4),
  resto: c(-14, 10, 27, '#ffc94d', 5) + c(-14, 10, 17, '#f0ae2e', 3.4) + c(22, -14, 21, '#c3cad8', 5) + l('M-6,2 q-12,-6 -16,8 q2,16 16,10 M-26,8 h12 M-26,14 h12', K, 4) + l('M20,-20 l4,-3 v18', K, 5),
  schiva: l('M-34,44 L-18,-44 M34,44 L18,-44', K, 5) + l('M0,40 v-10 M0,16 v-9 M0,-6 v-8 M0,-26 v-6', '#fff', 5) + p('M-22,-22 l8,-22 8,22z', '#ff5a3c', 4) + p('M6,38 v-20 q0,-8 8,-8 h8 q8,0 8,8 v20z', '#8fd0ee', 5) + r(11, 16, 14, 8, '#e8f6fd', 2, 3) + l('M-30,6 h16 l-6,-6 m6,6 l-6,6', '#ffc94d', 5),
  raddrizza: `<g transform="rotate(-13)">${r(-38, -30, 76, 60, '#e2a83c', 3, 5)}${r(-28, -20, 56, 40, '#8fd0ee', 1, 4)}${p('M-26,18 l16,-24 10,12 10,-16 16,28z', '#7fbf2f', 3.4)}</g>` + c(0, -44, 4, K, 0),
  coppie: `<g transform="rotate(-12 -14 0)">${r(-40, -30, 42, 60, '#8fd0ee', 6, 5)}${c(-19, 0, 10, '#ffc94d', 4)}</g><g transform="rotate(10 18 0)">${r(-2, -28, 42, 60, '#ff9db4', 6, 5)}${c(19, 2, 10, '#ffc94d', 4)}</g>`,
  scatta: r(-42, -22, 84, 56, '#4b3f66', 9, 5) + p('M-18,-22 l6,-12 h24 l6,12z', '#4b3f66', 5) + c(0, 6, 21, '#c3cad8', 5) + c(0, 6, 12, '#8fd0ee', 4) + r(24, -14, 10, 8, '#ffc94d', 2, 3) + l('M-46,-40 l-4,-8 M44,-36 l6,-8', '#ffc94d', 5),
  corno: p('M-20,-26 q20,-8 40,0 q8,44 -40,74 q16,-38 0,-74z', '#ff5a3c', 5) + p('M-24,-40 h48 v16 h-48z', '#ffc94d', 5) + l('M-6,-12 q2,18 -5,36', '#ffb3a0', 5),
  maxi: p('M0,-48 l11,19 21,-9 -3,23 21,8 -17,15 11,20 -23,-1 -5,22 -16,-16 -16,16 -5,-22 -23,1 11,-20 -17,-15 21,-8 -3,-23 21,9z', '#ff5a3c', 5) + l('M0,-18 V8 M0,20 v1', '#fff', 11),
  detto: p('M-42,-32 h84 v50 h-44 l-18,20 v-20 h-22z', '#fff', 5) + l('M-10,-18 q0,-10 11,-10 q11,0 11,10 q0,8 -11,11 v5 M1,7 v1', '#ff5a3c', 7),
};
const svg = (id, px = 200) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100" width="${px}" height="${px}" aria-hidden="true">${O[id]}</svg>`;
return { svg, ids: Object.keys(O) };
})();

const Sprites = (() => {
  const cache = new Map(), DPR = Math.min(3, (typeof devicePixelRatio === 'number' && devicePixelRatio) || 1);
  const raster = (key, svg, w, h, dpr = DPR) => { let e = cache.get(key); if (e) { cache.delete(key); cache.set(key, e); return e; } if (cache.size > 170) for (const k of cache.keys()) { if (!k.startsWith('bg|')) { cache.delete(k); break; } } e = { ok: false, w, h, cv: null }; cache.set(key, e);
    e.ready = new Promise(res => { const im = new Image(); im.onload = () => { const cv = document.createElement('canvas'); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); e.cv = cv; e.ok = true; res(e); }; im.onerror = () => res(e); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg()); }); return e; };
  const who = (id, o = {}) => { const h = 130; return raster(`${id}|${o.mood || ''}|${o.pose || ''}|${o.step || 0}|${o.box || ''}`, () => Cast.svg(id, { ...o, h: h * 2 }), (o.box === 'head' ? 124 / 138 : 172 / 276) * h, h); };
  const icon = id => raster('i|' + id, () => Icons.svg(id, 240), 92, 92);
  const draw = (g, e, x, y, h, o = {}) => { if (!e.ok) return; const w = e.w * h / e.h; g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); g.scale((o.flip ? -1 : 1) * (o.sx || 1), o.sy || 1); if (o.a != null) g.globalAlpha *= o.a; g.drawImage(e.cv, -w / 2, o.mid ? -h / 2 : -h, w, h); g.restore(); };
  const sfondo = (id, w = 390) => { const largo = w > 700, k = 'bg|' + id + w; if (!cache.has(k)) [...cache.keys()].filter(x => x.startsWith('bg|')).forEach(x => cache.delete(x)); return largo ? raster(k, () => Places.scene(id, w, 40, 680), w, 680, Math.min(2, DPR)) : raster(k, () => Places.scene(id, w), w, 844, Math.min(2, DPR)); }; const scorda = pre => [...cache.keys()].filter(k => k.startsWith(pre)).forEach(k => cache.delete(k));
  return { who, icon, raster, sfondo, scorda, draw, all: list => Promise.all(list.map(e => e.ready)) };
})();
