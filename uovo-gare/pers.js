/* Personaggi originali scolpiti per il gioco: caricamento, materiali morbidi e animazione. */
function creaPersonaggi(H) {
const V = (x, y, z) => new H.Vector3(x, y, z), PI = Math.PI, GEO = {}, MAT = {}, OCC = {};
const b64 = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; };
function geometria(k, m) {
  if (GEO[k]) return GEO[k]; const b = b64(m.b), n = m.n, q = new Uint16Array(b, 0, n * 3), p = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) p[i] = m.lo[i % 3] + q[i] / 65535 * m.s[i % 3];
  let o = n * 6; const nn = new Int8Array(b, o, n * 3); o += n * 3; const c = new Uint8Array(b, o, n * 4); o += n * 4; const ix = new Uint16Array(b.slice(o, o + m.t * 6)), rgb = new Float32Array(n * 3), t = new Float32Array(n);
  for (let i = 0; i < n; i++) { for (let j = 0; j < 3; j++) rgb[i * 3 + j] = Math.pow(c[i * 4 + j] / 255, 2.2); t[i] = c[i * 4 + 3] / 255; }
  const g = new H.BufferGeometry; g.setAttribute('position', new H.BufferAttribute(p, 3)); g.setAttribute('normal', new H.BufferAttribute(nn, 3, true)); g.setAttribute('color', new H.BufferAttribute(rgb, 3)); g.setAttribute('tt', new H.BufferAttribute(t, 1)); g.setIndex(new H.BufferAttribute(ix, 1)); m.b = null; return GEO[k] = g;
}
/* colori dei vertici, tinta di squadra e una luce di bordo che ammorbidisce le forme */
const TEX = {}; function img(u) { return TEX[u.slice(0, 200) + u.length] = TEX[u.slice(0, 200) + u.length] || (() => { const t = new H.Texture, i = new Image; t.generateMipmaps = true; t.minFilter = H.LinearMipmapLinearFilter; t.anisotropy = 4; t.wrapS = H.RepeatWrapping; t.pronta = new Promise(ok => { i.onload = () => { t.image = i; t.needsUpdate = true; ok(); }; i.onerror = ok; }); i.src = u; return t; })(); }
function morbido(m, tinta, bordo = .32, tx = null, mx = null, centro = 0) {
  m.vertexColors = true; const u = { value: new H.Color(tinta).convertSRGBToLinear() };
  m.onBeforeCompile = s => { s.uniforms.uT = u; if (tx) { s.uniforms.tC = { value: tx }; s.uniforms.uC = { value: centro }; if (mx) s.uniforms.tM = { value: mx }; } s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float tt;varying float vtt;varying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvtt=tt;vO=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vtt;varying vec3 vO;uniform vec3 uT;' + (tx ? 'uniform sampler2D tC;uniform float uC;' + (mx ? 'uniform sampler2D tM;' : '') : '')).replace('#include <color_fragment>', '#include <color_fragment>\nfloat tz=vtt;' + (tx ? `vec3 od=normalize(vO-vec3(0.,uC,0.));vec2 ou=vec2(atan(od.x,od.z)/6.2831853+.5,asin(clamp(od.y,-1.,1.))/3.14159265+.5);vec2 gx=dFdx(ou),gy=dFdy(ou);if(abs(gx.x)>.4)gx.x=0.;if(abs(gy.x)>.4)gy.x=0.;diffuseColor.rgb*=pow(textureGrad(tC,ou,gx,gy).rgb,vec3(2.2));` + (mx ? 'tz=textureGrad(tM,ou,gx,gy).r;' : '') : '') + 'diffuseColor.rgb*=mix(vec3(1.),uT,tz);').replace('gl_FragColor = vec4( outgoingLight', `float fre=pow(1.-saturate(dot(normalize(vNormal),normalize(vViewPosition))),3.);outgoingLight+=(diffuseColor.rgb*.75+.25)*vec3(.95,1.,1.08)*fre*${bordo.toFixed(2)}*(.45+.55*saturate(normalize(vNormal).y+.6));\ngl_FragColor = vec4( outgoingLight`); };
  m.customProgramCacheKey = () => 'morbido' + bordo + !!tx + !!mx; return m;
}
const fis = () => new H.MeshPhysicalMaterial({ roughness: .5, clearcoat: .3, clearcoatRoughness: .3 });
const matTesta = n => MAT['h' + n] = MAT['h' + n] || morbido(fis(), '#ffffff', .32, img(ANI[n].tx), null, 1), matCorpo = t => MAT['b' + t] = MAT['b' + t] || morbido(new H.MeshPhysicalMaterial({ roughness: .72 }), t, .4, img(ANI.oca.cx[0]), img(ANI.oca.cx[1]), .4);
const mat = t => MAT[t] = MAT[t] || morbido(new H.MeshPhysicalMaterial({ roughness: .52, clearcoat: .28, clearcoatRoughness: .35 }), t);
const liscio = (c, r = .35, cc = .6) => MAT['l' + c + r] = MAT['l' + c + r] || new H.MeshPhysicalMaterial({ color: new H.Color(c).convertSRGBToLinear(), roughness: r, clearcoat: cc, clearcoatRoughness: .12 });
function occhio(iri) {
  if (OCC[iri]) return OCC[iri]; const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#ffffff'; x.fillRect(0, 0, 1024, 512);
  const cx = 256, cy = 262, g = x.createRadialGradient(cx, cy + 30, 10, cx, cy, 108); const k = new H.Color(iri), l = k.clone().lerp(new H.Color('#ffffff'), .45), d = k.clone().multiplyScalar(.45); g.addColorStop(0, '#' + l.getHexString()); g.addColorStop(.6, iri); g.addColorStop(1, '#' + d.getHexString());
  x.save(); x.translate(cx, cy); x.scale(1, 1.02); x.translate(-cx, -cy); x.fillStyle = '#231a2c'; x.beginPath(); x.arc(cx, cy, 116, 0, 7); x.fill(); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 106, 0, 7); x.fill(); x.fillStyle = '#15101c'; x.beginPath(); x.ellipse(cx, cy - 4, 66, 74, 0, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.ellipse(cx - 40, cy - 46, 31, 36, .4, 0, 7); x.fill(); x.globalAlpha = .85; x.beginPath(); x.arc(cx + 42, cy + 46, 15, 0, 7); x.fill(); x.restore();
  const s = x.createLinearGradient(0, 100, 0, 220); s.addColorStop(0, 'rgba(70,60,110,.5)'); s.addColorStop(1, 'rgba(70,60,110,0)'); x.fillStyle = s; x.fillRect(0, 100, 512, 120);
  const t = new H.CanvasTexture(c); t.encoding = H.sRGBEncoding; t.anisotropy = 8; return OCC[iri] = new H.MeshPhysicalMaterial({ map: t, roughness: .12, clearcoat: 1, clearcoatRoughness: .03 });
}
const sf = new H.SphereGeometry(1, 40, 28);
const bs = new H.SphereGeometry(1, 36, 14, 0, PI * 2, PI / 2, PI / 2), rossoB = liscio('#8c1f33', .6, .1), rosaB = liscio('#ff7f93', .5, .3), bianB = liscio('#ffffff', .25, .6);
const mesh = (g, m, p) => { const o = new H.Mesh(g, m); o.castShadow = o.receiveShadow = true; if (p) p.add(o); return o; };
const perno = (p, x, y, z) => { const g = new H.Group; g.position.set(x, y, z); p.add(g); return g; };
/* rig: ogni pezzo ruota attorno alla propria giuntura */
function crea(nome, tinta) {
  const A = ANI[nome], M = mat(tinta), g = new H.Group, bacino = perno(g, 0, .3, 0), J = { bacino };
  const pz = (k, pv, padre, orig, sp) => { const j = perno(padre, pv[0] - orig[0], pv[1] - orig[1], pv[2] - orig[2]), o = mesh(geometria(nome + k, A[k]), M, j); o.position.set(-Math.abs(pv[0]) * 1, -pv[1], -pv[2]); if (sp) { j.scale.x = -1; } return j; };
  const O = [0, .3, 0]; J.corpo = perno(bacino, 0, 0, 0); { const o = mesh(geometria(nome + 'corpo', A.corpo), matCorpo(tinta), J.corpo); o.position.set(0, -.3, 0); }
  const T = [0, .68, 0]; J.testa = perno(J.corpo, 0, .38, 0); { const o = mesh(geometria(nome + 'testa', A.testa), matTesta(nome), J.testa); o.position.set(0, -.68, 0); }
  const sp = [.25, .57, 0], an = [.12, .25, 0];
  J.bD = pz('braccio', sp, J.corpo, O); J.bS = pz('braccio', [-sp[0], sp[1], sp[2]], J.corpo, O, 1);
  J.gD = pz('gamba', an, bacino, O); J.gS = pz('gamba', [-an[0], an[1], an[2]], bacino, O, 1);
  if (A.orecchio) { J.oD = pz('orecchio', A.po, J.testa, T); J.oS = pz('orecchio', [-A.po[0], A.po[1], A.po[2]], J.testa, T, 1); }
  if (A.coda) { J.coda = pz('coda', A.pc, J.corpo, O); }
  J.occhi = []; J.cig = []; const [ox, oy, oz, rx, ry] = A.oc, scuro = liscio('#3a2a33', .5, .2);
  for (const s of [1, -1]) { const e = perno(J.testa, s * ox, oy - .68, oz); e.rotation.set(-.08, s * .3, 0); const o = mesh(sf, occhio(A.iri), e); o.scale.set(rx, ry, rx * .62); o.rotation.y = s * -.22; o.castShadow = false; J.occhi.push(o);
    if (nome !== 'rana') { const c = perno(e, s * .012, ry + .042, .012), b = mesh(new H.TubeGeometry(new H.QuadraticBezierCurve3(V(-rx * .72, -.012, 0), V(0, .04, .02), V(rx * .72, -.012, 0)), 12, .0155, 8), scuro, c); b.castShadow = false; c.rotation.z = s * -.1; J.cig.push(c); } }
  if (A.bo) { const [by, bz, bw] = A.bo, d = V(0, by - .68 - .035, bz + .012), t = mesh(new H.TubeGeometry(new H.CatmullRomCurve3([V(-bw, by - .68 + .012, bz - bw * .42), V(-bw * .55, by - .68 - .024, bz - bw * .1), d, V(bw * .55, by - .68 - .024, bz - bw * .1), V(bw, by - .68 + .012, bz - bw * .42)]), 24, .0125, 8), scuro, J.testa); t.castShadow = false; J.chiusa = t;
    const ap = perno(J.testa, 0, by - .68 + .012, bz - bw * .12); const c = mesh(bs, rossoB, ap); c.scale.set(bw * .92, .125, bw * .55 + .02); const l = mesh(sf, rosaB, ap); l.scale.set(bw * .52, .045, bw * .3); l.position.set(0, -.085, bw * .3 + .012); const de = mesh(sf, bianB, ap); de.scale.set(bw * .7, .016, bw * .42); de.position.set(0, -.008, bw * .16); [c, l, de].forEach(o => o.castShadow = false); ap.scale.set(1, .001, 1); J.aperta = ap; }
  return { g, J, nome };
}
/* pose: funzioni del tempo, sfumate l'una nell'altra */
const S = Math.sin, C = Math.cos, m1 = x => Math.max(0, x);
const POSE = {
  idle: t => ({ by: S(t * 2.4) * .012, cx: S(t * 2.4) * .02, tz: S(t * 1.1) * .06, tx: S(t * 2.4 + .6) * .03, ty: S(t * .7) * .16, aDz: .18 + S(t * 2.4) * .05, aSz: .18 + S(t * 2.4 + .3) * .05, aDx: 0, aSx: 0, co: S(t * 3) * .22, or: S(t * 2.4) * .04 }),
  run: t => { const f = t * 15; return { by: Math.abs(S(f)) * .07, cx: .22, tx: -.14, tz: S(f) * .05, aDx: S(f) * 1.15, aSx: -S(f) * 1.15, aDz: .35, aSz: .35, gD: -S(f) * .95, gS: S(f) * .95, co: S(f) * .3, or: -.25 + S(f * 2) * .12, cy: S(f) * .12 }; },
  dance: t => { const f = t * 6.2; return { by: Math.abs(S(f)) * .11, cz: S(f) * .15, cy: S(f * .5) * .4, tz: -S(f) * .2, tx: -.08, aDx: -1.9 + S(f) * .5, aSx: -1.9 - S(f) * .5, aDz: .5 + S(f * 2) * .3, aSz: .5 - S(f * 2) * .3, gD: S(f) * .3, gS: -S(f) * .3, co: S(f * 2) * .5, or: S(f * 2) * .18, su: 1 }; },
  'gesture-positive': t => { const u = Math.min(1, t / .2), f = t * 9; return { by: m1(S(t * 6.2)) * .24, sq: S(t * 6.2 + .8) * .05, tx: -.2 * u, tz: S(f) * .06, aDx: -2.7 * u, aSx: -2.7 * u, aDz: .35 + S(f) * .16, aSz: .35 - S(f) * .16, gD: -m1(S(t * 6.2)) * .5, gS: m1(S(t * 6.2)) * .35, co: S(f * 1.4) * .5, or: S(f) * .2, su: 1 }; },
  'gesture-negative': t => { const u = Math.min(1, t / .25); return { by: -.02 * u, cx: .16 * u, ty: S(t * 7) * .38 * u, tx: .24 * u, aDz: .1, aSz: .1, aDx: .2, aSx: .2, co: -.5 * u, or: .35 * u, tri: u }; },
  guida: t => ({ by: S(t * 21) * .008, cx: .06, tx: -.06, tz: S(t * 1.7) * .06, ty: S(t * 1.1) * .12, aDx: -1.15, aSx: -1.15, aDz: .05, aSz: .05, gD: -1.45, gS: -1.45, co: S(t * 5) * .3, or: -.2 + S(t * 9) * .08 }),
  sella: t => ({ by: Math.abs(S(t * 9)) * .05, cx: .16, tx: -.1, aDx: -.95, aSx: -.95, aDz: .1, aSz: .1, gD: -.35, gS: -.35, co: S(t * 6) * .35, or: -.2 + S(t * 11) * .12 }),
  salto: t => { const u = Math.min(1, t / .5); return { sq: S(u * PI) * .1, aDx: -2.6 * S(u * PI), aSx: -.5 * S(u * PI), gD: -.6 * S(u * PI), gS: .5 * S(u * PI), tx: -.25 * S(u * PI), aDz: .3, aSz: .4, or: -.3 * S(u * PI), su: 1 }; }
};
const DUR = { 'gesture-positive': 1.25, 'gesture-negative': 1.3, dance: 2.4, salto: .5 }, CH = ['by', 'cx', 'cy', 'cz', 'tx', 'ty', 'tz', 'aDx', 'aSx', 'aDz', 'aSz', 'gD', 'gS', 'co', 'or', 'sq', 'su', 'tri'];
function anima(p) {
  const J = p.J, now = {}; CH.forEach(k => now[k] = 0); let st = 'idle', t = Math.random() * 6, una = false, bl = Math.random() * 4, posa0 = J.bacino.position.y;
  const an = { ferma() { st = 'idle'; t = .35; una = false; bl = 9; an.update(1); }, play(n, once) { if (!POSE[n] || n === st && !once) return; st = n; t = 0; una = !!once; }, update(dt) {
    t += dt; if (una && t > DUR[st]) { st = 'idle'; t = 0; una = false; } const q = POSE[st](t), k = 1 - Math.exp(-dt * 14); for (const c of CH) now[c] += ((q[c] || 0) - now[c]) * k;
    J.bacino.position.y = posa0 + now.by; J.corpo.rotation.set(now.cx, now.cy, now.cz); J.corpo.scale.set(1 - now.sq * .5, 1 + now.sq, 1 - now.sq * .5); J.testa.rotation.set(now.tx, now.ty, now.tz);
    J.bD.rotation.set(now.aDx, 0, now.aDz); J.bS.rotation.set(now.aSx, 0, -now.aSz); J.gD.rotation.x = now.gD; J.gS.rotation.x = now.gS;
    if (J.coda) J.coda.rotation.set(-now.co * .25, now.co, 0); if (J.oD) { J.oD.rotation.set(now.or * .6, 0, -now.or); J.oS.rotation.set(now.or * .6, 0, now.or); }
    if (J.aperta) { const a = now.su; J.aperta.scale.set(.75 + .25 * a, Math.max(.001, a), .6 + .4 * a); J.aperta.visible = a > .04; J.chiusa.visible = a < .35; }
    bl -= dt; if (bl < -.13) bl = 1.6 + Math.random() * 3.4; const ap = bl < 0 ? .1 : 1; J.occhi.forEach(o => { o.scale.y = (p.ry = p.ry || o.scale.y) * (ap - now.tri * .22) * (1 + now.su * .05); }); J.cig.forEach((c, i) => { c.position.y = (c.userData.y = c.userData.y ?? c.position.y) + now.su * .02 - now.tri * .01; c.rotation.z = (i ? 1 : -1) * (.1 - now.tri * .45); });
  } }; return an;
}
const pronti = () => Promise.all(Object.values(TEX).map(t => t.pronta));
function prepara() { Object.keys(ANI).forEach(matTesta); matCorpo('#ffffff'); return pronti(); }
return { prepara, crea, anima, morbido, geometria, liscio, POSE };
}
