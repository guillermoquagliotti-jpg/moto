// Configurazione dell'app. Compila questi tre valori seguendo GUIDA.md.
// Se SUPABASE_URL è vuoto l'app parte in "modalità prova" (dati solo su questo dispositivo).
// Questi valori sono pubblici per progetto: la sicurezza è data dalle regole del database.
window.APP_CONFIG = {
  SUPABASE_URL: "https://oygvjkwhrmexzeffxrcq.supabase.co/rest/v1/",       // es. "https://abcdefghijkl.supabase.co"
  SUPABASE_ANON_KEY: "sb_publishable_UH2iYTtL3DDDy1G88L5lsA_6hf8A607",  // chiave "anon" / "publishable" del progetto
  VAPID_PUBLIC_KEY: "BHmep03GtttAjs__N51p5kN0CFnMBjIBese8QplTncUcUZUk1mBUBz7rJXrKdkjrR5gwQEz1f0QwLesqLL4a5dg",   // chiave pubblica generata con strumenti/chiavi.html
};
