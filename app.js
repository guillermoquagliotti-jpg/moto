// Manutenzione Moto: app web installabile (PWA)
const CFG = window.APP_CONFIG || {};
const DEMO = !CFG.SUPABASE_URL || !CFG.SUPABASE_ANON_KEY;
const BUCKET = "moto-foto";

// Interventi proposti quando aggiungi una moto. Intervalli indicativi: controlla il libretto della tua moto.
const PRESETS = [
  { name: "Cambio olio e filtro olio", months: 12, on: true },
  { name: "Sostituzione liquido freni", months: 24, on: true },
  { name: "Controllo batteria", months: 6, on: true },
  { name: "Revisione", months: 24, on: true },
  { name: "Bollo", months: 12, on: true },
  { name: "Assicurazione", months: 12, on: true },
  { name: "Filtro aria", months: 24, on: false },
  { name: "Candele", months: 24, on: false },
  { name: "Liquido refrigerante", months: 24, on: false },
  { name: "Controllo kit catena", months: 6, on: false },
  { name: "Controllo gomme", months: 6, on: false },
  { name: "Tagliando completo", months: 12, on: false },
];

// Campi della scheda tecnica (key salvata nel database, etichetta, esempio)
const SPECS = [
  ["Motore", [
    ["oil", "Olio", "Es. 10W-40 sintetico"],
    ["oil_qty", "Quantità olio", "Es. 3,2 L con filtro"],
    ["oil_filter", "Filtro olio", "Es. HF138"],
    ["air_filter", "Filtro aria", "Codice o modello"],
    ["spark", "Candele", "Es. NGK CR9EK × 2"],
    ["coolant", "Liquido refrigerante", "Es. pronto all'uso, 1,5 L"],
    ["mix", "Miscela (2 tempi)", "Es. 2% oppure 50:1"],
  ]],
  ["Freni", [
    ["brake_fluid", "Liquido freni", "Es. DOT 4"],
    ["pads_front", "Pastiglie anteriori", "Codice"],
    ["pads_rear", "Pastiglie posteriori", "Codice"],
  ]],
  ["Gomme", [
    ["tyre_front", "Misura anteriore", "Es. 120/70 ZR17"],
    ["tyre_rear", "Misura posteriore", "Es. 180/55 ZR17"],
    ["press_front", "Pressione anteriore", "Es. 2,2 bar"],
    ["press_rear", "Pressione posteriore", "Es. 2,5 bar"],
  ]],
  ["Trasmissione ed elettrico", [
    ["chain", "Catena", "Es. 525, 110 maglie"],
    ["sprockets", "Pignone / corona", "Es. 15 / 42"],
    ["battery", "Batteria", "Es. YTX9-BS"],
  ]],
];

// ---------------- utilità ----------------
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = (n) => String(n).padStart(2, "0");
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : "id-" + Date.now().toString(36) + Math.random().toString(36).slice(2));

function todayStr() { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function parseD(s) { const [y, m, d] = s.split("-").map(Number); return { y, m, d }; }
// Come Postgres: 31 gen + 1 mese = 28/29 feb
function addMonths(s, n) {
  const { y, m, d } = parseD(s);
  const t = new Date(Date.UTC(y, m - 1 + n, 1));
  const dim = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(Math.min(d, dim))}`;
}
function addDays(s, n) { const { y, m, d } = parseD(s); const t = new Date(Date.UTC(y, m - 1, d + n)); return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`; }
function daysBetween(a, b) { const A = parseD(a), B = parseD(b); return Math.round((Date.UTC(B.y, B.m - 1, B.d) - Date.UTC(A.y, A.m - 1, A.d)) / 86400000); }
function fmtDate(s) { if (!s) return "—"; const { y, m, d } = parseD(s); return new Date(y, m - 1, d).toLocaleDateString("it-IT", { day: "numeric", month: "short", year: "numeric" }); }
function fmtMonth(s) { const { y, m } = parseD(s); return new Date(y, m - 1, 1).toLocaleDateString("it-IT", { month: "long", year: "numeric" }); }
function fmtInterval(mo) {
  if (mo % 12 === 0) { const y = mo / 12; return y === 1 ? "ogni anno" : `ogni ${y} anni`; }
  return mo === 1 ? "ogni mese" : `ogni ${mo} mesi`;
}
function dueLabel(diff) {
  if (diff < 0) return -diff === 1 ? "scaduto ieri" : `scaduto da ${-diff} gg`;
  if (diff === 0) return "oggi";
  if (diff === 1) return "domani";
  if (diff <= 60) return `tra ${diff} gg`;
  return `tra ${Math.round(diff / 30.4)} mesi`;
}
const statusOf = (diff) => (diff < 0 ? "late" : diff <= 30 ? "soon" : "ok");
function hue(str) { let h = 0; for (const c of String(str)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; }
function initials(name) { return String(name || "?").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join(""); }

const store = (() => {
  const mem = {}; let ls = null;
  try { localStorage.setItem("__t", "1"); localStorage.removeItem("__t"); ls = localStorage; } catch { /* niente localStorage */ }
  return {
    get: (k) => (ls ? ls.getItem(k) : mem[k] ?? null),
    set: (k, v) => { try { ls ? ls.setItem(k, v) : (mem[k] = v); } catch { throw new Error("Spazio esaurito sul dispositivo"); } },
    del: (k) => (ls ? ls.removeItem(k) : delete mem[k]),
  };
})();

function blobToDataURL(blob) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(blob); }); }

// Ridimensiona la foto prima di caricarla (le foto dell'iPhone pesano 3-5 MB)
async function resizeImage(file, max = 1280, quality = 0.82) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image(); img.src = url; await img.decode();
    const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return await new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("Foto non leggibile"))), "image/jpeg", quality));
  } finally { URL.revokeObjectURL(url); }
}

function computeTasks(tasks, logs) {
  const last = {};
  for (const l of logs) if (l.task_id && (!last[l.task_id] || l.done_on > last[l.task_id])) last[l.task_id] = l.done_on;
  const t0 = todayStr();
  return tasks.map((t) => {
    const lastDone = [t.base_date, last[t.id]].filter(Boolean).sort().pop();
    const next = addMonths(lastDone, t.interval_months);
    const diff = daysBetween(t0, next);
    return { ...t, last_done: lastDone, next_due: next, diff, status: statusOf(diff) };
  });
}

// ---------------- dati: Supabase ----------------
function supaApi(sb) {
  const must = ({ data, error }) => { if (error) throw error; return data; };
  const urlCacheKey = "moto-photo-urls";
  return {
    demo: false,
    async session() { return (await sb.auth.getSession()).data.session; },
    async signIn(email, password) { must(await sb.auth.signInWithPassword({ email, password })); },
    async signOut() { await sb.auth.signOut(); },
    async loadAll() {
      const [bikes, tasks, logs] = await Promise.all([
        sb.from("bikes").select("*").order("name"),
        sb.from("tasks").select("*").order("name"),
        sb.from("logs").select("*").order("done_on", { ascending: false }).order("created_at", { ascending: false }),
      ]);
      return { bikes: must(bikes), tasks: must(tasks), logs: must(logs) };
    },
    async saveBike(bike, photo) {
      let photo_path = bike.photo_path || null;
      if (photo) {
        const path = `${uid()}.jpg`;
        must(await sb.storage.from(BUCKET).upload(path, photo, { contentType: "image/jpeg" }));
        if (photo_path) await sb.storage.from(BUCKET).remove([photo_path]);
        photo_path = path;
      }
      const row = { name: bike.name, plate: bike.plate, year: bike.year, notes: bike.notes, owner: bike.owner ?? null, photo_path };
      const q = bike.id ? sb.from("bikes").update(row).eq("id", bike.id) : sb.from("bikes").insert(row);
      return must(await q.select().single());
    },
    async saveSpecs(bikeId, specs) { must(await sb.from("bikes").update({ specs }).eq("id", bikeId)); },
    async deleteBike(bike) {
      must(await sb.from("bikes").delete().eq("id", bike.id));
      if (bike.photo_path) await sb.storage.from(BUCKET).remove([bike.photo_path]);
    },
    async insertTasks(rows) { must(await sb.from("tasks").insert(rows)); },
    async saveTask(t) {
      const row = { bike_id: t.bike_id, name: t.name, interval_months: t.interval_months, base_date: t.base_date, notify: t.notify };
      must(await (t.id ? sb.from("tasks").update(row).eq("id", t.id) : sb.from("tasks").insert(row)));
    },
    async deleteTask(id) { must(await sb.from("tasks").delete().eq("id", id)); },
    async saveLog(l) {
      const row = { bike_id: l.bike_id, task_id: l.task_id || null, title: l.title, done_on: l.done_on, notes: l.notes, items: l.items || [], paid_on: l.paid_on || null };
      must(await (l.id ? sb.from("logs").update(row).eq("id", l.id) : sb.from("logs").insert(row)));
    },
    async deleteLog(id) { must(await sb.from("logs").delete().eq("id", id)); },
    async markPaid(ids, date) { must(await sb.from("logs").update({ paid_on: date }).in("id", ids)); },
    async photoUrls(bikes) {
      // Link firmati validi 7 giorni, riusati per 3 giorni così le foto restano nella cache del telefono
      let cache = {}; try { cache = JSON.parse(store.get(urlCacheKey)) || {}; } catch { /* vuoto */ }
      const now = Date.now(), out = {}, missing = [];
      for (const b of bikes) {
        if (!b.photo_path) continue;
        const c = cache[b.photo_path];
        if (c && c.exp > now) out[b.id] = c.url; else missing.push(b);
      }
      if (missing.length) {
        const data = must(await sb.storage.from(BUCKET).createSignedUrls(missing.map((b) => b.photo_path), 7 * 86400));
        for (const d of data) {
          if (!d.signedUrl) continue;
          cache[d.path] = { url: d.signedUrl, exp: now + 3 * 86400000 };
          const b = missing.find((x) => x.photo_path === d.path); if (b) out[b.id] = d.signedUrl;
        }
        try { store.set(urlCacheKey, JSON.stringify(cache)); } catch { /* pazienza */ }
      }
      return out;
    },
    async savePush(sub) {
      const j = sub.toJSON();
      must(await sb.from("push_subscriptions").upsert({ endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth }, { onConflict: "endpoint" }));
    },
    async deletePush(endpoint) { must(await sb.from("push_subscriptions").delete().eq("endpoint", endpoint)); },
    async testPush() {
      const { data, error } = await sb.functions.invoke("send-reminders", { body: { test: true, vapid: CFG.VAPID_PUBLIC_KEY } });
      if (error) {
        const status = error.context?.status;
        let detail = "";
        try { const t = await error.context.text(); try { const b = JSON.parse(t); detail = b.error || b.message || b.msg || b.code || t; } catch { detail = t; } } catch { /* niente dettagli */ }
        let msg = detail || error.message;
        if (status === 404 && !detail.includes("dispositivo")) msg = "Funzione \"send-reminders\" non trovata: controlla che il nome sia esatto e che sia pubblicata.";
        else if (status === 401 && /jwt/i.test(detail)) msg = "Nella funzione send-reminders disattiva \"Verify JWT\" (Enforce JWT verification) e salva.";
        else if (/BOOT_ERROR|WORKER/i.test(detail)) msg = "La funzione non si avvia: ripubblica il codice aggiornato di send-reminders e controlla i Secrets.";
        throw new Error(`${msg}${status ? ` [${status}]` : ""}`);
      }
      return data;
    },
  };
}

// ---------------- dati: modalità prova (solo su questo dispositivo) ----------------
function demoApi() {
  const KEY = "moto-demo-v1";
  const write = (s) => store.set(KEY, JSON.stringify(s));
  const seed = () => {
    const b1 = uid(), b2 = uid(), t = todayStr();
    const tasks = [
      { id: uid(), bike_id: b1, name: "Cambio olio e filtro olio", interval_months: 12, base_date: addMonths(t, -11), notify: true },
      { id: uid(), bike_id: b1, name: "Sostituzione liquido freni", interval_months: 24, base_date: addMonths(t, -25), notify: true },
      { id: uid(), bike_id: b1, name: "Assicurazione", interval_months: 12, base_date: addMonths(t, -4), notify: true },
      { id: uid(), bike_id: b2, name: "Controllo batteria", interval_months: 6, base_date: addDays(addMonths(t, -6), 12), notify: true },
      { id: uid(), bike_id: b2, name: "Revisione", interval_months: 24, base_date: addMonths(t, -23), notify: true },
    ];
    const b3 = uid();
    const logs = [
      { id: uid(), bike_id: b3, task_id: null, title: "Cambio olio e filtro", done_on: addDays(t, -9), notes: "", created_by_email: "demo",
        items: [{ desc: "Olio 10W-40", qty: 1.2, price: 9.5 }, { desc: "Filtro olio", qty: 1, price: 8 }] },
      { id: uid(), bike_id: b3, task_id: null, title: "Sostituzione candela", done_on: addDays(t, -3), notes: "", created_by_email: "demo",
        items: [{ desc: "Candela NGK", qty: 1, price: 6.9 }] },
      { id: uid(), bike_id: b1, task_id: tasks[0].id, title: tasks[0].name, done_on: addMonths(t, -11), notes: "Olio 10W-40, filtro originale", created_by_email: "demo" },
      { id: uid(), bike_id: b1, task_id: null, title: "Sostituite pastiglie freno anteriori", done_on: addMonths(t, -6), notes: "", created_by_email: "demo" },
      { id: uid(), bike_id: b2, task_id: tasks[3].id, title: tasks[3].name, done_on: tasks[3].base_date, notes: "Ricaricata con mantenitore", created_by_email: "demo" },
    ];
    return {
      bikes: [
        { id: b1, name: "Moto di esempio", plate: "AB12345", year: 2019, notes: "", photo_path: null,
          specs: { oil: "10W-40 sintetico", oil_qty: "3,2 L con filtro", oil_filter: "HF138", brake_fluid: "DOT 4", tyre_front: "120/70 ZR17", tyre_rear: "180/55 ZR17", press_front: "2,2 bar", press_rear: "2,5 bar" } },
        { id: b2, name: "Scooter di esempio", plate: "", year: 2015, notes: "", photo_path: null },
        { id: b3, name: "Moto dell'amico", plate: "", year: 2012, notes: "", owner: "Marco", photo_path: null },
      ], tasks, logs, photos: {},
    };
  };
  const read = () => { const raw = store.get(KEY); if (raw) return JSON.parse(raw); const s = seed(); write(s); return s; };
  const upsert = (arr, row) => { const i = arr.findIndex((x) => x.id === row.id); if (i >= 0) arr[i] = { ...arr[i], ...row }; else arr.push(row); };
  return {
    demo: true,
    async session() { return { user: { email: "modalità prova" } }; },
    async signIn() {}, async signOut() {},
    async loadAll() {
      const s = read();
      return {
        bikes: [...s.bikes].sort((a, b) => a.name.localeCompare(b.name)),
        tasks: s.tasks,
        logs: [...s.logs].sort((a, b) => (a.done_on < b.done_on ? 1 : a.done_on > b.done_on ? -1 : 0)),
      };
    },
    async saveBike(bike, photo) {
      const s = read(); const id = bike.id || uid();
      if (photo) s.photos[id] = await blobToDataURL(await resizeImage(photo, 800, 0.7));
      const row = { ...bike, id, photo_path: s.photos[id] ? id : null };
      upsert(s.bikes, row); write(s); return row;
    },
    async saveSpecs(bikeId, specs) { const s = read(); upsert(s.bikes, { id: bikeId, specs }); write(s); },
    async deleteBike(bike) {
      const s = read();
      s.bikes = s.bikes.filter((b) => b.id !== bike.id);
      s.tasks = s.tasks.filter((t) => t.bike_id !== bike.id);
      s.logs = s.logs.filter((l) => l.bike_id !== bike.id);
      delete s.photos[bike.id]; write(s);
    },
    async insertTasks(rows) { const s = read(); s.tasks.push(...rows.map((r) => ({ ...r, id: uid() }))); write(s); },
    async saveTask(t) { const s = read(); upsert(s.tasks, { ...t, id: t.id || uid() }); write(s); },
    async deleteTask(id) {
      const s = read(); s.tasks = s.tasks.filter((t) => t.id !== id);
      s.logs.forEach((l) => { if (l.task_id === id) l.task_id = null; }); write(s);
    },
    async saveLog(l) { const s = read(); upsert(s.logs, { created_by_email: "demo", ...l, id: l.id || uid() }); write(s); },
    async deleteLog(id) { const s = read(); s.logs = s.logs.filter((l) => l.id !== id); write(s); },
    async markPaid(ids, date) { const s = read(); s.logs.forEach((l) => { if (ids.includes(l.id)) l.paid_on = date; }); write(s); },
    async photoUrls(bikes) { const s = read(); const o = {}; for (const b of bikes) if (s.photos[b.id]) o[b.id] = s.photos[b.id]; return o; },
    async savePush() { throw new Error("In modalità prova le notifiche non sono disponibili: serve il server (vedi GUIDA)."); },
    async deletePush() {},
    async testPush() { throw new Error("In modalità prova le notifiche non sono disponibili."); },
    reset() { store.del(KEY); },
  };
}

// ---------------- stato e avvio ----------------
let api;
const state = { bikes: [], tasks: [], logs: [], photos: {}, email: "", diaryBike: "" };
const bikeById = (id) => state.bikes.find((b) => b.id === id);
const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

// Tiene solo "https://xxxx.supabase.co": toglie /rest/v1/, barre finali e spazi copiati per errore
function supabaseBaseUrl(raw) {
  let u;
  try { u = new URL(String(raw).trim()); } catch { throw new Error("SUPABASE_URL in config.js non è un indirizzo valido"); }
  if (/(^|\.)supabase\.com$/.test(u.hostname))
    throw new Error("In config.js hai messo l'indirizzo della dashboard. Serve il Project URL, tipo https://abcdefghijkl.supabase.co");
  return u.origin;
}

async function boot() {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
  try {
    if (DEMO) api = demoApi();
    else {
      const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
      api = supaApi(createClient(supabaseBaseUrl(CFG.SUPABASE_URL), CFG.SUPABASE_ANON_KEY.trim()));
    }
    const sess = await api.session();
    if (!sess) return renderLogin();
    state.email = sess.user.email;
    await startApp();
  } catch (e) {
    $("#app").innerHTML = `<div class="loading">Errore di avvio: ${esc(e.message || e)}<br><button class="btn" onclick="location.reload()">Riprova</button></div>`;
  }
}

async function startApp() {
  renderShell();
  window.addEventListener("hashchange", route);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reload().catch(() => {}); });
  await reload();
}

async function reload() {
  const d = await api.loadAll();
  state.bikes = d.bikes;
  state.logs = d.logs;
  state.tasks = computeTasks(d.tasks, d.logs);
  state.photos = await api.photoUrls(d.bikes).catch(() => ({}));
  route();
}

// ---------------- login ----------------
function renderLogin() {
  $("#app").innerHTML = `
    <div class="login">
      <img src="icons/icon-192.png" alt="" class="login-logo">
      <h1>Manutenzione Moto</h1>
      <form id="login-form" class="card-form">
        <label>Email<input name="email" type="email" autocomplete="username" required></label>
        <label>Password<input name="password" type="password" autocomplete="current-password" required></label>
        <button class="btn primary" type="submit">Entra</button>
        <p class="error" id="login-err"></p>
      </form>
    </div>`;
  $("#login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(e.target), btn = $("button", e.target);
    btn.disabled = true; $("#login-err").textContent = "";
    try { await api.signIn(f.get("email").trim(), f.get("password")); location.reload(); }
    catch (err) {
      $("#login-err").textContent = /invalid login/i.test(err.message) ? "Email o password errati" : err.message;
      btn.disabled = false;
    }
  });
}

// ---------------- struttura ----------------
const TABS = [
  ["scadenze", "Scadenze", '<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="9"/>'],
  ["moto", "Moto", '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h5l3 7M10 9l-1-3H7M14 9l1.5-3H18"/>'],
  ["diario", "Diario", '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h6"/>'],
  ["miscela", "Miscela", '<path d="M9 3h6M10 3v5L5.5 17a2.5 2.5 0 0 0 2.2 4h8.6a2.5 2.5 0 0 0 2.2-4L14 8V3"/><path d="M7.5 14h9"/>'],
  ["impostazioni", "Altro", '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>'],
];

function renderShell() {
  $("#app").innerHTML = `
    ${DEMO ? '<div class="demo-bar">Modalità prova: i dati restano solo su questo dispositivo</div>' : ""}
    <main id="main"><div class="loading">Caricamento…</div></main>
    <nav class="tabbar">${TABS.map(([id, label, icon]) => `
      <a href="#/${id}" data-tab="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg><span>${label}</span></a>`).join("")}
    </nav>
    <div id="toast" role="status"></div>`;
  $("#app").addEventListener("click", onAction);
  $("#app").addEventListener("change", (e) => {
    if (e.target.id === "diary-filter") { state.diaryBike = e.target.value; route(); }
  });
  $("#app").addEventListener("input", (e) => {
    if (e.target.matches("#mix-pct, #mix-l")) { mixSet(e.target.id === "mix-pct" ? "pct" : "l", e.target.value); updateMix(false); }
  });
}

function route() {
  const main = $("#main"); if (!main) return;
  const [view, id] = (location.hash.replace(/^#\/?/, "") || "scadenze").split("/");
  const tab = view === "conti" ? "impostazioni" : view || "scadenze";
  document.querySelectorAll(".tabbar a").forEach((a) => a.classList.toggle("active", a.dataset.tab === tab));
  let html;
  if (view === "moto") html = id ? viewBike(id) : viewBikes();
  else if (view === "diario") html = viewDiary();
  else if (view === "impostazioni") html = viewSettings();
  else if (view === "miscela") html = viewMix();
  else if (view === "conti") html = id ? viewBill(decodeURIComponent(id)) : viewBills();
  else html = viewDue();
  main.innerHTML = html;
  if (view === "impostazioni") refreshPushStatus();
}

function toast(msg, ms = 3200) {
  const t = $("#toast"); if (!t) return alert(msg);
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), ms);
}

// ---------------- pezzi di interfaccia ----------------
function thumb(b, cls = "") {
  const url = b && state.photos[b.id];
  if (url) return `<img class="thumb ${cls}" src="${esc(url)}" alt="" loading="lazy">`;
  return `<div class="thumb ph ${cls}" style="--h:${hue(b?.name)}">${esc(initials(b?.name))}</div>`;
}

function taskRow(t, showBike = true) {
  const b = bikeById(t.bike_id);
  return `
    <div class="row" data-action="edit-task" data-id="${t.id}">
      ${showBike ? thumb(b, "sm") : `<span class="dot ${t.status}"></span>`}
      <div class="row-main">
        <div class="row-title">${esc(t.name)}${t.notify ? "" : ' <span class="muted" title="Notifiche disattivate">🔕</span>'}</div>
        ${showBike ? `<div class="row-sub">${esc(b?.name)}</div>` : ""}
        <div class="row-due"><span class="pill ${t.status}">${dueLabel(t.diff)}</span><span class="row-sub">${fmtDate(t.next_due)} · ${fmtInterval(t.interval_months)}</span></div>
      </div>
      <button class="check" data-action="done" data-id="${t.id}" aria-label="Segna come fatto">✓</button>
    </div>`;
}

function logRow(l) {
  const b = bikeById(l.bike_id);
  const who = l.created_by_email && l.created_by_email !== "demo" ? `registrato da ${esc(l.created_by_email.split("@")[0])}` : "";
  return `
    <div class="row" data-action="edit-log" data-id="${l.id}">
      <div class="row-main">
        <div class="row-title">${esc(l.title)}</div>
        ${who ? `<div class="row-sub">${who}</div>` : ""}
        ${l.notes ? `<div class="row-note">${esc(l.notes)}</div>` : ""}
        ${logTotal(l) ? `<div class="row-due"><span class="money">${eur(logTotal(l))}</span>${ownerOf(b) ? (l.paid_on ? '<span class="pill ok">rimborsato</span>' : '<span class="pill soon">da rimborsare</span>') : ""}</div>` : ""}
      </div>
    </div>`;
}

// Raggruppa i lavori per giorno (e per moto, se byBike), mantenendo l'ordine ricevuto
function dayGroups(logs, byBike) {
  const m = new Map();
  for (const l of logs) {
    const k = byBike ? `${l.done_on}|${l.bike_id}` : l.done_on;
    if (!m.has(k)) m.set(k, { date: l.done_on, bike_id: l.bike_id, logs: [] });
    m.get(k).logs.push(l);
  }
  return [...m.values()];
}
function fmtDay(s) {
  const { y, m, d } = parseD(s);
  const t = new Date(y, m - 1, d).toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return t.charAt(0).toUpperCase() + t.slice(1);
}
const nJobs = (n) => `${n} ${n === 1 ? "lavoro" : "lavori"}`;
function dayHead(g, showBike, extra = "") {
  const b = bikeById(g.bike_id), tot = g.logs.reduce((a, l) => a + logTotal(l), 0);
  return `<div class="day-head">${showBike ? thumb(b, "xs") : ""}<div class="row-main">
    <div class="day-date">${fmtDay(g.date)}</div>
    <div class="row-sub">${showBike ? `${esc(b?.name)} · ` : ""}${nJobs(g.logs.length)}${tot ? ` · ${eur(tot)}` : ""}${extra}</div></div></div>`;
}
const dayCard = (g, showBike) => `<div class="list day">${dayHead(g, showBike)}${g.logs.map(logRow).join("")}</div>`;

const empty = (text, action, label) => `<div class="empty"><p>${text}</p>${action ? `<button class="btn primary" data-action="${action}">${label}</button>` : ""}</div>`;

// ---------------- viste ----------------
function viewDue() {
  if (!state.bikes.length) return `<h1 class="title">Scadenze</h1>${empty("Nessuna moto ancora.", "add-bike", "Aggiungi la prima moto")}`;
  const sorted = [...state.tasks].sort((a, b) => a.diff - b.diff);
  const late = sorted.filter((t) => t.status === "late"), soon = sorted.filter((t) => t.status === "soon"), ok = sorted.filter((t) => t.status === "ok");
  const group = (title, list) => (list.length ? `<h2 class="section">${title}</h2><div class="list">${list.map((t) => taskRow(t)).join("")}</div>` : "");
  return `
    <h1 class="title">Scadenze</h1>
    <div class="stats">
      <div class="stat late"><b>${late.length}</b><span>scadute</span></div>
      <div class="stat soon"><b>${soon.length}</b><span>entro 30 giorni</span></div>
      <div class="stat ok"><b>${ok.length}</b><span>in regola</span></div>
    </div>
    ${sorted.length ? "" : empty("Nessun intervento programmato. Aprine uno dalla scheda della moto.")}
    ${group("Scadute", late)}${group("Entro 30 giorni", soon)}${group("Più avanti", ok)}`;
}

function viewBikes() {
  return `
    <div class="title-row"><h1 class="title">Le mie moto</h1><button class="btn small" data-action="add-bike">+ Aggiungi</button></div>
    ${state.bikes.length ? "" : empty("Nessuna moto ancora.", "add-bike", "Aggiungi la prima moto")}
    <div class="grid">${state.bikes.map((b) => {
      const ts = state.tasks.filter((t) => t.bike_id === b.id);
      const late = ts.filter((t) => t.status === "late").length, soon = ts.filter((t) => t.status === "soon").length;
      const badge = late ? `<span class="pill late">${late} scadut${late === 1 ? "o" : "i"}</span>` : soon ? `<span class="pill soon">${soon} in scadenza</span>` : `<span class="pill ok">in regola</span>`;
      return `<a class="bike-card" href="#/moto/${b.id}">${thumb(b, "cover")}<div class="bike-card-info"><b>${esc(b.name)}</b>${ownerOf(b) ? `<small class="muted">di ${esc(ownerOf(b))}</small>` : ""}${badge}</div></a>`;
    }).join("")}</div>`;
}

function viewBike(id) {
  const b = bikeById(id);
  if (!b) return `<a class="back" href="#/moto">‹ Moto</a>${empty("Moto non trovata.")}`;
  const ts = state.tasks.filter((t) => t.bike_id === id).sort((x, y) => x.diff - y.diff);
  const ls = state.logs.filter((l) => l.bike_id === id);
  const meta = [ownerOf(b) && `di ${ownerOf(b)}`, b.plate, b.year].filter(Boolean).map(esc).join(" · ");
  const owed = ownerOf(b) ? ownerLogs(ownerOf(b)).reduce((a, l) => a + logTotal(l), 0) : 0;
  return `
    <a class="back" href="#/moto">‹ Moto</a>
    <div class="hero">${thumb(b, "hero-img")}</div>
    <div class="title-row"><div><h1 class="title">${esc(b.name)}</h1>${meta ? `<p class="muted">${meta}</p>` : ""}</div>
      <button class="btn small" data-action="edit-bike" data-id="${b.id}">Modifica moto</button></div>
    ${b.notes ? `<p class="notes">${esc(b.notes)}</p>` : ""}
    ${owed ? `<a class="owed" href="#/conti/${encodeURIComponent(ownerOf(b))}"><span>${esc(ownerOf(b))} ti deve <b>${eur(owed)}</b></span><span>Apri il conto ›</span></a>` : ""}
    ${specsSection(b)}
    <div class="title-row"><h2 class="section">Interventi programmati</h2><button class="btn small" data-action="add-task" data-id="${b.id}">+ Nuovo</button></div>
    <div class="list">${ts.map((t) => taskRow(t, false)).join("") || '<p class="muted pad">Nessuno.</p>'}</div>
    <div class="title-row"><h2 class="section">Diario lavori</h2><button class="btn small" data-action="add-log" data-id="${b.id}">+ Registra</button></div>
    ${ls.length ? dayGroups(ls, false).map((g) => dayCard(g, false)).join("") : '<div class="list"><p class="muted pad">Nessun lavoro registrato.</p></div>'}`;
}

function specsSection(b) {
  const sp = b.specs || {};
  const groups = SPECS.map(([g, fields]) => [g, fields.filter(([k]) => sp[k])]).filter(([, f]) => f.length);
  const head = `<div class="title-row"><h2 class="section">Scheda tecnica</h2><button class="btn small" data-action="edit-specs" data-id="${b.id}">${groups.length ? "Modifica" : "+ Compila"}</button></div>`;
  if (!groups.length) return `${head}<div class="list"><p class="muted pad">Olio, filtri, candele, gomme, batteria: tutto quello che ti serve quando compri i ricambi.</p></div>`;
  return `${head}<div class="list specs">${groups.map(([g, fields]) => `
    <div class="spec-group">${esc(g)}</div>
    ${fields.map(([k, label]) => `<div class="spec" data-action="copy" data-value="${esc(sp[k])}"><span>${esc(label)}</span><b>${esc(sp[k])}</b></div>`).join("")}`).join("")}
  </div><p class="hint">Tocca un valore per copiarlo.</p>`;
}

// ---------------- costi e conti degli amici ----------------
const eur = (n) => n.toLocaleString("it-IT", { style: "currency", currency: "EUR" });
const itemTotal = (it) => (Number(it.qty) || 0) * (Number(it.price) || 0);
const logTotal = (l) => (l.items || []).reduce((a, it) => a + itemTotal(it), 0);
const ownerOf = (b) => String(b?.owner || "").trim();
const ownerKey = (name) => String(name || "").trim().toLowerCase();
function ownersList() {
  const m = new Map();
  for (const b of state.bikes) { const o = ownerOf(b); if (o && !m.has(ownerKey(o))) m.set(ownerKey(o), o); }
  return [...m.values()].sort((a, b) => a.localeCompare(b));
}
// Lavori sulle moto di un amico (anche senza pezzi): non ancora saldati, se unpaid
function ownerLogs(name, unpaid = true) {
  const ids = new Set(state.bikes.filter((b) => ownerKey(ownerOf(b)) === ownerKey(name)).map((b) => b.id));
  return state.logs.filter((l) => ids.has(l.bike_id) && (unpaid ? !l.paid_on : !!l.paid_on));
}
const ownersDatalist = () => `<datalist id="owners-list">${ownersList().map((o) => `<option value="${esc(o)}">`).join("")}</datalist>`;
const dmy = (s) => { const { y, m, d } = parseD(s); return `${pad(d)}/${pad(m)}/${y}`; };

function billText(name, logs) {
  const lines = [`Lavori fatti alle tue moto`];
  const byBike = new Map();
  for (const l of [...logs].sort((a, b) => (a.done_on < b.done_on ? -1 : 1))) {
    if (!byBike.has(l.bike_id)) byBike.set(l.bike_id, []);
    byBike.get(l.bike_id).push(l);
  }
  for (const [bid, ls] of byBike) {
    lines.push("", `*${bikeById(bid)?.name ?? "Moto"}*`);
    for (const g of dayGroups(ls, false)) {
      lines.push("", `_${fmtDay(g.date)}_`);
      for (const l of g.logs) {
        lines.push(`– ${l.title}${(l.items || []).length ? "" : " (nessun pezzo)"}`);
        for (const it of l.items || []) {
          const q = Number(it.qty) || 1;
          lines.push(q === 1 ? `    • ${it.desc}: ${eur(itemTotal(it))}` : `    • ${it.desc} (${fmtNum(q, 3)} × ${eur(Number(it.price))}): ${eur(itemTotal(it))}`);
        }
      }
      if (g.logs.length > 1) lines.push(`Totale del giorno: ${eur(g.logs.reduce((a, l) => a + logTotal(l), 0))}`);
    }
  }
  const tot = logs.reduce((a, l) => a + logTotal(l), 0);
  lines.push("", `*Totale: ${eur(tot)}*`);
  return lines.join("\n");
}

function viewBills() {
  const rows = ownersList().map((o) => {
    const ls = ownerLogs(o), tot = ls.reduce((a, l) => a + logTotal(l), 0);
    return `<a class="row" href="#/conti/${encodeURIComponent(o)}">
      <div class="thumb sm ph" style="--h:${hue(o)}">${esc(initials(o))}</div>
      <div class="row-main"><div class="row-title">${esc(o)}</div>
        <div class="row-sub">${ls.length ? `${nJobs(ls.length)} nel prossimo conto` : "tutto saldato"}</div></div>
      <span class="pill ${tot ? "soon" : "ok"}">${tot ? eur(tot) : "in pari"}</span></a>`;
  }).join("");
  return `
    <a class="back" href="#/impostazioni">‹ Altro</a>
    <h1 class="title">Conti amici</h1>
    ${rows ? `<div class="list">${rows}</div>` : empty("Nessuna moto di amici. Apri una moto, tocca \"Modifica moto\" e compila il campo Proprietario.")}
    <p class="hint">Qui compaiono i lavori registrati sulle moto che hanno un proprietario, con i pezzi usati.</p>`;
}

function viewBill(name) {
  const ls = ownerLogs(name), paid = ownerLogs(name, false).slice(0, 10);
  const tot = ls.reduce((a, l) => a + logTotal(l), 0);
  const detail = (l) => `
    <div class="row" data-action="edit-log" data-id="${l.id}"><div class="row-main">
      <div class="row-title">${esc(l.title)}</div>
      <ul class="bill-items">${(l.items || []).map((it) => `<li><span>${esc(it.desc)}${Number(it.qty) !== 1 ? ` <small>${fmtNum(Number(it.qty), 3)} × ${eur(Number(it.price))}</small>` : ""}</span><b>${eur(itemTotal(it))}</b></li>`).join("")}</ul>
    </div>${logTotal(l) ? `<span class="money">${eur(logTotal(l))}</span>` : '<span class="muted">nessun pezzo</span>'}</div>`;
  const days = (list) => dayGroups(list, true).map((g) =>
    `<div class="list day">${dayHead(g, true, g.logs[0].paid_on ? ` · rimborsato il ${fmtDate(g.logs[0].paid_on)}` : "")}${g.logs.map(detail).join("")}</div>`).join("");
  return `
    <a class="back" href="#/conti">‹ Conti amici</a>
    <h1 class="title">${esc(name)}</h1>
    <div class="mix-card"><div class="mix-big">${eur(tot)}</div><p class="mix-sub">${ls.length ? `da rimborsare · ${nJobs(ls.length)} nel conto` : "Nessun lavoro da mandare"}</p>
      ${ls.length ? `<div class="btns center-btns">
        <button class="btn primary" data-action="share-bill" data-id="${esc(name)}">Invia il conto</button>
        <button class="btn" data-action="paid-bill" data-id="${esc(name)}">Segna rimborsato</button></div>` : ""}
    </div>
    ${ls.length ? `<h2 class="section">Da rimborsare</h2>${days(ls)}` : ""}
    ${paid.length ? `<h2 class="section">Rimborsati di recente</h2><div class="paid">${days(paid)}</div>` : ""}
    <p class="hint">Tocca un lavoro per modificarne i pezzi o rimetterlo tra quelli da rimborsare.</p>`;
}

async function shareBill(name) {
  const text = billText(name, ownerLogs(name));
  if (navigator.share) {
    try { await navigator.share({ text }); return; }
    catch (e) { if (e.name === "AbortError") return; }
  }
  try { await navigator.clipboard.writeText(text); toast("Conto copiato: incollalo in WhatsApp"); }
  catch { openSheet("Conto", `<p class="hint">Seleziona e copia il testo:</p><textarea rows="14" readonly>${esc(text)}</textarea>`, async (fd, close) => close(), { submitLabel: "Fatto" }); }
}

// ---------------- pezzi e consumabili nei moduli ----------------
function itemRowHtml(it = {}) {
  const q = it.qty != null ? fmtNum(Number(it.qty), 3) : "1";
  const pr = it.price != null ? Number(it.price).toLocaleString("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "";
  return `<div class="item">
    <input name="it_desc" maxlength="80" placeholder="Es. Filtro olio" value="${esc(it.desc)}" aria-label="Descrizione">
    <div class="item-nums">
      <label>Quantità<input name="it_qty" inputmode="decimal" value="${esc(q)}"></label>
      <label>Prezzo cad. €<input name="it_price" inputmode="decimal" placeholder="0,00" value="${esc(pr)}"></label>
      <button type="button" class="item-del" data-del-item aria-label="Rimuovi pezzo">×</button>
    </div></div>`;
}
function itemsEditorHtml(items, paidBox) {
  return `<fieldset class="items-fs"><legend>Pezzi e consumabili</legend>
    <div class="items">${(items || []).map(itemRowHtml).join("")}</div>
    <button type="button" class="btn small" data-add-item>+ Aggiungi pezzo</button>
    <p class="hint">Per i consumabili a litro metti i litri usati e il prezzo al litro (es. 1,2 × 9,50).</p>
    <p class="items-total"></p>${paidBox || ""}</fieldset>`;
}
function bindItems(wrap) {
  const box = $(".items", wrap), out = $(".items-total", wrap);
  const upd = () => {
    let t = 0;
    box.querySelectorAll(".item").forEach((r) => { t += (num($('[name="it_qty"]', r).value) || 0) * (num($('[name="it_price"]', r).value) || 0); });
    out.textContent = t ? `Totale pezzi: ${eur(t)}` : "";
  };
  wrap.addEventListener("click", (e) => {
    if (e.target.closest("[data-add-item]")) { box.insertAdjacentHTML("beforeend", itemRowHtml()); $("input", box.lastElementChild).focus(); upd(); }
    else if (e.target.closest("[data-del-item]")) { e.target.closest(".item").remove(); upd(); }
  });
  wrap.addEventListener("input", (e) => { if (e.target.name?.startsWith("it_")) upd(); });
  upd();
}
function readItems(fd) {
  const d = fd.getAll("it_desc"), q = fd.getAll("it_qty"), p = fd.getAll("it_price");
  return d.map((desc, i) => ({ desc: String(desc).trim(), qty: num(q[i]), price: num(p[i]) }))
    .filter((it) => it.desc || it.price > 0)
    .map((it) => {
      if (!it.desc) throw new Error("Manca la descrizione di un pezzo");
      if (!(it.price >= 0)) throw new Error(`Manca il prezzo di "${it.desc}"`);
      return { desc: it.desc, qty: it.qty > 0 ? it.qty : 1, price: Math.round(it.price * 100) / 100 };
    });
}

// ---------------- calcolo miscela ----------------
const MIX_KEY = "moto-miscela";
const MIX_PCTS = [1, 2, 2.5, 3, 4];
const MIX_LITERS = [1, 2, 5, 10, 15, 20];
const num = (v) => { const n = parseFloat(String(v ?? "").replace(",", ".")); return Number.isFinite(n) ? n : NaN; };
const fmtNum = (n, d = 1) => n.toLocaleString("it-IT", { maximumFractionDigits: d });
function mixGet() { try { return { pct: "2", l: "5", ...JSON.parse(store.get(MIX_KEY)) }; } catch { return { pct: "2", l: "5" }; } }
function mixSet(k, v) { const m = mixGet(); m[k] = String(v); try { store.set(MIX_KEY, JSON.stringify(m)); } catch { /* pazienza */ } }

// "2", "2%", "2,5 %" -> percentuale; "50:1" o "1:50" -> percentuale equivalente
function parseMix(txt) {
  const t = String(txt || "").replace(",", ".");
  const r = t.match(/(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)/);
  if (r) { const a = +r[1], b = +r[2]; const ratio = Math.max(a, b) / Math.min(a, b); return ratio > 0 ? 100 / ratio : NaN; }
  const p = t.match(/(\d+(?:\.\d+)?)/);
  return p ? +p[1] : NaN;
}

function mixResult() {
  const m = mixGet(), pct = num(m.pct), l = num(m.l);
  if (!(pct > 0 && pct <= 10)) return { err: "Percentuale tra 0,1 e 10" };
  if (!(l > 0 && l <= 200)) return { err: "Litri tra 0,1 e 200" };
  const ml = l * 10 * pct; // l × 1000 × pct/100
  return { ml, perL: 10 * pct, ratio: 100 / pct, pct, l };
}

function mixResultHtml() {
  const r = mixResult();
  if (r.err) return `<div class="mix-big muted">—</div><p class="mix-sub">${r.err}</p>`;
  return `<div class="mix-big">${fmtNum(r.ml, r.ml < 100 ? 1 : 0)} <small>ml di olio</small></div>
    <p class="mix-sub">per ${fmtNum(r.l)} L di benzina · rapporto ${fmtNum(r.ratio)}:1 · ${fmtNum(r.perL)} ml per litro</p>`;
}

function viewMix() {
  const m = mixGet();
  const bikesMix = state.bikes.map((b) => ({ b, pct: parseMix(b.specs?.mix) })).filter((x) => x.pct > 0 && x.pct <= 10);
  const chip = (action, v, label, cur) => `<button class="chip ${num(cur) === v ? "on" : ""}" data-action="${action}" data-value="${v}">${label}</button>`;
  return `
    <h1 class="title">Miscela</h1>
    <div class="mix-card" id="mix-out" aria-live="polite">${mixResultHtml()}</div>
    ${bikesMix.length ? `<h2 class="section">Dalle tue moto</h2><div class="chips">${bikesMix.map(({ b, pct }) =>
      `<button class="chip ${num(m.pct) === +pct.toFixed(2) ? "on" : ""}" data-action="mix-pct" data-value="${+pct.toFixed(2)}">${esc(b.name)} · ${fmtNum(pct, 2)}%</button>`).join("")}</div>` : ""}
    <h2 class="section">Percentuale di olio</h2>
    <div class="list"><div class="row static mix-row">
      <input id="mix-pct" type="text" inputmode="decimal" value="${esc(m.pct)}" aria-label="Percentuale di olio"><span class="unit">%</span>
    </div></div>
    <div class="chips">${MIX_PCTS.map((v) => chip("mix-pct", v, `${fmtNum(v)}% <small>${fmtNum(100 / v)}:1</small>`, m.pct)).join("")}</div>
    <h2 class="section">Benzina</h2>
    <div class="list"><div class="row static mix-row">
      <input id="mix-l" type="text" inputmode="decimal" value="${esc(m.l)}" aria-label="Litri di benzina"><span class="unit">litri</span>
    </div></div>
    <div class="chips">${MIX_LITERS.map((v) => chip("mix-l", v, `${v} L`, m.l)).join("")}</div>
    <p class="hint">Controlla sempre la percentuale indicata dal costruttore della moto e dell'olio. Puoi salvarla nella scheda tecnica di ogni moto (campo Miscela): comparirà qui come scorciatoia.</p>`;
}

// full = true quando cambia da un pulsante (aggiorna anche i campi e le scorciatoie)
function updateMix(full) {
  if (full) { route(); return; }
  const out = $("#mix-out"); if (out) out.innerHTML = mixResultHtml();
  const m = mixGet();
  document.querySelectorAll('.chip[data-action="mix-pct"]').forEach((c) => c.classList.toggle("on", num(c.dataset.value) === num(m.pct)));
  document.querySelectorAll('.chip[data-action="mix-l"]').forEach((c) => c.classList.toggle("on", num(c.dataset.value) === num(m.l)));
}

function viewDiary() {
  const ls = state.logs.filter((l) => !state.diaryBike || l.bike_id === state.diaryBike);
  let html = "", month = "";
  for (const g of dayGroups(ls, true)) {
    const m = g.date.slice(0, 7);
    if (m !== month) { month = m; html += `<h2 class="section">${fmtMonth(g.date)}</h2>`; }
    html += dayCard(g, !state.diaryBike);
  }
  return `
    <div class="title-row"><h1 class="title">Diario</h1><button class="btn small" data-action="add-log">+ Registra</button></div>
    <select id="diary-filter" class="filter">
      <option value="">Tutte le moto</option>
      ${state.bikes.map((b) => `<option value="${b.id}" ${b.id === state.diaryBike ? "selected" : ""}>${esc(b.name)}</option>`).join("")}
    </select>
    ${html || empty("Nessun lavoro registrato.")}`;
}

function viewSettings() {
  return `
    <h1 class="title">Altro</h1>
    <h2 class="section">Notifiche</h2>
    <div class="list"><div class="row static"><div class="row-main">
      <div id="push-status" class="row-sub">Controllo…</div>
      <div class="btns"><button class="btn primary" data-action="enable-push">Attiva notifiche</button>
      <button class="btn" data-action="test-push">Invia una prova</button></div>
      <p class="hint">Avviso 7 giorni prima, il giorno della scadenza e poi ogni settimana finché non la segni come fatta. Ognuno deve attivarle sul proprio iPhone.</p>
    </div></div></div>
    ${isStandalone() ? "" : `
    <h2 class="section">Installa sull'iPhone</h2>
    <div class="list"><div class="row static"><div class="row-main"><ol class="steps">
      <li>Apri questa pagina con <b>Safari</b></li>
      <li>Tocca il pulsante <b>Condividi</b> (quadrato con la freccia)</li>
      <li>Scegli <b>Aggiungi alla schermata Home</b></li>
      <li>Apri l'app dall'icona: solo così le notifiche funzionano</li>
    </ol></div></div></div>`}
    <h2 class="section">Lavori per gli amici</h2>
    <div class="list"><a class="row" href="#/conti"><div class="row-main"><div class="row-title">Conti amici</div>
      <div class="row-sub">${(() => { const t = ownersList().reduce((a, o) => a + ownerLogs(o).reduce((x, l) => x + logTotal(l), 0), 0); return t ? `Da rimborsare: ${eur(t)}` : "Pezzi e consumabili usati sulle moto degli amici"; })()}</div></div><span class="muted">›</span></a></div>
    <h2 class="section">Account</h2>
    <div class="list"><div class="row static"><div class="row-main"><div class="row-title">${esc(state.email)}</div></div>
      ${DEMO ? '<button class="btn small" data-action="reset-demo">Azzera prova</button>' : '<button class="btn small" data-action="logout">Esci</button>'}
    </div></div>
    <p class="hint center">Manutenzione Moto · ${state.bikes.length} moto · ${state.logs.length} lavori registrati</p>`;
}

async function refreshPushStatus() {
  const el = $("#push-status"); if (!el) return;
  let txt;
  if (DEMO) txt = "Non disponibili in modalità prova.";
  else if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window))
    txt = isStandalone() ? "Questo dispositivo non supporta le notifiche web (serve iOS 16.4 o successivo)." : "Prima installa l'app sulla schermata Home (istruzioni qui sotto).";
  else if (Notification.permission === "denied") txt = "Notifiche bloccate. Riattivale da Impostazioni › Notifiche › Moto.";
  else {
    const reg = await navigator.serviceWorker.getRegistration();
    const sub = reg && (await reg.pushManager.getSubscription());
    txt = sub && Notification.permission === "granted" ? "✅ Attive su questo dispositivo." : "Non ancora attive su questo dispositivo.";
  }
  el.textContent = txt;
}

function urlB64ToUint8Array(b64) {
  const p = "=".repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + p).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

async function enablePush() {
  if (DEMO) throw new Error("In modalità prova le notifiche non sono disponibili.");
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) throw new Error("Installa prima l'app sulla schermata Home e aprila dall'icona.");
  if (!CFG.VAPID_PUBLIC_KEY) throw new Error("Manca VAPID_PUBLIC_KEY in config.js");
  const perm = await Notification.requestPermission();
  if (perm !== "granted") throw new Error("Permesso negato. Puoi riattivarlo da Impostazioni › Notifiche.");
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64ToUint8Array(CFG.VAPID_PUBLIC_KEY) });
  await api.savePush(sub);
}

// ---------------- azioni ----------------
async function onAction(e) {
  const el = e.target.closest("[data-action]"); if (!el) return;
  e.preventDefault(); e.stopPropagation();
  const id = el.dataset.id;
  try {
    switch (el.dataset.action) {
      case "add-bike": return openBikeForm();
      case "edit-bike": return openBikeForm(bikeById(id));
      case "edit-specs": return openSpecsForm(bikeById(id));
      case "share-bill": return shareBill(id);
      case "paid-bill": {
        const ls = ownerLogs(id); if (!ls.length) return;
        const tot = ls.reduce((a, l) => a + logTotal(l), 0);
        if (!await ask(`${id} ti ha rimborsato ${eur(tot)}? ${ls.length === 1 ? "Il lavoro passa" : `I ${ls.length} lavori passano`} tra quelli saldati.`, "Rimborsato")) return;
        await api.markPaid(ls.map((l) => l.id), todayStr()); await reload(); toast("Segnato come rimborsato"); return;
      }
      case "mix-pct": mixSet("pct", el.dataset.value.replace(".", ",")); return updateMix(true);
      case "mix-l": mixSet("l", el.dataset.value.replace(".", ",")); return updateMix(true);
      case "copy":
        try { await navigator.clipboard.writeText(el.dataset.value); toast("Copiato: " + el.dataset.value); }
        catch { toast(el.dataset.value); }
        return;
      case "add-task": return openTaskForm(null, id);
      case "edit-task": return openTaskForm(state.tasks.find((t) => t.id === id));
      case "done": return openDoneForm(state.tasks.find((t) => t.id === id));
      case "add-log": return openLogForm(null, id || (location.hash.startsWith("#/diario") ? state.diaryBike : ""));
      case "edit-log": return openLogForm(state.logs.find((l) => l.id === id));
      case "enable-push":
        el.disabled = true;
        try { await enablePush(); toast("Notifiche attivate ✓"); } finally { el.disabled = false; refreshPushStatus(); }
        return;
      case "test-push":
        el.disabled = true;
        try { await api.testPush(); toast("Notifica di prova inviata: dovrebbe arrivare tra pochi secondi"); } finally { el.disabled = false; }
        return;
      case "logout":
        if (!await ask("Uscire dall'account?", "Esci")) return;
        try {
          const reg = await navigator.serviceWorker?.getRegistration();
          const sub = reg && (await reg.pushManager.getSubscription());
          if (sub) { await api.deletePush(sub.endpoint).catch(() => {}); await sub.unsubscribe(); }
        } catch { /* ignora */ }
        await api.signOut(); location.hash = ""; location.reload(); return;
      case "reset-demo":
        if (!await ask("Cancellare i dati di prova e ripartire dall'esempio?", "Azzera")) return;
        api.reset(); await reload(); return;
    }
  } catch (err) { const m = err.message || String(err); toast(m, Math.max(3200, m.length * 60)); }
}

// Finestra di conferma interna (confirm() nativo non è affidabile in tutte le app)
function ask(message, okLabel = "Elimina") {
  return new Promise((resolve) => {
    const w = document.createElement("div");
    w.className = "sheet-wrap ask-wrap";
    w.innerHTML = `<div class="ask" role="alertdialog" aria-modal="true"><p>${esc(message)}</p>
      <div class="ask-btns"><button type="button" class="btn" data-no>Annulla</button><button type="button" class="btn danger-fill" data-yes>${esc(okLabel)}</button></div></div>`;
    document.body.appendChild(w);
    requestAnimationFrame(() => w.classList.add("open"));
    const done = (v) => { w.classList.remove("open"); setTimeout(() => w.remove(), 200); resolve(v); };
    w.addEventListener("click", (e) => { if (e.target.closest("[data-yes]")) done(true); else if (e.target === w || e.target.closest("[data-no]")) done(false); });
    $("[data-no]", w).focus();
  });
}

// ---------------- moduli (fogli dal basso) ----------------
function openSheet(title, body, onSubmit, { submitLabel = "Salva" } = {}) {
  const wrap = document.createElement("div");
  wrap.className = "sheet-wrap";
  wrap.innerHTML = `
    <div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="sheet-head">
        <button type="button" class="link" data-close>Annulla</button>
        <h3>${esc(title)}</h3>
        <button type="submit" form="sheet-form" class="link strong">${esc(submitLabel)}</button>
      </div>
      <form id="sheet-form" class="sheet-body" novalidate>${body}</form>
    </div>`;
  document.body.appendChild(wrap);
  document.body.classList.add("no-scroll");
  requestAnimationFrame(() => wrap.classList.add("open"));
  const close = () => { wrap.classList.remove("open"); document.body.classList.remove("no-scroll"); setTimeout(() => wrap.remove(), 250); };
  wrap.addEventListener("click", (e) => { if (e.target === wrap || e.target.closest("[data-close]")) close(); });
  const form = $("#sheet-form", wrap);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const btn = $('[type="submit"]', wrap); btn.disabled = true;
    try { await onSubmit(new FormData(form), close); } catch (err) { toast(err.message || String(err)); } finally { btn.disabled = false; }
  });
  const onDel = (fn) => { const d = $("[data-del]", wrap); if (d) d.addEventListener("click", async () => { try { await fn(close); } catch (err) { toast(err.message || String(err)); } }); };
  return { wrap, form, close, onDel };
}

const str = (v) => { const s = String(v ?? "").trim(); return s || null; };

function openBikeForm(bike) {
  const isNew = !bike; bike = bike || {};
  let photoBlob = null;
  const cur = bike.id && state.photos[bike.id];
  const presets = isNew ? `
    <fieldset><legend>Interventi da programmare</legend>
      <p class="hint">Gli intervalli sono indicativi: controlla il libretto. Dopo, nella scheda della moto, imposta per ognuno la data dell'ultima volta che l'hai fatto.</p>
      ${PRESETS.map((p, i) => `<label class="check-row"><input type="checkbox" name="preset" value="${i}" ${p.on ? "checked" : ""}><span>${esc(p.name)}</span><small>${fmtInterval(p.months)}</small></label>`).join("")}
    </fieldset>` : "";
  const s = openSheet(isNew ? "Nuova moto" : "Modifica moto", `
    <label class="photo-pick">
      <div class="photo-preview">${cur ? `<img src="${esc(cur)}" alt="">` : "<span>📷 Aggiungi una foto</span>"}</div>
      <input type="file" accept="image/*" name="photo" hidden>
    </label>
    <label>Nome<input name="name" required maxlength="60" placeholder="Es. Ducati Monster" value="${esc(bike.name)}"></label>
    <div class="two">
      <label>Targa<input name="plate" maxlength="12" autocapitalize="characters" value="${esc(bike.plate)}"></label>
      <label>Anno<input name="year" type="number" inputmode="numeric" min="1900" max="2100" value="${esc(bike.year)}"></label>
    </div>
    <label>Proprietario<input name="owner" list="owners-list" maxlength="40" placeholder="Lascia vuoto se la moto è tua" value="${esc(bike.owner)}"></label>${ownersDatalist()}
    <label>Note<textarea name="notes" rows="2" placeholder="Telaio, misure gomme, olio consigliato…">${esc(bike.notes)}</textarea></label>
    ${presets}
    ${isNew ? "" : '<button type="button" class="btn danger" data-del>Elimina moto</button>'}`,
  async (fd, close) => {
    const saved = await api.saveBike({
      id: bike.id, name: fd.get("name").trim(), plate: str(fd.get("plate"))?.toUpperCase() ?? null,
      year: fd.get("year") ? Number(fd.get("year")) : null, notes: str(fd.get("notes")), owner: str(fd.get("owner")), photo_path: bike.photo_path,
    }, photoBlob);
    if (isNew) {
      const chosen = fd.getAll("preset").map((i) => PRESETS[i]);
      if (chosen.length) await api.insertTasks(chosen.map((p) => ({ bike_id: saved.id, name: p.name, interval_months: p.months, base_date: todayStr(), notify: true })));
    }
    close(); await reload();
    if (isNew) location.hash = `#/moto/${saved.id}`;
  });
  $('input[name="photo"]', s.wrap).addEventListener("change", async (e) => {
    const f = e.target.files[0]; if (!f) return;
    const prev = $(".photo-preview", s.wrap); prev.innerHTML = "<span>Elaboro la foto…</span>";
    try {
      photoBlob = await resizeImage(f);
      prev.innerHTML = `<img src="${URL.createObjectURL(photoBlob)}" alt="">`;
    } catch (err) { prev.innerHTML = "<span>📷 Foto non valida, riprova</span>"; toast(err.message); }
  });
  s.onDel(async (close) => {
    if (!await ask(`Eliminare "${bike.name}" con tutti i suoi interventi e il diario? Non si può annullare.`)) return;
    await api.deleteBike(bike); close(); location.hash = "#/moto"; await reload();
  });
}

function openSpecsForm(bike) {
  if (!bike) return;
  const sp = bike.specs || {};
  openSheet("Scheda tecnica", `
    <p class="muted">${esc(bike.name)} · compila solo quello che ti serve</p>
    ${SPECS.map(([g, fields]) => `<fieldset class="spec-fs"><legend>${esc(g)}</legend>
      ${fields.map(([k, label, ph]) => `<label>${esc(label)}<input name="${k}" maxlength="80" placeholder="${esc(ph)}" value="${esc(sp[k])}"></label>`).join("")}
    </fieldset>`).join("")}`,
  async (fd, close) => {
    const specs = {};
    for (const [, fields] of SPECS) for (const [k] of fields) { const v = str(fd.get(k)); if (v) specs[k] = v; }
    await api.saveSpecs(bike.id, specs);
    close(); await reload(); toast("Scheda tecnica salvata");
  });
}

const presetList = () => `<datalist id="preset-names">${PRESETS.map((p) => `<option value="${esc(p.name)}">`).join("")}</datalist>`;

function openTaskForm(task, bikeId) {
  const isNew = !task; task = task || { bike_id: bikeId, interval_months: 12, base_date: todayStr(), notify: true };
  const b = bikeById(task.bike_id);
  const years = task.interval_months % 12 === 0;
  const s = openSheet(isNew ? "Nuovo intervento" : "Intervento", `
    <p class="muted">${esc(b?.name)}</p>
    <label>Cosa<input name="name" list="preset-names" required maxlength="80" placeholder="Es. Cambio olio" value="${esc(task.name)}"></label>${presetList()}
    <div class="two">
      <label>Ogni<input name="n" type="number" inputmode="numeric" min="1" max="240" required value="${years ? task.interval_months / 12 : task.interval_months}"></label>
      <label>&nbsp;<select name="unit"><option value="1" ${years ? "" : "selected"}>mesi</option><option value="12" ${years ? "selected" : ""}>anni</option></select></label>
    </div>
    <label>Ultima volta fatto<input name="base_date" type="date" required value="${esc(task.base_date)}"></label>
    <p class="hint">Se nel diario c'è una registrazione più recente collegata a questo intervento, vale quella.</p>
    ${isNew ? "" : `<p class="info">Ultima esecuzione: <b>${fmtDate(task.last_done)}</b><br>Prossima scadenza: <b>${fmtDate(task.next_due)}</b> (${dueLabel(task.diff)})</p>`}
    <label class="check-row"><input type="checkbox" name="notify" ${task.notify ? "checked" : ""}><span>Ricevi notifiche</span></label>
    ${isNew ? "" : '<button type="button" class="btn danger" data-del>Elimina intervento</button>'}`,
  async (fd, close) => {
    const months = Number(fd.get("n")) * Number(fd.get("unit"));
    if (!(months >= 1 && months <= 240)) throw new Error("Intervallo non valido (massimo 20 anni)");
    await api.saveTask({ id: task.id, bike_id: task.bike_id, name: fd.get("name").trim(), interval_months: months, base_date: fd.get("base_date"), notify: fd.get("notify") === "on" });
    close(); await reload();
  });
  s.onDel(async (close) => {
    if (!await ask(`Eliminare "${task.name}"? Le voci nel diario restano.`)) return;
    await api.deleteTask(task.id); close(); await reload();
  });
}

function openDoneForm(task) {
  if (!task) return;
  const b = bikeById(task.bike_id);
  const s = openSheet("Fatto", `
    <p class="info"><b>${esc(task.name)}</b><br>${esc(b?.name)}</p>
    <label>Data<input name="done_on" type="date" required value="${todayStr()}" max="${todayStr()}"></label>
    <label>Note (facoltative)<textarea name="notes" rows="3" placeholder="Officina, dettagli…"></textarea></label>
    ${itemsEditorHtml([])}`,
  async (fd, close) => {
    const done_on = fd.get("done_on");
    await api.saveLog({ bike_id: task.bike_id, task_id: task.id, title: task.name, done_on, notes: str(fd.get("notes")), items: readItems(fd) });
    close(); await reload();
    const next = addMonths([task.base_date, done_on].sort().pop(), task.interval_months);
    toast(`Registrato. Prossima scadenza: ${fmtDate(next)}`);
  }, { submitLabel: "Registra" });
  bindItems(s.wrap);
}

function openLogForm(log, bikeId) {
  const isNew = !log; log = log || { bike_id: bikeId || state.bikes[0]?.id, done_on: todayStr() };
  if (!state.bikes.length) return toast("Aggiungi prima una moto");
  const taskOpts = (bid, sel) => `<option value="">Nessuno (lavoro singolo)</option>` +
    state.tasks.filter((t) => t.bike_id === bid).map((t) => `<option value="${t.id}" ${t.id === sel ? "selected" : ""}>${esc(t.name)}</option>`).join("");
  const s = openSheet(isNew ? "Registra lavoro" : "Lavoro", `
    <label>Moto<select name="bike_id">${state.bikes.map((b) => `<option value="${b.id}" ${b.id === log.bike_id ? "selected" : ""}>${esc(b.name)}</option>`).join("")}</select></label>
    <label>Cosa hai fatto<input name="title" list="preset-names" required maxlength="120" placeholder="Es. Cambio pastiglie anteriori" value="${esc(log.title)}"></label>${presetList()}
    <label>Data<input name="done_on" type="date" required value="${esc(log.done_on)}"></label>
    <label>Aggiorna la scadenza di<select name="task_id">${taskOpts(log.bike_id, log.task_id)}</select></label>
    <label>Note<textarea name="notes" rows="3" placeholder="Officina, dettagli…">${esc(log.notes)}</textarea></label>
    ${itemsEditorHtml(log.items, `<label class="check-row paid-box" ${ownerOf(bikeById(log.bike_id)) ? "" : "hidden"}><input type="checkbox" name="paid" ${log.paid_on ? "checked" : ""}><span>Già rimborsato</span></label>`)}
    ${isNew ? "" : '<button type="button" class="btn danger" data-del>Elimina</button>'}`,
  async (fd, close) => {
    const friend = !!ownerOf(bikeById(fd.get("bike_id")));
    const paid_on = friend && fd.get("paid") === "on" ? (log.paid_on || todayStr()) : null;
    await api.saveLog({ id: log.id, bike_id: fd.get("bike_id"), task_id: fd.get("task_id") || null, title: fd.get("title").trim(), done_on: fd.get("done_on"), notes: str(fd.get("notes")), items: readItems(fd), paid_on });
    close(); await reload(); toast("Salvato");
  });
  const bikeSel = $('[name="bike_id"]', s.wrap), taskSel = $('[name="task_id"]', s.wrap), titleIn = $('[name="title"]', s.wrap);
  bikeSel.addEventListener("change", () => { taskSel.innerHTML = taskOpts(bikeSel.value, null); $(".paid-box", s.wrap).hidden = !ownerOf(bikeById(bikeSel.value)); });
  bindItems(s.wrap);
  // Se il titolo coincide con un intervento programmato, collegalo in automatico
  titleIn.addEventListener("change", () => {
    const t = state.tasks.find((x) => x.bike_id === bikeSel.value && x.name.toLowerCase() === titleIn.value.trim().toLowerCase());
    if (t && !taskSel.value) taskSel.value = t.id;
  });
  s.onDel(async (close) => {
    if (!await ask("Eliminare questa voce dal diario?")) return;
    await api.deleteLog(log.id); close(); await reload();
  });
}

boot();
