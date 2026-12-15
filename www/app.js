/* Русский–English Erik — Engels leren voor Russischtaligen. Offline, geen server. */
(function () {
  "use strict";
  // Zelfde regel als in index.html (voor wie nog een oude, opgeslagen index.html heeft): alleen iPhone/iPad gebruiken
  // viewport-fit=cover. Op Android komt de Verder-knop anders achter de navigatiebalk te zitten.
  (function () {
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const m = document.querySelector('meta[name="viewport"]'); if (!m) return;
    const c = m.getAttribute("content") || "", heeft = /viewport-fit\s*=\s*cover/.test(c);
    if (ios && !heeft) m.setAttribute("content", c + ", viewport-fit=cover");
    else if (!ios && heeft) m.setAttribute("content", c.replace(/,?\s*viewport-fit\s*=\s*cover/, ""));
  })();
  const UNITS = window.COURSE.units;
  const DIALOGS = window.DIALOGS || {};
  const AUDIO = window.AUDIO_MAP || {};
  const CHUNK = 5;
  const STORE = "ru-en-v1";
  const $app = document.getElementById("app");

  /* ---------------- helpers ---------------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const today = () => ymd(new Date());
  const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return ymd(d); };
  // Engels vergelijken: hoofdletters, leestekens en spaties tellen niet mee; samentrekkingen (I'm = I am) ook niet.
  const SAMEN = { "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "he's": "he is", "she's": "she is", "it's": "it is", "that's": "that is",
    "what's": "what is", "where's": "where is", "there's": "there is", "here's": "here is", "let's": "let us", "i've": "i have", "you've": "you have", "we've": "we have",
    "i'll": "i will", "you'll": "you will", "we'll": "we will", "it'll": "it will", "i'd": "i would", "you'd": "you would", "don't": "do not", "doesn't": "does not",
    "didn't": "did not", "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not", "can't": "cannot", "couldn't": "could not",
    "won't": "will not", "wouldn't": "would not", "shouldn't": "should not", "haven't": "have not", "hasn't": "has not", "mustn't": "must not" };
  function normEn(s) {
    s = String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[\u00a0\u202f]/g, " ")
      .replace(/[?!.,:;"«»()…]/g, " ").replace(/-/g, " ").replace(/\s+/g, " ").trim();
    return s.split(" ").map((w) => SAMEN[w] || w).join(" ").replace(/\bcan not\b/g, "cannot");
  }
  const noAcc = (s) => normEn(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
    return prev[n];
  }
  const words = (s) => s.replace(/\s*[?!:;]/g, "").replace(/[.,]/g, "").split(/\s+/).filter(Boolean);
  const isLetter = (it) => !!it.L;
  const isWord = (it) => !!it.w || !!it.L;
  function shade(hex, f) { // f<0 donkerder, f>0 lichter
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = f < 0 ? 0 : 255, p = Math.abs(f);
    r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function setColor(c) { const r = document.documentElement.style; r.setProperty("--c", c); r.setProperty("--c-d", shade(c, -0.25)); r.setProperty("--c-l", shade(c, 0.86)); }

  /* ---------------- items ---------------- */
  const ALL = [];
  UNITS.forEach((u, ui) => u.items.forEach((it, ii) => { it.key = u.id + ":" + ii; it.unit = u; ALL.push(it); }));
  const byKey = {}; ALL.forEach((it) => (byKey[it.key] = it));
  Object.keys(DIALOGS).forEach((uid) => DIALOGS[uid].lines.forEach((l, i) => { l.akey = l.s + "|" + (l.say || l.en); l.key = uid + ":d" + i; }));
  const MY_LINES = Object.values(DIALOGS).flatMap((d) => d.lines.filter((l) => l.s === "Y"));
  function lessonsOf(u) {
    const out = [];
    for (let i = 0; i < u.items.length; i += CHUNK) out.push(u.items.slice(i, i + CHUNK));
    if (out.length > 1 && out[out.length - 1].length < 3) { const last = out.pop(); out[out.length - 1] = out[out.length - 1].concat(last); }
    return out;
  }

  /* ---------------- state ---------------- */
  const DEF = { xp: 0, streak: 0, lastDay: "", dayXp: {}, lessons: {}, items: {}, goal: 20,
    settings: { slow: false, autoplay: true, speak: true, sfx: true, unlockAll: false } };
  let S;
  try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(STORE) || "{}")); S.settings = Object.assign({}, DEF.settings, S.settings || {}); }
  catch (e) { S = JSON.parse(JSON.stringify(DEF)); }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) {} };
  if (typeof S.level !== "number") S.level = 0;
  const curStreak = () => (S.lastDay === today() || S.lastDay === yesterday() ? S.streak : 0);
  const todayXp = () => S.dayXp[today()] || 0;
  const lessonDone = (u, i) => !!(S.lessons[u.id + ":" + i] && S.lessons[u.id + ":" + i].done);
  function unitProgress(u) { let n = lessonsOf(u).length + 1, d = 0; for (let i = 0; i < n; i++) if (lessonDone(u, i)) d++; if (DIALOGS[u.id]) { n++; if (lessonDone(u, "d")) d++; } return { d, n }; }
  function unitCoreDone(u) { const n = lessonsOf(u).length; for (let i = 0; i < n; i++) if (!lessonDone(u, i)) return false; return true; }
  const unitOpen = () => true; // alles vrij te kiezen
  const INTERVALS = [0, 1, 2, 4, 8, 16].map((d) => d * 86400000);
  function markItem(it, ok) {
    if (!it || !it.unit) return;
    const r = S.items[it.key] || { s: 0, due: 0, wrong: 0 };
    if (ok) { r.s = Math.min(5, r.s + 1); r.due = Date.now() + INTERVALS[r.s]; } else { r.s = Math.max(0, r.s - 1); r.wrong++; r.due = Date.now(); }
    S.items[it.key] = r;
  }

  /* ---------------- text rendering ---------------- */
  function T(it) { return `<span class="en">${esc(it.en)}</span>`; } // Engels

  /* ---------------- audio ---------------- */
  const player = new Audio(); player.preload = "auto";
  function audioSrc(it, slow) {
    const k = it.akey || it.say || it.en;
    const f = (slow && AUDIO["~" + k]) || AUDIO[k]; return f ? "audio/" + f : null;
  }
  function play(it, slow) {
    // 🐢 = een aparte, echt langzaam ingesproken opname (geen versneld/vertraagd geluid)
    const own = slow && AUDIO["~" + (it.akey || it.say || it.en)];
    const src = audioSrc(it, slow); if (!src) return Promise.resolve();
    try { player.pause(); if (typeof SFX !== "undefined" && SFX.done) SFX.done.pause(); } catch (e) {}
    player.src = src;
    const rate = own ? 1 : slow ? 0.6 : S.settings.slow ? 0.85 : 1;
    player.playbackRate = rate; player.defaultPlaybackRate = rate;
    if ("preservesPitch" in player) player.preservesPitch = true;
    return player.play().catch(() => {});
  }
  const SFX = { ok: new Audio("sfx/ok.mp3"), bad: new Audio("sfx/bad.mp3"), done: new Audio("sfx/done.mp3") };
  // Les klaar: afwisselend God Save the King (U.S. Navy Band), Rule, Britannia! (U.S. Army Strings) en Land of Hope and Glory (U.S. Army Band)
  const LIEDJES = ["sfx/done.mp3", "sfx/done2.mp3", "sfx/done3.mp3"]; let liedNr = Math.floor(Math.random() * LIEDJES.length);
  function sfx(k) { if (!S.settings.sfx) return; try { if (k === "done") { liedNr = (liedNr + 1) % LIEDJES.length; SFX.done.src = LIEDJES[liedNr]; } SFX[k].currentTime = 0; SFX[k].play().catch(() => {}); } catch (e) {} }
  // Alle vertraagde geluiden bijhouden, zodat het woord van de vorige oefening nooit in het nieuwe scherm kan klinken.
  let audioGen = 0; const audioTimers = new Set();
  function later(fn, ms) { const g = audioGen; const t = setTimeout(() => { audioTimers.delete(t); if (g === audioGen) fn(); }, ms); audioTimers.add(t); return t; }
  function stopAudio() {
    audioGen++;
    audioTimers.forEach(clearTimeout); audioTimers.clear();
    try { player.pause(); } catch (e) {}
    try { [SFX.ok, SFX.bad, SFX.done].forEach((a) => a.pause()); } catch (e) {}
  }
  function auto(it) { if (S.settings.autoplay) later(() => play(it), 250); }

  /* ---------------- UI bits ---------------- */
  function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2300); }
  function confirmBox(text, yes, no, onYes) {
    const m = document.createElement("div"); m.className = "modal";
    m.innerHTML = `<div class="box"><p>${text}</p><button class="btn red" data-y>${yes}</button><button class="btn ghost" data-n>${no}</button></div>`;
    m.querySelector("[data-y]").onclick = () => { m.remove(); onYes(); };
    m.querySelector("[data-n]").onclick = () => m.remove();
    document.body.appendChild(m);
  }
  function topbar(title, sub, back) {
    return `<div class="topbar">
      ${back ? `<button class="iconbtn" onclick="history.back()" aria-label="Назад">←</button>` : ""}
      <div class="brand">${title}<small>${sub || ""}</small></div>
      <div class="stat">🔥 ${curStreak()}</div><div class="stat">⭐ ${S.xp}</div>
      ${back ? "" : `<button class="iconbtn" onclick="location.hash='#/settings'" aria-label="Настройки">⚙️</button>`}
    </div>`;
  }
  // Voornaam: alleen op deze telefoon bewaard (niet verstuurd), voor een persoonlijke begroeting.
  const naam = () => { try { return (localStorage.getItem("naam") || "").trim(); } catch (e) { return ""; } };
  function greet() {
    const h = new Date().getHours(), n = naam(), x = n ? ", " + esc(n) : "";
    if (h >= 18 || h < 5) return { en: "Good evening" + x + "!", ru: "Добрый вечер!" };
    return h < 12 ? { en: "Good morning" + x + "!", ru: "Доброе утро!" } : { en: "Good afternoon" + x + "!", ru: "Добрый день!" };
  }
  /* ---------------- niveaus: Beginneling, Gevorderd, Vergevorderd ---------------- */
  const NIVEAUS = [{ n: "Начальный", e: "🌱", d: "Начинаете с самого начала." }, { n: "Средний", e: "🌿", d: "Основы вы уже знаете." }, { n: "Продвинутый", e: "🌳", d: "Вы уже можете поддержать разговор." }];
  function niveauTabs() {
    return `<div class="niveaus">${NIVEAUS.map((l, i) => `<button class="niv ${i === S.level ? "on" : ""}" onclick="window.__niveau(${i})">${`<span class="e">${l.e}</span><b>${l.n}</b>`}</button>`).join("")}</div>`;
  }
  window.__niveau = (i) => {
    if (!UNITS.some((u) => (u.lv || 0) === i)) return toast("Этот уровень скоро появится.");
    S.level = i; save(); renderHome(); window.scrollTo(0, 0);
  };
  function vraagNiveau(force) {
    try { if (!force && localStorage.getItem("niveau-gevraagd")) return; if (!localStorage.getItem("naam-gevraagd")) return; } catch (e) { return; }
    if (document.getElementById("naambox") || document.getElementById("niveaubox")) return;
    const m = document.createElement("div"); m.className = "modal"; m.id = "niveaubox";
    m.innerHTML = `<div class="box"><p style="font-size:22px;font-weight:900;margin-bottom:4px">Какой у вас уровень?</p><p>Уровень можно сменить в любой момент. Все уроки открыты: если что-то уже знаете, просто пропустите.</p>
      <div class="nivkeuze">${NIVEAUS.map((l, i) => `<button class="nivk ${i === S.level ? "on" : ""}" data-i="${i}"><span class="e">${l.e}</span><span><b>${l.n}</b>${l.ru ? `<small class="ru">${l.ru}</small>` : ""}<small>${l.d}</small></span></button>`).join("")}</div></div>`;
    document.body.appendChild(m);
    m.querySelectorAll(".nivk").forEach((b) => (b.onclick = () => {
      const i = +b.dataset.i; try { localStorage.setItem("niveau-gevraagd", "1"); } catch (e) {}
      m.remove(); if (UNITS.some((u) => (u.lv || 0) === i)) { S.level = i; save(); } else toast("Этот уровень скоро появится.");
      if (!location.hash || location.hash === "#/") renderHome();
    }));
  }

  function vraagNaam(force) {
    try { if (!force && localStorage.getItem("naam-gevraagd")) return; } catch (e) { return; }
    if (document.getElementById("naambox")) return;
    const m = document.createElement("div"); m.className = "modal"; m.id = "naambox";
    m.innerHTML = `<div class="box"><p style="font-size:22px;font-weight:900;margin-bottom:4px">👋 Hello! Добро пожаловать!</p>
      <p>Как вас зовут? Тогда приложение будет приветствовать вас по имени.</p>
      <input id="naamin" class="naamin" maxlength="30" autocomplete="given-name" placeholder="Ваше имя" value="${esc(naam())}">
      <p class="muted" style="font-size:13px;margin-top:8px">🔒 Ваше имя хранится только на этом телефоне.</p>
      <button class="btn" id="naamok">Дальше</button><p style="text-align:center;margin:10px 0 0"><a href="#" id="naamnee" class="muted">Не хочу говорить</a></p></div>`;
    document.body.appendChild(m);
    const inp = m.querySelector("#naamin");
    const klaar = (v) => { try { localStorage.setItem("naam", v); localStorage.setItem("naam-gevraagd", "1"); } catch (e) {} m.remove(); if (!location.hash || location.hash === "#/") renderHome(); setTimeout(vraagNiveau, 300); };
    m.querySelector("#naamok").onclick = () => klaar(inp.value.replace(/[<>"]/g, "").trim().slice(0, 30));
    inp.onkeydown = (e) => { if (e.key === "Enter") m.querySelector("#naamok").click(); };
    m.querySelector("#naamnee").onclick = (e) => { e.preventDefault(); klaar(naam()); };
    setTimeout(() => inp.focus(), 200);
  }

  /* ---------------- "Wist je dat?" — elke keer een ander weetje ---------------- */
  const ALLE_WEETJES = (window.WEETJES || []).map(([e, t]) => ({ e, t }));
  function volgendWeetje() {
    if (!ALLE_WEETJES.length) return null;
    let st; try { st = JSON.parse(localStorage.getItem("weetjes") || "null"); } catch (e) { st = null; }
    if (!st || !Array.isArray(st.o) || st.o.length !== ALLE_WEETJES.length || st.i >= st.o.length) {
      st = { o: shuffle(ALLE_WEETJES.map((_, i) => i)), i: 0 };   // nieuwe ronde in willekeurige volgorde
    }
    const w = ALLE_WEETJES[st.o[st.i]]; st.i++;
    try { localStorage.setItem("weetjes", JSON.stringify(st)); } catch (e) {}
    return w;
  }
  function weetjeHTML(w) {
    if (!w) return "";
    return `<div class="fact"><b>💡 А вы знали?</b><p><span class="fact-em">${w.e}</span> ${esc(w.t)}</p>
      <button class="fact-next" onclick="this.closest('.fact').outerHTML=window.__weetje()">Ещё один факт ›</button></div>`;
  }
  window.__weetje = () => weetjeHTML(volgendWeetje());

  /* ---------------- screens ---------------- */
  function renderHome() {
    setColor("#1f4fbf");
    const tx = todayXp(), p = Math.min(100, Math.round((tx / S.goal) * 100)), g = greet();
    const fact = volgendWeetje();
    setTimeout(() => { vraagNaam(); vraagNiveau(); }, 600);
    const due = reviewPool().length;
    let html = topbar("English", "Русский–английский Erik") + `<div class="home">
      <div class="hero"><span class="deco" style="right:8px;top:4px">💂</span><span class="deco" style="right:74px;bottom:-14px">☕</span>
        <b><span class="en">${g.en}</span></b><div style="font-weight:700;opacity:.95">${g.ru}</div>
        <p>Каждый день понемногу — и скоро вы заговорите по-английски!</p></div>
      <div class="goal"><div class="ring" style="--p:${p}"><span>${p >= 100 ? "✓" : p + "%"}</span></div>
        <div><b>Цель на день: ${S.goal} XP</b><small>${tx >= S.goal ? "Well done! Цель на сегодня выполнена. 🎉" : `Сегодня ${tx} XP. Каждый урок — 10 XP.`}</small></div></div>
      ${due >= 4 ? `<button class="btn gold btn-review" onclick="location.hash='#/review'">🔁 Повторить (${Math.min(due, 12)} слов)</button>` : ""}
      ${weetjeHTML(fact)}
      ${window.Extra ? Extra.homeHTML() : ""}
      ${niveauTabs()}
      <div class="path">`;
    let nr = 0;
    UNITS.forEach((u, ui) => {
      if ((u.lv || 0) !== S.level) return; nr++;
      const open = unitOpen(ui), pr = unitProgress(u), done = pr.d === pr.n;
      html += `<div class="unitnode">
        <button class="bubble ${open ? "" : "locked"}" style="--u:${u.color};--ud:${shade(u.color, -0.3)};--p:${Math.round((pr.d / pr.n) * 100)}" data-unit="${ui}">
          ${open && !done && pr.d ? `<span class="prog"></span>` : ""}${done ? `<span class="crown">👑</span>` : ""}${open ? u.icon : "🔒"}</button>
        <div class="t">${nr}. ${esc(u.ru)}</div><div class="s">${esc(u.sub || "")}</div></div>`;
    });
    html += `</div></div>`;
    $app.innerHTML = html;
    $app.querySelectorAll("[data-unit]").forEach((b) => (b.onclick = () => {
      const ui = +b.dataset.unit;
      if (!unitOpen(ui)) return toast("Сначала пройдите уроки предыдущего раздела.");
      location.hash = "#/unit/" + ui;
    }));
  }

  function renderUnit(ui) {
    const u = UNITS[ui]; if (!u) return (location.hash = "#/");
    setColor(u.color);
    const ls = lessonsOf(u);
    let html = topbar(esc(u.ru), esc(u.sub || ""), true) + `<div class="page">
      <div class="head-card"><span class="deco">${u.icon}</span><div class="big">${u.icon}</div><h2>${esc(u.ru)}</h2><div style="font-weight:700;opacity:.9">${esc(u.sub || "")}</div></div>
      ${window.Recept ? Recept.fotoHTML(u.id) : ""}
      ${u.culture ? `<div class="fact"><b>💡 А вы знали?</b><p>${esc(u.culture)}</p>
        <button class="fact-next" onclick="this.closest('.fact').outerHTML=window.__weetje()">Ещё один факт ›</button></div>` : weetjeHTML(volgendWeetje())}
      <div class="list">
      <button class="row" onclick="location.hash='#/tip/${ui}'"><span class="ic">💡</span><span class="tx"><b>Объяснение</b><small>Грамматика, произношение и культура</small></span></button>`;
    ls.forEach((chunk, i) => {
      const done = lessonDone(u, i), open = true;
      html += `<button class="row" data-l="${i}" ${open ? "" : "disabled"}>
        <span class="ic ${done ? "done" : open ? "" : "lock"}">${done ? "⭐" : open ? "▶️" : "🔒"}</span>
        <span class="tx"><b>Урок ${i + 1}</b><small>${chunk.map((x) => esc(x.en.replace(/[\s\u00a0]*[.?!]$/, ""))).slice(0, 3).join(" · ")} …</small></span></button>`;
    });
    const fi = ls.length, fOpen = true;
    if (DIALOGS[u.id]) { const dd = lessonDone(u, "d");
      html += `<button class="row" data-l="d" ${fOpen ? "" : "disabled"}><span class="ic ${dd ? "done" : fOpen ? "" : "lock"}">${dd ? "⭐" : fOpen ? "💬" : "🔒"}</span>
        <span class="tx"><b>Диалог: ${esc(DIALOGS[u.id].ru)}</b><small>Послушайте и ответьте сами</small></span></button>`; }
    const fDone = lessonDone(u, fi);
    html += `<button class="row" data-l="${fi}" ${fOpen ? "" : "disabled"}><span class="ic ${fDone ? "done" : fOpen ? "" : "lock"}">${fDone ? "🏆" : fOpen ? "🎯" : "🔒"}</span>
        <span class="tx"><b>Итоговый тест</b><small>Всё из этого раздела вперемешку</small></span></button>
      ${window.Extra ? Extra.rolRow(ui) : ""}
      <button class="row" onclick="location.hash='#/words/${ui}'"><span class="ic">📖</span><span class="tx"><b>Словарик</b><small>Прослушать всё ещё раз</small></span></button>
      </div></div>`;
    $app.innerHTML = html;
    $app.querySelectorAll("[data-l]").forEach((b) => (b.onclick = () => { if (!b.disabled) location.hash = b.dataset.l === "d" ? `#/dialog/${ui}` : `#/lesson/${ui}/${b.dataset.l}`; }));
  }

  function renderTip(ui) {
    const u = UNITS[ui]; if (!u) return (location.hash = "#/");
    setColor(u.color);
    $app.innerHTML = topbar("Объяснение", esc(u.ru), true) + `<div class="page"><div class="tip"><h3>${u.icon} ${esc(u.ru)}</h3>${u.tip}</div>
      <button class="btn unit" onclick="history.back()">Понятно!</button></div>`;
  }

  function renderWords(ui) {
    const u = UNITS[ui]; if (!u) return (location.hash = "#/");
    setColor(u.color);
    let html = topbar("Словарик", esc(u.ru), true) + `<div class="page"><div class="list">`;
    u.items.forEach((it, i) => {
      html += `<div class="vocab"><button class="spk" data-i="${i}" aria-label="Слушать">🔊</button>
        <div class="grow">${it.e ? `<span class="vem">${it.e}</span>` : ""}${T(it)}</div><div class="m" style="flex:1;text-align:right">${esc(it.ru)}</div></div>`;
    });
    $app.innerHTML = html + `</div></div>`;
    $app.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => play(u.items[+b.dataset.i])));
  }

  function renderSettings() {
    setColor("#1f4fbf");
    const Tg = (k, label, sub) => `<div class="setrow"><div><b>${label}</b><br><small class="muted">${sub}</small></div><button class="toggle ${S.settings[k] ? "on" : ""}" data-t="${k}" aria-label="${label}"></button></div>`;
    $app.innerHTML = topbar("Настройки", "", true) + `<div class="page">
      <div class="setrow"><div><b>Ваше имя</b><br><small class="muted">${naam() ? esc(naam()) : "Пока не указано"}</small></div><button class="pill" id="naamwijzig">Изменить</button></div>
      ${Tg("autoplay", "Автовоспроизведение", "Английский текст озвучивается сразу")}
      ${Tg("slow", "Медленнее", "Все записи звучат чуть медленнее")}
      ${Tg("speak", "Упражнения на произношение", "Говорить вслух — приложение слушает")}
      ${Tg("sfx", "Звуки", "Сигнал при правильном и неправильном ответе")}
      <div class="setrow"><div><b>Цель на день</b><br><small class="muted">XP в день</small></div>
        <div style="display:flex;gap:6px">${[10, 20, 30, 50].map((g) => `<button class="pill ${S.goal === g ? "on" : ""}" data-g="${g}">${g}</button>`).join("")}</div></div>
      ${window.Extra ? Extra.transferHTML() : ""}
      <button class="btn ghost" id="reset" style="margin-top:18px">Стереть весь прогресс</button>
      <p class="muted center" style="font-size:13px;margin-top:24px">Работает без интернета.<br>Русский–English Erik · версия 1.0</p></div>`;
    $app.querySelectorAll("[data-t]").forEach((b) => (b.onclick = () => { S.settings[b.dataset.t] = !S.settings[b.dataset.t]; save(); renderSettings(); }));
    $app.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => { S.goal = +b.dataset.g; save(); renderSettings(); }));
    document.getElementById("naamwijzig").onclick = () => { vraagNaam(true); const ok = document.getElementById("naamok"); if (ok) { const old = ok.onclick; ok.onclick = () => { old(); renderSettings(); }; } };
    document.getElementById("reset").onclick = () => confirmBox("Стереть весь прогресс и XP? Это нельзя отменить.", "Да, стереть", "Нет", () => { S = JSON.parse(JSON.stringify(DEF)); save(); toast("Прогресс стёрт."); location.hash = "#/"; });
    if (window.Extra) Extra.transferBind();
  }

  /* ---------------- exercise generation ---------------- */
  function distractors(it, n, keyFn) {
    const same = (x) => isLetter(x) === isLetter(it) && isWord(x) === isWord(it) && keyFn(x) !== keyFn(it);
    let pool = it.unit.items.filter(same);
    if (pool.length < n) pool = pool.concat(ALL.filter((x) => x.unit !== it.unit && same(x)));
    const seen = new Set([keyFn(it)]), out = [];
    for (const x of shuffle(pool)) { const k = keyFn(x); if (!seen.has(k)) { seen.add(k); out.push(x); } if (out.length >= n) break; }
    return out;
  }
  const kEn = (x) => normEn(x.en), kRu = (x) => x.ru.toLowerCase();
  function typesFor(it) {
    if (isLetter(it)) return ["lsound", "lname", "lsound"];
    const t = ["t2m", "listen"];
    if (it.w) { t.push("m2t"); if (normEn(it.en).length <= 16) t.push("type"); }
    else { if (words(it.en).length >= 3) t.push("build", "build"); else t.push("type"); t.push("say"); }
    return t;
  }
  function makeEx(type, it) {
    if (type === "t2m" || type === "read" || type === "lsound") return { type, it, opts: shuffle([it].concat(distractors(it, 3, kRu))) };
    if (type === "m2t" || type === "listen" || type === "lname") return { type, it, opts: shuffle([it].concat(distractors(it, 3, kEn))) };
    if (type === "build") {
      const own = words(it.en);
      const ownN = new Set(own.map(normEn));
      const others = shuffle(it.unit.items.filter((x) => x !== it && !isWord(x)).flatMap((x) => words(x.en))).filter((w) => !ownN.has(normEn(w)));
      const seen = new Set(), extra = [];
      for (const w of others) { const k = normEn(w); if (!seen.has(k)) { seen.add(k); extra.push(w); } if (extra.length >= (own.length >= 6 ? 2 : 3)) break; }
      return { type, it, bank: shuffle(own.concat(extra)) };
    }
    return { type, it };
  }
  function exercisesFor(items, n, withIntro, prev) {
    const list = [];
    const speakOk = S.settings.speak && !!(navigator.mediaDevices && window.MediaRecorder);
    if (withIntro) items.forEach((it) => { list.push({ type: "intro", it }); list.push(makeEx(isLetter(it) ? "lsound" : "t2m", it)); });
    const pool = items.concat(prev || []);
    const rest = [], used = new Set();
    for (let k = 0; rest.length < n && k < 80; k++) {
      const it = k < items.length ? items[k] : pick(pool);
      let t = typesFor(it).filter((x) => !used.has(it.key + x) && !(withIntro && k < items.length && (x === "t2m" || x === "lsound")));
      if (!t.length) t = typesFor(it);
      const type = pick(t); used.add(it.key + type); rest.push(makeEx(type, it));
    }
    const mp = shuffle(pool.filter(isWord));
    if (mp.length >= 4) rest.push({ type: "match", pairs: mp.slice(0, 4) });
    const sents = pool.filter((x) => !isWord(x));
    if (speakOk && sents.length) rest.push({ type: "speak", it: pick(sents) });
    return list.concat(shuffle(rest));
  }
  function reviewPool() {
    const now = Date.now();
    return Object.keys(S.items).map((k) => ({ it: byKey[k], r: S.items[k] })).filter((x) => x.it && x.r.due <= now).sort((a, b) => a.r.s - b.r.s || b.r.wrong - a.r.wrong);
  }

  /* ---------------- lesson runner ---------------- */
  let L = null;
  function startLesson(ui, li) {
    const u = UNITS[ui]; if (!u) return (location.hash = "#/");
    setColor(u.color);
    const ls = lessonsOf(u);
    let ex;
    if (li < ls.length) ex = exercisesFor(ls[li], 7, true, ls.slice(0, li).flat());
    else { const all = shuffle(u.items); ex = exercisesFor(all.slice(0, 12), 0, false, all); }
    L = { ui, li, key: u.id + ":" + li, queue: ex, total: ex.length, done: 0, mistakes: 0 };
    nextEx();
  }
  function startReview() {
    setColor("#f9a825");
    const pool = reviewPool().slice(0, 12).map((x) => x.it);
    if (pool.length < 4) { toast("Сейчас нечего повторять."); location.hash = "#/"; return; }
    const ex = exercisesFor(pool, 0, false, pool);
    L = { review: true, queue: ex, total: ex.length, done: 0, mistakes: 0 };
    nextEx();
  }
  function startDialog(ui) {
    const u = UNITS[ui], d = u && DIALOGS[u.id]; if (!d) return (location.hash = "#/");
    setColor(u.color);
    const ex = [{ type: "dialog", d }];
    d.lines.forEach((l, i) => { if (l.s === "Y" && i > 0) ex.push({ type: "reply", d, i }); });
    L = { ui, li: "d", key: u.id + ":d", queue: ex, total: ex.length, done: 0, mistakes: 0 };
    nextEx();
  }
  // Alles moet in één scherm passen: past het niet, dan wordt de oefening stap voor stap compacter.
  function fitLesson() {
    const les = $app.querySelector(".lesson"), b = les && les.querySelector(".lbody, .end");
    if (!b) return;
    const fits = les.classList.contains("story") ? ["fit1", "fit2"] : ["fit1", "fit2", "fit3", "fit4", "fit5", "fit6"]; // verhaaltjes mogen scrollen, tekst blijft goed leesbaar
    for (const c of fits) {
      if (b.scrollHeight <= b.clientHeight + 2) break;
      les.classList.add(c);
    }
  }
  window.addEventListener("resize", () => setTimeout(fitLesson, 50));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitLesson);
  function shell(inner, footer) {
    const pct = Math.round((L.done / L.total) * 100);
    $app.innerHTML = `<div class="lesson"><div class="lbar"><button class="close" id="quit" aria-label="Выйти">✕</button><div class="pbar"><i style="width:${pct}%"></i></div></div>
      <div class="lbody">${inner}</div><div class="lfoot" id="foot">${footer}</div></div>`;
    requestAnimationFrame(fitLesson); setTimeout(fitLesson, 80); setTimeout(fitLesson, 400);
    document.getElementById("quit").onclick = () => confirmBox("Выйти из урока? Прогресс этого урока не сохранится.", "Выйти", "Продолжить", () => { L = null; location.hash = "#/"; });
  }
  const checkBtn = (l) => `<button class="btn" id="check" disabled>${l || "Проверить"}</button>`;
  const PRAISE = ["Great! Отлично!", "Well done! Молодец!", "Excellent! Превосходно!", "Perfect! Идеально!", "Brilliant! Блестяще!", "Lovely! Замечательно!"];
  function feedback(ok, ex, extra) {
    const foot = document.getElementById("foot"), it = ex.it;
    foot.className = "lfoot " + (ok ? "ok" : "bad");
    const sol = it ? `<div class="sol" style="display:flex;align-items:center;gap:10px;justify-content:space-between"><button class="spk" id="fbspk">🔊</button><div style="text-align:left;flex:1">${T(it)}</div></div><div class="solm">${esc(it.ru)}</div>` : "";
    foot.innerHTML = `<div class="fb"><span class="em">${ok ? "✅" : "❌"}</span><div style="flex:1"><b>${ok ? pick(PRAISE) : "Правильный ответ:"}</b>${extra || ""}${sol}</div></div>
      <button class="btn ${ok ? "" : "red"}" id="next">Дальше</button>`;
    const s = document.getElementById("fbspk"); if (s) s.onclick = () => play(it);
    fitLesson();
    sfx(ok ? "ok" : "bad");
    if (it) { markItem(it, ok); later(() => play(it), 450); }
    if (!ok) { L.mistakes++; L.queue.push(ex.type === "reply" ? { type: "reply", d: ex.d, i: ex.i } : makeEx(ex.type, it)); } else L.done++;
    save();
    document.getElementById("next").onclick = nextEx;
  }
  function nextEx() {
    stopAudio();
    if (!L) return (location.hash = "#/");
    const ex = L.queue.shift();
    if (!ex) {
      // Afsluiten met een verhaaltje (karaoke) bij gewone lessen.
      const sid = L.key, st = (window.STORIES || {})[sid];
      if (!L.review && !L.storyDone && st && (window.STORY_AUDIO || {})[sid]) { L.storyDone = true; return showStory(sid, () => (window.Extra ? Extra.quiz(sid, finishLesson) : finishLesson())); }
      return finishLesson();
    }
    ({ intro: exIntro, t2m: exChoice, m2t: exChoice, listen: exChoice, read: exChoice, lsound: exChoice, lname: exChoice,
       build: exBuild, type: exType, match: exMatch, speak: exSpeak, say: exSay, dialog: exDialog, reply: exReply })[ex.type](ex);
  }

  /* ---------------- verhaaltje met karaoke ---------------- */
  // De markering volgt altijd audio.currentTime (de afspeelpositie zelf), dus er kan geen vertraging
  // ontstaan door een trage of snelle telefoon: elk beeldje kijken we opnieuw waar het geluid nú is.
  /* Tik op een woord in een verhaaltje: de betekenis verschijnt in een wolkje (window.WOORDEN). */
  const wkey = (t) => t.toLowerCase().replace(/[’]/g, "'").replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
  // Betekenis: woordenlijst, dan losse woorden uit de lessen (ook zonder lidwoord), dan zonder 's / samentrekking.
  let ITEMMAP = null;

  function betekenis(k) {
    const W = window.WOORDEN || {};
    if (W[k]) return W[k];
    if (!ITEMMAP) { ITEMMAP = {}; UNITS.forEach((u) => (u.items || []).forEach((it) => { const t = it.en.toLowerCase().replace(/[.!?,]/g, "").trim(); const m = t.match(/^(?:the |a |an |to )?([\p{L}'-]+)$/u); if (m && !ITEMMAP[m[1]]) ITEMMAP[m[1]] = it.ru; })); }
    if (ITEMMAP[k]) return ITEMMAP[k];
    const e = k.match(/^(.+)'(s|re|ll|ve|d|m|t)$/);
    if (e) { const r = W[e[1]] || ITEMMAP[e[1]]; if (r) return r + (e[2] === "s" ? " (+ 's)" : ""); }
    if (k.endsWith("s")) { const r = W[k.slice(0, -1)] || ITEMMAP[k.slice(0, -1)]; if (r) return r; }
    return "";
  }
  function closeWpop() { const o = document.querySelector(".wpop"); if (o) o.remove(); document.querySelectorAll(".w.tapped").forEach((x) => x.classList.remove("tapped")); }
  function toonWoord(sp, playFrom) {
    const had = sp.classList.contains("tapped"); closeWpop(); if (had) return;
    const mean = betekenis(wkey(sp.textContent));
    if (!mean) { playFrom(); return; }
    const box = sp.closest(".lbody"), r = sp.getBoundingClientRect(), b = box.getBoundingClientRect();
    const pop = document.createElement("div"); pop.className = "wpop";
    pop.innerHTML = `<span class="wp-w en">${esc(sp.textContent.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ""))}</span><span class="wp-m ru">${esc(mean)}</span><button class="wp-p" aria-label="Слушать">🔊</button>`;
    box.appendChild(pop); sp.classList.add("tapped");
    const w = pop.offsetWidth, h = pop.offsetHeight;
    let left = r.left - b.left + box.scrollLeft + r.width / 2 - w / 2; left = Math.max(6, Math.min(left, box.clientWidth - w - 6));
    let top = r.top - b.top + box.scrollTop - h - 8; if (top < box.scrollTop + 4) top = r.bottom - b.top + box.scrollTop + 8;
    pop.style.left = left + "px"; pop.style.top = top + "px";
    pop.querySelector(".wp-p").onclick = (e) => { e.stopPropagation(); closeWpop(); playFrom(); };
    pop.onclick = (e) => e.stopPropagation();
  }
  document.addEventListener("click", (e) => { if (!e.target.closest || !e.target.closest(".wpop, .w")) closeWpop(); }, true);

  let storyAudio = null, storyRaf = 0;
  function stopStory() { closeWpop(); cancelAnimationFrame(storyRaf); if (storyAudio) { try { storyAudio.pause(); } catch (e) {} storyAudio = null; } }
  const SPEEDS = [["🐇", "Обычно", 1], ["🚶", "Медленнее", 0.85], ["🐢", "Очень медленно", 0.7]];
  function showStory(sid, done) {
    const st = window.STORIES[sid], a = window.STORY_AUDIO[sid];
    let speed = +(localStorage.getItem("story-speed") || 1);
    const toks = []; let html = "";
    st.z.forEach((z, si) => {
      const words = z[0].split(" ").map((t) => { const i = toks.length; toks.push(si); return `<span class="w" data-i="${i}">${esc(t)}</span>`; }).join(" ");
      html += `<div class="st-z" data-s="${si}"><div class="en st-en">${words}</div><div class="st-ru">${esc(z[1])}</div></div>`;
    });
    const sp = () => SPEEDS.map(([e, l, r]) => `<button class="spd ${r === speed ? "on" : ""}" data-r="${r}">${e}<small>${l}</small></button>`).join("");
    $app.innerHTML = `<div class="lesson story"><div class="lbar"><button class="close" id="quit" aria-label="Закрыть">✕</button><div class="st-title">📖 ${esc(st.t)}</div></div>
      <div class="lbody">${window.Recept ? Recept.html(sid) : ""}<div class="st-text">${html}</div></div>
      <div class="lfoot"><div class="st-ctrl"><button class="st-play" id="stplay" aria-label="Слушать">▶️</button><div class="spds">${sp()}</div></div>
      <button class="btn" id="next">Дальше</button></div></div>`;
    requestAnimationFrame(fitLesson); setTimeout(fitLesson, 120);
    stopStory();
    const au = storyAudio = new Audio("audio/" + a.f); au.preload = "auto";
    try { au.preservesPitch = true; au.webkitPreservesPitch = true; } catch (e) {}
    const W = a.w, spans = [...$app.querySelectorAll(".st-en .w")], sents = [...$app.querySelectorAll(".st-z")];
    if (window.Recept) Recept.start($app);
    const btn = document.getElementById("stplay");
    let cur = -1;
    function find(t) { // laatste woord dat al begonnen is (binair zoeken)
      let lo = 0, hi = W.length - 1, r = -1;
      while (lo <= hi) { const m = (lo + hi) >> 1; if (W[m][0] <= t) { r = m; lo = m + 1; } else hi = m - 1; }
      return r;
    }
    function mark(i) {
      if (i === cur) return;
      if (cur >= 0) spans[cur].classList.remove("on");
      sents.forEach((x) => x.classList.remove("on"));
      cur = i;
      if (i >= 0 && window.Recept) Recept.zin(toks[i]);
      if (i >= 0) { spans[i].classList.add("on"); sents[toks[i]].classList.add("on"); spans[i].scrollIntoView({ block: "nearest" }); }
    }
    function tick() {
      const t = au.currentTime, i = find(t);
      // na het laatste woord van een zin even niets oplichten tot het volgende woord begint
      mark(i >= 0 && t <= W[i][1] + 0.35 ? i : (i >= 0 && i + 1 < W.length && t < W[i + 1][0] ? i : -1));
      if (!au.paused) storyRaf = requestAnimationFrame(tick);
    }
    au.onplay = () => { btn.textContent = "⏸️"; cancelAnimationFrame(storyRaf); storyRaf = requestAnimationFrame(tick); };
    au.onpause = au.onended = () => { btn.textContent = "▶️"; tick(); };
    au.onended = () => { btn.textContent = "🔁"; mark(-1); };
    au.onseeked = tick;
    const start = () => { au.playbackRate = speed; au.play().catch(() => {}); };
    btn.onclick = () => { if (au.paused) { if (au.ended) au.currentTime = 0; start(); } else au.pause(); };
    spans.forEach((sp, i) => (sp.onclick = (e) => { e.stopPropagation(); toonWoord(sp, () => { au.currentTime = Math.max(0, W[i][0] - 0.02); start(); }); }));
    $app.querySelectorAll(".spd").forEach((b) => (b.onclick = () => {
      speed = +b.dataset.r; localStorage.setItem("story-speed", speed); au.playbackRate = speed;
      $app.querySelectorAll(".spd").forEach((x) => x.classList.toggle("on", x === b));
    }));
    document.getElementById("next").onclick = () => { stopStory(); done(); };
    document.getElementById("quit").onclick = () => { stopStory(); done(); };
    if (S.settings.autoplay) setTimeout(start, 400);
  }
  window.__showStory = showStory;

  // Nieuw woord of nieuwe zin: de cursist moet het meteen hardop nazeggen, pas dan mag hij verder.
  // De opdracht staat altijd in beeld. Werkt spraakherkenning, dan beoordeelt de app de uitspraak;
  // zo niet, dan neemt de cursist zichzelf op (en kan het met het voorbeeld vergelijken).
  function zegNa(it) {
    if (S.settings.speak === false) return;
    const next = document.getElementById("next"); next.disabled = true;
    const card = $app.querySelector(".card-intro");
    card.insertAdjacentHTML("afterend", `<button class="rec klein" id="rec">🎤</button><div class="center muted" id="rs" style="font-weight:700">🗣️ Повторите вслух, чтобы продолжить</div><div class="center us-heard" id="gehoord"></div><div class="spkrow" id="cmp" style="display:none;margin-top:6px"><button class="btn ghost" id="mine" style="width:auto">▶️ Мой голос</button></div><button class="link" id="toch" style="display:none">Совсем не получается? Всё равно дальше</button>`);
    const btn = document.getElementById("rec"), rs = document.getElementById("rs"), gh = document.getElementById("gehoord"), toch = document.getElementById("toch"), cmp = document.getElementById("cmp");
    let luister = false, pogingen = 0, bezig = false;
    const klaar = (kanLuisteren(it) ? Luister.kan() : Promise.resolve(false)).catch(() => false).then((ok) => { luister = !!ok; });
    const stopAll = () => { try { Luister.stop(); } catch (e) {} stopRec(); };
    toch.onclick = () => { stopAll(); next.disabled = false; next.click(); };
    next.addEventListener("click", stopAll);
    document.getElementById("quit").addEventListener("click", stopAll);
    // Zelf opnemen (als de app niet kan meeluisteren)
    const neemOp = async () => {
      if (rec && rec.state === "recording") { rec.stop(); return; }
      try { player.pause(); } catch (e) {}
      let stream, t0 = Date.now();
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks = []; rec = new MediaRecorder(stream);
        rec.ondataavailable = (e) => chunks.push(e.data);
        rec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop()); btn.classList.remove("on"); btn.textContent = "🎤";
          if (Date.now() - t0 < 700) { rs.textContent = "Слишком коротко. Попробуйте ещё раз."; return; }
          if (recUrl) URL.revokeObjectURL(recUrl);
          recUrl = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" }));
          cmp.style.display = "flex";
          document.getElementById("mine").onclick = () => { try { player.pause(); } catch (e) {} new Audio(recUrl).play(); };
          rs.textContent = "👍 Хорошо! Сравните с образцом или идите дальше."; next.disabled = false; toch.style.display = "none"; sfx("ok"); fitLesson();
        };
        t0 = Date.now(); rec.start(); btn.classList.add("on"); btn.textContent = "⏹"; rs.textContent = "Запись… скажите это вслух. Нажмите ещё раз, когда закончите.";
        setTimeout(() => { if (rec && rec.state === "recording") rec.stop(); }, 8000);
      } catch (e) {
        if (stream) stream.getTracks().forEach((t) => t.stop());
        rs.textContent = "Микрофон не работает. Просто повторите вслух и нажмите «Дальше»."; next.disabled = false; fitLesson();
      }
    };
    btn.onclick = async () => {
      await klaar;
      if (!luister) return neemOp();
      if (bezig) { Luister.stop(); return; }
      bezig = true; gh.textContent = "";
      const wacht = new Promise((res) => setTimeout(() => res(null), 12000));
      const uit = await Promise.race([luisterRonde(btn, rs, it.en), wacht]);
      bezig = false;
      if (!btn.isConnected) return;
      btn.classList.remove("on"); btn.textContent = "🎤";
      if (uit === "stuk") { luister = false; rs.textContent = "Сейчас приложение не может слушать. Нажмите на микрофон и запишите себя."; fitLesson(); return; }
      pogingen++;
      if (uit && uit.score >= 0.7) { rs.textContent = "🎉 Сказано хорошо! Можно дальше."; next.disabled = false; toch.style.display = "none"; sfx("ok"); }
      else {
        if (uit) { rs.textContent = "🔁 Пока не совсем. Послушайте и попробуйте ещё раз."; gh.innerHTML = `${LX.verstond} <span class="en">«${esc(uit.gehoord)}»</span>`; sfx("bad"); }
        else rs.textContent = LX.niets + (Luister.uitleg ? Luister.uitleg() : "");
        if (pogingen >= 3 && next.disabled) toch.style.display = "block";
      }
      fitLesson();
    };
    fitLesson();
  }

  function exIntro(ex) {
    const it = ex.it;
    shell(`<div class="card-intro"><span class="new">${it.w ? "Новое слово" : "Новая фраза"}</span>
      ${it.e ? `<div class="pic">${it.e}</div>` : ""}${T(it)}<div class="m">${esc(it.ru)}</div>
      <div class="spkrow"><button class="bigspk" id="p1">🔊</button><button class="slowspk" id="p2">🐢</button></div></div>`,
      `<button class="btn unit" id="next">Дальше</button>`);
    document.getElementById("p1").onclick = () => play(it);
    document.getElementById("p2").onclick = () => play(it, true);
    auto(it);
    zegNa(it);
    document.getElementById("next").onclick = () => { L.done++; if (!S.items[it.key]) S.items[it.key] = { s: 0, due: Date.now(), wrong: 0 }; save(); nextEx(); };
  }

  function exChoice(ex) {
    const it = ex.it, t = ex.type;
    const showFr = t === "m2t" || t === "listen"; // antwoorden in het Engels
    let title, prompt = "";
    if (t === "t2m") { title = "Что это значит?"; prompt = `<div class="prompt"><button class="spk" id="ps">🔊</button><div class="bubbletext">${T(it)}</div></div>`; }
    else if (t === "m2t") { title = "Как это сказать по-английски?"; prompt = `<div class="prompt"><div class="bubbletext">${esc(it.ru)}</div></div>`; }
    else { title = "Что вы слышите?"; prompt = `<div class="spkrow"><button class="bigspk" id="ps">🔊</button><button class="slowspk" id="pslow">🐢</button></div><div style="height:12px"></div>`; }
    const lab = (o) => showFr ? T(o) : esc(o.ru);
    const grid = false;
    shell(`<div class="q-title">${title}</div>${prompt}<div class="choices ${grid ? "grid" : ""}">${ex.opts.map((o, i) => `<button class="choice ${grid ? "letter" : ""}" data-i="${i}">${lab(o)}</button>`).join("")}</div>`, checkBtn());
    const ps = document.getElementById("ps"); if (ps) ps.onclick = () => play(it);
    const sl = document.getElementById("pslow"); if (sl) sl.onclick = () => play(it, true);
    if (t === "t2m" || t === "listen") auto(it);
    let sel = -1; const chk = document.getElementById("check");
    $app.querySelectorAll(".choice").forEach((b) => (b.onclick = () => {
      if (b.dataset.locked) return;
      $app.querySelectorAll(".choice").forEach((x) => x.classList.remove("sel"));
      b.classList.add("sel"); sel = +b.dataset.i; chk.disabled = false;
      if (t === "m2t") play(ex.opts[sel]);
    }));
    chk.onclick = () => {
      const ok = ex.opts[sel] === it;
      $app.querySelectorAll(".choice").forEach((b) => { b.dataset.locked = 1; const o = ex.opts[+b.dataset.i]; if (o === it) b.classList.add("right"); else if (+b.dataset.i === sel) b.classList.add("wrong"); });
      feedback(ok, ex);
    };
  }

  function exBuild(ex) {
    const it = ex.it;
    const tileTxt = (w) => w;
    shell(`<div class="q-title">Составьте фразу по-английски</div>
      <div class="prompt"><div class="bubbletext">${esc(it.ru)}</div></div>
      <div class="answer" id="ans"></div><div class="bank" id="bank">${ex.bank.map((w, i) => `<button class="tile en" data-i="${i}">${esc(tileTxt(w))}</button>`).join("")}</div>`, checkBtn());
    const chosen = [], ans = document.getElementById("ans"), chk = document.getElementById("check");
    const redraw = () => { ans.innerHTML = chosen.map((i, k) => `<button class="tile en" data-k="${k}">${esc(tileTxt(ex.bank[i]))}</button>`).join(""); chk.disabled = !chosen.length;
      ans.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => { const i = chosen.splice(+b.dataset.k, 1)[0]; $app.querySelector(`#bank [data-i="${i}"]`).classList.remove("used"); redraw(); })); };
    $app.querySelectorAll("#bank .tile").forEach((b) => (b.onclick = () => { if (b.classList.contains("used")) return; b.classList.add("used"); chosen.push(+b.dataset.i); redraw(); }));
    chk.onclick = () => {
      const ok = normEn(chosen.map((i) => ex.bank[i]).join(" ")) === normEn(it.en);
      $app.querySelectorAll(".tile").forEach((b) => (b.onclick = null));
      feedback(ok, ex);
    };
  }

  // Engels schermtoetsenbord (QWERTY). Zo hoeft de cursist niet te wisselen van het Russische toetsenbord.
  const KBD = [
    "q w e r t y u i o p".split(" "),
    "a s d f g h j k l".split(" "),
    ["z", "x", "c", "v", "b", "n", "m", "⌫"],
    ["'", "-", "␣", "?"]
  ];
  const KEYLABEL = { "⌫": "⌫", "␣": "пробел", "?": "💡 подсказка" };
  const KEYCLASS = { "⌫": "w2", "␣": "w5", "?": "w3" };
  const LIDW = /^(the |a |an )/i;
  let kbdHandler = null;
  function exType(ex) {
    const it = ex.it;
    shell(`<div class="q-title">Напишите по-английски</div>
      <div class="prompt"><button class="spk" id="ps">🔊</button><div class="bubbletext">${esc(it.ru)}</div></div>
      <div id="typed" class="typein en"><span id="tv"></span><span class="caret"></span></div>
      <div class="kbd en-kbd">${KBD.map((row) => row.map((k) => `<button data-k="${k}" class="${KEYCLASS[k] || ""}">${KEYLABEL[k] || k}</button>`).join("")).join("")}</div>
      <div class="hint">${it.w && LIDW.test(it.en) ? "Артикль (the, a, an) тоже напишите. " : ""}Заглавные буквы и знаки препинания не важны.</div>`, checkBtn());
    const tv = document.getElementById("tv"), chk = document.getElementById("check");
    document.getElementById("ps").onclick = () => play(it);
    const target = it.en.replace(/[\s\u00a0]*[?!.]+$/, "").replace(/\u00a0/g, " ");
    let val = "", done = false;
    const show = () => { tv.textContent = val; chk.disabled = !val.trim(); };
    const press = (k) => {
      if (done) return;
      if (k === "⌫") val = val.slice(0, -1);
      else if (k === "␣") { if (val && !val.endsWith(" ")) val += " "; }
      else if (k === "?") { let i = 0; while (i < val.length && i < target.length && val[i].toLowerCase() === target[i].toLowerCase()) i++; val = target.slice(0, Math.min(i + 1, target.length)); }
      else if (val.length < 60) val += k;
      show();
    };
    $app.querySelectorAll(".en-kbd button").forEach((b) => { b.onclick = () => press(b.dataset.k); });
    // ook typen met een gewoon toetsenbord (computer)
    if (kbdHandler) document.removeEventListener("keydown", kbdHandler);
    kbdHandler = (e) => {
      if (!document.body.contains(tv)) { document.removeEventListener("keydown", kbdHandler); kbdHandler = null; return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Enter") { if (!chk.disabled && chk.onclick) { e.preventDefault(); chk.click(); } return; }
      if (done) return;
      if (e.key === "Backspace") { e.preventDefault(); press("⌫"); }
      else if (e.key === " ") { e.preventDefault(); press("␣"); }
      else if (e.key.length === 1 && /[a-zA-Z'’\-]/.test(e.key)) { e.preventDefault(); press(e.key === "’" ? "'" : e.key.toLowerCase()); }
    };
    document.addEventListener("keydown", kbdHandler);
    chk.onclick = () => {
      chk.onclick = null; done = true; document.getElementById("typed").classList.add("klaar");
      const got = normEn(val), want = normEn(it.en);
      if (got === want) return feedback(true, ex);
      if (want.length >= 4 && lev(got, want) <= 1) return feedback(true, ex, `<div class="solm">Почти! Одна буква не та. Пишется так:</div>`);
      feedback(false, ex);
    };
  }

  function exMatch(ex) {
    const pairs = ex.pairs, left = shuffle(pairs), right = shuffle(pairs);
    shell(`<div class="q-title">Найдите пары</div><div class="match">
      <div class="col">${left.map((p) => `<button class="mt" data-k="${p.key}" data-s="ru">${esc(p.ru)}</button>`).join("")}</div>
      <div class="col">${right.map((p) => `<button class="mt" data-k="${p.key}" data-s="en">${T(p)}</button>`).join("")}</div></div>`,
      `<button class="btn" id="check" disabled>Дальше</button>`);
    let sel = null, matched = 0, errs = 0;
    $app.querySelectorAll(".mt").forEach((b) => (b.onclick = () => {
      if (b.dataset.s === "en") play(byKey[b.dataset.k]);
      if (!sel || sel.dataset.s === b.dataset.s) { if (sel) sel.classList.remove("sel"); sel = b; b.classList.add("sel"); return; }
      if (sel.dataset.k === b.dataset.k) {
        sel.classList.remove("sel"); sel.classList.add("ok"); b.classList.add("ok"); matched++; markItem(byKey[b.dataset.k], true);
        if (matched === pairs.length) { sfx("ok"); const c = document.getElementById("check"); c.disabled = false; c.onclick = () => { L.done++; if (errs) L.mistakes++; save(); nextEx(); }; }
      } else {
        errs++; sfx("bad"); const a = sel; a.classList.add("bad"); b.classList.add("bad"); markItem(byKey[a.dataset.k], false);
        setTimeout(() => { a.classList.remove("bad", "sel"); b.classList.remove("bad"); }, 500);
      }
      sel = null;
    }));
  }

  function exSayOud(ex) {
    const it = ex.it;
    shell(`<div class="q-title">Как это сказать по-английски?</div>
      <div class="prompt"><div class="bubbletext">${esc(it.ru)}</div></div>
      <div class="center muted" id="hint" style="font-weight:700">Сначала скажите это сами <b>вслух</b>. Потом послушайте правильный ответ.</div>
      <div id="reveal" style="display:none"><div class="card-intro" style="margin-top:16px">${T(it)}
      <div class="spkrow"><button class="bigspk" id="p1">🔊</button><button class="slowspk" id="p2">🐢</button></div></div></div>`,
      `<button class="btn blue" id="show">🔊 Послушать ответ</button>`);
    document.getElementById("show").onclick = () => {
      document.getElementById("reveal").style.display = "block"; document.getElementById("hint").textContent = "У вас получилось?";
      document.getElementById("p1").onclick = () => play(it); document.getElementById("p2").onclick = () => play(it, true);
      play(it);
      document.getElementById("foot").innerHTML = `<div style="display:flex;gap:10px"><button class="btn" id="yes">✓ Да, верно</button><button class="btn ghost" id="no">✗ Не совсем</button></div>`;
      document.getElementById("yes").onclick = () => { markItem(it, true); L.done++; save(); nextEx(); };
      document.getElementById("no").onclick = () => { markItem(it, false); L.done++; L.queue.push({ type: "say", it }); save(); nextEx(); };
    };
  }

  let rec = null, recUrl = null;
  function stopRec() { try { if (rec && rec.state === "recording") rec.stop(); } catch (e) {} }
  /* ---------- De app luistert mee (spraakherkenning) en beoordeelt de uitspraak ---------- */
  const LX = {"speakTitle": "Повторите", "sayTitle": "Как это сказать по-английски?", "tap": "Нажмите на микрофон и скажите фразу. Приложение слушает.", "sayTap": "Нажмите на микрофон и скажите это по-английски.", "luistert": "Слушаю… говорите.", "denkt": "Минутку…", "goed": "Excellent! Отлично!", "bijna": "Почти правильно!", "fout": "Пока не совсем.", "verstond": "Я услышал(а):", "niets": "Ничего не слышно. Попробуйте ещё раз, чуть ближе к телефону.", "opnieuw": "Послушайте образец и попробуйте снова.", "voorbeeld": "Образец", "skip": "Сейчас не могу говорить", "verder": "Дальше", "werktNiet": "Сейчас приложение не может слушать (нет интернета или доступа к микрофону). Сравните сами с образцом.", "antwoord": "Правильный ответ:", "toon": "🔊 Послушать ответ"};
  const LUISTER_TAAL = "en-GB", LUISTER_T = "en";
  function kanLuisteren(it) { return !!(window.Luister && S.settings.speak !== false && Luister.geschikt(it.en, LUISTER_T)); }
  function exSpeak(ex) { if (!kanLuisteren(ex.it)) return exSpeakOud(ex); Luister.kan().then((ok) => (ok ? exSpeakLuister(ex) : exSpeakOud(ex))); }
  function exSay(ex) { if (!kanLuisteren(ex.it)) return exSayOud(ex); Luister.kan().then((ok) => (ok ? exSayLuister(ex) : exSayOud(ex))); }
  // Laat zien welke woorden nog niet goed klonken
  function diffHTML(r) {
    const w = r.woorden || [], fout = w.filter((x) => !x.ok);
    if (!w.length || !fout.length) return "";
    return `<div class="us-diff en">${w.map((x) => `<span class="${x.ok ? "ok" : "nok"}">${esc(x.w)}</span>`).join(" ")}</div>
      <div class="us-tip">Обратите внимание на эти слова: ${fout.map((x) => `<span class="en">«${esc(x.w)}»</span>`).join(" ")}</div>`;
  }
  function uitslagHTML(r, n) {
    const pct = Math.round(r.score * 100), cls = r.score >= 0.92 ? "goed" : r.score >= 0.7 ? "bijna" : "fout";
    const kop = cls === "goed" ? "🎉 " + LX.goed : cls === "bijna" ? "👍 " + LX.bijna : "🔁 " + LX.fout;
    return `<div class="uitslag ${cls}"><div class="us-top"><span>${kop}</span><b>${pct}%</b></div><div class="meter"><i style="width:${pct}%"></i></div>
      <div class="us-heard">${LX.verstond} <span class="en">«${esc(r.gehoord)}»</span></div>${diffHTML(r)}${cls === "fout" ? `<div class="us-tip">${LX.opnieuw}</div>` : ""}</div>`;
  }
  // Luistert één keer; geeft {score, gehoord} of null (niets gehoord) of "stuk" (werkt niet)
  async function luisterRonde(btn, rs, doel) {
    btn.classList.add("on"); btn.textContent = "⏹"; rs.textContent = LX.luistert;
    try { player.pause(); } catch (e) {}
    let alts;
    try { alts = await Luister.luister(LUISTER_TAAL); }
    catch (e) { btn.classList.remove("on"); btn.textContent = "🎤"; return "stuk"; }
    btn.classList.remove("on"); btn.textContent = "🎤";
    if (!alts.length) { rs.textContent = LX.niets + (Luister.uitleg ? Luister.uitleg() : ""); return null; }
    return Luister.score(doel, alts, LUISTER_T);
  }
  function exSpeakLuister(ex) {
    const it = ex.it;
    shell(`<div class="q-title">${LX.speakTitle}</div>
      <div class="prompt"><button class="spk" id="ps">🔊</button><div class="bubbletext">${T(it)}</div></div>
      <div class="center muted">${esc(it.ru)}</div>
      <button class="rec" id="rec">🎤</button><div class="center muted" id="rs" style="font-weight:700">${LX.tap}</div>
      <div id="uitslag"></div>
      <div class="spkrow" style="margin-top:10px"><button class="btn blue" id="model" style="width:auto">🔊 ${LX.voorbeeld}</button><button class="btn ghost" id="slow" style="width:auto">🐢</button></div>
      <button class="link" id="skip">${LX.skip}</button>`, `<button class="btn" id="check" disabled>${LX.verder}</button>`);
    document.getElementById("ps").onclick = () => play(it);
    document.getElementById("model").onclick = () => play(it);
    document.getElementById("slow").onclick = () => play(it, true);
    auto(it);
    const btn = document.getElementById("rec"), rs = document.getElementById("rs"), chk = document.getElementById("check");
    let best = 0, pogingen = 0, bezig = false;
    chk.onclick = () => { Luister.stop(); L.done++; markItem(it, best >= 0.7); save(); nextEx(); };
    document.getElementById("skip").onclick = () => { Luister.stop(); L.done++; save(); nextEx(); };
    btn.onclick = async () => {
      if (bezig) { Luister.stop(); return; }
      bezig = true; const r = await luisterRonde(btn, rs, it.en); bezig = false;
      if (r === "stuk") { rs.textContent = LX.werktNiet; chk.disabled = false; return; }
      if (!r) return;
      pogingen++; best = Math.max(best, r.score); if (r.score >= 0.92 && window.Extra) Extra.ev("spreek");
      document.getElementById("uitslag").innerHTML = uitslagHTML(r, pogingen);
      rs.textContent = "";
      sfx(r.score >= 0.7 ? "ok" : "bad");
      if (r.score >= 0.7 || pogingen >= 3) chk.disabled = false;
      if (typeof fitLesson === "function") fitLesson();
    };
  }
  function exSayLuister(ex) {
    const it = ex.it;
    shell(`<div class="q-title">${LX.sayTitle}</div>
      <div class="prompt"><div class="bubbletext">${esc(it.ru)}</div></div>
      <button class="rec" id="rec">🎤</button><div class="center muted" id="rs" style="font-weight:700">${LX.sayTap}</div>
      <div id="uitslag"></div>
      <div id="reveal" style="display:none"><div class="card-intro" style="margin-top:12px">${T(it)}
      <div class="spkrow"><button class="bigspk" id="p1">🔊</button><button class="slowspk" id="p2">🐢</button></div></div></div>
      <button class="link" id="skip">${LX.skip}</button>`,
      `<button class="btn blue" id="show">${LX.toon}</button>`);
    const btn = document.getElementById("rec"), rs = document.getElementById("rs");
    let best = -1, pogingen = 0, bezig = false;
    const toon = () => {
      document.getElementById("reveal").style.display = "block";
      document.getElementById("p1").onclick = () => play(it); document.getElementById("p2").onclick = () => play(it, true);
      play(it);
      document.getElementById("foot").innerHTML = `<button class="btn" id="verder">${LX.verder}</button>`;
      document.getElementById("verder").onclick = () => {
        Luister.stop(); const ok = best >= 0.7; markItem(it, ok); L.done++;
        if (!ok) L.queue.push({ type: "say", it });
        save(); nextEx();
      };
      if (typeof fitLesson === "function") fitLesson();
    };
    document.getElementById("show").onclick = () => { Luister.stop(); toon(); };
    document.getElementById("skip").onclick = () => { Luister.stop(); L.done++; save(); nextEx(); };
    btn.onclick = async () => {
      if (bezig) { Luister.stop(); return; }
      bezig = true; const r = await luisterRonde(btn, rs, it.en); bezig = false;
      if (r === "stuk") { rs.textContent = LX.werktNiet; return; }
      if (!r) return;
      pogingen++; best = Math.max(best, r.score); if (r.score >= 0.92 && window.Extra) Extra.ev("spreek");
      document.getElementById("uitslag").innerHTML = uitslagHTML(r, pogingen);
      rs.textContent = "";
      sfx(r.score >= 0.7 ? "ok" : "bad");
      if (r.score >= 0.7 || pogingen >= 2) toon();
      else if (typeof fitLesson === "function") fitLesson();
    };
  }

  function exSpeakOud(ex) {
    const it = ex.it;
    shell(`<div class="q-title">Повторите</div>
      <div class="prompt"><button class="spk" id="ps">🔊</button><div class="bubbletext">${T(it)}</div></div>
      <div class="center muted">${esc(it.ru)}</div>
      <button class="rec" id="rec">🎤</button><div class="center muted" id="rs" style="font-weight:700">Нажмите, скажите фразу и нажмите ещё раз.</div>
      <div class="spkrow" id="cmp" style="display:none;margin-top:12px"><button class="btn ghost" id="mine" style="width:auto">▶️ Мой голос</button><button class="btn blue" id="model" style="width:auto">🔊 Образец</button></div>
      <button class="link" id="skip">Сейчас не могу говорить</button>`, `<button class="btn" id="check" disabled>Дальше</button>`);
    document.getElementById("ps").onclick = () => play(it);
    document.getElementById("model").onclick = () => play(it);
    auto(it);
    const btn = document.getElementById("rec"), rs = document.getElementById("rs"), chk = document.getElementById("check");
    chk.onclick = () => { L.done++; markItem(it, true); save(); nextEx(); };
    document.getElementById("skip").onclick = () => { stopRec(); L.done++; save(); nextEx(); };
    btn.onclick = async () => {
      if (rec && rec.state === "recording") { rec.stop(); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks = []; rec = new MediaRecorder(stream);
        rec.ondataavailable = (e) => chunks.push(e.data);
        rec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop()); btn.classList.remove("on"); btn.textContent = "🎤";
          if (recUrl) URL.revokeObjectURL(recUrl);
          recUrl = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" }));
          rs.textContent = "Сравните свой голос с образцом. Можно попробовать ещё раз.";
          document.getElementById("cmp").style.display = "flex"; chk.disabled = false;
          document.getElementById("mine").onclick = () => { try { player.pause(); } catch (e) {} new Audio(recUrl).play(); };
        };
        rec.start(); btn.classList.add("on"); btn.textContent = "⏹"; rs.textContent = "Запись… скажите фразу.";
        setTimeout(() => { if (rec && rec.state === "recording") rec.stop(); }, 8000);
      } catch (e) { rs.textContent = "Микрофон не работает. Просто повторите фразу вслух."; chk.disabled = false; }
    };
  }

  const WHO = { Y: "Вы", E: "Erik", F: "👩", M: "👨" };
  function exDialog(ex) {
    const d = ex.d;
    shell(`<div class="q-title">💬 ${esc(d.ru)}</div><div class="muted" style="margin:-8px 0 12px;font-weight:600">Послушайте диалог. Нажмите на фразу, чтобы услышать её снова.</div>
      <div class="chat">${d.lines.map((l, i) => `<button class="msg ${l.s === "Y" ? "me" : ""}" data-i="${i}"><span class="who">${WHO[l.s]}</span>${T(l)}<span class="m">${esc(l.ru)}</span></button>`).join("")}</div>`,
      `<div style="display:flex;gap:10px"><button class="btn blue" id="all">▶️ Слушать всё</button><button class="btn unit" id="next">Дальше</button></div>`);
    const msgs = $app.querySelectorAll(".msg");
    msgs.forEach((b) => (b.onclick = () => play(d.lines[+b.dataset.i])));
    let stop = false;
    const playAll = async () => {
      stop = false; const gen = audioGen;
      for (let i = 0; i < d.lines.length && !stop && gen === audioGen; i++) {
        msgs.forEach((m) => m.classList.remove("on")); msgs[i].classList.add("on"); msgs[i].scrollIntoView({ block: "nearest", behavior: "smooth" });
        await play(d.lines[i]);
        await new Promise((r) => { const end = () => { player.removeEventListener("ended", end); r(); }; player.addEventListener("ended", end); setTimeout(end, 9000); });
        await new Promise((r) => setTimeout(r, 450));
      }
      msgs.forEach((m) => m.classList.remove("on"));
    };
    document.getElementById("all").onclick = playAll;
    document.getElementById("next").onclick = () => { stop = true; try { player.pause(); } catch (e) {} L.done++; save(); nextEx(); };
    if (S.settings.autoplay) later(playAll, 400);
  }
  function exReply(ex) {
    const d = ex.d, line = d.lines[ex.i], prev = d.lines[ex.i - 1];
    const others = shuffle(MY_LINES.filter((l) => normEn(l.en) !== normEn(line.en) && !d.lines.includes(l))).slice(0, 2);
    const opts = shuffle([line].concat(others));
    shell(`<div class="q-title">Что ответите вы?</div>
      <div class="chat"><button class="msg" id="pv"><span class="who">${WHO[prev.s]}</span>${T(prev)}<span class="m">${esc(prev.ru)}</span></button></div>
      <div class="choices" style="margin-top:14px">${opts.map((o, i) => `<button class="choice" data-i="${i}">${T(o)}</button>`).join("")}</div>`, checkBtn());
    document.getElementById("pv").onclick = () => play(prev);
    auto(prev);
    let sel = -1; const chk = document.getElementById("check");
    $app.querySelectorAll(".choice").forEach((b) => (b.onclick = () => { if (b.dataset.locked) return; $app.querySelectorAll(".choice").forEach((x) => x.classList.remove("sel")); b.classList.add("sel"); sel = +b.dataset.i; chk.disabled = false; }));
    chk.onclick = () => {
      const ok = opts[sel] === line;
      $app.querySelectorAll(".choice").forEach((b) => { b.dataset.locked = 1; const o = opts[+b.dataset.i]; if (o === line) b.classList.add("right"); else if (+b.dataset.i === sel) b.classList.add("wrong"); });
      feedback(ok, { type: "reply", d, i: ex.i, it: line });
    };
  }

  function finishLesson() {
    const perfect = L.mistakes === 0, gained = 10 + (perfect ? 5 : 0);
    S.xp += gained; S.dayXp[today()] = todayXp() + gained;
    const t = today();
    if (S.lastDay !== t) { S.streak = S.lastDay === yesterday() ? S.streak + 1 : 1; S.lastDay = t; }
    if (!L.review) { const r = S.lessons[L.key] || {}; r.done = true; r.n = (r.n || 0) + 1; S.lessons[L.key] = r; }
    if (window.Extra && !L.review) Extra.ev("les", { perfect, lv: (UNITS[L.ui] || {}).lv || 0 });
    Object.keys(S.dayXp).sort().slice(0, -30).forEach((k) => delete S.dayXp[k]);
    save(); sfx("done");
    const acc = Math.round(100 * (L.total / (L.total + L.mistakes)));
    const backTo = L.review ? "#/" : "#/unit/" + L.ui;
    const conf = Array.from({ length: 36 }, (_, i) => `<i style="left:${Math.random() * 100}%;animation-delay:${Math.random() * 0.8}s;animation-duration:${2 + Math.random() * 1.5}s">${["🇬🇧", "⭐", "🎉", "☕", "🇷🇺", "✨"][i % 6]}</i>`).join("");
    $app.innerHTML = `<div class="confetti">${conf}</div><div class="lesson"><div class="end">
      <div class="trophy">${perfect ? "🏆" : "🎉"}</div><h2>${perfect ? "Без ошибок! Perfect!" : "Урок пройден! Well done!"}</h2>
      <div class="muted" style="font-weight:700">${pick(["Каждый день понемногу — так учиться быстрее всего.", "Так держать!", "Ваш английский растёт с каждым уроком.", "Keep calm and carry on! (Сохраняйте спокойствие и продолжайте!)"])}</div>
      <div class="tiles3"><div><b>⭐ ${gained}</b><small>XP</small></div><div><b>🎯 ${acc}%</b><small>Верно</small></div><div><b>🔥 ${curStreak()}</b><small>Дней подряд</small></div></div>
      <div style="text-align:left;margin-top:16px">${weetjeHTML(volgendWeetje())}</div>
      </div><div class="lfoot"><button class="btn unit" id="next">Дальше</button></div></div>`;
    L = null;
    requestAnimationFrame(fitLesson); setTimeout(fitLesson, 120);
    document.getElementById("next").onclick = () => (location.hash = backTo);
  }

  /* ---------------- koppeling met extra.js (medailles, woordenrace, vragen, gesprek naspelen) ---------------- */
  window.APP = {
    get S() { return S; }, setS: (n) => { S = n; }, appId: "RU", save: () => save(), sfx, toast, esc, shuffle, play, player, setColor, topbar, $app, UNITS, DIALOGS, curStreak,
    hasAudio: (it) => !!audioSrc(it), kanLuisteren, luisterRonde, uitslagHTML, stopListen: () => { try { window.Luister && Luister.stop(); } catch (e) {} },
    lang: "ru", T: (it) => T(it), tgt: (it) => it.en, mean: (it) => it.ru, tgtClass: "en", plain: (x) => x,
    me: "Y", meName: "Вы", who: (k) => WHO[k] || k, dTitle: (d) => d.ru,
  };

  /* ---------------- router ---------------- */
  function route() {
    stopAudio();
    stopRec(); stopStory(); if (window.Extra) Extra.stop();
    const h = location.hash.replace(/^#\/?/, "").split("/");
    window.scrollTo(0, 0);
    switch (h[0]) {
      case "unit": return renderUnit(+h[1]);
      case "tip": return renderTip(+h[1]);
      case "words": return renderWords(+h[1]);
      case "settings": return renderSettings();
      case "lesson": return startLesson(+h[1], +h[2]);
      case "dialog": return startDialog(+h[1]);
      case "review": return startReview();
      case "race": return window.Extra ? Extra.race() : renderHome();
      case "medailles": return window.Extra ? Extra.medals() : renderHome();
      case "rol": return window.Extra ? Extra.rol(+h[1]) : renderHome();
      default: return renderHome();
    }
  }
  window.addEventListener("hashchange", route);
  route();

  /* ---------------- web-versie (iPhone) ---------------- */
  // iPhone/Safari speelt geluid pas af na een eerste tik: maak alle spelers één keer "wakker".
  const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
  function unlock() {
    [player, SFX.ok, SFX.bad, SFX.done].forEach((a) => { if (a.src && !a.paused) return; const src = a.getAttribute("src"); const back = () => { if (src) a.src = src; else a.removeAttribute("src"); }; a.src = SILENT; a.play().then(() => { a.pause(); back(); }).catch(back); });
    document.removeEventListener("touchend", unlock); document.removeEventListener("click", unlock);
  }
  document.addEventListener("touchend", unlock, { once: true }); document.addEventListener("click", unlock, { once: true });
  const isWeb = location.protocol.startsWith("http") && !window.Capacitor;
  if (isWeb && "serviceWorker" in navigator) {
    // Bij een nieuwe versie: één keer herladen, zodat iedereen meteen de nieuwste app (en teller) gebruikt.
    if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!sessionStorage.getItem("sw-herladen")) { sessionStorage.setItem("sw-herladen", "1"); location.reload(); }
    });
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  // Anonieme teller (geen persoonsgegevens, geen cookies). Per toestel: één keer "bezoeker" of "nieuw",
  // daarna hooguit één keer per dag "geopend". De getallen staan in Cloudflare (zie functions/api).
  function tel(naam) {
    try {
      const ua = navigator.userAgent;
      const apparaat = /Android/i.test(ua) ? "android"
        : (/iPhone|iPod/.test(ua) ? "iphone"
        : (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "ipad" : "computer"));
      fetch((window.Capacitor ? "https://russisch-engels.pages.dev/" : "") + "api/tel?n=" + naam + "&a=" + apparaat, { keepalive: true, cache: "no-store" }).catch(() => {});
    } catch (e) {}
  }
  (function teller() {
    if (!navigator.onLine) return;
    const appMode = window.Capacitor || window.navigator.standalone || matchMedia("(display-mode: standalone)").matches;
    const once = (flag, naam) => { if (!localStorage.getItem(flag)) { tel(naam); localStorage.setItem(flag, "1"); } };
    try {
      if (!appMode) return once("teller-bezoeker", "bezoeker");
      const android = !!window.Capacitor;
      once("teller-nieuw", android ? "android-nieuw" : "nieuw-geinstalleerd");
      if (localStorage.getItem("teller-dag") !== today()) { tel(android ? "android-geopend" : "app-geopend"); localStorage.setItem("teller-dag", today()); }
    } catch (e) {}
  })();
  // Installeren: zie install.js (installatiescherm voor Android en iPhone).
})();
