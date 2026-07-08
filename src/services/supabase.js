const SB_URL = import.meta.env.VITE_SUPABASE_URL;
const SB_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

const HEADERS = {
  "Content-Type": "application/json",
  apikey: SB_KEY,
  Authorization: `Bearer ${SB_KEY}`,
};

export async function fetchPromos() {
  try {
    const r = await fetch(`${SB_URL}/rest/v1/promos?id=eq.1&select=data`, {
      headers: HEADERS,
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json();
    if (j && j[0] && Array.isArray(j[0].data)) return j[0].data;
  } catch (e) {
    console.warn("fetchPromos", e);
  }
  return null;
}

export async function savePromos(data) {
  const r = await fetch(`${SB_URL}/rest/v1/promos?id=eq.1`, {
    method: "PATCH",
    headers: { ...HEADERS, Prefer: "return=minimal" },
    body: JSON.stringify({ data, updated_at: new Date().toISOString() }),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
}
