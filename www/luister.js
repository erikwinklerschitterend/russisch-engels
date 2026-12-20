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

  // ---- iPhone/iPad: zelf opnemen en de gratis spraakherkenning op onze eigen server (Cloudflare) laten luisteren ----
  // Waarom: sinds iOS 27 raakt de spraakherkenning van Safari én Chrome na één keer "doof": de microfoon gaat aan,
  // maar er komt niets meer binnen, ook niet na opnieuw laden (WebKit-bug 321436). Opnemen zelf werkt wel gewoon.
  // Lukt de server niet (geen internet, gratis daglimiet op), dan valt de app terug op de browserherkenning.
  let wolkOk = IOS && !plug() && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder && window.fetch);
  let opname = null, actx = null;
  // geluidsmeter om te horen wanneer je klaar bent met praten; moet op de iPhone met een tik "ontgrendeld" worden
  const ontgrendel = () => {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      if (!actx) actx = new AC();
      if (actx.state !== "running") actx.resume().catch(() => {});
    } catch (e) {}
  };
  if (wolkOk) ["touchend", "click"].forEach((t) => document.addEventListener(t, ontgrendel, { capture: true, passive: true }));

  function neemOp() {
    return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then((stream) => new Promise((res, rej) => {
      const chunks = []; let rec;
      const sluit = () => stream.getTracks().forEach((t) => { try { t.stop(); } catch (e) {} });
      try { rec = new MediaRecorder(stream); } catch (e) { sluit(); return rej(e); }
      const t0 = Date.now(); let meter = 0, bron = null, praat = false, laatst = 0, vloer = 1;
      const einde = () => { if (rec.state !== "inactive") { try { rec.stop(); } catch (e) {} } };
      rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        clearInterval(meter); try { bron && bron.disconnect(); } catch (e) {} sluit(); opname = null;
        res({ blob: new Blob(chunks, { type: rec.mimeType || "audio/mp4" }), duur: Date.now() - t0 });
      };
      rec.onerror = (e) => { clearInterval(meter); sluit(); opname = null; rej((e && e.error) || new Error("opname")); };
      opname = { stop: einde };
      rec.start();
      // vanzelf stoppen: ±0,9 s stilte nadat je iets zei, of na 6 s als er niets kwam (de stopknop werkt ook)
      try {
        if (actx && actx.state === "running") {
          bron = actx.createMediaStreamSource(stream);
          const an = actx.createAnalyser(); an.fftSize = 1024; bron.connect(an);
          const buf = new Float32Array(an.fftSize);
          meter = setInterval(() => {
            an.getFloatTimeDomainData(buf);
            let som = 0; for (let i = 0; i < buf.length; i++) som += buf[i] * buf[i];
            const rms = Math.sqrt(som / buf.length), nu = Date.now();
            if (nu - t0 < 350) { vloer = Math.min(vloer, rms); return; }
            if (rms > Math.max(0.015, vloer * 4)) { praat = true; laatst = nu; }
            if (praat && nu - laatst > 900) einde();
            else if (!praat && nu - t0 > 6000) einde();
          }, 60);
        }
      } catch (e) {}
      setTimeout(einde, 7500);
    }));
  }
  // opname omzetten naar een klein WAV-bestand (16 kHz mono), dat de server altijd kan lezen
  async function naarWav(blob) {
    const data = await blob.arrayBuffer();
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const c = new OAC(1, 1, 44100);
    const ab = await new Promise((res, rej) => { const p = c.decodeAudioData(data, res, rej); if (p && p.then) p.then(res, rej); });
    const kan0 = ab.getChannelData(0), stap = ab.sampleRate / 16000;
    const n = Math.min(Math.floor(kan0.length / stap), 16000 * 10);
    const pcm = new Int16Array(n);
    for (let i = 0; i < n; i++) {
      const a = Math.floor(i * stap), b = Math.max(a + 1, Math.floor((i + 1) * stap)); let s = 0;
      for (let j = a; j < b && j < kan0.length; j++) s += kan0[j];
      const v = Math.max(-1, Math.min(1, s / (b - a))); pcm[i] = v < 0 ? v * 0x8000 : v * 0x7fff;
    }
    const h = new DataView(new ArrayBuffer(44)), w = (o, t) => { for (let i = 0; i < t.length; i++) h.setUint8(o + i, t.charCodeAt(i)); };
    w(0, "RIFF"); h.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt "); h.setUint32(16, 16, true); h.setUint16(20, 1, true); h.setUint16(22, 1, true);
    h.setUint32(24, 16000, true); h.setUint32(28, 32000, true); h.setUint16(32, 2, true); h.setUint16(34, 16, true); w(36, "data"); h.setUint32(40, n * 2, true);
    return new Blob([h.buffer, pcm.buffer], { type: "audio/wav" });
  }
  async function viaWolk(lang) {
    let o;
    try { o = await neemOp(); }
    catch (e) { const n = (e && e.name) || ""; fout = /NotAllowed|Security/i.test(n) ? "geen toestemming" : "opname: " + (n || e); throw Object.assign(new Error(fout), { microfoon: true }); }
    if (o.duur < 500 || !o.blob.size) { fout = "te kort"; return []; }
    const wav = await naarWav(o.blob);
    const ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(() => ctl && ctl.abort(), 15000);
    let r;
    try { r = await fetch("/api/spraak?taal=" + encodeURIComponent(String(lang).slice(0, 2)), { method: "POST", body: wav, headers: { "Content-Type": "audio/wav" }, signal: ctl ? ctl.signal : undefined }); }
    finally { clearTimeout(tm); }
    if (!r.ok) throw new Error("server " + r.status);
    const j = await r.json().catch(() => ({}));
    const t = String(j.tekst || "").trim();
    if (!t) fout = "geen spraak";
    return t ? [t] : [];
  }

  async function kan() {
    if (kanCache !== null) return kanCache;
    const p = plug();
    if (p) { try { kanCache = !!(await p.available()).available; } catch (e) { kanCache = false; } }
    else kanCache = !!WebSR || wolkOk;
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
    if (wolkOk) {
      ontgrendel();
      await new Promise((w) => setTimeout(w, 300)); // voorbeeldgeluid eerst helemaal stil
      try { return await viaWolk(lang); }
      catch (e) {
        if (e && e.microfoon) throw e; // geen toestemming voor de microfoon: browserherkenning helpt dan ook niet
        wolkOk = false; fout = "server: " + String((e && e.message) || e).slice(0, 30); // vanaf nu de browserherkenning
      }
    }
    if (!WebSR) { fout = fout || "niet ondersteund"; throw new Error("not-supported"); }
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
  function stop() { const p = plug(); if (p) { p.stop().catch(() => {}); } else if (opname) { opname.stop(); } else if (actief) { try { actief.stop(); } catch (e) {} } }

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
