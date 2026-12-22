/* Joystick a scomparsa per il telefono: nasce dove appoggi il pollice, sparisce quando lo alzi.
   Fa da "tastiera analogica": Tasti legge il suo vettore e lo passa a Giorgia, all'amico o al mini-guaio. */
const Leva = (() => {
  const R = 50; let v = [0, 0], id = null, z = null, b = null, x0 = 0, y0 = 0, t0 = 0, mosso = 0, dir = null, rip = 0; const usate = new Set();
  const attiva = () => !PC && save.cmd === 'stick', px = e => { const r = z.getBoundingClientRect(), k = (window.FIT && FIT.k) || 1; return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; };
  const disegna = () => { b.style.left = x0 + 'px'; b.style.top = y0 + 'px'; b.firstElementChild.style.transform = `translate(${(v[0] * R).toFixed(1)}px,${(v[1] * R).toFixed(1)}px)`; };
  const fine = () => { id = null; v = [0, 0]; dir = null; if (b) { b.classList.remove('on'); b.firstElementChild.style.transform = ''; b.style.left = b.style.top = ''; } };
  const monta = (zona, tocco) => { const base = zona.querySelector('.base');
    zona.addEventListener('pointerdown', e => { if (id !== null) return; e.preventDefault(); id = e.pointerId; z = zona; b = base; try { zona.setPointerCapture(id); } catch (x) {} [x0, y0] = px(e); t0 = performance.now(); mosso = 0; v = [0, 0]; base.classList.add('on'); zona.classList.add('usata'); disegna(); Tasti.accendi(true, 'leva'); });
    zona.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const [x, y] = px(e); let dx = x - x0, dy = y - y0; const m = Math.hypot(dx, dy); mosso = Math.max(mosso, m); if (m > R * 1.35) { const f = (m - R * 1.35) / m; x0 += dx * f; y0 += dy * f; dx = x - x0; dy = y - y0; } const n = Math.max(R, Math.hypot(dx, dy)); v = [dx / n, dy / n]; disegna(); });
    const su = e => { if (e.pointerId !== id) return; const breve = e.type === 'pointerup' && performance.now() - t0 < 230 && mosso < 10; fine(); if (breve && tocco) tocco(e); }; zona.addEventListener('pointerup', su); zona.addEventListener('pointercancel', su); zona.addEventListener('lostpointercapture', su); };
  /* per scelte e corsie la leva vale come una freccia: uno scatto per volta, poi si ripete se la tieni */
  const passo = dt => { const m = Math.hypot(v[0], v[1]); if (m < .38) { dir = null; return; } if (m < .58) return; const d = Math.abs(v[0]) > Math.abs(v[1]) ? (v[0] < 0 ? 'sx' : 'dx') : (v[1] < 0 ? 'su' : 'giu'); if (d !== dir) { dir = d; rip = .36; Tasti.freccia(d, false); } else if ((rip -= dt) <= 0) { rip = .2; Tasti.freccia(d, true); } };
  addEventListener('blur', () => fine());
  return { attiva, monta, passo, fine, get v() { return v; }, get premuta() { return id !== null; }, get angolo() { return Math.hypot(v[0], v[1]) > .5 ? Math.atan2(v[1], v[0]) : null; } };
})();
