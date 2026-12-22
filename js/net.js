/* Stanze online. Una stanza è un codice di 4 lettere; tutti pubblicano sullo stesso canale e ognuno tiene il proprio elenco.
   Due trasporti con la stessa interfaccia:
   - sito vero: server MQTT pubblici e gratuiti (si usano tutti insieme, così se uno cade si continua)
   - dentro Claude: la capacità `room` della pagina
   Viaggiano solo soprannome, personaggio scelto e punteggi. */
const Net = (() => {
const BROKERS = window.EVVOVE_BROKERS || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
const LET = 'BCDFGHLMNPRSTVZ', enc = new TextEncoder(), dec = new TextDecoder();
const uid = () => Math.random().toString(36).slice(2, 10);
const codice = () => Array.from({ length: 4 }, () => LET[Math.floor(Math.random() * LET.length)]).join('');

/* cliente MQTT 3.1.1 minimo: connect, subscribe, publish QoS 0, ping */
function mqtt(url, topic, onMsg, onState) {
  let ws, alive = 0, dead = false, tries = 0, ok = false, retry = 0;
  const str = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const pack = (h, body) => { const L = []; let n = body.length; do { let b = n % 128; n = Math.floor(n / 128); if (n) b |= 128; L.push(b); } while (n); return new Uint8Array([h, ...L, ...body]); };
  const open = () => { if (dead) return; let buf = new Uint8Array(0); try { ws = new WebSocket(url, 'mqtt'); } catch (e) { return; } ws.binaryType = 'arraybuffer'; const me = ws;
    ws.onopen = () => me.send(pack(0x10, [...str('MQTT'), 4, 2, 0, 30, ...str('evv_' + uid() + uid().slice(0, 5))]));
    ws.onmessage = e => { const a = new Uint8Array(e.data), n = new Uint8Array(buf.length + a.length); n.set(buf); n.set(a, buf.length); buf = n;
      for (;;) { if (buf.length < 2) return; let len = 0, mul = 1, i = 1, b; do { if (i >= buf.length) return; b = buf[i++]; len += (b & 127) * mul; mul *= 128; } while (b & 128 && i < 5); if (buf.length < i + len) return; const type = buf[0] >> 4, body = buf.slice(i, i + len); buf = buf.slice(i + len);
        if (type === 2 && body[1] === 0) me.send(pack(0x82, [0, 1, ...str(topic), 0]));
        if (type === 9) { ok = true; tries = 0; clearInterval(alive); alive = setInterval(() => me.readyState === 1 && me.send(new Uint8Array([0xC0, 0])), 20000); onState(); }
        if (type === 3) { const tl = body[0] << 8 | body[1]; try { onMsg(JSON.parse(dec.decode(body.slice(2 + tl)))); } catch (x) {} } } };
    ws.onclose = () => { if (ws !== me) return; ok = false; clearInterval(alive); onState(); if (!dead && tries++ < 8) retry = setTimeout(open, Math.min(8000, 600 * 2 ** tries)); }; ws.onerror = () => {}; };
  open();
  return { get ok() { return ok; }, send: s => { if (ok && ws.readyState === 1) ws.send(pack(0x30, [...str(topic), ...enc.encode(s)])); }, wake: () => { if (!dead && (!ws || ws.readyState > 1)) { clearTimeout(retry); tries = 0; open(); } }, close: () => { dead = true; clearTimeout(retry); clearInterval(alive); try { ws.close(); } catch (e) {} } };
}

async function claudeRoom(code) { if (!window.claude || !window.claude.use) return null; try { const room = await Promise.race([window.claude.use('room'), new Promise(r => setTimeout(() => r(null), 9000))]); return room ? await room.join('evv-' + code.toLowerCase()) : null; } catch (e) { return null; } }

/* me = {name, avatar}. Restituisce una stanza con peers(), host, send(), on(), set(), leave() */
async function join(code, me, onPeers) {
  const id = uid(), t0 = Date.now(), peers = new Map(), on = {}, seen = new Set(); let links = [], room = null, live = false, state = { ...me, t: t0 }, beat = 0, last = '';
  const clean = p => ({ name: String(p.name || 'Senza nome').slice(0, 14), avatar: Cast.BY[p.avatar] ? p.avatar : 'sdif', t: +p.t || 0, score: Math.max(0, Math.min(999999, Math.round(+p.score) || 0)), st: String(p.st || '').slice(0, 12), mode: p.mode === 'insieme' ? 'insieme' : 'sfida', acc: Cast.ACC.pulito(p.acc) });
  const got = m => { if (!m || typeof m !== 'object' || m.f === id || typeof m.f !== 'string' || m.f.length > 12) return; if (m.i) { if (seen.has(m.i)) return; seen.add(m.i); if (seen.size > 900) seen.delete(seen.values().next().value); }
    if (m.k === '_p') { const isNew = !peers.has(m.f); if (isNew && peers.size >= 11) return; peers.set(m.f, { ...clean(m.d || {}), id: m.f, seen: Date.now() }); if (isNew) pulse(); tell(); } else if (m.k === '_x') { if (peers.delete(m.f)) tell(); } else { const p = peers.get(m.f); if (p) p.seen = Date.now(); (on[m.k] || []).forEach(fn => { try { fn(m.d, m.f); } catch (e) { console.warn(e); } }); } };
  const raw = (k, d) => { const m = { i: uid(), f: id, k, d }; if (room) room.emit('m', m).catch(() => {}); else { const s = JSON.stringify(m); links.forEach(l => l.send(s)); } };
  const pulse = () => raw('_p', state);
  const list = () => [{ ...clean(state), id, me: true, t: t0 }, ...peers.values()].sort((a, b) => a.t - b.t || (a.id < b.id ? -1 : 1));
  const tell = () => { const s = JSON.stringify(list().map(p => [p.id, p.name, p.avatar, p.score, p.st, p.mode, p.acc])); if (s !== last) { last = s; onPeers && onPeers(list()); } };
  if (window.claude && window.claude.use) { room = await claudeRoom(code); if (!room) throw new Error('claude'); }
  if (room) { room.on('m', m => { if (!m.sameTab) got(m.data); }); live = true; }
  else { links = BROKERS.map(u => mqtt(u, 'evvove-gioco/2026/' + code, got, () => { const l = links.some(x => x.ok); if (l && !live) { live = true; } pulse(); })); const end = Date.now() + 9000; while (!links.some(l => l.ok) && Date.now() < end) await new Promise(r => setTimeout(r, 120)); if (!links.some(l => l.ok)) { links.forEach(l => l.close()); throw new Error('rete'); } }
  beat = setInterval(() => { pulse(); const now = Date.now(); let ch = false; peers.forEach((p, k) => { if (now - p.seen > 9000) { peers.delete(k); ch = true; } }); if (ch) tell(); }, 2200); pulse(); setTimeout(pulse, 500);
  const vis = () => { if (!document.hidden) { links.forEach(l => l.wake()); setTimeout(pulse, 300); } }; document.addEventListener('visibilitychange', vis);
  const bye = () => raw('_x'); addEventListener('pagehide', bye);
  return { id, code, get peers() { return list(); }, get host() { return list()[0].id; }, get isHost() { return list()[0].id === id; }, send: raw, on: (k, fn) => { (on[k] ||= []).push(fn); return () => { on[k] = on[k].filter(f => f !== fn); }; }, set: p => { Object.assign(state, p); pulse(); tell(); },
    leave: () => { raw('_x'); clearInterval(beat); document.removeEventListener('visibilitychange', vis); removeEventListener('pagehide', bye); setTimeout(() => { links.forEach(l => l.close()); room && room.leave && room.leave().catch(() => {}); }, 250); } };
}
return { join, codice, LET };
})();
