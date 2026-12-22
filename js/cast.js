// Motore dei personaggi: ogni amico è disegnato in SVG a partire da pochi parametri.
// Cast.svg(id, opzioni) restituisce il disegno; opzioni: mood, pose, step (0-2), look, box ('full' | 'head').
const Cast = (() => {
const INK = '#2b1a2f';
let uid = 0;
const shade = (hex, k) => { // k<0 scurisce, k>0 schiarisce
  const n = parseInt(hex.slice(1), 16); const f = c => Math.max(0, Math.min(255, Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k)));
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, '0')).join('');
};
const P = (d, fill, sw = 4, extra = '') => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const L = (d, col, w, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const limb = (d, col, w) => L(d, INK, w + 7) + L(d, col, w);

const FACE_F = 'M51,88 C51,52 74,40 100,40 C126,40 149,52 149,88 C149,120 124,147 100,147 C76,147 51,120 51,88 Z';
const FACE_M = 'M51,88 C51,52 74,40 100,40 C126,40 149,52 149,88 C149,106 146,122 137,133 C127,144 114,148 100,148 C86,148 73,144 63,133 C54,122 51,106 51,88 Z';

function eyes(c) {
  const f = c.sex === 'f', ic = c.eye || '#5a3420';
  const one = (x, s) => {
    if (c.mood === 'wink' && s === 1) return L(`M${x - 11},100 Q${x},91 ${x + 11},100`, INK, 4.5) + L(`M${x + 9},98 l5,-4`, INK, 3);
    if (c.mood === 'laugh' || c.mood === 'sing') return L(`M${x - 11},101 Q${x},87 ${x + 11},101`, INK, 5);
    const big = c.mood === 'grin' || c.mood === 'panic' ? 1.16 : 1, ry = 13 * big, rx = 11 * big, dx = c.look || 0;
    return `<ellipse cx="${x}" cy="98" rx="${rx}" ry="${ry}" fill="#fff"/>
      <ellipse cx="${x + dx}" cy="99" rx="${8 * (c.mood === 'grin' || c.mood === 'panic' ? .8 : 1)}" ry="${10 * (c.mood === 'grin' || c.mood === 'panic' ? .8 : 1)}" fill="${ic}"/><ellipse cx="${x + dx}" cy="100" rx="4.6" ry="6" fill="${INK}"/>
      <circle cx="${x + dx + 3}" cy="94.5" r="3.1" fill="#fff"/><circle cx="${x + dx - 3}" cy="103" r="1.5" fill="#fff" opacity=".8"/>`
      + (c.mood === 'flat' ? `<path d="M${x - 13},84 h26 v9 h-26z" fill="${c.skin}"/>` + L(`M${x - 12},93 L${x + 12},93`, INK, 4.5)
        : L(`M${x - rx - 1},${98 - 2} C${x - rx + 2},${98 - ry - 2} ${x + rx - 2},${98 - ry - 2} ${x + rx + 1},${98 - 2}`, INK, f ? 5 : 4))
      + (f ? L(`M${x + s * 11},93 l${s * 6},-5`, INK, 3.4) : '');
  };
  return one(78, -1) + one(122, 1);
}
function brows(c) {
  const col = c.brow || shade(c.hair, -.15), w = c.sex === 'f' ? 4 : (c.browW || 5.6);
  const m = { grin: [70, -4], panic: [71, 6], sing: [72, -4], laugh: [74, -3], flat: [80, 0], mischief: [77, 4], kiss: [75, -2] }[c.mood] || [77, -2];
  const [y, t] = m;
  if (c.mood === 'mischief') return L(`M64,${y - 3} Q76,${y - 8} 90,${y + 4}`, col, w + .6) + L(`M110,${y - 3} Q124,${y - 12} 136,${y - 5}`, col, w + .6);
  return L(`M65,${y} Q76,${y - 7} 89,${y + t + 2}`, col, w) + L(`M111,${y + t + 2} Q124,${y - 7} 135,${y}`, col, w);
}
function mouth(c) {
  const lip = c.lip || (c.sex === 'f' ? '#c7525a' : '#8e3b3f');
  switch (c.mood) {
    case 'laugh': return P('M80,120 Q100,125 120,120 Q118,142 100,142 Q82,142 80,120Z', '#7a1f2e', 3.6) + '<path d="M84,122.5 Q100,127 116,122.5 L115,127 Q100,131 85,127Z" fill="#fff"/><path d="M89,137 Q100,129 111,137 Q100,143 89,137Z" fill="#ff8a8a"/>';
    case 'grin': return P('M76,119 Q100,124 124,119 Q122,139 100,139 Q78,139 76,119Z', '#fff', 3.8) + L('M79,128.5 Q100,132 121,128.5', INK, 1.6) + [88, 96, 104, 112].map(x => L(`M${x},122.5 V136`, INK, 1.2)).join('');
    case 'teeth': return P('M83,121 Q100,126 117,121 Q114,135 100,135 Q86,135 83,121Z', '#fff', 3.4);
    case 'kiss': return P('M92,125 Q93,118 100,121 Q107,118 108,125 Q107,133 100,134 Q93,133 92,125Z', '#d9606a', 3) + L('M95,127 Q100,124.5 105,127', INK, 2) + '<path d="M150,126 c-5,-8 -15,-1 0,10 c15,-11 5,-18 0,-10Z" fill="#ff5a6e" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round" transform="translate(16 -14) rotate(12 150 130)"/>';
    case 'sing': return P('M86,120 Q100,112 114,120 Q119,141 100,143 Q81,141 86,120Z', '#7a1f2e', 3.8) + '<path d="M90,136 Q100,128 110,136 Q100,143 90,136Z" fill="#ff8a8a"/>';
    case 'panic': return P('M80,128 q5,-8 10,0 q5,8 10,0 q5,-8 10,0 q5,8 10,0 l0,8 q-20,8 -40,0Z', '#fff', 3.4);
    case 'flat': return L('M88,128 Q100,126 112,128', INK, 4);
    case 'wink': return P('M90,126 Q100,122 111,124 Q108,133 100,133 Q93,133 90,126Z', lip, 3);
    case 'mischief': return P('M80,121 Q102,129 124,115 Q121,137 103,138 Q86,138 80,121Z', '#fff', 3.8) + L('M121,113 Q126,113 127,117', INK, 3.4) + L('M83,129 Q103,135 121,124', INK, 1.4);
    case 'smirk': return L('M85,125 Q102,134 117,122', INK, 4) + L('M116,119 q4,1 3,5', INK, 3);
    default: return c.sex === 'f' ? P('M86,124 Q95,122 100,124 Q105,122 114,124 Q109,134 100,134 Q91,134 86,124Z', lip, 2.8) + L('M87,125 Q100,129 113,125', INK, 2) : L('M85,124 Q100,135 115,124', INK, 4);
  }
}
function beard(c) {
  const col = c.beardCol || shade(c.hair, .08);
  if (c.beard === 'full') return `<path d="M52,100 C54,128 66,148 100,149.5 C134,148 146,128 148,100 C143,112 136,115 126,114 Q100,110 74,114 C64,115 57,112 52,100Z M84,121 Q100,117 116,121 Q116,136 100,137 Q84,136 84,121Z" fill="${col}" fill-rule="evenodd" opacity=".93"/>`;
  if (c.beard === 'goatee') return `<path d="M88,139 Q100,134 112,139 Q112,151 100,152 Q88,151 88,139Z" fill="${col}"/>` + L('M83,118.5 Q92,113.5 100,117 Q108,113.5 117,118.5', col, 2.6);
  if (c.beard === 'stache') return `<path d="M81,122 Q90,113 100,117 Q110,113 119,122 Q109,122 100,121.5 Q91,122 81,122Z" fill="${col}"/><path d="M92,138 Q100,135 108,138 Q107,148 100,149 Q93,148 92,138Z" fill="${col}"/>`;
  if (c.beard === 'shadow') return `<path d="M53,108 C58,132 70,147 100,148 C130,147 142,132 147,108 C138,116 126,113 100,113 C74,113 62,116 53,108Z" fill="${col}" opacity=".16"/>`;
  return '';
}
function backHair(c) {
  const h = shade(c.hair, -.22), b = c.len || 190;
  if (c.sex !== 'f') return '';
  if (c.style === 'wavy') return P(`M42,92 C34,22 166,22 158,92 C166,112 158,126 167,144 C174,162 162,172 166,${b} C150,${b + 12} 138,${b - 2} 128,${b + 4} L72,${b + 4} C62,${b - 2} 48,${b + 12} 34,${b} C38,172 26,162 33,144 C42,126 34,112 42,92Z`, h);
  if (c.style === 'tied') return P('M46,88 C42,28 158,28 154,88 C158,112 152,128 140,134 L60,134 C48,128 42,112 46,88Z', h) + P('M134,118 C160,122 168,150 158,186 C152,192 144,188 140,180 C146,160 140,140 126,130Z', h);
  if (c.style === 'tucked') return P(`M46,88 C40,28 160,28 154,88 C162,116 164,140 158,${b} C146,${b + 9} 130,${b + 3} 126,${b - 8} L74,${b - 8} C70,${b + 3} 54,${b + 9} 42,${b} C36,140 38,116 46,88Z`, h);
  return P(`M44,90 C38,24 162,24 156,90 C160,120 161,150 160,${b} C148,${b + 7} 134,${b + 5} 128,${b} L72,${b} C66,${b + 5} 52,${b + 7} 40,${b} C39,150 40,120 44,90Z`, h);
}
function frontHair(c) {
  const h = c.hair, hi = c.hi || shade(h, .28), s = c.style;
  const cur = (px, y = 116) => // tendine con riga
    P(`M${px},45 C${px - 20},48 66,58 60,80 C57,92 56,104 51,${y} C44,${y + 3} 39,${y - 2} 40,${y - 12} C38,72 44,25 ${px},24 C156,25 162,72 160,${y - 12} C161,${y - 2} 156,${y + 3} 149,${y} C144,104 143,92 140,76 C134,58 ${px + 20},48 ${px},45Z`, h) + L(`M${px},26 V44`, INK, 2.6, 'opacity=".55"')
    + L(`M57,54 C64,42 74,36 84,33`, hi, 4.5, 'opacity=".75"') + L(`M128,37 C138,42 145,52 148,64`, hi, 4.5, 'opacity=".75"');
  switch (s) {
    case 'straight': return cur(c.part || 100, c.fy || 120);
    case 'wavy': { const p = c.part || 92; return P(`M${p},34 C74,40 62,56 59,78 C58,96 49,106 53,126 C56,140 48,148 44,152 C32,138 36,122 37,108 C36,66 46,24 ${p},23 C158,22 164,66 162,108 C164,124 168,138 157,152 C150,146 144,138 148,124 C151,106 143,96 141,80 C134,58 ${p + 26},44 ${p},34Z`, h)
      + L('M54,56 C60,44 70,37 80,33', hi, 4.5, 'opacity=".7"') + L('M124,34 C138,40 147,52 150,66', hi, 4.5, 'opacity=".7"') + L('M43,122 C41,130 42,136 45,140', hi, 3.4, 'opacity=".6"') + L('M157,120 C159,128 158,136 156,140', hi, 3.4, 'opacity=".6"'); }
    case 'swept': return P('M80,34 C66,44 58,60 57,82 C56,98 54,110 47,124 C38,120 38,108 39,98 C36,60 48,24 98,23 C156,24 164,64 160,104 C161,118 158,124 151,124 C146,108 146,96 142,82 C132,70 104,60 80,34Z', h) + L('M96,33 C118,37 138,48 147,66', hi, 5, 'opacity=".65"') + L('M52,62 C56,50 62,42 70,36', hi, 4, 'opacity=".6"');
    case 'tucked': return P('M84,34 C68,42 58,56 55,80 C52,90 48,94 45,92 C40,54 54,24 100,23 C146,24 160,54 155,92 C152,94 148,90 145,80 C138,58 116,46 84,34Z', h) + L('M100,31 C122,35 138,46 146,62', hi, 6, 'opacity=".8"') + L('M56,60 C61,48 68,42 74,37', hi, 4.5, 'opacity=".7"');
    case 'tied': return P('M88,34 C70,42 58,58 54,86 C48,86 44,84 45,78 C44,44 62,24 100,24 C140,24 156,46 155,78 C156,84 152,88 146,86 C142,64 122,48 88,34Z', h) + L('M104,32 C124,36 138,46 146,60', hi, 4.5, 'opacity=".6"') + L('M56,68 C50,82 49,96 53,112', INK, 6) + L('M56,68 C50,82 49,96 53,112', h, 3.4);
    case 'slick': return P('M50,92 C40,70 44,40 66,30 C88,20 128,18 146,36 C160,50 158,74 150,92 C147,80 146,72 140,64 C120,56 88,54 66,62 C56,70 53,80 50,92Z', h) + L('M66,44 C84,32 116,30 134,40', hi, 4, 'opacity=".6"') + L('M74,54 C92,44 118,44 136,54', hi, 3, 'opacity=".45"');
    case 'curly': return P('M50,90 C40,84 38,72 44,64 C36,52 46,38 58,40 C60,26 78,20 88,28 C98,16 118,18 122,29 C136,22 150,32 148,44 C162,48 164,64 156,70 C162,80 156,88 150,90 C148,80 144,74 138,72 C130,78 122,70 118,66 C110,76 98,72 94,64 C86,74 76,72 72,66 C68,74 58,76 56,76 C53,80 51,86 50,90Z', h)
      + ['M58,54 q6,-9 14,-3', 'M82,42 q8,-9 15,-1', 'M108,42 q9,-8 15,1', 'M132,56 q8,-6 13,3', 'M94,56 q7,-7 13,0'].map(d => L(d, hi, 3.6, 'opacity=".7"')).join('');
    case 'curltop': return `<path d="M50,94 C46,72 48,56 58,50 L142,50 C152,56 154,72 150,94 C147,82 145,74 141,68 L59,68 C55,74 53,82 50,94Z" fill="${shade(h, .22)}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`
      + P('M56,66 C46,58 50,42 62,42 C62,28 80,22 90,30 C100,18 118,20 124,30 C138,26 150,38 146,50 C154,56 150,68 142,68 C134,72 128,66 124,62 C118,72 106,70 102,63 C96,72 84,70 82,62 C76,70 62,72 56,66Z', h) + ['M66,52 q6,-8 13,-2', 'M90,42 q8,-8 14,0', 'M116,46 q8,-7 13,2'].map(d => L(d, hi, 3.6, 'opacity=".7"')).join('');
    case 'buzz': return `<path d="M50,94 C45,60 62,33 100,33 C138,33 155,60 150,94 C147,82 146,74 141,66 C124,59 76,59 59,66 C54,74 53,82 50,94Z" fill="${shade(h, .3)}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M59,64 C60,44 78,36 100,36 C122,36 140,44 141,64 C124,57 76,57 59,64Z" fill="${h}"/>` + L('M76,46 C90,41 110,41 124,46', hi, 3, 'opacity=".45"');
    case 'fringe': return P('M50,92 C38,68 44,36 68,28 C84,16 128,16 144,32 C162,46 160,72 150,92 C148,80 146,74 143,68 C132,72 126,66 122,60 C116,70 102,72 96,64 C88,74 74,74 68,68 C60,72 53,82 50,92Z', h) + L('M62,48 C76,32 104,28 124,34', hi, 4.4, 'opacity=".6"') + L('M100,44 C112,42 126,46 136,54', hi, 3.2, 'opacity=".45"');
    case 'fringe2': return P('M50,92 C40,66 48,34 72,28 C80,22 96,24 100,20 C104,24 126,20 140,32 C160,46 158,74 150,92 C148,82 147,76 144,70 C126,74 100,76 82,64 C74,72 60,72 56,72 C53,78 51,86 50,92Z', h) + L('M84,60 C82,48 92,36 108,32', hi, 4, 'opacity=".55"') + L('M112,58 C108,48 116,40 128,40', hi, 3.2, 'opacity=".45"');
    case 'quiff': return P('M50,92 C44,74 46,56 56,48 C54,30 78,18 104,20 C132,14 158,30 152,52 C156,66 154,82 150,92 C148,80 146,70 142,62 C126,64 108,60 98,52 C88,62 70,64 60,64 C54,72 52,82 50,92Z', h) + L('M72,46 C84,32 110,28 134,36', hi, 5, 'opacity=".6"') + L('M100,46 C112,42 128,44 140,50', hi, 3.4, 'opacity=".5"');
    case 'midpart': return P('M50,94 C40,66 48,30 98,26 C152,28 160,64 150,94 C149,84 148,78 145,72 C132,74 112,64 102,46 C96,64 74,76 56,74 C53,80 51,86 50,94Z', h) + L('M62,56 C70,42 82,36 92,35', hi, 4, 'opacity=".5"') + L('M112,36 C126,38 138,46 144,58', hi, 4, 'opacity=".5"');
  }
  return '';
}
function extras(c) {
  let o = '';
  if (c.glasses) { const g = c.glasses; const y = 99;
    o += `<g>${['M60,88', 'M104,88'].map((_, i) => { const x = i ? 104 : 60; return `<rect x="${x}" y="${y - 14}" width="36" height="28" rx="${g === 'round' ? 13 : 9}" fill="#dff1ff" fill-opacity=".08" stroke="${INK}" stroke-width="5.4"/><path d="M${x + 8},${y + 5} l9,-13" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".75"/>`; }).join('')}<path d="M95,${y - 4} Q100,${y - 8} 105,${y - 4} M60,${y - 5} L50,${y - 8} M140,${y - 5} L150,${y - 8}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`; }
  if (c.earring) o += [49, 151].map(x => `<circle cx="${x}" cy="119" r="${c.earring === 'hoop' ? 6.5 : 3.6}" fill="${c.earring === 'hoop' ? 'none' : '#ffd36b'}" stroke="${c.earring === 'hoop' ? '#ffd36b' : INK}" stroke-width="${c.earring === 'hoop' ? 3.4 : 1.8}"/>`).join('');
  if (c.sunglasses) o += `<g transform="rotate(-3 100 46)"><path d="M54,37 Q74,28 95,36 Q98,54 80,58 Q58,58 54,37Z" fill="#7b4a22" stroke="${INK}" stroke-width="4.6" stroke-linejoin="round"/><path d="M105,36 Q126,28 146,37 Q142,58 120,58 Q102,54 105,36Z" fill="#7b4a22" stroke="${INK}" stroke-width="4.6" stroke-linejoin="round"/><path d="M95,39 Q100,35 105,39" stroke="${INK}" stroke-width="5" fill="none"/><path d="M62,41 l10,-3 M113,40 l10,-3" stroke="#e8a95a" stroke-width="4" stroke-linecap="round"/></g>`;
  return o;
}
function lower(c) {
  const b = c.bottom, sh = c.shoe || '#2f2a35', dl = c.step === 1 ? -8 : 0, dr = c.step === 2 ? -8 : 0; let o = '';
  const foot = (x, s, col, dy) => P(`M${x - 10},${270 + dy} Q${x - 12},${257 + dy} ${x},${257 + dy} Q${x + 11 + (s > 0 ? 5 : 0)},${258 + dy} ${x + 12 + (s > 0 ? 4 : 0)},${270 + dy} Z`, col, 4);
  if (b.t === 'pants') o += foot(80, -1, sh, dl) + foot(119, 1, sh, dr) + P(`M62,204 L138,204 L141,${262 + dr} L105,${262 + dr} L100,226 L95,${262 + dl} L59,${262 + dl} Z`, b.c) + L(`M79,228 L77,${254 + dl} M122,228 L124,${254 + dr}`, shade(b.c, -.18), 2.6);
  if (b.t === 'skirt') { const lc = c.skin;
    o += limb(`M82,222 V${256 + dl}`, lc, 13) + limb(`M118,222 V${256 + dr}`, lc, 13);
    if (b.boots) o += [[82, dl], [118, dr]].map(([x, d]) => `<g transform="translate(0 ${d})">` + P(`M${x - 11},236 h22 V262 Q${x + 11},270 ${x + 8},270 H${x - 10} Q${x - 13},270 ${x - 12},262Z`, b.boots) + L(`M${x - 6},243 h12`, shade(b.boots, .25), 2.4) + '</g>').join('');
    else o += foot(81, -1, sh, dl) + foot(118, 1, sh, dr);
    o += P('M62,198 L138,198 L147,236 Q100,245 53,236 Z', b.c); }
  return o;
}
function arms(c, front) {
  const t = c.top, cL = t.sl === 'long', w = 14;
  const poses = { down: ['M64,166 Q50,184 50,206', 'M136,166 Q150,184 150,206'], hip: ['M64,166 Q36,182 62,202', 'M136,166 Q150,184 150,206'], hips: ['M64,166 Q36,182 62,202', 'M136,166 Q164,182 138,202'], thumb: ['M64,166 Q50,184 50,206', 'M136,168 Q162,186 158,164'], wave: ['M64,166 Q50,184 50,206', 'M136,168 Q164,172 168,142'], oops: ['M64,168 Q36,176 34,150', 'M136,168 Q164,176 166,150'], up: ['M64,168 Q34,166 34,138', 'M136,168 Q166,166 166,138'], mic: ['M64,166 Q38,176 44,150', 'M136,168 Q160,186 128,158'], cross: ['M64,168 Q56,190 92,188', 'M136,168 Q144,192 104,192'] };
  const p = poses[c.pose || 'down'], ends = p.map(d => d.split(' ').pop().split(',').map(Number)); let o = '';
  p.forEach((d, i) => {
    const [ex, ey] = ends[i], pw = t.puff ? 20 : w;
    const m = d.match(/M([\d.]+),([\d.]+) Q([\d.]+),([\d.]+)/).slice(1).map(Number), e = [ex, ey], butt = x => x.replace(/stroke-linecap="round"/g, 'stroke-linecap="butt"');
    const cuff = (x, y, dx, dy, wd) => { const n = Math.hypot(dx, dy) || 1, k = wd / 2 / n; return L(`M${(x - dy * k).toFixed(1)},${(y + dx * k).toFixed(1)} L${(x + dy * k).toFixed(1)},${(y - dx * k).toFixed(1)}`, INK, 3.6); };
    const openHand = c.pose === 'oops' || c.pose === 'up' || (c.pose === 'wave' && i === 1), thumb = c.pose === 'thumb' && i === 1, F = [-7, 0, 7];
    const fing = (col, wd) => openHand ? F.map(k => L(`M${ex + k * .7},${ey - 5} L${ex + k * 1.25},${ey - 15}`, col, wd)).join('') : '';
    o += fing(INK, 10.4) + `<circle cx="${ex}" cy="${ey}" r="11.4" fill="${INK}"/>` + butt(L(d, INK, pw + 7)) + fing(c.skin, 4.6);
    if (cL) o += `<circle cx="${ex}" cy="${ey}" r="7.8" fill="${c.skin}"/>` + (() => { const dx = e[0] - m[2], dy = e[1] - m[3], n = Math.hypot(dx, dy), x = e[0] - dx / n * 4, y = e[1] - dy / n * 4; return butt(L(`M${m[0]},${m[1]} Q${m[2]},${m[3]} ${x.toFixed(1)},${y.toFixed(1)}`, t.c, pw)) + cuff(x, y, dx, dy, pw + 3); })();
    else { o += butt(L(d, c.skin, w)) + `<circle cx="${ex}" cy="${ey}" r="7.8" fill="${c.skin}"/>`;
      if (t.sl === 'short') { const q = (k, a) => (1 - k) ** 2 * m[a] + 2 * k * (1 - k) * m[2 + a] + k * k * e[a], tt = .46, c1 = [m[0] + (m[2] - m[0]) * tt, m[1] + (m[3] - m[1]) * tt], x = q(tt, 0), y = q(tt, 1);
        const sd = `M${m[0]},${m[1]} Q${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`; o += butt(L(sd, INK, w + 12)) + butt(L(sd, t.c, w + 5)) + cuff(x, y, x - c1[0], y - c1[1], w + 8.4) + (t.trim ? cuff(x, y, x - c1[0], y - c1[1], w + 4).replace(INK, t.trim) : ''); } }
    if (thumb) o += P(`M${ex - 9},${ey - 7} C${ex - 11},${ey - 18} ${ex - 9},${ey - 25} ${ex - 4},${ey - 25} C${ex + 2},${ey - 25} ${ex + 2},${ey - 17} ${ex + 1},${ey - 11} L${ex + 9},${ey - 11} Q${ex + 14},${ey - 11} ${ex + 14},${ey - 6} L${ex + 13},${ey + 7} Q${ex + 12},${ey + 12} ${ex + 6},${ey + 12} L${ex - 6},${ey + 11} Q${ex - 12},${ey + 8} ${ex - 9},${ey - 7}Z`, c.skin, 3.8) + [-4, 2, 7.5].map(k => L(`M${ex + 3},${ey + k} H${ex + 11}`, INK, 2.4)).join('');
    if (c.watch && i === 0 && !'up mic oops'.includes(c.pose || 'down')) o += `<rect x="${ex - 8}" y="${ey - 17}" width="16" height="7" rx="3" fill="${c.watch}" stroke="${INK}" stroke-width="2.6"/>`;
    if (c.bands && i === 1 && (c.pose || 'down') === 'down') o += `<rect x="${ex - 9}" y="${ey - 19}" width="18" height="9" rx="3" fill="#1d1a22" stroke="${INK}" stroke-width="2"/>` + L(`M${ex - 7},${ey - 14.5} h14`, '#6fc3e8', 2);
  });
  return o;
}
function torso(c) {
  const t = c.top, id = 't' + (++uid), dark = shade(t.c, -.16), body = 'M74,148 C62,151 56,160 57,174 L61,212 Q100,219 139,212 L143,174 C144,160 138,151 126,148 Z';
  let o = `<defs><clipPath id="${id}"><path d="${body}"/></clipPath>`;
  if (t.k === 'lace') o += `<pattern id="${id}p" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><path d="M3,7 q4,-6 8,0 q-4,6 -8,0 M11,0 q3,3 0,6 M0,13 q4,-2 6,2" fill="none" stroke="${shade(t.c, .5)}" stroke-width="1.7"/></pattern>`;
  o += '</defs>' + P(body, t.c);
  o += `<g clip-path="url(#${id})"><path d="M122,140 H150 V222 H116 Q132,184 122,140Z" fill="${dark}" opacity=".55"/>`;
  if (t.k === 'lace') o += `<rect x="50" y="140" width="100" height="84" fill="url(#${id}p)"/>`;
  const neck = d => `<path d="${d}" fill="${shade(c.skin, -.1)}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>`;
  if (t.k === 'tee') o += neck('M80,140 Q100,168 120,140Z');
  if (t.k === 'polo') o += neck('M86,140 L100,172 L114,140Z') + P('M76,142 L84,164 L98,152 L88,142Z', shade(t.c, .25), 3.2) + P('M124,142 L116,164 L102,152 L112,142Z', shade(t.c, .25), 3.2);
  if (t.k === 'henley') o += neck('M80,140 Q88,156 95,158 L99,178 L106,158 Q114,154 120,140Z') + `<circle cx="93" cy="172" r="2" fill="${INK}"/><circle cx="93" cy="181" r="2" fill="${INK}"/>` + [66, 76, 86, 112, 122, 132].map(x => L(`M${x},160 V214`, dark, 1.4, 'opacity=".6"')).join('');
  if (t.k === 'shirt') o += neck('M84,140 L100,182 L116,140Z') + P('M76,141 L82,168 L99,180 L88,141Z', shade(t.c, .14), 3.2) + P('M124,141 L118,168 L101,180 L112,141Z', shade(t.c, .14), 3.2) + L('M100,182 V216', INK, 2.4);
  if (t.k === 'vneck') o += neck('M80,140 L100,176 L120,140Z');
  if (t.k === 'tank') o += neck('M74,140 Q84,166 100,166 Q116,166 126,140Z');
  if (t.k === 'keyhole') o += neck('M92,160 Q100,188 108,160Z') + L('M78,152 Q100,164 122,152', t.trim, 4) + L('M100,158 l-12,-5 l2,9 z M100,158 l12,-5 l-2,9 z', t.trim, 3) + L('M60,200 H140', t.trim, 3.4);
  if (t.k === 'zip') o += neck('M82,140 Q90,160 98,160 L100,170 L102,160 Q110,160 118,140Z') + L('M100,166 V216', '#c9ced8', 3) + `<rect x="97" y="170" width="6" height="9" rx="2" fill="#e7ebf2" stroke="${INK}" stroke-width="1.6"/>`;
  if (t.k === 'crew') o += neck('M84,140 Q100,160 116,140Z') + L('M82,146 Q100,166 118,146', dark, 3.4) + `<path d="M118,170 l3,6 6,1 -4,4 1,6 -6,-3 -6,3 1,-6 -4,-4 6,-1z" fill="#e8b84a" transform="translate(27 38) scale(.77)"/>`;
  if (t.k === 'satin') o += neck('M72,140 L78,168 Q88,162 100,168 Q112,162 122,168 L128,140Z') + ['M96,172 q-10,6 -20,4', 'M96,182 q-12,6 -26,4', 'M104,172 q10,6 20,4', 'M104,182 q12,6 26,4', 'M100,170 V206'].map(d => L(d, dark, 2.6)).join('') + L('M58,203 Q100,210 142,203', dark, 3);
  if (t.k === 'lace') o += L('M80,148 Q100,162 120,148', shade(t.c, .45), 4.5);
  if (t.k === 'blazer') o += P('M82,140 L88,222 H112 L118,140Z', '#17151b', 3.4) + P('M78,140 L70,170 L92,206 L90,150Z', shade(t.c, .14), 3.2) + P('M122,140 L130,170 L108,206 L110,150Z', shade(t.c, .14), 3.2);
  return o + '</g>' + L(body.replace(' Z', ''), INK, 4) ;
}
const ACC = { BY: {}, di: () => ({}) }; // accessori: il catalogo sta in accessori.js
function character(c) {
  const Q = c.acc || ACC.di(c.id), acc = (k, m = 'd') => { const a = ACC.BY[Q[k]]; return a && a[m] ? a[m](c) : ''; }; if (acc('testa')) c.sunglasses = 0; if (acc('occhi') && Q.occhi !== 'benda') c.glasses = 0;
  const face = c.sex === 'f' ? FACE_F : FACE_M, id = 'f' + (++uid), sk2 = shade(c.skin, -.13);
  const ears = [[50, 1], [150, -1]].map(([x, s]) => `<ellipse cx="${x}" cy="102" rx="9" ry="12" fill="${c.skin}" stroke="${INK}" stroke-width="4"/>` + L(`M${x - s * 2},97 q${-s * 4},5 0,9`, sk2, 2.6)).join('');
  const tilt = c.tilt || 0;
  return `<g><ellipse cx="100" cy="271" rx="56" ry="8" fill="${INK}" opacity=".22"/>${c.ombra ? '' : acc('spalle')}
    <g transform="rotate(${tilt} 100 150)">${backHair(c)}</g>
    ${lower(c)}${c.armsBack ? '' : ''}
    <path d="M86,136 H114 V156 Q100,164 86,156Z" fill="${sk2}" stroke="${INK}" stroke-width="3.6"/>
    ${torso(c)}${arms(c)}${c.bag ? L('M66,158 L132,206', shade(c.bag, -.2), 4) + P('M118,196 Q134,188 148,198 L146,218 Q132,224 120,216Z', c.bag, 3.6) : ''}${acc('spalle', 'f')}${acc('collo')}
    <g transform="rotate(${tilt} 100 150)">${ears}
      <defs><clipPath id="${id}"><path d="${face}"/></clipPath></defs>
      ${P(face, c.skin)}<g clip-path="url(#${id})"><path d="M126,30 C152,60 152,130 96,152 H170 V30Z" fill="${sk2}" opacity=".45"/>
      <ellipse cx="66" cy="117" rx="11" ry="7" fill="#ff6f61" opacity="${c.sex === 'f' ? .34 : .2}"/><ellipse cx="134" cy="117" rx="11" ry="7" fill="#ff6f61" opacity="${c.sex === 'f' ? .34 : .2}"/>${beard(c)}</g>
      ${L(face, INK, 4)}${eyes(c)}${brows(c)}${L('M97,108 Q101,114 105,110', shade(c.skin, -.38), 3.4)}${mouth(c)}${frontHair(c)}${acc('occhi')}${extras(c)}${acc('testa')}</g></g>`;
}
const CAST = [
  { id: 'luca', name: 'Luca', sex: 'm', skin: '#eebd96', hair: '#2a1d1c', style: 'slick', beard: 'full', mood: 'smile', top: { k: 'polo', c: '#e9e0cd', sl: 'short' }, bottom: { t: 'pants', c: '#4a4552' }, pose: 'hip' },
  { id: 'roxy', name: 'Roxy', sex: 'f', skin: '#f0c3a0', hair: '#47302a', style: 'straight', len: 172, mood: 'smile', top: { k: 'tank', c: '#25212b', sl: 'none' }, bottom: { t: 'pants', c: '#25212b' }, pose: 'down' },
  { id: 'manu', name: 'Manu', sex: 'm', skin: '#f0bf98', hair: '#231a1d', style: 'curly', mood: 'laugh', top: { k: 'tee', c: '#28375c', sl: 'short' }, bottom: { t: 'pants', c: '#6c86a8' }, pose: 'wave' },
  { id: 'sdif', name: 'Sdif', sex: 'm', skin: '#e9b58c', hair: '#2a1f20', style: 'buzz', beard: 'goatee', mood: 'teeth', top: { k: 'henley', c: '#f6efdf', sl: 'long' }, bottom: { t: 'pants', c: '#26232c' }, pose: 'down' },
  { id: 'gianni', name: 'Gianni', sex: 'm', skin: '#f1c5a2', hair: '#1f1a20', style: 'fringe', glasses: 'square', mood: 'teeth', top: { k: 'tee', c: '#2c2e3a', sl: 'short' }, bottom: { t: 'pants', c: '#8b8f9c' }, pose: 'hips' },
  { id: 'ciro', name: 'Ciro', sex: 'm', skin: '#f3c9a8', hair: '#2b2023', style: 'fringe2', glasses: 'round', mood: 'teeth', top: { k: 'tee', c: '#f7f4ec', sl: 'short' }, bottom: { t: 'pants', c: '#5a6e94' }, pose: 'wave' },
  { id: 'matteo', name: 'Matteo', sex: 'm', skin: '#edbb95', hair: '#3c2d29', style: 'quiff', mood: 'smirk', browW: 7, top: { k: 'shirt', c: '#f4efe4', sl: 'long' }, bottom: { t: 'pants', c: '#3d4660' }, pose: 'cross' },
  { id: 'mariarita', name: 'Mariarita', sex: 'f', skin: '#f1c4a4', hair: '#2e2022', style: 'straight', len: 200, part: 96, glasses: 'square', mood: 'smile', top: { k: 'vneck', c: '#28242e', sl: 'none' }, bottom: { t: 'pants', c: '#28242e' }, pose: 'hip' },
  { id: 'annarosa', name: 'Annarosa', sex: 'f', skin: '#f2c6a6', hair: '#4e3329', style: 'swept', len: 186, mood: 'smile', top: { k: 'keyhole', c: '#26222c', sl: 'short', trim: '#fff6e6' }, bottom: { t: 'skirt', c: '#26222c' }, pose: 'down', tilt: 4 },
  { id: 'olga', name: 'Olga', sex: 'f', skin: '#edbd99', hair: '#6a4634', style: 'straight', len: 184, mood: 'smile', top: { k: 'zip', c: '#27345c', sl: 'none' }, bottom: { t: 'pants', c: '#27345c' }, pose: 'hips' },
  { id: 'marika', name: 'Marika', sex: 'f', skin: '#f0c09e', hair: '#8a5d3f', hi: '#e0b070', style: 'tucked', len: 172, mood: 'kiss', earring: 'stud', top: { k: 'crew', c: '#f6f3ee', sl: 'long' }, bottom: { t: 'skirt', c: '#4c3430' }, pose: 'hip', tilt: 6 },
  { id: 'kekka', name: 'Kekka', sex: 'f', skin: '#ebb993', hair: '#33221f', style: 'straight', len: 206, mood: 'smile', top: { k: 'satin', c: '#c3da74', sl: 'long', puff: 1 }, bottom: { t: 'pants', c: '#f1e8da' }, bag: '#7fbf2f', pose: 'down' },
  { id: 'francy', name: 'Francy', sex: 'f', skin: '#f6cfb4', hair: '#e2bd7b', hi: '#fbe5b4', brow: '#a87b48', eye: '#4d7a8c', style: 'straight', len: 190, mood: 'wink', top: { k: 'crew0', c: '#25222b', sl: 'long' }, bottom: { t: 'pants', c: '#6f8fb8' }, pose: 'wave' },
  { id: 'martina', name: 'Martina', sex: 'f', skin: '#e9b18a', hair: '#3d2824', style: 'tied', earring: 'hoop', mood: 'teeth', top: { k: 'vneck', c: '#25212a', sl: 'none' }, bottom: { t: 'skirt', c: '#25212a' }, pose: 'hips', tilt: -4 },
  { id: 'paolo', name: 'Paolo', sex: 'm', skin: '#edbd98', hair: '#2a1e20', style: 'midpart', beard: 'stache', mood: 'flat', top: { k: 'tee', c: '#4d3835', sl: 'short' }, bottom: { t: 'pants', c: '#eee4d2' }, bands: 1, pose: 'down' },
  { id: 'anna', name: 'Anna', sex: 'f', skin: '#f3c8aa', hair: '#211a1f', style: 'straight', len: 180, part: 104, mood: 'smile', top: { k: 'blazer', c: '#56535e', sl: 'long' }, bottom: { t: 'skirt', c: '#56535e', boots: '#1f1c24' }, pose: 'down' },
  { id: 'raffaele', name: 'Raffaele', sex: 'm', skin: '#e8b48b', hair: '#1f181b', style: 'curltop', mood: 'grin', beard: 'shadow', top: { k: 'shirt', c: '#2a2a35', sl: 'short' }, bottom: { t: 'pants', c: '#f2ebde' }, watch: '#cfd6df', pose: 'thumb' },
];
const GIORGIA = { id: 'giorgia', name: 'Giorgia', sex: 'f', skin: '#edbd98', hair: '#3a2521', style: 'wavy', len: 194, mood: 'mischief', sunglasses: 1, look: 2, top: { k: 'lace', c: '#b9c75a', sl: 'long' }, bottom: { t: 'pants', c: '#8fb4da' }, shoe: '#f6f1e6', pose: 'oops', tilt: -3 };
const ALL = [GIORGIA, ...CAST], BY = Object.fromEntries(ALL.map(c => [c.id, c]));
const BOX = { full: '14 6 172 276', head: '38 14 124 138' };
const svg = (id, o = {}) => { const c = { ...(BY[id] || GIORGIA), ...o }, b = o.box === 'head' && (c.acc || ACC.di(c.id)).testa ? '33 2 134 149.1' : BOX[o.box || 'full'], [, , w, h] = b.split(' '), k = o.h ? o.h / h : 1;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b}" ${o.h ? `width="${w * k}" height="${h * k}"` : ''} aria-hidden="true">${character(c)}</svg>`; };
return { svg, ACC, BY, FRIENDS: CAST, ids: CAST.map(c => c.id), INK, shade, P, L };
})();
