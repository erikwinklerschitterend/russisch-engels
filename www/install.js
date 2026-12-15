/* Installatiescherm: wie de link op een telefoon in de browser opent, installeert eerst de app.
   Daarna werkt de cursist in de geïnstalleerde app (geen adresbalk, geen browsermeldingen).
   - Android (Chrome): knop "Installeren" (of uitleg via ⋮ als Chrome de knop niet aanbiedt)
   - iPhone/iPad: uitleg "Zet op beginscherm" (Safari én Chrome)
   - Computer en de Android-APK: geen scherm. */
(function () {
  const ua = navigator.userAgent;
  const IOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const ANDROID = /android/i.test(ua);
  const STANDALONE = navigator.standalone || matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches;
  const WEB = location.protocol.startsWith("http") && !window.Capacitor;
  let installEvent = null, scherm = null, klaar = false;

  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvent = e; if (scherm) teken(); });
  window.addEventListener("appinstalled", () => { klaar = true; if (scherm) teken(); });

  if (!WEB || STANDALONE || !(IOS || ANDROID)) return;
  try { if (sessionStorage.getItem("install-overslaan")) return; sessionStorage.setItem("a2hs", "1"); } catch (e) {} // oude pop-ups in app.js niet meer tonen

  const FA = /perzisch/i.test(location.hostname) || document.documentElement.lang === "fa";
  const CHROME_IOS = IOS && /CriOS/i.test(ua);
  const naam = (document.querySelector('meta[name="apple-mobile-web-app-title"]') || {}).content || document.title;
  const RU = /russisch/i.test(location.hostname) || document.documentElement.lang === "ru";
  const T = RU ? {
    titel: "📲 Установите приложение", intro: "Этот курс работает как приложение. Установите его один раз и потом всегда открывайте значком — без адресной строки и без лишних сообщений.",
    knop: "Установить", klaar: "✅ Установлено! Теперь откройте приложение значком на главном экране телефона.",
    droid: "1. Нажмите в Chrome вверху справа на <b>три точки ⋮</b>.<br>2. Выберите <b>Установить приложение</b> (или <b>Добавить на главный экран</b>).<br>3. Нажмите <b>Установить</b>.",
    al: "Приложение уже установлено? Тогда откройте его значком на главном экране.",
    safari: "1. Нажмите внизу в Safari на <b>Поделиться ⬆️</b> (иногда она спрятана под <b>⋯</b>).<br>2. Прокрутите вниз и выберите <b>На экран «Домой»</b>.<br>3. Нажмите <b>Добавить</b>.",
    chrome: "1. Нажмите вверху в Chrome на <b>Поделиться ⬆️</b>.<br>2. Прокрутите вниз и выберите <b>На экран «Домой»</b>.<br>3. Нажмите <b>Добавить</b>.",
    daarna: "Потом открывайте приложение новым значком на главном экране.", toch: "Пока продолжить в браузере"
  } : FA ? {
    titel: "📲 برنامه را نصب کنید", intro: "این دوره در برنامه کار می‌کند. یک بار نصب کنید، بعد همیشه با آیکون آن را باز کنید — بدون نوار آدرس و بدون پیام‌های مزاحم.",
    knop: "نصب برنامه", klaar: "✅ نصب شد! حالا برنامه را با آیکون در صفحهٔ اصلی گوشی باز کنید.",
    droid: "۱. بالای صفحه در Chrome روی <b>سه نقطه ⋮</b> بزنید.<br>۲. <b>Install app</b> (نصب برنامه) یا <b>Add to Home screen</b> را انتخاب کنید.<br>۳. روی <b>Install</b> بزنید.",
    al: "برنامه را قبلاً نصب کرده‌اید؟ آن را با آیکونش در صفحهٔ اصلی باز کنید.",
    safari: "۱. در پایین Safari روی <b>اشتراک‌گذاری ⬆️</b> بزنید (گاهی زیر <b>⋯</b> است).<br>۲. پایین‌تر بروید و <b>Add to Home Screen</b> (افزودن به صفحهٔ اصلی) را بزنید.<br>۳. روی <b>Add</b> بزنید.",
    chrome: "۱. در Chrome بالای صفحه روی <b>اشتراک‌گذاری ⬆️</b> بزنید.<br>۲. پایین‌تر بروید و <b>Add to Home Screen</b> (افزودن به صفحهٔ اصلی) را بزنید.<br>۳. روی <b>Add</b> بزنید.",
    daarna: "بعد برنامه را با آیکون جدید در صفحهٔ اصلی باز کنید.", toch: "فعلاً در مرورگر ادامه می‌دهم"
  } : {
    titel: "📲 Installeer de app", intro: "Deze cursus werkt als app. Installeer hem één keer en open hem daarna altijd met het icoontje: geen adresbalk en geen lastige meldingen meer.",
    knop: "Installeren", klaar: "✅ Geïnstalleerd! Open de app nu met het icoontje op het beginscherm van je telefoon.",
    droid: "1. Tik rechtsboven in Chrome op de <b>drie puntjes ⋮</b>.<br>2. Kies <b>App installeren</b> (of <b>Toevoegen aan startscherm</b>).<br>3. Tik op <b>Installeren</b>.",
    al: "Staat de app al op je telefoon? Open hem dan met het icoontje op je beginscherm.",
    safari: "1. Tik onderaan in Safari op <b>Deel ⬆️</b> (soms zit die onder <b>⋯</b>).<br>2. Scroll naar beneden en kies <b>Zet op beginscherm</b>.<br>3. Tik op <b>Voeg toe</b>.",
    chrome: "1. Tik bovenin Chrome op <b>Deel ⬆️</b>.<br>2. Scroll naar beneden en kies <b>Zet op beginscherm</b>.<br>3. Tik op <b>Voeg toe</b>.",
    daarna: "Open de app daarna met het nieuwe icoontje op je beginscherm.", toch: "Nu even in de browser verder"
  };

  function stijl() {
    if (document.getElementById("inst-css")) return;
    const s = document.createElement("style"); s.id = "inst-css";
    s.textContent = `#inst{position:fixed;inset:0;z-index:100000;background:linear-gradient(160deg,#fff6e5,#eef2ff);display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top,0px)) 20px calc(20px + env(safe-area-inset-bottom,0px));overflow:auto;font-family:inherit}
#inst .k{background:#fff;border-radius:24px;box-shadow:0 6px 0 #e3e6f0;padding:24px 22px;max-width:420px;width:100%;text-align:center}
#inst img{width:88px;height:88px;border-radius:22px;box-shadow:0 4px 12px rgba(0,0,0,.15)}
#inst h1{font-size:24px;margin:14px 0 4px}#inst .n{font-weight:800;color:#555;margin-bottom:10px}
#inst p{font-size:16px;line-height:1.5;margin:10px 0}#inst .st{text-align:start;background:#f5f7ff;border-radius:16px;padding:12px 14px;font-size:16px;line-height:1.7}
#inst .bt{display:block;width:100%;border:0;border-radius:18px;padding:16px;font-size:20px;font-weight:900;color:#fff;background:#2ec27e;box-shadow:0 5px 0 #1f9d63;margin:16px 0 6px;cursor:pointer;font-family:inherit}
#inst .zacht{color:#888;font-size:14px}#inst a.toch{display:inline-block;margin-top:14px;color:#999;font-size:13px}`;
    document.head.appendChild(s);
  }
  function teken() {
    let inhoud;
    if (klaar) inhoud = `<p style="font-size:18px;font-weight:800">${T.klaar}</p>`;
    else if (ANDROID && installEvent) inhoud = `<p>${T.intro}</p><button class="bt" id="inst-knop">${T.knop}</button><p class="zacht">${T.al}</p>`;
    else if (ANDROID) inhoud = `<p>${T.intro}</p><div class="st">${T.droid}</div><p class="zacht">${T.al}</p>`;
    else inhoud = `<p>${T.intro}</p><div class="st">${CHROME_IOS ? T.chrome : T.safari}</div><p class="zacht">${T.daarna}</p>`;
    scherm.innerHTML = `<div class="k"${FA ? ' dir="rtl"' : ""}><img src="icons/icon-192.png" alt=""><h1>${T.titel}</h1><div class="n">${naam}</div>${inhoud}<a href="#" class="toch" id="inst-toch">${T.toch}</a></div>`;
    const k = document.getElementById("inst-knop");
    if (k) k.onclick = async () => {
      try { installEvent.prompt(); const r = await installEvent.userChoice; if (r && r.outcome === "accepted") klaar = true; } catch (e) {}
      installEvent = null; teken();
    };
    document.getElementById("inst-toch").onclick = (e) => { e.preventDefault(); try { sessionStorage.setItem("install-overslaan", "1"); } catch (x) {} scherm.remove(); scherm = null; };
  }
  function toon() {
    if (scherm) return; stijl();
    scherm = document.createElement("div"); scherm.id = "inst"; document.body.appendChild(scherm); teken();
    // is de app al geïnstalleerd? (Chrome op Android kan dat vertellen)
    if (navigator.getInstalledRelatedApps) navigator.getInstalledRelatedApps().then((l) => { if (l && l.length && !installEvent && scherm) { klaar = true; teken(); } }).catch(() => {});
  }
  if (document.body) toon(); else document.addEventListener("DOMContentLoaded", toon);
})();
