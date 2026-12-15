// Maakt www/sw.js: slaat bij de eerste keer openen alle bestanden op, zodat de web-app offline werkt.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { createHash } from "node:crypto";
const W = process.env.WWW || "www";
const files = [];
(function walk(d) { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) walk(p); else { const r = relative(W, p).split("\\").join("/"); if (r !== "sw.js" && r !== "index.html" && !r.endsWith(".txt") && !n.startsWith(".") && !r.startsWith("teller/")) files.push(r); } } })(W);
files.sort();
const h = createHash("sha1"); files.forEach((f) => { h.update(f); if (!f.startsWith("audio/") || f.endsWith(".js")) h.update(readFileSync(join(W, f))); });
const v = h.digest("hex").slice(0, 10);
writeFileSync(join(W, "sw.js"), `// Offline: alles wordt bij de eerste keer opgeslagen.
const C="app-${v}";const F=${JSON.stringify(["./", ...files])};
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Pagina openen (ook via /index.html of het app-icoontje): altijd de opgeslagen startpagina.
// Een doorgestuurd (redirected) antwoord mag nooit naar de browser, dat geeft ERR_FAILED.
const schoon=r=>r&&r.redirected?r.blob().then(b=>new Response(b,{status:r.status,statusText:r.statusText,headers:r.headers})):r;
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  if(e.request.mode==="navigate"){e.respondWith(caches.match("./").then(r=>r?schoon(r):fetch("./").then(schoon)).catch(()=>fetch(e.request)));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r?schoon(r):fetch(e.request)));
});
`);
console.log(files.length, "bestanden in de offline-cache, versie", v);
