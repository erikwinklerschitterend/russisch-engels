// Bouwt www/content.js en www/stories.js uit de bronbestanden in units/ en controleert de lesstof.
const fs = require("fs"), path = require("path");
const SRC = __dirname, OUT = path.join(__dirname, "..", "www") + "/";
const units = [];
global.U = (u) => units.push(u);
fs.readdirSync(path.join(SRC, "units")).filter((f) => f.endsWith(".js")).sort().forEach((f) => require(path.join(SRC, "units", f)));
const order = { b: 0, g: 1, v: 2 };
units.sort((a, b) => order[a.id[0]] - order[b.id[0]] || a.id.localeCompare(b.id));

const problems = [], COURSE = { units: [] }, DIALOGS = {}, STORIES = {};
const seen = new Map();
const lessons = (n) => { const out = []; for (let i = 0; i < n; i += 5) out.push(Math.min(5, n - i)); if (out.length > 1 && out[out.length - 1] < 3) { const l = out.pop(); out[out.length - 1] += l; } return out.length; };
for (const u of units) {
  const items = u.items.map(([en, ru, w, e, say]) => { const it = { en, ru }; if (w) it.w = 1; if (e) it.e = e; if (say) it.say = say; return it; });
  if (items.length < 12) problems.push(`${u.id}: maar ${items.length} items`);
  for (const it of items) {
    const k = it.en.toLowerCase().replace(/[.!?]/g, "").trim();
    if (seen.has(k)) problems.push(`dubbel: "${it.en}" in ${u.id} en ${seen.get(k)}`); else seen.set(k, u.id);
    if (!it.ru || !it.en) problems.push(`${u.id}: leeg item`);
    if (/[а-яё]/i.test(it.en)) problems.push(`${u.id}: Russisch in Engels veld: ${it.en}`);
  }
  COURSE.units.push({ id: u.id, lv: u.lv, ru: u.ru, sub: u.sub, icon: u.icon, color: u.color, tip: u.tip, culture: u.culture, items });
  if (u.dialog) {
    DIALOGS[u.id] = { ru: u.dialog.ru, lines: u.dialog.lines.map(([s, en, ru]) => ({ s, en, ru })) };
    if (!u.dialog.lines.some((l) => l[0] === "Y")) problems.push(`${u.id}: dialoog zonder Y`);
  }
  const n = lessons(items.length);
  if ((u.stories || []).length !== n) problems.push(`${u.id}: ${(u.stories || []).length} verhaaltjes, ${n} lessen`);
  (u.stories || []).forEach((st, i) => { STORIES[u.id + ":" + i] = st; st.z.forEach((z) => { if (z.length !== 2 || /[а-яё]/i.test(z[0]) || !/[а-яё]/i.test(z[1])) problems.push(`${u.id}:${i} rare zin: ${z[0]}`); }); });
}
const head = "/* Lesstof: Engels voor Russischtaligen. Gemaakt door re-src/bouw.js.\n   Elk item: en = Engelse tekst, ru = Russische betekenis, w = 1 voor een los woord, e = plaatje, say = (optioneel) tekst voor de stem. */\n";
fs.writeFileSync(OUT + "content.js", head + "window.COURSE = " + JSON.stringify(COURSE, null, 1) + ";\nwindow.DIALOGS = " + JSON.stringify(DIALOGS, null, 1) + ";\n");
fs.writeFileSync(OUT + "stories.js", "// Verhaaltjes na elke les (karaoke). s: verteller (E = Erik, M = man, F = vrouw). z: [Engels, Russisch]\nwindow.STORIES = " + JSON.stringify(STORIES, null, 1) + ";\n");
const per = [0, 1, 2].map((l) => units.filter((u) => u.lv === l).length);
console.log(`units ${units.length} (niveaus ${per.join("/")}), items ${seen.size}, dialogen ${Object.keys(DIALOGS).length}, verhaaltjes ${Object.keys(STORIES).length}`);
if (problems.length) { console.log("PROBLEMEN:\n - " + problems.join("\n - ")); process.exitCode = 1; } else console.log("geen problemen");
