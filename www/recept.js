/* Recepten in de verhaaltjes: een klein bewegend plaatje per stap (SVG + CSS, een paar kB)
   en een echte foto van het eindresultaat (Wikimedia Commons, klein gemaakt in de bouwstap).
   Gedeeld door de drie taal-apps. Elke regel van een receptverhaal hoort bij één stap. */
(function () {
  // stap = [actie, emoji('s) die in het plaatje komen]
  const R = {
    // ---- Русский–English (Britse keuken) ----
    "g23:0": { foto: "scones", st: [["intro", "🧁🍓☕"], ["mengen", "🌾🧈"], ["gieten", "🥛"], ["kneden", ""], ["vormen", ""], ["oven", "🧁"], ["eind", "🍓"]] },
    "g23:1": { foto: "shepherd", st: [["intro", "🥧🥔🐑"], ["snijden", "🧅🥕"], ["bakken", "🥩"], ["stoven", "🥫"], ["koken", "🥔"], ["stampen", "🧈"], ["oven", "🥧"], ["eind", "🌧️"]] },
    "g23:2": { foto: "crumble", st: [["intro", "🍎🥧"], ["snijden", "🍎"], ["kruiden", "🍬"], ["mengen", "🌾🧈"], ["vullen", "🥧🍎🌾"], ["oven", "🥧"], ["eind", "🍮"]] },
    "g29:0": { foto: "pancakes", st: [["intro", "🥞🍋"], ["mengen", "🌾🥚🥛"], ["gieten", "🥞"], ["draaien", "🥞"], ["eind", "🍋"]] },
    "v44:0": { foto: "fishchips", st: [["intro", "🐟🍟"], ["snijden", "🥔"], ["mengen", "🌾💧"], ["frituren", "🍟"], ["frituren", "🐟"], ["eind", "🫛"]] },
    "v44:1": { foto: "victoria", st: [["intro", "🍰🍓"], ["mengen", "🧈🍬"], ["mengen", "🥚🌾"], ["oven", "🍰"], ["smeren", "🍓"], ["eind", "🫖"]] },
    "v44:2": { foto: "yorkshire", st: [["intro", "🥩🍮"], ["mengen", "🥚🌾🥛"], ["oven", "🫗"], ["gieten", "🥣"], ["oven", "🍮"], ["eind", "🥫"]] }
  };
  window.RECEPTEN = Object.assign(window.RECEPTEN || {}, R);

  const css = `
.recept{position:sticky;top:0;z-index:5;flex:0 0 auto;margin:0 0 10px;height:132px;min-height:132px;border-radius:18px;overflow:hidden;background:linear-gradient(160deg,#fff7e8,#ffe9c7);box-shadow:inset 0 0 0 2px rgba(0,0,0,.05)}
.recept svg{position:absolute;inset:0;width:100%;height:100%}
.recept .rc-foto{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .6s}
.recept.foto .rc-foto{opacity:1}
.recept .rc-dots{position:absolute;bottom:6px;left:0;right:0;display:flex;justify-content:center;gap:5px;z-index:3}
.recept .rc-dots i{width:7px;height:7px;border-radius:50%;background:rgba(0,0,0,.18)}
.recept .rc-dots i.on{background:#ff7a1a}
.recept .rc-by{position:absolute;right:6px;bottom:4px;font-size:9px;color:#fff;text-shadow:0 1px 2px #000;z-index:3;opacity:.85;max-width:55%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:ltr}
.recept .rc-ing{position:absolute;left:0;right:0;bottom:16px;display:flex;justify-content:center;gap:8px;z-index:2;font-size:26px}
.recept .rc-ing span{animation:rcPop .5s both;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}
@keyframes rcPop{0%{transform:scale(0) translateY(10px)}70%{transform:scale(1.25)}100%{transform:scale(1)}}
@keyframes rcBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes rcSpin{to{transform:rotate(360deg)}}
@keyframes rcChop{0%,100%{transform:translateY(-14px) rotate(-8deg)}45%{transform:translateY(8px) rotate(0)}}
@keyframes rcBubble{0%{transform:translateY(0) scale(.6);opacity:0}20%{opacity:1}100%{transform:translateY(-34px) scale(1.1);opacity:0}}
@keyframes rcSteam{0%{transform:translateY(0);opacity:0}30%{opacity:.8}100%{transform:translateY(-30px);opacity:0}}
@keyframes rcFlip{0%,30%{transform:translateY(0) rotateX(0)}55%{transform:translateY(-38px) rotateX(180deg)}80%,100%{transform:translateY(0) rotateX(360deg)}}
@keyframes rcSquish{0%,100%{transform:scale(1.15,.85)}50%{transform:scale(.88,1.12)}}
@keyframes rcGrow{0%{transform:scale(.65)}100%{transform:scale(1.12)}}
@keyframes rcGlow{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes rcFall{0%{transform:translateY(-30px);opacity:0}15%{opacity:1}100%{transform:translateY(40px);opacity:0}}
@keyframes rcPour{0%,15%{transform:rotate(0)}40%,75%{transform:rotate(-55deg)}100%{transform:rotate(0)}}
@keyframes rcStream{0%,35%{opacity:0}45%,70%{opacity:1}80%,100%{opacity:0}}
@keyframes rcStir{0%{transform:translate(-10px,0) rotate(-12deg)}25%{transform:translate(0,4px) rotate(0)}50%{transform:translate(10px,0) rotate(12deg)}75%{transform:translate(0,-4px) rotate(0)}100%{transform:translate(-10px,0) rotate(-12deg)}}
@keyframes rcMash{0%,100%{transform:translateY(-16px)}50%{transform:translateY(6px)}}
@keyframes rcDash{to{stroke-dashoffset:0}}
@keyframes rcRoll{0%{transform:translateX(-50px) rotate(0)}100%{transform:translateX(50px) rotate(360deg)}}
@keyframes rcTwinkle{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1)}}
@keyframes rcShake{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(14deg)}}
.recept svg *{transform-box:fill-box;transform-origin:center}
.lesson.fit2 .recept{height:108px;min-height:108px}
.ufoto{position:relative;margin:0 0 12px;border-radius:18px;overflow:hidden;height:170px;background:#eee}
.ufoto img{width:100%;height:100%;object-fit:cover;display:block}
.ufoto small{position:absolute;right:8px;bottom:5px;font-size:9px;color:#fff;text-shadow:0 1px 2px #000;direction:ltr;max-width:70%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
`;
  let styled = false;
  function style() { if (styled) return; styled = true; const s = document.createElement("style"); s.textContent = css; document.head.appendChild(s); }

  const T = (x, y, e, size, extra) => `<text x="${x}" y="${y}" font-size="${size || 26}" text-anchor="middle" dominant-baseline="central" ${extra || ""}>${e}</text>`;
  const emo = (e) => (e || "").match(/\p{Extended_Pictographic}(?:\u200d\p{Extended_Pictographic}|\ufe0f)*/gu) || [];
  const bubbles = (cx, y, n, col) => Array.from({ length: n }, (_, k) => `<circle cx="${cx - 40 + (k * 80) / (n - 1 || 1)}" cy="${y}" r="${3 + (k % 3)}" fill="${col || "#fff"}" style="animation:rcBubble ${1 + (k % 3) * 0.35}s ${k * 0.22}s infinite"/>`).join("");
  const steam = (cx, y) => [0, 1, 2].map((k) => `<path d="M${cx - 22 + k * 22} ${y} q-7 -9 0 -18 q7 -9 0 -18" stroke="#b9b9b9" stroke-width="4" fill="none" stroke-linecap="round" style="animation:rcSteam 2s ${k * 0.5}s infinite"/>`).join("");
  const pot = (cx, cy, fill) => `<path d="M${cx - 48} ${cy - 18} h96 v30 a20 20 0 0 1 -20 20 h-56 a20 20 0 0 1 -20 -20z" fill="#5b6770"/><rect x="${cx - 54}" y="${cy - 24}" width="108" height="9" rx="4" fill="#3e4850"/><ellipse cx="${cx}" cy="${cy - 18}" rx="44" ry="6" fill="${fill || "#e9c46a"}"/>`;
  const pan = (cx, cy, oil) => `<rect x="${cx + 52}" y="${cy - 4}" width="58" height="9" rx="4" fill="#3e4850"/><ellipse cx="${cx}" cy="${cy}" rx="58" ry="14" fill="#2f3a40"/><ellipse cx="${cx}" cy="${cy - 3}" rx="50" ry="9" fill="${oil || "#f4c542"}"/>`;
  const bowl = (cx, cy, fill) => `<ellipse cx="${cx}" cy="${cy - 16}" rx="52" ry="10" fill="${fill || "#f1e3c8"}"/><path d="M${cx - 52} ${cy - 16} a52 40 0 0 0 104 0z" fill="#4f8fc0"/>`;

  function scene(a, e) {
    const E = emo(e), e0 = E[0] || "🥣";
    const many = (y, size) => E.map((x, k) => T(100 + (k - (E.length - 1) / 2) * 34, y, x, size || 24, `style="animation:rcBob 1.4s ${k * 0.2}s infinite"`)).join("");
    switch (a) {
      case "weken": return bowl(100, 100, "#9fd3f2") + many(80, 22) + bubbles(100, 82, 5) + T(165, 28, "🌙", 26, `style="animation:rcBob 3s infinite"`);
      case "niet": return pot(100, 90, "#9fd3f2") + T(100, 112, e0, 22) + `<g style="animation:rcPop .5s both"><circle cx="100" cy="60" r="34" fill="none" stroke="#e53935" stroke-width="8"/><line x1="76" y1="84" x2="124" y2="36" stroke="#e53935" stroke-width="8"/></g>`;
      case "malen": return `<rect x="70" y="92" width="60" height="22" rx="6" fill="#455a64"/><path d="M74 92 l6 -62 h40 l6 62z" fill="#cfe8f5" opacity=".9"/><g style="animation:rcSpin .5s linear infinite;transform-origin:100px 80px"><rect x="78" y="78" width="44" height="5" rx="2" fill="#90a4ae"/></g>` + E.map((x, k) => T(88 + k * 12, 62 + (k % 2) * 10, x, 16, `style="animation:rcSpin 1s ${k * 0.2}s linear infinite"`)).join("");
      case "mengen": return bowl(100, 104) + many(84, 20) + `<g style="animation:rcStir 1.2s linear infinite"><line x1="112" y1="20" x2="100" y2="82" stroke="#8d6e63" stroke-width="5" stroke-linecap="round"/><ellipse cx="100" cy="84" rx="7" ry="10" fill="none" stroke="#9e9e9e" stroke-width="3"/></g>`;
      case "roeren": return pot(100, 92, "#fff4dc") + bubbles(100, 72, 4, "#ffe0b2") + `<g style="animation:rcStir 1.4s linear infinite"><line x1="122" y1="14" x2="104" y2="76" stroke="#a1887f" stroke-width="6" stroke-linecap="round"/><ellipse cx="103" cy="78" rx="8" ry="5" fill="#a1887f"/></g>` + steam(100, 52);
      case "kruiden": return bowl(100, 108) + `<g style="animation:rcShake .6s infinite;transform-origin:100px 30px">${T(100, 26, E[0] || "🧂", 30)}</g>` + [0, 1, 2, 3, 4, 5].map((k) => `<circle cx="${88 + k * 5}" cy="50" r="2.5" fill="${["#c0392b", "#6d4c41", "#f9a825"][k % 3]}" style="animation:rcFall 1.1s ${k * 0.18}s infinite"/>`).join("") + E.slice(1).map((x, k) => T(40 + k * 120, 70, x, 22)).join("");
      case "frituren": return pan(90, 96) + bubbles(90, 92, 6, "#fff8e1") + [0, 1, 2].map((k) => T(62 + k * 28, 86, e0, 22, `style="animation:rcBob .8s ${k * 0.25}s infinite"`)).join("") + T(170, 30, "♨️", 22, `style="animation:rcBob 1.2s infinite"`);
      case "bakken": return pan(90, 100, "#ffe08a") + `<g style="animation:rcFlip 2.2s infinite">${T(90, 86, e0, 30)}</g>` + steam(90, 70);
      case "draaien": return pan(90, 100, "#ffe08a") + [0, 1, 2, 3, 4].map((k) => `<circle cx="${58 + k * 16}" cy="94" r="6" fill="#e9b872" style="animation:rcFlip 1.6s ${k * 0.15}s infinite"/>`).join("") + T(150, 40, e0, 26, `style="animation:rcShake .8s infinite"`);
      case "stoven": return pan(90, 100, "#d84315") + many(90, 20) + bubbles(90, 96, 5, "#ff8a65") + steam(90, 68);
      case "eieren": return pan(90, 100, "#d84315") + [0, 1, 2].map((k) => `<g style="animation:rcPop .5s ${k * 0.5}s both"><ellipse cx="${62 + k * 28}" cy="94" rx="12" ry="7" fill="#fff"/><circle cx="${62 + k * 28}" cy="93" r="4.5" fill="#fbc02d"/></g>`).join("") + T(150, 34, "🥚", 26, `style="animation:rcBob 1s infinite"`);
      case "koken": return pot(100, 92, "#bfe6ff") + many(76, 18) + bubbles(100, 74, 5) + steam(100, 52);
      case "snijden": return `<rect x="34" y="96" width="132" height="14" rx="5" fill="#c69c6d"/>` + E.map((x, k) => T(74 + k * 34, 84, x, 22)).join("") + `<g style="animation:rcChop .55s infinite">${T(122, 52, "🔪", 34)}</g>` + [0, 1, 2].map((k) => `<rect x="${40 + k * 10}" y="88" width="7" height="7" rx="2" fill="#a5d6a7" style="animation:rcBob .55s ${k * 0.1}s infinite"/>`).join("");
      case "stampen": return pot(100, 96, "#ffe7a3") + `<g style="animation:rcMash .6s infinite"><line x1="100" y1="10" x2="100" y2="66" stroke="#8d6e63" stroke-width="7" stroke-linecap="round"/><rect x="82" y="64" width="36" height="8" rx="3" fill="#9e9e9e"/></g>` + T(160, 40, e0, 22, `style="animation:rcBob 1s infinite"`);
      case "gieten": return `<g style="animation:rcPour 2.4s infinite;transform-origin:72px 60px">${T(62, 44, "🫗", 34)}</g><rect x="98" y="54" width="6" height="40" fill="#bfe6ff" style="animation:rcStream 2.4s infinite"/>` + bowl(110, 110) + T(160, 34, e0, 22);
      case "kneden": return `<rect x="30" y="98" width="140" height="12" rx="5" fill="#c69c6d"/><g style="animation:rcSquish .9s infinite;transform-origin:100px 96px"><ellipse cx="100" cy="80" rx="40" ry="20" fill="#f3d9a4"/></g>` + [0, 1, 2, 3].map((k) => `<circle cx="${60 + k * 26}" cy="60" r="2" fill="#fff" style="animation:rcFall 1.4s ${k * 0.3}s infinite"/>`).join("") + T(150, 40, "✊", 24, `style="animation:rcMash .9s infinite"`);
      case "rijzen": return bowl(100, 108, "#f3d9a4") + `<g style="animation:rcGrow 3s ease-in-out infinite alternate;transform-origin:100px 92px"><ellipse cx="100" cy="82" rx="42" ry="22" fill="#f3d9a4"/></g>` + T(160, 30, "⏰", 22, `style="animation:rcShake .5s infinite"`);
      case "vlechten": return [0, 1, 2].map((k) => `<path d="M30 ${56 + k * 14} C60 ${40 + k * 14} 80 ${80 + k * 6} 110 ${60 + k * 8} S160 ${50 + k * 14} 175 ${62 + k * 10}" fill="none" stroke="${["#e0a94f", "#f0c27b", "#d4913b"][k]}" stroke-width="13" stroke-linecap="round" stroke-dasharray="230" stroke-dashoffset="230" style="animation:rcDash 2.4s ${k * 0.5}s ease-in-out infinite alternate"/>`).join("");
      case "vormen": return `<rect x="30" y="98" width="140" height="12" rx="5" fill="#c69c6d"/><g style="animation:rcRoll 2s ease-in-out infinite alternate"><circle cx="100" cy="82" r="15" fill="#f3d9a4"/></g>` + (e0 !== "🥣" ? T(160, 36, e0, 22) : "");
      case "oven": return `<rect x="45" y="18" width="110" height="94" rx="10" fill="#607d8b"/><rect x="56" y="40" width="88" height="56" rx="6" fill="#ffb74d" style="animation:rcGlow 1.6s infinite"/>` + T(100, 70, e0 === "🥣" ? "🍞" : e0, 28) + `<circle cx="70" cy="29" r="4" fill="#cfd8dc"/><circle cx="84" cy="29" r="4" fill="#cfd8dc"/>` + T(132, 29, "🌡️", 14);
      case "koelen": return `<rect x="62" y="10" width="76" height="104" rx="10" fill="#e3f2fd" stroke="#90caf9" stroke-width="3"/><line x1="62" y1="46" x2="138" y2="46" stroke="#90caf9" stroke-width="3"/>` + T(100, 82, e0, 28) + [0, 1, 2].map((k) => T(40 + k * 60 + (k === 1 ? 70 : 0), 30 + k * 20, "❄️", 14, `style="animation:rcTwinkle 2s ${k * 0.6}s infinite"`)).join("");
      case "smeren": return `<ellipse cx="100" cy="92" rx="52" ry="16" fill="#d9a55b"/><ellipse cx="100" cy="88" rx="44" ry="11" fill="#8d4e0e" opacity=".75" style="animation:rcGlow 1.5s infinite"/>` + `<g style="animation:rcStir 1.2s linear infinite">${T(110, 52, "🥄", 26)}</g>` + T(165, 30, e0, 22);
      case "thee": return T(100, 82, "🍵", 50) + `<g style="animation:rcBob 2s infinite">${T(100, 46, e0, 34)}</g>` + steam(100, 40);
      case "vullen": return T(100, 80, e0, 56, `style="animation:rcBob 1.4s infinite"`) + (E.length > 1 ? E.slice(1) : ["🍆", "🥚", "🥗"]).map((x, k) => T(40 + k * 60, 26, x, 18, `style="animation:rcFall 1.8s ${k * 0.5}s infinite"`)).join("");
      default: return T(100, 66, e0, 56, `style="animation:rcBob 1.6s infinite"`);
    }
  }
  const sparkle = () => [0, 1, 2, 3].map((k) => T([30, 170, 46, 154][k], [26, 30, 100, 96][k], "✨", 18, `style="animation:rcTwinkle 1.6s ${k * 0.4}s infinite"`)).join("");

  let el = null, rec = null, cur = -1;
  function html(sid) {
    rec = R[sid] || null; cur = -1;
    if (!rec) return "";
    style();
    return `<div class="recept" id="recept"></div>`;
  }
  function start(root) {
    el = rec ? root.querySelector("#recept") : null;
    if (el) zin(0);
  }
  function zin(i) {
    if (!el || !rec || i === cur) return;
    cur = i;
    const n = rec.st.length, s = rec.st[Math.min(i, n - 1)], fotos = window.FOTOS || {}, f = fotos[rec.foto];
    const [a, e] = s, isEnd = i >= n - 1 || a === "eind", isIntro = a === "intro";
    const dots = `<div class="rc-dots">${rec.st.map((_, k) => `<i class="${k === Math.min(i, n - 1) ? "on" : ""}"></i>`).join("")}</div>`;
    if ((isEnd || isIntro) && f) {
      el.classList.add("foto");
      const ing = isIntro ? `<div class="rc-ing">${emo(e).map((x, k) => `<span style="animation-delay:${0.3 + k * 0.35}s">${x}</span>`).join("")}</div>` : `<svg viewBox="0 0 200 134" preserveAspectRatio="xMidYMid slice">${sparkle()}</svg>`;
      el.innerHTML = `<img class="rc-foto" src="audio/${f.f}" alt="" onload="this.parentNode.classList.add('foto')">${ing}<div class="rc-by">📷 ${String(f.by || "").replace(/[<>&]/g, "")}${f.lic ? " · " + String(f.lic).replace(/[<>&]/g, "") : ""}</div>${dots}`;
      return;
    }
    el.classList.remove("foto");
    const body = isEnd ? T(100, 64, emo(e)[0] || "🍽️", 60) + sparkle() : isIntro ? emo(e).map((x, k) => T(100 + (k - (emo(e).length - 1) / 2) * 40, 62, x, 34, `style="animation:rcPop .5s ${k * 0.35}s both"`)).join("") : scene(a, e);
    el.innerHTML = `<svg viewBox="0 0 200 134" preserveAspectRatio="xMidYMid meet">${body}</svg>${dots}`;
  }
  function fotoHTML(key) {
    const f = (window.FOTOS || {})[key];
    if (!f) return "";
    style();
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    return `<div class="ufoto"><img src="audio/${f.f}" alt="" loading="lazy" onerror="this.parentNode.remove()"><small>📷 ${esc(f.by)} · ${esc(f.lic)}</small></div>`;
  }
  window.Recept = { html, start, zin, fotoHTML, heeft: (sid) => !!R[sid] };
})();
