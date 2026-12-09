// Supabase Edge Function "send-reminders"
// - Chiamata ogni giorno dal job pg_cron (header x-cron-secret): invia le notifiche delle scadenze.
// - Chiamata dall'app con {"test": true} da un utente loggato: invia una notifica di prova solo a lui.
// Segreti richiesti (Edge Functions -> Secrets): VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT, CRON_SECRET.
// Facoltativi: APP_URL (indirizzo dell'app), APP_TIMEZONE (default Europe/Rome).

import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const CRON_SECRET = Deno.env.get("CRON_SECRET") ?? "";
const TZ = Deno.env.get("APP_TIMEZONE") ?? "Europe/Rome";
const APP_URL = Deno.env.get("APP_URL") ?? "./";

webpush.setVapidDetails(
  Deno.env.get("VAPID_SUBJECT") ?? "mailto:admin@example.com",
  Deno.env.get("VAPID_PUBLIC_KEY")!,
  Deno.env.get("VAPID_PRIVATE_KEY")!,
);

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...CORS, "Content-Type": "application/json" } });

function todayIn(tz: string): string {
  // "en-CA" formatta come YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" })
    .format(new Date());
}
function daysBetween(a: string, b: string): number {
  const [ay, am, ad] = a.split("-").map(Number);
  const [by, bm, bd] = b.split("-").map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000);
}
function label(diff: number): string {
  if (diff === 0) return "scade oggi";
  if (diff > 0) return `scade tra ${diff} giorni`;
  return `scaduto da ${-diff} giorni`;
}

type Sub = { endpoint: string; p256dh: string; auth: string };
type Payload = { title: string; body: string; url: string; tag?: string };

// deno-lint-ignore no-explicit-any
async function sendAll(sb: any, subs: Sub[], payload: Payload) {
  let ok = 0, removed = 0, failed = 0;
  for (const s of subs) {
    try {
      await webpush.sendNotification(
        { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        JSON.stringify(payload),
        { TTL: 60 * 60 * 24 },
      );
      ok++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) {
        // iscrizione scaduta (app rimossa, notifiche disattivate...)
        await sb.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
        removed++;
      } else {
        console.error("push fallita", code, String(e));
        failed++;
      }
    }
  }
  return { ok, removed, failed };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });

  const sb = createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } });
  let body: { test?: boolean } = {};
  try { body = await req.json(); } catch { /* corpo vuoto */ }

  // ---- Notifica di prova richiesta dall'app ----
  if (body.test) {
    const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
    const { data, error } = await sb.auth.getUser(token);
    if (error || !data?.user) return json({ error: "non autorizzato" }, 401);
    const { data: subs } = await sb.from("push_subscriptions").select("endpoint,p256dh,auth").eq("user_id", data.user.id);
    if (!subs?.length) return json({ error: "Nessun dispositivo iscritto alle notifiche" }, 400);
    const res = await sendAll(sb, subs, {
      title: "Notifiche attive ✓",
      body: "Riceverai qui gli avvisi di manutenzione delle moto.",
      url: APP_URL,
      tag: "test",
    });
    return json(res);
  }

  // ---- Controllo giornaliero (pg_cron) ----
  if (!CRON_SECRET || req.headers.get("x-cron-secret") !== CRON_SECRET) return json({ error: "vietato" }, 403);

  const today = todayIn(TZ);
  const [{ data: tasks, error: e1 }, { data: bikes, error: e2 }] = await Promise.all([
    sb.from("task_status").select("id,name,bike_id,next_due,notify").eq("notify", true),
    sb.from("bikes").select("id,name"),
  ]);
  if (e1 || e2) return json({ error: (e1 ?? e2)!.message }, 500);
  const bikeName = new Map((bikes ?? []).map((b) => [b.id, b.name]));

  // Avviso: 7 giorni prima, il giorno stesso, poi ogni 7 giorni finché resta scaduto
  const due = (tasks ?? [])
    .map((t) => ({ ...t, diff: daysBetween(today, t.next_due) }))
    .filter((t) => t.diff === 7 || t.diff === 0 || (t.diff < 0 && -t.diff % 7 === 0));

  // Antiduplicato: se la riga esiste già, la notifica è già partita
  const fresh: typeof due = [];
  for (const t of due) {
    const { error } = await sb.from("notifications_sent")
      .insert({ task_id: t.id, due_date: t.next_due, days_before: t.diff });
    if (!error) fresh.push(t);
  }
  if (!fresh.length) return json({ today, due: due.length, sent: 0 });

  fresh.sort((a, b) => a.diff - b.diff);
  const line = (t: (typeof fresh)[number]) => `${bikeName.get(t.bike_id) ?? "Moto"}: ${t.name}, ${label(t.diff)}`;
  const payload: Payload = fresh.length === 1
    ? { title: `${bikeName.get(fresh[0].bike_id) ?? "Moto"}: ${fresh[0].name}`, body: label(fresh[0].diff), url: APP_URL }
    : { title: `${fresh.length} manutenzioni in scadenza`, body: fresh.map(line).join("\n"), url: APP_URL };
  payload.tag = `promemoria-${today}`;

  const { data: subs } = await sb.from("push_subscriptions").select("endpoint,p256dh,auth");
  const res = await sendAll(sb, subs ?? [], payload);
  return json({ today, items: fresh.length, ...res });
});
