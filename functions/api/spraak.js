// Spraakherkenning voor iPhones (Safari/Chrome op iOS 27 raken na één keer "doof", WebKit-bug 321436).
// De app stuurt een korte opname (WAV, 16 kHz mono) en krijgt terug wat er gezegd werd.
// Gebruikt Workers AI (Whisper) via de binding "AI". Gratis tot de daglimiet; daarboven een fout,
// en dan valt de app vanzelf terug op de gewone manier. Er wordt niets opgeslagen.
const TALEN = ["he", "nl", "fr", "en", "fa", "ru"];
const JSONH = { "Content-Type": "application/json", "Cache-Control": "no-store" };
const antw = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: JSONH });

export async function onRequestPost({ request, env }) {
  if (!env.AI) return antw({ fout: "geen AI-koppeling" }, 503);
  const url = new URL(request.url);
  const herkomst = request.headers.get("Origin");
  if (herkomst && new URL(herkomst).host !== url.host) return antw({ fout: "niet toegestaan" }, 403);
  const taal = url.searchParams.get("taal");
  if (!TALEN.includes(taal)) return antw({ fout: "taal" }, 400);
  const buf = new Uint8Array(await request.arrayBuffer());
  if (buf.length < 2000 || buf.length > 700000) return antw({ fout: "grootte" }, 413);
  let bin = "";
  for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  try {
    const r = await env.AI.run("@cf/openai/whisper-large-v3-turbo", { audio: btoa(bin), language: taal, task: "transcribe", vad_filter: true, condition_on_previous_text: false });
    return antw({ tekst: String((r && r.text) || "").trim() });
  } catch (e) {
    return antw({ fout: String((e && e.message) || e).slice(0, 120) }, 502);
  }
}
