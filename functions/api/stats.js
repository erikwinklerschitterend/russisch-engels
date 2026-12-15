// Overzicht van de tellers, alleen met de juiste sleutel (STATS_KEY).
const NAMEN = ["bezoeker", "nieuw-geinstalleerd", "app-geopend", "android-nieuw", "android-geopend"];
const CORS = { "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store", "Content-Type": "application/json" };
const leeg = () => Object.fromEntries(NAMEN.map((n) => [n, 0]));

export async function onRequest({ request, env }) {
  const key = new URL(request.url).searchParams.get("key");
  if (!env.STATS_KEY || key !== env.STATS_KEY) return new Response('{"fout":"geen toegang"}', { status: 403, headers: CORS });
  const dagen = [...Array(14)].map((_, i) => new Date(Date.now() - i * 86400000).toISOString().slice(0, 10));
  const out = { bijgewerkt: new Date().toISOString(), bron: env.DB ? "d1" : "kv", totaal: leeg(), perDag: {}, perLand: {}, perApparaat: {}, perLandApparaat: {} };
  for (const d of dagen) out.perDag[d] = leeg();

  if (env.DB) {
    let rows = [];
    try { rows = (await env.DB.prepare("SELECT dag, naam, land, apparaat, SUM(n) AS n FROM tellingen_ru GROUP BY dag, naam, land, apparaat").all()).results || []; }
    catch (e) { rows = []; } // tabel bestaat nog niet: nog niets geteld
    for (const r of rows) {
      if (!NAMEN.includes(r.naam)) continue;
      out.totaal[r.naam] += r.n;
      if (out.perDag[r.dag]) out.perDag[r.dag][r.naam] += r.n;
      (out.perLand[r.land] ||= leeg())[r.naam] += r.n;
      (out.perApparaat[r.apparaat] ||= leeg())[r.naam] += r.n;
      const la = (out.perLandApparaat[r.land] ||= {});
      (la[r.apparaat] ||= leeg())[r.naam] += r.n;
    }
  } else if (env.TELLER) {
    for (const n of NAMEN) out.totaal[n] = parseInt((await env.TELLER.get(`${n}:totaal`)) || "0", 10);
    for (const d of dagen) for (const n of NAMEN) out.perDag[d][n] = parseInt((await env.TELLER.get(`${n}:${d}`)) || "0", 10);
  }
  return new Response(JSON.stringify(out), { headers: CORS });
}
