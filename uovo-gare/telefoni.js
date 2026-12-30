/* Lo schermo: tiene l'elenco dei telefoni e dice a ognuno cosa mostrare. Ogni vista ha una versione; il telefono la conferma, altrimenti si rimanda. */
const TEL = (() => {
  const T = {}, AB = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let rete = null, code = '', vn = Date.now() % 1e9, cambio = () => {}, collegato = false, fermo = null;
  const nome = s => String(s || '').replace(/[^\p{L}\p{N} .'-]/gu, '').trim().slice(0, 14), pari = (a, b) => nome(a).toLowerCase() === nome(b).toLowerCase();
  const vivi = () => Object.values(T).filter(t => Date.now() - t.t < 16000);
  const spedisci = t => { t.inv = Date.now(); rete && rete.manda('t/' + t.id, { v: t.ver, w: t.vista ? { ...t.vista, ms: t.vista.fine ? Math.max(0, t.vista.fine - Date.now()) : undefined, fine: undefined } : null, pl: t.pl || '' }); };
  const api = {
    T, vivi, nome, get code() { return code; }, get collegato() { return collegato; }, su: f => cambio = f,
    attivo: () => !!rete && vivi().length > 0,
    avvia(c) {
      if (rete) return; code = /^[A-Z2-9]{6}$/.test(c || '') ? c : Array.from(crypto.getRandomValues(new Uint8Array(6)), x => AB[x % 32]).join('');
      rete = Rete({ code, ascolta: 'h', io: 'schermo', lib: 'lib/', stato: v => { collegato = v; cambio(); }, ricevi: api.arriva }); rete.pronta.catch(e => { api.errore = e.message; cambio(); });
      setInterval(() => { for (const t of vivi()) if (t.vista && t.ver !== t.r && Date.now() - t.inv > 650) spedisci(t); const n = vivi().length; if (n !== api.n) { api.n = n; cambio(); } }, 250);
      document.addEventListener('visibilitychange', () => { if (!document.hidden && rete) rete.risveglia(); });
    },
    arriva(o) {
      const id = o.da; if (!/^[a-z0-9]{6,20}$/.test(id)) return; let t = T[id], nuovo = false;
      if (!t) { if (Object.keys(T).length > 24) return; t = T[id] = { id, nm: '', pl: '', ver: 0, r: -1, inv: 0 }; nuovo = true; }
      const era = Date.now() - (t.t || 0) > 16000; t.t = Date.now(); const n = nome(o.nm); if (n && n !== t.nm) { t.nm = n; nuovo = true; } if (typeof o.r === 'number') t.r = o.r;
      if (nuovo || era) { cambio(t); if (t.vista) spedisci(t); }
      if (o.a && o.a.v === t.ver && t.cb && t.fatto !== o.a.n) { t.fatto = o.a.n; t.risposto = t.ver; try { t.cb(o.a, t); } catch (e) { console.warn(e); } }
      if (o.k && t.vista && o.k.g === t.vista.gid && t.tap) { const c = Math.min(9999, +o.k.c || 0); if (c > t.conta) { const d = Math.min(14, c - t.conta); t.conta = c; t.tap(d, t); } }
      if (o.j && t.vista && o.j.g === t.vista.gid && t.guida && o.q > (t.jq || 0)) { t.jq = o.q; const x = +o.j.x; if (isFinite(x)) t.guida(Math.max(-1, Math.min(1, x)), t); }
      if (o.d && t.vista && o.d.g === t.vista.gid && t.dis) t.dis(o.d, t);
    },
    manda(t, w, cb, piu = {}) {
      if (!t) return; if (fermo && w.k !== 'mezza') { fermo[t.id] = [w, cb, piu]; return; }
      const f = JSON.stringify({ ...w, fine: undefined }); t.cb = cb; if (piu.tap) t.tap = piu.tap; if (piu.dis) t.dis = piu.dis; if (piu.guida) t.guida = piu.guida;
      if (f === t.firma && !(t.risposto === t.ver && ['bott', 'dado', 'parola', 'chi', 'pren', 'bomba', 'dis'].includes(w.k))) return; if (w.gid !== (t.vista || {}).gid) t.conta = 0; t.firma = f; t.vista = w; t.ver = ++vn; spedisci(t);
    },
    tutti(f, cb) { vivi().forEach(t => { const w = typeof f === 'function' ? f(t) : f; if (w) api.manda(t, w, cb); }); },
    sospendi(w) { const p = {}; vivi().forEach(t => p[t.id] = [t.vista, t.cb, {}]); fermo = p; vivi().forEach(t => api.manda(t, w)); },
    riprendi() { const p = fermo; fermo = null; if (p) for (const id in p) if (p[id][0]) { T[id].firma = ''; api.manda(T[id], p[id][0], p[id][1], p[id][2]); } },
    pari, indirizzo: () => location.href.split(/[?#]/)[0].replace(/[^/]*$/, '') + 't/#' + code
  }; return api;
})();
