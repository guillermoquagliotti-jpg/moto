-- =========================================================
-- Controllo giornaliero delle scadenze (ogni mattina alle 7:00 UTC = 8:00/9:00 in Italia)
-- PRIMA sostituisci i due segnaposto:
--   IL-TUO-PROJECT-REF  -> la parte prima di ".supabase.co" nel tuo SUPABASE_URL
--   IL-TUO-CRON-SECRET  -> il CRON_SECRET generato con strumenti/chiavi.html
-- Poi incolla nel SQL Editor e premi "Run". Se lo rilanci, il job viene aggiornato.
-- =========================================================
select cron.schedule(
  'promemoria-moto',
  '0 7 * * *',
  $$
  select net.http_post(
    url     := 'https://oygvjkwhrmexzeffxrcq.supabase.co/functions/v1/send-reminders',
    headers := jsonb_build_object('Content-Type', 'application/json',
                                  'x-cron-secret', 'P_JeJfiEZGBOVPRGSRa5vOuKNunyHMS9'),
    body    := '{}'::jsonb
  );
  $$
);

-- Per verificare che giri:   select * from cron.job_run_details order by start_time desc limit 5;
-- Per disattivarlo:          select cron.unschedule('promemoria-moto');
