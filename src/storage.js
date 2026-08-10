/* Storage adapter — replaces window.storage, which only exists in Claude.
   No Supabase configured  -> browser localStorage (per device).
   Supabase configured     -> a real shared database. */
const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const usingDatabase = Boolean(URL && KEY);
const headers = { "Content-Type":"application/json", apikey:KEY, Authorization:`Bearer ${KEY}` };

export async function load(key, shared, fallback) {
  try {
    if (!usingDatabase) { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    const res = await fetch(`${URL}/rest/v1/pawmatch_store?key=eq.${encodeURIComponent(key)}&select=value`,{headers});
    const rows = await res.json();
    return rows && rows[0] ? rows[0].value : fallback;
  } catch (e) { console.error("load failed", key, e); return fallback; }
}
export async function save(key, value, shared) {
  try {
    if (!usingDatabase) { localStorage.setItem(key, JSON.stringify(value)); return; }
    await fetch(`${URL}/rest/v1/pawmatch_store`, { method:"POST",
      headers:{...headers, Prefer:"resolution=merge-duplicates"},
      body: JSON.stringify({ key, value }) });
  } catch (e) { console.error("save failed", key, e); }
}
