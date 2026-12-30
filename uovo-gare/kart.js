/* Kart: la pista e la fisica, senza grafica. Ogni kart vive in (s,d): strada percorsa e distanza dal centro, cosi nessuno resta mai incastrato e il ritardo dei telefoni pesa poco. */
const KART = (() => {
  const P = [[-8.5, 7.2], [0, 7.5], [8.5, 7.2], [14.2, 3.6], [14, -3], [9.6, -7], [4.6, -5], [1.4, -1.4], [-2.8, -.6], [-6, -3.4], [-9.8, -6.6], [-14.6, -3.6], [-14.4, 3.2]], n = P.length, cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  const F = [], G = 420; let L = 0; for (let i = 0; i < n; i++) for (let k = 0; k < 80; k++) { const q = j => P[(i + j + n) % n], t = k / 80; F.push([cr(q(-1)[0], q(0)[0], q(1)[0], q(2)[0], t), cr(q(-1)[1], q(0)[1], q(1)[1], q(2)[1], t)]); }
  const D = F.map((p, i) => { const q = F[(i + 1) % F.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), a = L; L += l; return [a, l]; }), X = []; for (let g = 0, i = 0; g < G; g++) { const s = g / G * L; while (i < F.length - 1 && D[i][0] + D[i][1] < s) i++; const u = (s - D[i][0]) / D[i][1], p = F[i], q = F[(i + 1) % F.length]; X.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]); }
  const T = X.map((_, i) => { const a = X[(i + G - 2) % G], b = X[(i + 2) % G], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }), step = L / G, K0 = T.map((_, i) => { const a = T[(i + G - 4) % G], b = T[(i + 4) % G]; return (a[0] * b[1] - a[1] * b[0]) / (8 * step); }), K = K0.map((_, i) => { let m = 0; for (let j = -5; j <= 5; j++) m += K0[(i + j + G) % G]; return m / 11; });
  const M = 2.15, mod = s => ((s % L) + L) % L, dist = (a, b) => { let d = mod(a - b); return d > L / 2 ? d - L : d; };
  /* d positivo = destra di chi guida */
  const punto = (s, d = 0) => { const f = mod(s) / step, i = Math.floor(f) % G, u = f - Math.floor(f), j = (i + 1) % G, tx = T[i][0] + (T[j][0] - T[i][0]) * u, tz = T[i][1] + (T[j][1] - T[i][1]) * u; return { x: X[i][0] + (X[j][0] - X[i][0]) * u - tz * d, z: X[i][1] + (X[j][1] - X[i][1]) * u + tx * d, a: Math.atan2(tx, tz) }; }, curva = s => K[Math.floor(mod(s) / step) % G];
  const pad = [[.2, -.9], [.47, .9], [.77, 0]].map(([f, d]) => ({ s: f * L, d })), file = [.33, .64, .93];
  function gara(nk, giri = 3, ev = () => {}) {
    const k = Array.from({ length: nk }, (_, i) => ({ s: -1.2 - Math.floor(i / 3) * 1.9, d: ((i % 3) - (Math.min(3, nk) - 1) / 2) * 1.35, v: 0, st: 0, in: 0, og: '', tb: 0, sp: 0, im: 0, fine: 0, gi: 0, h: 0 })), uova = file.flatMap(f => [-1.35, 0, 1.35].map(d => ({ s: f * L, d, t: 0 }))), olio = [];
    const pos = () => k.map((_, i) => i).sort((a, b) => (k[a].fine || 1e9) - (k[b].fine || 1e9) || k[b].s - k[a].s); let t = 0;
    return { k, uova, olio, giri, pos, get t() { return t; },
      usa(i) { const c = k[i]; if (!c.og || c.fine) return; const o = c.og; c.og = ''; if (o === 'turbo') { c.tb = 1.35; ev('turbo', i); } else { olio.push({ s: c.s - 1.5, d: c.d, da: i, t }); if (olio.length > 10) olio.shift(); ev('olio', i); } },
      passo(dt) {
        t += dt; const te = Math.max(...k.map(c => c.s));
        for (const [i, c] of k.entries()) {
          c.st += (Math.max(-1, Math.min(1, c.in || 0)) - c.st) * Math.min(1, dt * 11); c.tb -= dt; c.sp -= dt; c.im -= dt; const fu = Math.abs(c.d) > M, u = curva(c.s), vt = c.fine ? 4.5 : 8.3 * (c.sp > 0 ? .12 : 1) * (c.tb > 0 ? 1.5 : 1) * (fu && c.tb <= 0 ? .55 : 1) * (1 + Math.min(.09, (te - c.s) * .006));
          c.v += (vt - c.v) * Math.min(1, dt * (c.v > vt ? 3.4 : 1.7)); const vd = (c.fine ? -c.d * 1.5 : c.sp > 0 ? 0 : c.st * 5.2 * Math.min(1, c.v / 6)) - u * c.v * c.v * .115; c.d += vd * dt; c.h = Math.atan2(vd, Math.max(3, c.v)); const pr = c.s; c.s += c.v * dt / Math.max(.45, 1 - u * c.d);
          if (Math.abs(c.d) > 2.85) { c.d = Math.sign(c.d) * 2.85; c.v *= 1 - dt * .5; if (c.v > 6 && t - (c.ur || 0) > .8) { c.ur = t; ev('muro', i); } }
          if (c.fine) continue; const g = Math.floor(c.s / L); if (g > c.gi) { c.gi = g; if (g >= giri) { c.fine = t; ev('fine', i); continue; } ev('giro', i); }
          for (const p of pad) if (Math.abs(dist(c.s, p.s)) < .75 && Math.abs(c.d - p.d) < .95 && c.tb < .5) { c.tb = .8; ev('pad', i); }
          for (const o of uova) if (o.t <= t && Math.abs(dist(c.s, o.s)) < .7 && Math.abs(c.d - o.d) < .75) { o.t = t + 3.5; if (!c.og) c.og = Math.random() < (pos()[0] === i ? .3 : .65) ? 'turbo' : 'olio'; ev('uovo', i); }
          for (const o of olio) if (!o.via && c.im <= 0 && (o.da !== i || t - o.t > 1.5) && Math.abs(dist(c.s, o.s)) < .7 && Math.abs(c.d - o.d) < .7) { o.via = true; c.sp = 1; c.im = 2.6; c.tb = 0; ev('testacoda', i); }
        }
        for (let i = 0; i < nk; i++) for (let j = i + 1; j < nk; j++) { const a = k[i], b = k[j], ds = dist(a.s, b.s), dd = a.d - b.d; if (Math.abs(ds) < 1.7 && Math.abs(dd) < 1) { const q = (1 - Math.abs(dd)) * .5 * Math.min(1, dt * 12), z = dd >= 0 ? 1 : -1; a.d += z * q; b.d -= z * q; if (t - (a.ub || 0) > .7) { a.ub = t; ev('urto', i); } } }
        for (let i = olio.length - 1; i >= 0; i--) if (olio[i].via) olio.splice(i, 1);
      } };
  }
  return { gara, punto, curva, L, M, pad, G, step };
})();
if (typeof module !== 'undefined') module.exports = KART;
