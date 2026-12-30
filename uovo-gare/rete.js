/* Collegamento cifrato fra lo schermo e i telefoni: ogni messaggio viaggia insieme su piu servizi pubblici, basta che ne funzioni uno */
function Rete({ code, ascolta, io, lib, ricevi, stato }) {
  let B = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://mqtt.eclipseprojects.io:443/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
  if (location.hostname === 'localhost') B = ['ws://localhost:8884', 'ws://localhost:8885'];
  const X = self.crypto && self.crypto.subtle, te = new TextEncoder, td = new TextDecoder, cl = [], visti = {}; let key, base, chiuso = false, q = Date.now(), prima = null;
  const script = u => new Promise((ok, no) => { const e = document.createElement('script'); e.src = u; e.onload = ok; e.onerror = no; document.head.append(e); });
  const vivo = () => cl.some(c => c.connected), dillo = () => { const v = vivo(); if (v !== prima) { prima = v; stato && stato(v); } };
  const pulito = (k, v) => typeof v === 'string' ? v.replace(/[<>"&`]/g, '') : v;
  const pronta = (async () => {
    if (!X) throw new Error('Questo browser non permette collegamenti cifrati.');
    if (!window.mqtt) for (const u of [lib + 'mqtt.min.js', 'https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js']) { try { await script(u); if (window.mqtt) break; } catch (e) {} }
    if (!window.mqtt) throw new Error('Manca la connessione a internet.');
    const b = new Uint8Array(await X.deriveBits({ name: 'PBKDF2', salt: te.encode('occhio-all-uovo/1'), iterations: 120000, hash: 'SHA-256' }, await X.importKey('raw', te.encode(code), 'PBKDF2', false, ['deriveBits']), 384));
    key = await X.importKey('raw', b.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']); base = 'uovo1/' + Array.from(b.slice(32), x => x.toString(16).padStart(2, '0')).join('') + '/';
    if (chiuso) return;
    for (const u of B) try {
      const c = window.mqtt.connect(u, { clean: true, keepalive: 20, reconnectPeriod: 1800, connectTimeout: 7000 }); cl.push(c);
      c.on('connect', () => { c.subscribe(base + ascolta, { qos: 0 }); dillo(); }); c.on('close', () => setTimeout(dillo, 1500)); c.on('error', () => {});
      c.on('message', async (t, m) => { try { if (m.length > 90000) return; const p = await X.decrypt({ name: 'AES-GCM', iv: m.slice(0, 12) }, key, m.slice(12)), o = JSON.parse(td.decode(p), pulito); if (chiuso || !o || typeof o.da !== 'string' || o.da === io) return; const v = visti[o.da] = visti[o.da] || new Set; if (v.has(o.q)) return; v.add(o.q); if (v.size > 400) visti[o.da] = new Set([...v].slice(-150)); ricevi(o); } catch (e) {} });
    } catch (e) {}
  })();
  return {
    pronta, vivo,
    async manda(dove, o) { if (!key || chiuso) return; const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await X.encrypt({ name: 'AES-GCM', iv }, key, te.encode(JSON.stringify({ ...o, da: io, q: ++q })))), u = new Uint8Array(12 + c.length); u.set(iv); u.set(c, 12); for (const k of cl) if (k.connected) k.publish(base + dove, u, { qos: 0 }); },
    risveglia() { cl.forEach(c => { try { if (!c.connected) c.reconnect(); } catch (e) {} }); },
    chiudi() { chiuso = true; cl.forEach(c => { try { c.end(true); } catch (e) {} }); }
  };
}
