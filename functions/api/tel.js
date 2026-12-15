// Anonieme teller. Slaat alleen aantallen op per dag, soort gebeurtenis, land en soort apparaat.
// Er wordt GEEN IP-adres of iets anders persoonlijks bewaard: het land komt van Cloudflare (request.cf.country).
const NAMEN = ["bezoeker", "nieuw-geinstalleerd", "app-geopend", "android-nieuw", "android-geopend"];
const APPARATEN = ["computer", "iphone", "ipad", "android"];
const CORS = { "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store" };
const MAAK = "CREATE TABLE IF NOT EXISTS tellingen_ru (dag TEXT NOT NULL, naam TEXT NOT NULL, land TEXT NOT NULL, apparaat TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (dag, naam, land, apparaat))";
const TEL = "INSERT INTO tellingen_ru (dag, naam, land, apparaat, n) VALUES (?1, ?2, ?3, ?4, 1) ON CONFLICT (dag, naam, land, apparaat) DO UPDATE SET n = n + 1";

export async function onRequest({ request, env }) {
  const q = new URL(request.url).searchParams;
  const n = q.get("n");
  if (!NAMEN.includes(n)) return new Response("nee", { status: 400, headers: CORS });
  const a = APPARATEN.includes(q.get("a")) ? q.get("a") : "onbekend";
  const land = /^[A-Z]{2}$/.test(request.cf?.country || "") ? request.cf.country : "??";
  const dag = new Date().toISOString().slice(0, 10);
  try {
    if (env.DB) {
      const stmt = env.DB.prepare(TEL).bind(dag, n, land, a);
      try { await stmt.run(); }
      catch (e) { await env.DB.prepare(MAAK).run(); await stmt.run(); }
    } else if (env.TELLER) {
      for (const key of [`${n}:totaal`, `${n}:${dag}`]) {
        const v = parseInt((await env.TELLER.get(key)) || "0", 10);
        await env.TELLER.put(key, String(v + 1));
      }
    }
  } catch (e) { return new Response("fout", { status: 500, headers: CORS }); }
  return new Response("ok", { headers: CORS });
}
