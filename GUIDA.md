# Manutenzione Moto: guida all'installazione

Tempo stimato: 45 minuti, una volta sola. Non serve saper programmare, ma bisogna copiare e incollare con attenzione.
Ti servono: un computer (meglio di un iPhone per questi passaggi), il tuo account GitHub e un'email per Supabase.

**Come funziona, in breve**
- **GitHub Pages** ospita l'app (gratis). È l'indirizzo che aprite con Safari.
- **Supabase** (gratis) conserva moto, interventi, diario e foto, gestisce gli accessi e ogni mattina controlla le scadenze e manda le notifiche.

> Prima di tutto puoi provare l'app senza configurare niente: se `config.js` è vuoto parte in **modalità prova**, con i dati salvati solo sul dispositivo.

---

## 1. Crea il progetto Supabase

1. Vai su <https://supabase.com>, registrati e premi **New project**.
2. Nome: `moto`. **Region**: *Central EU (Frankfurt)*. Scegli una password del database e conservala.
3. Quando il progetto è pronto, apri **Project Settings → API** (in alcune versioni: **Project Settings → API Keys** e **Data API**) e copia:
   - **Project URL**, per esempio `https://abcdefghijkl.supabase.co`. La parte `abcdefghijkl` è il tuo **project ref**.
   - La chiave **anon public** (oppure **publishable**, se vedi quella al suo posto).
   - ⚠️ La chiave **service_role / secret** NON va mai copiata da nessuna parte.

## 2. Crea il database

1. Supabase → **SQL Editor** → **New query**.
2. Incolla tutto il contenuto di `supabase/01_schema.sql` e premi **Run**. Deve comparire "Success".
   - Se dà errore su `pg_cron` o `pg_net`: vai in **Database → Extensions**, attiva `pg_cron` e `pg_net`, poi rilancia.

## 3. Crea gli utenti (tu e gli altri 1-2)

1. **Authentication → Sign In / Providers** (o **Providers → Email**): lascia attivo *Email* e **disattiva "Allow new users to sign up"**.
   Questo passaggio è importante: così nessun estraneo può registrarsi e vedere i vostri dati.
2. **Authentication → Users → Add user → Create new user**: inserisci email e password di ogni persona e spunta **Auto Confirm User**.

## 4. Pubblica l'app su GitHub Pages

1. Su GitHub crea un nuovo repository, per esempio `moto`, **Public** (GitHub Pages gratuito richiede un repository pubblico).
2. Nella pagina del repository: **Add file → Upload files**, trascina **tutto il contenuto** della cartella `moto-manutenzione` (file e cartelle), poi **Commit changes**.
3. **Settings → Pages**: *Source: Deploy from a branch*, *Branch: main*, cartella */ (root)*, **Save**.
4. Dopo 1-2 minuti l'app è su `https://TUO-UTENTE.github.io/moto/`.

> Il repository pubblico contiene solo il codice e due valori pubblici per progetto (URL e chiave anon). I dati restano su Supabase, protetti da login. Nel repository non deve mai finire nessuna chiave privata.

## 5. Genera le chiavi delle notifiche

1. Apri `https://TUO-UTENTE.github.io/moto/strumenti/chiavi.html` e premi **Genera chiavi**.
2. Copia i tre valori in una nota sicura: `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `CRON_SECRET`.

## 6. Compila config.js

Su GitHub apri `config.js` → icona della matita (Edit) → compila i tre valori → **Commit changes**:

```js
window.APP_CONFIG = {
  SUPABASE_URL: "https://abcdefghijkl.supabase.co",
  SUPABASE_ANON_KEY: "eyJ...oppure sb_publishable_...",
  VAPID_PUBLIC_KEY: "BOr...",
};
```

## 7. Crea la funzione che manda le notifiche

1. Supabase → **Edge Functions** → **Deploy a new function** → **Via Editor**.
2. Nome: **`send-reminders`** (esattamente così).
3. Cancella il codice di esempio, incolla tutto `supabase/functions/send-reminders/index.ts` e premi **Deploy**.
4. Nelle impostazioni della funzione (**Details/Settings**) **disattiva "Verify JWT" / "Enforce JWT verification"** e salva. Il controllo degli accessi lo fa la funzione stessa.
5. **Edge Functions → Secrets** (o *Manage secrets*) e aggiungi:

| Nome | Valore |
|---|---|
| `VAPID_PUBLIC_KEY` | la chiave pubblica del passo 5 |
| `VAPID_PRIVATE_KEY` | la chiave privata del passo 5 |
| `VAPID_SUBJECT` | `mailto:` seguito dalla tua email, per esempio `mailto:mario@example.com` |
| `CRON_SECRET` | il segreto del passo 5 |
| `APP_URL` | `https://TUO-UTENTE.github.io/moto/` |

## 8. Attiva il controllo giornaliero

1. Apri `supabase/02_promemoria_giornaliero.sql` e sostituisci `IL-TUO-PROJECT-REF` e `IL-TUO-CRON-SECRET`.
2. Incollalo nel **SQL Editor** e premi **Run**.

Ogni mattina alle 8:00 (9:00 con l'ora legale) il server controlla le scadenze e avvisa:
- **7 giorni prima**,
- **il giorno della scadenza**,
- **ogni 7 giorni** finché l'intervento resta scaduto.

## 9. Installa l'app su ogni iPhone (iOS 16.4 o successivo)

1. Apri `https://TUO-UTENTE.github.io/moto/` con **Safari**. Chrome non va bene su iPhone per questo.
2. **Condividi** (quadrato con la freccia) → **Aggiungi alla schermata Home**.
3. Apri l'app **dall'icona** e accedi con email e password.
4. **Altro → Attiva notifiche** → Consenti.
5. **Invia una prova**: la notifica deve arrivare entro pochi secondi.

Ognuna delle 2-3 persone ripete il passo 9 sul proprio telefono.

---

## Uso quotidiano

- **Scadenze**: tutto quello che c'è da fare, dal più urgente. Tocca ✓ quando hai fatto il lavoro: la prossima scadenza si ricalcola da sola.
- **Moto**: tocca una moto per la scheda con foto, interventi programmati e diario. Tocca un intervento per cambiarne l'intervallo o la data dell'ultima volta.
- **Scheda tecnica** (nella scheda di ogni moto): olio, filtri, candele, freni, gomme, catena, batteria. Compila solo quello che ti serve; tocca un valore per copiarlo, comodo quando ordini un ricambio.
- **Diario**: tutti i lavori, anche quelli non ricorrenti (per esempio "cambiate pastiglie"). Se colleghi un lavoro a un intervento programmato, la sua scadenza si aggiorna.
- **Prima configurazione di una moto**: gli interventi proposti partono dalla data di oggi. Apri ciascuno e imposta la data reale dell'ultima volta, altrimenti le scadenze saranno sbagliate.

## Se qualcosa non va

| Problema | Soluzione |
|---|---|
| L'app parte in "modalità prova" | `config.js` non è compilato o non è ancora aggiornato: aspetta 2 minuti e ricarica. |
| "Email o password errati" | Controlla l'utente in Authentication → Users (deve essere confermato). |
| "Attiva notifiche" dice di installare l'app | La stai aprendo da Safari e non dall'icona sulla Home. |
| La prova dà "Nessun dispositivo iscritto" | Premi prima "Attiva notifiche". |
| La prova dà un errore 401 o 403 | Verify JWT è ancora attivo (passo 7.4) oppure mancano dei Secrets. |
| La prova funziona ma gli avvisi giornalieri no | SQL Editor: `select * from cron.job_run_details order by start_time desc limit 5;` e controlla i log in Edge Functions → send-reminders → Logs. |
| Notifiche bloccate | iPhone: Impostazioni → Notifiche → Moto → Consenti. |
| Supabase "Project paused" | Sul piano gratuito i progetti inattivi vanno in pausa. Riattivalo dalla dashboard (*Restore*). |

**Aggiornare l'app**: modifica i file su GitHub. Se un aggiornamento cambia `supabase/01_schema.sql`, rilancialo nel SQL Editor: si può eseguire più volte senza perdere dati. Gli iPhone prendono la nuova versione alla successiva apertura con connessione.

**Backup**: Supabase → Table Editor → seleziona una tabella → *Export to CSV* (bikes, tasks, logs).
