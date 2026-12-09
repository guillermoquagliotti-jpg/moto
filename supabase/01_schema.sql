-- =========================================================
-- Manutenzione Moto: schema del database
-- Incolla tutto nel SQL Editor di Supabase e premi "Run".
-- =========================================================

create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Moto
create table if not exists public.bikes (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  plate       text,
  year        int,
  notes       text,
  photo_path  text,
  created_at  timestamptz not null default now()
);
-- Scheda tecnica (olio, filtri, gomme...). Aggiunta anche ai database già creati:
alter table public.bikes add column if not exists specs jsonb not null default '{}'::jsonb;

-- Interventi ricorrenti (es. "Cambio olio ogni 12 mesi")
create table if not exists public.tasks (
  id               uuid primary key default gen_random_uuid(),
  bike_id          uuid not null references public.bikes(id) on delete cascade,
  name             text not null,
  interval_months  int  not null check (interval_months between 1 and 240),
  base_date        date not null default current_date,  -- ultima volta fatto (se non c'è nel diario)
  notify           boolean not null default true,
  created_at       timestamptz not null default now()
);
create index if not exists tasks_bike_idx on public.tasks(bike_id);

-- Diario dei lavori
create table if not exists public.logs (
  id                uuid primary key default gen_random_uuid(),
  bike_id           uuid not null references public.bikes(id) on delete cascade,
  task_id           uuid references public.tasks(id) on delete set null,
  title             text not null,
  done_on           date not null default current_date,
  notes             text,
  created_by        uuid default auth.uid(),
  created_by_email  text default (auth.jwt() ->> 'email'),
  created_at        timestamptz not null default now()
);
create index if not exists logs_bike_idx on public.logs(bike_id);
create index if not exists logs_task_idx on public.logs(task_id);

-- Iscrizioni alle notifiche (una per iPhone)
create table if not exists public.push_subscriptions (
  endpoint    text primary key,
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  p256dh      text not null,
  auth        text not null,
  created_at  timestamptz not null default now()
);

-- Notifiche già inviate (evita doppioni)
create table if not exists public.notifications_sent (
  task_id      uuid not null references public.tasks(id) on delete cascade,
  due_date     date not null,
  days_before  int  not null,
  sent_at      timestamptz not null default now(),
  primary key (task_id, due_date, days_before)
);

-- Scadenze calcolate: ultima esecuzione + intervallo
create or replace view public.task_status with (security_invoker = true) as
select t.*,
       greatest(t.base_date, max(l.done_on)) as last_done,
       (greatest(t.base_date, max(l.done_on)) + make_interval(months => t.interval_months))::date as next_due
from public.tasks t
left join public.logs l on l.task_id = t.id
group by t.id;

-- ---------- Sicurezza (Row Level Security) ----------
-- Tutti gli utenti registrati vedono e modificano tutte le moto.
-- Le registrazioni libere vanno DISATTIVATE (vedi GUIDA.md): gli utenti li crei tu.
alter table public.bikes              enable row level security;
alter table public.tasks              enable row level security;
alter table public.logs               enable row level security;
alter table public.push_subscriptions enable row level security;
alter table public.notifications_sent enable row level security;  -- nessuna policy: solo il server

drop policy if exists "condiviso" on public.bikes;
create policy "condiviso" on public.bikes for all to authenticated using (true) with check (true);
drop policy if exists "condiviso" on public.tasks;
create policy "condiviso" on public.tasks for all to authenticated using (true) with check (true);
drop policy if exists "condiviso" on public.logs;
create policy "condiviso" on public.logs  for all to authenticated using (true) with check (true);
drop policy if exists "le mie iscrizioni" on public.push_subscriptions;
create policy "le mie iscrizioni" on public.push_subscriptions for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------- Foto delle moto (Storage privato) ----------
insert into storage.buckets (id, name, public)
values ('moto-foto', 'moto-foto', false)
on conflict (id) do nothing;

drop policy if exists "moto-foto lettura" on storage.objects;
create policy "moto-foto lettura" on storage.objects for select to authenticated using (bucket_id = 'moto-foto');
drop policy if exists "moto-foto caricamento" on storage.objects;
create policy "moto-foto caricamento" on storage.objects for insert to authenticated with check (bucket_id = 'moto-foto');
drop policy if exists "moto-foto modifica" on storage.objects;
create policy "moto-foto modifica" on storage.objects for update to authenticated using (bucket_id = 'moto-foto');
drop policy if exists "moto-foto eliminazione" on storage.objects;
create policy "moto-foto eliminazione" on storage.objects for delete to authenticated using (bucket_id = 'moto-foto');
