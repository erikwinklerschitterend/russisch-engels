/* Luister: de app luistert naar wat je zegt en vergelijkt het met de goede zin.
   - Android-app (APK): spraakherkenning van de telefoon via @capacitor-community/speech-recognition
   - Web/iPhone: de spraakherkenning van de browser (Chrome, Safari)
   Werkt het niet (geen internet, geen toestemming, oude telefoon)? Dan valt de app terug op zelf vergelijken. */
(function () {
  const WebSR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const plug = () => { try { const C = window.Capacitor; return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.SpeechRecognition; } catch (e) { return null; } };
  let actief = null, kanCache = null, fout = "";
  // iPhone/iPad: spraakherkenning is daar trager en gevoeliger voor geluid dat net nog speelde
  const IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  // iPhone met Chrome/Firefox/Edge i.p.v. Safari: daar toont de browser bij elke microfoonstart een melding
  const IOS_ANDERE_BROWSER = IOS && /CriOS|FxiOS|EdgiOS|OPiOS/i.test(navigator.userAgent);

  async function kan() {
    if (kanCache !== null) return kanCache;
    const p = plug();
    if (p) { try { kanCache = !!(await p.available()).available; } catch (e) { kanCache = false; } }
    else kanCache = !!WebSR;
    return kanCache;
  }

  // Geeft een lijst met wat de herkenning verstond (beste gok eerst). Gooit een fout als het niet lukt.
  async function luister(lang) {
    fout = "";
    const p = plug();
    if (p) {
      try { const perm = await p.requestPermissions(); if (perm && perm.speechRecognition && perm.speechRecognition !== "granted") throw new Error("not-allowed"); }
      catch (e) { fout = "geen toestemming"; throw new Error("not-allowed"); }
      try { const r = await p.start({ language: lang, maxResults: 5, partialResults: false, popup: false }); const m = (r && r.matches) || []; if (!m.length) fout = "app: leeg"; return m; }
      catch (e) { const m = String((e && e.message) || e); fout = "app: " + m.slice(0, 40); if (/match|speech|7|No match/i.test(m)) return []; throw e; }
    }
    if (!WebSR) { fout = "niet ondersteund"; throw new Error("not-supported"); }
    const poging = () => new Promise((res, rej) => {
      const r = new WebSR(); actief = r;
      r.lang = lang; r.maxAlternatives = 5; r.interimResults = true; r.continuous = false;
      const got = [], tussen = []; let err = null; const t0 = Date.now();
      let stilte = 0;
      r.onresult = (e) => {
        // na ±1,2 s stilte zelf stoppen: op de iPhone komt het eindresultaat anders soms pas veel later (of nooit)
        clearTimeout(stilte); stilte = setTimeout(() => { try { r.stop(); } catch (x) {} }, IOS ? 1200 : 1600);
        for (let i = e.resultIndex || 0; i < e.results.length; i++) {
          const res_ = e.results[i];
          if (res_.isFinal) for (let j = 0; j < res_.length; j++) got.push(res_[j].transcript);
          else if (res_[0] && res_[0].transcript) tussen.push(res_[0].transcript);
        }
      };
      r.onerror = (e) => { fout = e.error || "fout"; if (e.error !== "no-speech" && e.error !== "aborted") err = new Error(e.error); };
      r.onend = () => {
        actief = null; clearTimeout(stilte);
        const uit = got.length ? got : tussen.length ? [tussen[tussen.length - 1]] : []; // korte woorden komen soms alleen als tussenresultaat binnen
        if (err && !uit.length) return rej(err);
        if (!uit.length && !fout) fout = Date.now() - t0 < 900 ? "te snel gestopt" : "geen spraak";
        res({ uit, kort: Date.now() - t0 < 2500 || fout === "aborted" });
      };
      try { r.start(); } catch (e) { actief = null; fout = "start: " + (e.message || e); rej(e); }
      setTimeout(() => { try { r.stop(); } catch (e) {} }, 9000);
    });
    await new Promise((w) => setTimeout(w, IOS ? 650 : 250)); // even wachten tot het voorbeeldgeluid echt stil is (iPhone heeft meer tijd nodig om van afspelen naar opnemen te schakelen)
    let r = await poging();
    if (!r.uit.length && r.kort && !(IOS_ANDERE_BROWSER && fout === "service-not-allowed")) { fout = ""; await new Promise((w) => setTimeout(w, IOS ? 500 : 200)); r = await poging(); } // meteen weer gestopt (bijv. geluid speelde nog): één keer opnieuw
    return r.uit;
  }
  // korte uitleg waarom er niets gehoord werd (helpt bij het opsporen van problemen)
  function uitleg() { return fout ? " (" + fout + ")" : ""; }
  function stop() { const p = plug(); if (p) { p.stop().catch(() => {}); } else if (actief) { try { actief.stop(); } catch (e) {} } }

  // ---- vergelijken ----
  const GETAL = {
    nl: "nul een twee drie vier vijf zes zeven acht negen tien elf twaalf dertien veertien vijftien zestien zeventien achttien negentien twintig".split(" "),
    fr: "zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf vingt".split(" "),
    en: "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" "),
    he: "אפס אחת שתיים שלוש ארבע חמש שש שבע שמונה תשע עשר".split(" ")
  };
  const EIND = { "ך": "כ", "ם": "מ", "ן": "נ", "ף": "פ", "ץ": "צ" };
  function schoon(s, taal, los) {
    s = String(s || "").toLowerCase();
    const g = GETAL[taal]; if (g) s = s.replace(/\b\d{1,2}\b/g, (d) => (+d < g.length ? g[+d] : d));
    s = s.normalize("NFD").replace(/[̀-֑ͯ-ׇ]/g, "").replace(/œ/g, "oe").replace(/[ךםןףץ]/g, (c) => EIND[c]);
    s = s.replace(/[^\p{L}\p{N}]/gu, "");
    if (los && taal === "he") s = s.replace(/[וי]/g, ""); // volle/defectieve spelling maakt niet uit
    return s;
  }
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
    return prev[n];
  }
  function sim(a, b) { return a || b ? 1 - lev(a, b) / Math.max(a.length, b.length) : 0; }
  // score 0..1: hoe dicht wat de app verstond bij de goede zin ligt
  function score(doel, gehoord, taal) {
    let best = 0, wat = gehoord[0] || "";
    for (const h of gehoord) {
      let s = sim(schoon(doel, taal), schoon(h, taal));
      if (taal === "he") s = Math.max(s, sim(schoon(doel, taal, 1), schoon(h, taal, 1)));
      // de zin zit er helemaal in (iemand zei er iets bij)
      if (schoon(h, taal).includes(schoon(doel, taal)) && schoon(doel, taal).length >= 3) s = Math.max(s, 0.9);
      if (s > best) { best = s; wat = h; }
    }
    return { score: best, gehoord: wat, woorden: verschil(doel, wat, taal) };
  }
  // Welke woorden van de goede zin kwamen goed over en welke niet?
  function verschil(doel, gehoord, taal) {
    const dw = String(doel).replace(/\u00a0/g, " ").split(/\s+/).filter((w) => schoon(w, taal));
    const hw = String(gehoord || "").split(/\s+/).map((w) => schoon(w, taal)).filter(Boolean);
    let pos = 0;
    return dw.map((w) => {
      const c = schoon(w, taal), cl = schoon(w, taal, 1); let beste = 0, waar = -1;
      for (let j = Math.max(0, pos - 1); j < Math.min(hw.length, pos + 4); j++) {
        let s = sim(c, hw[j]); if (taal === "he") s = Math.max(s, sim(cl, hw[j].replace(/[וי]/g, "")));
        if (s > beste) { beste = s; waar = j; }
      }
      // samengevoegde woorden (bijv. "s'il vous" als één woord gehoord)
      if (beste < 0.75) for (let j = 0; j < hw.length; j++) if (hw[j].includes(c) && c.length >= 3) { beste = 0.8; waar = j; break; }
      const ok = beste >= 0.75; if (ok) pos = waar + 1;
      return { w: w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ""), ok };
    });
  }
  // te korte doelen (losse letters/klanken) kan de herkenning niet goed beoordelen
  function geschikt(doel, taal) { return schoon(doel, taal).length >= 2; }

  window.Luister = { kan, luister, stop, score, geschikt, verschil, uitleg, iosAndereBrowser: IOS_ANDERE_BROWSER };
})();
