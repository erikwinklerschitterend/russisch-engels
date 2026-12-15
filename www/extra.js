/* Extra's voor de drie taal-apps: medailles + weekdoel, woordenrace (60 s), vragen na een verhaaltje
   en gesprekken naspelen met de microfoon. Gedeeld bestand; elke app geeft via window.APP zijn eigen
   hulpfuncties en taal (lang: "nl" = uitleg in het Nederlands, "fa" = uitleg in het Perzisch). */
(function () {
  const STR = {
    nl: {
      door: "🎁 Deze cursus wordt je aangeboden door <b>Erik Winkler</b>",
      ov: "Voortgang overzetten", ovSub: "Neem je punten en lessen mee naar een andere app of telefoon.",
      ovMaak: "📤 Maak mijn code", ovInv: "📥 Code invoeren", ovKopie: "Kopiëren", ovGekopieerd: "Gekopieerd! Plak de code in de andere app.",
      ovUitleg: "Kopieer deze code en plak hem in de andere app bij Instellingen → Voortgang overzetten → Code invoeren. Je kunt hem ook naar jezelf appen.",
      ovPlak: "Plak hier de code uit je andere app:", ovZet: "Overzetten", ovFout: "Deze code klopt niet. Kopieer hem opnieuw, helemaal.", ovKlaar: (x) => `Gelukt! Je voortgang is overgezet (${x} XP).`, ovApp: "Deze code is van een andere taal-app.",
      week: "Weekdoel", weekDone: "Weekdoel gehaald! 🎉", xpWeek: (x, g) => `${x} van ${g} XP deze week`,
      race: "Woordenrace", raceSub: "Zoveel mogelijk woorden goed in 60 seconden!", medals: "Medailles",
      start: "Start!", record: "Record", newRecord: "Nieuw record! 🎉", good: "Goed", again: "Nog een keer", klaar: "Klaar",
      timeUp: "De tijd is om!", raceTip: "Kies zo snel mogelijk de goede betekenis. Een fout kost geen punten, maar wel tijd.",
      quiz: "Even checken!", qListen: "Luister: wat betekent deze zin?", qMeaning: "Wat betekent deze zin?", qOrder: "Wat doe je eerst?",
      check: "Controleer", next: "Verder", right: ["Goed zo!", "Precies!", "Knap!", "Helemaal goed!"], answer: "Het goede antwoord:", replay: "🔊 Nog eens",
      rol: "Speel het gesprek na", rolSub: (n) => `Jij bent ${n}: zeg jouw zinnen hardop`, yourTurn: "Jouw beurt! Tik op de microfoon en zeg de zin.",
      sayAloud: "Zeg de zin hardop en tik dan op Verder.", model: "Voorbeeld", skip: "Overslaan", rolDone: "Gesprek klaar!", gem: "Uitspraak",
      lines: "Zinnen", newMedal: "Nieuwe medaille!", earned: "Gehaald", notYet: "Nog niet", xp: "XP", luistert: "Luister…",
      medalsSub: (a, b) => `${a} van de ${b} medailles gehaald`, streak: "Dagen op rij"
    },
    ru: {
      door: "🎁 Этот курс вам дарит <b>Erik Winkler</b>",
      ov: "Перенос прогресса", ovSub: "Перенесите баллы и уроки в другое приложение или на другой телефон.",
      ovMaak: "📤 Создать мой код", ovInv: "📥 Ввести код", ovKopie: "Копировать", ovGekopieerd: "Скопировано! Вставьте код в другом приложении.",
      ovUitleg: "Скопируйте этот код и вставьте его в другом приложении: Настройки → Перенос прогресса → Ввести код. Можно отправить его себе в мессенджере.",
      ovPlak: "Вставьте сюда код из другого приложения:", ovZet: "Перенести", ovFout: "Этот код неверный. Скопируйте его ещё раз полностью.", ovKlaar: (x) => `Готово! Прогресс перенесён (${x} XP).`, ovApp: "Этот код от другого языкового приложения.",
      week: "Цель на неделю", weekDone: "Цель недели выполнена! 🎉", xpWeek: (x, g) => `${x} из ${g} XP на этой неделе`,
      race: "Гонка слов", raceSub: "Как можно больше правильных слов за 60 секунд!", medals: "Медали",
      start: "Старт!", record: "Рекорд", newRecord: "Новый рекорд! 🎉", good: "Верно", again: "Ещё раз", klaar: "Готово",
      timeUp: "Время вышло!", raceTip: "Как можно быстрее выбирайте правильное значение. Ошибка не отнимает баллы, но отнимает время.",
      quiz: "Проверим!", qListen: "Послушайте: что значит эта фраза?", qMeaning: "Что значит эта фраза?", qOrder: "Что вы делаете сначала?",
      check: "Проверить", next: "Дальше", right: ["Well done!", "Exactly! Точно!", "Great! Отлично!", "Совершенно верно!"], answer: "Правильный ответ:", replay: "🔊 Ещё раз",
      rol: "Разыграйте диалог", rolSub: (n) => `Ваша роль — ${n === "Вы" ? "вы сами" : n}: говорите свои фразы вслух`, yourTurn: "Ваша очередь! Нажмите на микрофон и скажите фразу.",
      sayAloud: "Скажите фразу вслух и нажмите «Дальше».", model: "Образец", skip: "Пропустить", rolDone: "Диалог окончен!", gem: "Произношение",
      lines: "Фразы", newMedal: "Новая медаль!", earned: "Получено", notYet: "Пока нет", xp: "XP", luistert: "Слушайте…",
      medalsSub: (a, b) => `Получено медалей: ${a} из ${b}`, streak: "Дней подряд"
    },
    fa: {
      door: "🎁 این دوره را <b>اریک وینکلر</b> به شما تقدیم می‌کند<br><span class=\"nl\">Deze cursus wordt je aangeboden door Erik Winkler</span>",
      ov: "انتقال پیشرفت", ovSub: "امتیازها و درس‌های خود را به برنامه یا گوشی دیگری ببرید.",
      ovMaak: "📤 ساختن کد من", ovInv: "📥 وارد کردن کد", ovKopie: "کپی", ovGekopieerd: "کپی شد! کد را در برنامهٔ دیگر بچسبانید.",
      ovUitleg: "این کد را کپی کنید و در برنامهٔ دیگر در تنظیمات ← انتقال پیشرفت ← وارد کردن کد بچسبانید. می‌توانید آن را برای خودتان پیام هم بفرستید.",
      ovPlak: "کد برنامهٔ دیگر را اینجا بچسبانید:", ovZet: "انتقال", ovFout: "این کد درست نیست. لطفاً آن را دوباره کامل کپی کنید.", ovKlaar: (x) => `انجام شد! پیشرفت شما منتقل شد (${x} امتیاز).`, ovApp: "این کد مال یک برنامهٔ زبان دیگر است.",
      week: "هدف هفته", weekDone: "هدف هفته انجام شد! 🎉", xpWeek: (x, g) => `${x} از ${g} امتیاز در این هفته`,
      race: "مسابقهٔ کلمه‌ها", raceSub: "در ۶۰ ثانیه هر چه بیشتر کلمه درست!", medals: "مدال‌ها",
      start: "شروع!", record: "رکورد", newRecord: "رکورد جدید! 🎉", good: "درست", again: "دوباره", klaar: "تمام",
      timeUp: "وقت تمام شد!", raceTip: "معنی درست را هر چه سریع‌تر انتخاب کنید. اشتباه امتیاز کم نمی‌کند، ولی وقت می‌گیرد.",
      quiz: "یک بررسی کوتاه!", qListen: "گوش کنید: این جمله یعنی چه؟", qMeaning: "این جمله یعنی چه؟", qOrder: "اول چه کار می‌کنید؟",
      check: "بررسی", next: "ادامه", right: ["آفرین!", "دقیقاً!", "عالی!", "کاملاً درست!"], answer: "پاسخ درست:", replay: "🔊 دوباره",
      rol: "گفتگو را بازی کنید", rolSub: (n) => `شما ${n} هستید: جمله‌های خود را بلند بگویید`, yourTurn: "نوبت شماست! روی میکروفون بزنید و جمله را بگویید.",
      sayAloud: "جمله را بلند بگویید و بعد «ادامه» را بزنید.", model: "نمونه", skip: "رد شدن", rolDone: "گفتگو تمام شد!", gem: "تلفظ",
      lines: "جمله‌ها", newMedal: "مدال جدید!", earned: "گرفته شد", notYet: "هنوز نه", xp: "امتیاز", luistert: "گوش کنید…",
      medalsSub: (a, b) => `${a} از ${b} مدال گرفته شده`, streak: "روز پشت سر هم"
    }
  };
  // [id, emoji, naam nl, uitleg nl, naam fa, uitleg fa, test]
  const MEDALS = [
    ["les1", "🥇", "Eerste les", "Maak je eerste les af.", "اولین درس", "اولین درس را تمام کنید.", (c) => c.les >= 1],
    ["les10", "📘", "Tien lessen", "Maak tien lessen af.", "ده درس", "ده درس را تمام کنید.", (c) => c.les >= 10],
    ["les50", "📚", "Vijftig lessen", "Maak vijftig lessen af.", "پنجاه درس", "پنجاه درس را تمام کنید.", (c) => c.les >= 50],
    ["perf5", "💎", "Foutloos", "Maak vijf lessen zonder fouten.", "بی‌اشتباه", "پنج درس را بدون اشتباه تمام کنید.", (c) => c.perfect >= 5],
    ["str3", "🔥", "3 dagen op rij", "Oefen drie dagen achter elkaar.", "۳ روز پشت سر هم", "سه روز پشت سر هم تمرین کنید.", (c) => c.streak >= 3],
    ["str7", "🌟", "Een hele week", "Oefen zeven dagen achter elkaar.", "یک هفتهٔ کامل", "هفت روز پشت سر هم تمرین کنید.", (c) => c.streak >= 7],
    ["str30", "👑", "Een maand lang", "Oefen dertig dagen achter elkaar.", "یک ماه کامل", "سی روز پشت سر هم تمرین کنید.", (c) => c.streak >= 30],
    ["verh1", "📖", "Eerste verhaaltje", "Luister je eerste verhaaltje.", "اولین داستان", "به اولین داستان گوش کنید.", (c) => c.story >= 1],
    ["verh20", "🎧", "Verhalenverteller", "Luister twintig verhaaltjes.", "قصه‌گو", "به بیست داستان گوش کنید.", (c) => c.story >= 20],
    ["rec1", "👩‍🍳", "Eerste recept", "Luister je eerste recept.", "اولین دستور پخت", "به اولین دستور پخت گوش کنید.", (c) => c.recipes >= 1],
    ["rec5", "🍽️", "Chef-kok", "Luister vijf verschillende recepten.", "سرآشپز", "به پنج دستور پخت مختلف گوش کنید.", (c) => c.recipes >= 5],
    ["spr25", "🗣️", "Goed verstaanbaar", "Spreek 25 keer een zin perfect uit.", "تلفظ خوب", "۲۵ بار یک جمله را عالی تلفظ کنید.", (c) => c.spreek >= 25],
    ["spr100", "🎙️", "Spreekkampioen", "Spreek 100 keer een zin perfect uit.", "قهرمان صحبت", "۱۰۰ بار یک جمله را عالی تلفظ کنید.", (c) => c.spreek >= 100],
    ["race10", "⚡", "Snel!", "Haal 10 goed in de woordenrace.", "سریع!", "در مسابقهٔ کلمه‌ها ۱۰ جواب درست بدهید.", (c) => c.raceBest >= 10],
    ["race25", "🏎️", "Bliksemsnel", "Haal 25 goed in de woordenrace.", "مثل برق", "در مسابقهٔ کلمه‌ها ۲۵ جواب درست بدهید.", (c) => c.raceBest >= 25],
    ["rol1", "🎭", "Acteur", "Speel een gesprek na.", "بازیگر", "یک گفتگو را بازی کنید.", (c) => c.rol >= 1],
    ["rol5", "🎬", "Hoofdrol", "Speel vijf gesprekken na.", "نقش اول", "پنج گفتگو را بازی کنید.", (c) => c.rol >= 5],
    ["quiz10", "🧠", "Goed geluisterd", "Beantwoord tien keer alle vragen na een verhaaltje goed.", "خوب گوش دادید", "ده بار همهٔ سؤال‌های بعد از داستان را درست جواب دهید.", (c) => c.quiz >= 10],
    ["week1", "🏁", "Weekdoel", "Haal je weekdoel.", "هدف هفته", "به هدف هفته برسید.", (c) => c.weeks >= 1],
    ["lv2", "🌳", "Op hoog niveau", "Maak een les van Vergevorderd af.", "سطح بالا", "یک درس از سطح پیشرفته را تمام کنید.", (c) => c.lv2 >= 1]
  ];
  // Russische namen en uitleg van de medailles
  const MEDAL_RU = { les1: ["Первый урок", "Пройдите первый урок."], les10: ["Десять уроков", "Пройдите десять уроков."], les50: ["Пятьдесят уроков", "Пройдите пятьдесят уроков."],
    perf5: ["Без ошибок", "Пройдите пять уроков без ошибок."], str3: ["3 дня подряд", "Занимайтесь три дня подряд."], str7: ["Целая неделя", "Занимайтесь семь дней подряд."],
    str30: ["Целый месяц", "Занимайтесь тридцать дней подряд."], verh1: ["Первая история", "Послушайте первую историю."], verh20: ["Рассказчик", "Послушайте двадцать историй."],
    rec1: ["Первый рецепт", "Послушайте первый рецепт."], rec5: ["Шеф-повар", "Послушайте пять разных рецептов."], spr25: ["Чёткая речь", "25 раз произнесите фразу отлично."],
    spr100: ["Чемпион речи", "100 раз произнесите фразу отлично."], race10: ["Быстро!", "Наберите 10 правильных ответов в гонке слов."], race25: ["Молниеносно", "Наберите 25 правильных ответов в гонке слов."],
    rol1: ["Актёр", "Разыграйте один диалог."], rol5: ["Главная роль", "Разыграйте пять диалогов."], quiz10: ["Внимательный слушатель", "Десять раз ответьте правильно на все вопросы после истории."],
    week1: ["Цель недели", "Выполните цель на неделю."], lv2: ["Высокий уровень", "Пройдите урок продвинутого уровня."] };
  const mNaam = (m) => A().lang === "ru" && MEDAL_RU[m[0]] ? MEDAL_RU[m[0]][0] : A().lang === "fa" ? m[4] : m[2];
  const mUitleg = (m) => A().lang === "ru" && MEDAL_RU[m[0]] ? MEDAL_RU[m[0]][1] : A().lang === "fa" ? m[5] : m[3];
  const css = `
.xby{text-align:center;font-size:14px;font-weight:700;color:var(--muted,#666);margin:-4px 0 12px;line-height:1.5}
.xcard{background:#fff;border-radius:22px;padding:14px;margin:0 0 14px;box-shadow:0 4px 0 var(--line,#e6e6f0)}
.xcard .wk{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 10px}
.xcard .wk b{font-size:16px}.xcard .wk small{color:var(--muted,#777);font-weight:700}
.xbar{flex-basis:100%;height:12px;border-radius:8px;background:#eee;overflow:hidden}
.xbar i{display:block;height:100%;background:linear-gradient(90deg,#ffb300,#ff7043);border-radius:8px}
.xbtns{display:flex;gap:10px;margin-top:12px}
.xbtns button{flex:1;border:0;border-radius:16px;padding:10px 6px;background:#f4f1ff;font:inherit;font-weight:800;display:flex;flex-direction:column;align-items:center;gap:2px;box-shadow:0 3px 0 #e2dcff;cursor:pointer}
.xbtns button .e{font-size:26px}.xbtns button small{font-weight:700;color:var(--muted,#777);font-size:12px}
.medgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}
.med{background:#fff;border-radius:18px;padding:12px 8px;text-align:center;box-shadow:0 4px 0 var(--line,#e6e6f0)}
.med .e{font-size:40px;display:block}.med b{display:block;font-size:14px;margin-top:4px}.med small{display:block;font-size:12px;color:var(--muted,#777);margin-top:2px}
.med.off .e{filter:grayscale(1);opacity:.35}.med.off b{color:#999}
.medpop{position:fixed;left:50%;top:22%;transform:translateX(-50%) scale(.6);opacity:0;z-index:60;background:#fff;border-radius:26px;padding:18px 26px;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.25);transition:.35s cubic-bezier(.2,1.4,.4,1)}
.medpop.on{transform:translateX(-50%) scale(1);opacity:1}
.medpop .e{font-size:64px;display:block}.medpop small{display:block;color:#ff7043;font-weight:900;letter-spacing:.5px}.medpop b{font-size:20px}
.race-top{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.race-time{flex:1;height:14px;border-radius:9px;background:#eee;overflow:hidden}.race-time i{display:block;height:100%;background:linear-gradient(90deg,#43a047,#ffb300,#e53935);transition:width .25s linear}
.race-score{font-size:26px;font-weight:900;min-width:52px;text-align:center}
.race-word{background:#fff;border-radius:22px;padding:18px 12px;text-align:center;box-shadow:0 4px 0 var(--line,#e6e6f0);margin-bottom:14px}
.race-word .big{font-size:30px;font-weight:900}
.race-word .he,.race-word .nl,.race-word .fr,.race-word .en{display:block;font-size:34px;font-weight:900}
.race-word .tr{display:block;font-size:16px;font-weight:600;color:var(--muted,#777)}
.choices.grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.choices.grid2 .choice{text-align:center;font-size:17px;min-height:64px}
.xtip{position:relative;background:#fff4c7;border:2px solid #f2c230;border-radius:16px;padding:12px 40px 12px 14px;margin:0 0 10px;font-size:15px;line-height:1.4}.xtip .x{position:absolute;top:6px;inset-inline-end:6px;border:0;background:none;font-size:18px;cursor:pointer;color:#666}.quiz-sent{background:#fff4c7;border:3px solid #f2c230;border-radius:20px;padding:14px;box-shadow:0 4px 0 #d9a91c;margin:8px 0 16px;font-size:21px;font-weight:900;position:relative}.quiz-sent::before{content:"❓";position:absolute;top:-13px;inset-inline-end:12px;font-size:20px;background:#fff4c7;border-radius:50%;line-height:1;padding:2px}.quiz-sent + .choices,#qp + .choices{border-top:2px dashed #cfd6e6;padding-top:16px}
.rol-turn{background:#fffbea;border:3px dashed #ffb300;border-radius:20px;padding:12px;margin-top:12px;text-align:center}
.rol-turn .rec{width:92px;height:92px;font-size:40px;margin:8px auto}
.lfoot.ok{background:var(--green-l,#e8f8ec)}.lfoot.bad{background:var(--red-l,#fdecee)}
`;
  let styled = false;
  function style() { if (styled) return; styled = true; const s = document.createElement("style"); s.textContent = css; document.head.appendChild(s); }
  const A = () => window.APP;
  const t = (k, ...x) => { const v = STR[A().lang][k]; return typeof v === "function" ? v(...x) : v; };
  const N = (n) => (A().num ? A().num(n) : String(n));
  const rnd = (a) => a[Math.floor(Math.random() * a.length)];

  /* ---------- tellers, XP, weekdoel, medailles ---------- */
  function X() {
    const S = A().S;
    if (!S.ex) S.ex = {};
    const e = S.ex;
    e.c = Object.assign({ les: 0, perfect: 0, story: 0, recipes: 0, spreek: 0, raceBest: 0, rol: 0, quiz: 0, weeks: 0, lv2: 0 }, e.c || {});
    e.med = e.med || {}; e.recs = e.recs || {}; e.race = e.race || {};
    return e;
  }
  const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  function weekDays() { const d = new Date(), wd = (d.getDay() + 6) % 7, out = []; for (let i = 0; i <= wd; i++) { const x = new Date(d); x.setDate(d.getDate() - wd + i); out.push(ymd(x)); } return out; }
  const weekId = () => weekDays()[0];
  const weekGoal = () => (A().S.goal || 20) * 5;
  const weekXp = () => weekDays().reduce((s, k) => s + ((A().S.dayXp || {})[k] || 0), 0);
  function addXP(n) {
    const S = A().S; if (!n) return;
    const td = ymd(new Date()), y = new Date(); y.setDate(y.getDate() - 1);
    S.xp = (S.xp || 0) + n; S.dayXp = S.dayXp || {}; S.dayXp[td] = (S.dayXp[td] || 0) + n;
    if (S.lastDay !== td) { S.streak = S.lastDay === ymd(y) ? (S.streak || 0) + 1 : 1; S.lastDay = td; }
  }
  function check() {
    const e = X(), c = Object.assign({}, e.c, { streak: A().curStreak() });
    if (weekXp() >= weekGoal() && e.weekDone !== weekId()) { e.weekDone = weekId(); e.c.weeks++; c.weeks = e.c.weeks; }
    const nieuw = MEDALS.filter((m) => !e.med[m[0]] && m[6](c));
    nieuw.forEach((m) => (e.med[m[0]] = ymd(new Date())));
    A().save();
    nieuw.forEach((m, i) => setTimeout(() => pop(m), 900 + i * 3200));
  }
  function pop(m) {
    style();
    const fa = A().lang === "fa", d = document.createElement("div");
    d.className = "medpop"; d.innerHTML = `<span class="e">${m[1]}</span><small>${t("newMedal")}</small><b>${mNaam(m)}</b>`;
    document.body.appendChild(d); requestAnimationFrame(() => d.classList.add("on"));
    A().sfx("done"); d.onclick = () => d.remove();
    setTimeout(() => { d.classList.remove("on"); setTimeout(() => d.remove(), 400); }, 2800);
  }
  function ev(type, o) {
    o = o || {}; const e = X();
    if (type === "les") { e.c.les++; if (o.perfect) e.c.perfect++; if (o.lv === 2) e.c.lv2++; }
    if (type === "story") { e.c.story++; if (o.recept && !e.recs[o.sid]) { e.recs[o.sid] = 1; e.c.recipes = Object.keys(e.recs).length; } }
    if (type === "spreek") e.c.spreek++;
    if (type === "race") e.c.raceBest = Math.max(e.c.raceBest, o.score || 0);
    if (type === "rol") e.c.rol++;
    if (type === "quiz" && o.perfect) e.c.quiz++;
    check();
  }

  /* ---------- startscherm-kaart ---------- */
  function homeHTML() {
    style(); const e = X();
    const x = weekXp(), g = weekGoal(), p = Math.min(100, Math.round((x / g) * 100)), n = Object.keys(e.med).length;
    // iPhone in Chrome (of andere browser dan Safari): eenmalige tip, met een kruisje weg te tikken
    let tip = "";
    try {
      if (window.Luister && Luister.iosAndereBrowser && !localStorage.getItem("ios-safari-tip-weg")) {
        const fa = A().lang === "fa";
        tip = `<div class="xtip" ${fa ? 'dir="rtl"' : ""}><button class="x" onclick="try{localStorage.setItem('ios-safari-tip-weg','1')}catch(e){};this.parentNode.remove()">✕</button><b>📱 ${fa ? "نکته برای آیفون" : A().lang === "ru" ? "Совет для iPhone" : "Tip voor je iPhone"}</b><br>${A().lang === "ru" ? "Откройте приложение в <b>Safari</b> и через кнопку «Поделиться» ⬆️ выберите <b>На экран «Домой»</b>. Тогда микрофон работает лучше и не будет постоянного сообщения о доступе к микрофону." : fa
          ? "این برنامه را در <b>Safari</b> باز کنید و با دکمهٔ اشتراک‌گذاری «افزودن به صفحهٔ اصلی» را بزنید. آن‌وقت میکروفون بهتر کار می‌کند و هر بار پیام «اجازهٔ میکروفون» بالای صفحه نمی‌آید."
          : "Open deze app in <b>Safari</b> en kies via de deelknop ⬆️ <b>Zet op beginscherm</b>. Dan werkt de microfoon beter en krijg je niet steeds de melding “Microfoontoegang toegestaan”."}</div>`;
      }
    } catch (e) {}
    return `${tip}<div class="xby">${t("door")}</div><div class="xcard"><div class="wk"><b>🗓️ ${t("week")}</b><small>${x >= g ? t("weekDone") : t("xpWeek", N(x), N(g))}</small><div class="xbar"><i style="width:${p}%"></i></div></div>
      <div class="xbtns"><button onclick="location.hash='#/race'"><span class="e">⚡</span>${t("race")}<small>${t("record")}: ${N(e.race[A().S.level || 0] || 0)}</small></button>
      <button onclick="location.hash='#/medailles'"><span class="e">🏅</span>${t("medals")}<small>${N(n)} / ${N(MEDALS.length)}</small></button></div></div>`;
  }

  /* ---------- medailles ---------- */
  function medals() {
    style(); const a = A(), e = X(), fa = a.lang === "fa";
    a.setColor("#ffb300");
    const n = Object.keys(e.med).length;
    a.$app.innerHTML = a.topbar("🏅 " + t("medals"), t("medalsSub", N(n), N(MEDALS.length)), true) + `<div class="page"><div class="medgrid">${MEDALS.map((m) => {
      const ok = e.med[m[0]];
      return `<div class="med ${ok ? "" : "off"}"><span class="e">${m[1]}</span><b>${mNaam(m)}</b><small>${mUitleg(m)}</small>${ok ? `<small>✅ ${t("earned")}</small>` : ""}</div>`;
    }).join("")}</div></div>`;
  }

  /* ---------- woordenrace ---------- */
  let raceTimer = 0;
  function racePool() {
    const a = A(), lv = a.S.level || 0;
    const words = (u) => (u.items || []).filter((it) => it.w && !it.L && a.mean(it));
    let pool = a.UNITS.filter((u) => (u.lv || 0) === lv).flatMap(words);
    if (pool.length < 8) pool = a.UNITS.flatMap(words);
    return pool;
  }
  function race() {
    style(); const a = A(), e = X(), lv = a.S.level || 0;
    a.setColor("#ff7043");
    a.$app.innerHTML = a.topbar("⚡ " + t("race"), t("raceSub"), true) + `<div class="page"><div class="end" style="min-height:60vh">
      <div class="trophy">⚡</div><h2>${t("race")}</h2><p class="muted" style="font-weight:700;max-width:420px">${t("raceTip")}</p>
      <div class="tiles3"><div><b>🏆 ${N(e.race[lv] || 0)}</b><small>${t("record")}</small></div><div><b>⏱️ ${N(60)}</b><small>sec</small></div></div>
      <button class="btn" id="go" style="max-width:420px">${t("start")}</button></div></div>`;
    document.getElementById("go").onclick = raceRun;
  }
  function raceRun() {
    const a = A(), pool = racePool(), lv = a.S.level || 0;
    let score = 0, end = Date.now() + 60000, cur = null, busy = false, last = null;
    a.$app.innerHTML = `<div class="lesson"><div class="lbar"><button class="close" id="xq" aria-label="Stoppen">✕</button><div class="race-top" style="flex:1;margin:0"><div class="race-time"><i id="rt" style="width:100%"></i></div><div class="race-score" id="rsc">${N(0)}</div></div></div>
      <div class="lbody"><div class="race-word" id="rw"></div><div class="choices grid2" id="rc"></div></div></div>`;
    document.getElementById("xq").onclick = () => { clearInterval(raceTimer); location.hash = "#/"; };
    const rw = document.getElementById("rw"), rc = document.getElementById("rc");
    function next() {
      let it; do { it = rnd(pool); } while (pool.length > 4 && last && a.mean(it) === a.mean(last));
      last = it; cur = it; busy = false;
      const opts = [it]; const used = new Set([a.mean(it)]);
      for (const o of a.shuffle(pool)) { if (opts.length >= 4) break; if (!used.has(a.mean(o))) { used.add(a.mean(o)); opts.push(o); } }
      const sh = a.shuffle(opts);
      rw.innerHTML = `<div class="big">${a.T(it)}</div>`;
      rc.innerHTML = sh.map((o, i) => `<button class="choice" data-i="${i}"><span class="mean">${a.esc(a.mean(o))}</span></button>`).join("");
      a.play(it);
      rc.querySelectorAll(".choice").forEach((b) => (b.onclick = () => {
        if (busy) return; busy = true;
        const o = sh[+b.dataset.i];
        if (o === cur) { score++; document.getElementById("rsc").textContent = N(score); b.classList.add("right"); a.sfx("ok"); setTimeout(next, 280); }
        else { b.classList.add("wrong"); rc.querySelectorAll(".choice").forEach((x) => { if (sh[+x.dataset.i] === cur) x.classList.add("right"); }); a.sfx("bad"); setTimeout(next, 1100); }
      }));
    }
    next();
    clearInterval(raceTimer);
    raceTimer = setInterval(() => {
      const left = Math.max(0, end - Date.now()), el = document.getElementById("rt");
      if (!el) return clearInterval(raceTimer);
      el.style.width = (left / 600) + "%";
      if (left <= 0) { clearInterval(raceTimer); raceEnd(score, lv); }
    }, 200);
  }
  function raceEnd(score, lv) {
    const a = A(), e = X(), rec = score > (e.race[lv] || 0);
    if (rec) e.race[lv] = score;
    addXP(Math.min(score, 15)); a.save(); a.sfx("done");
    a.$app.innerHTML = `<div class="lesson"><div class="end"><div class="trophy">${rec ? "🏆" : "⚡"}</div><h2>${t("timeUp")}</h2>
      ${rec ? `<div style="font-weight:900;color:#ff7043">${t("newRecord")}</div>` : ""}
      <div class="tiles3"><div><b>✅ ${N(score)}</b><small>${t("good")}</small></div><div><b>🏆 ${N(e.race[lv] || 0)}</b><small>${t("record")}</small></div><div><b>⭐ ${N(Math.min(score, 15))}</b><small>${t("xp")}</small></div></div>
      </div><div class="lfoot" style="display:flex;gap:10px"><button class="btn ghost" id="home">${t("klaar")}</button><button class="btn" id="again">${t("again")}</button></div></div>`;
    document.getElementById("home").onclick = () => (location.hash = "#/");
    document.getElementById("again").onclick = raceRun;
    ev("race", { score });
  }

  /* ---------- vragen na een verhaaltje ---------- */
  let qAudio = null, qStop = 0;
  function stop() { clearInterval(raceTimer); clearTimeout(qStop); if (qAudio) { try { qAudio.pause(); } catch (e) {} qAudio = null; } }
  function segment(sid, si) {
    const a = (window.STORY_AUDIO || {})[sid], st = window.STORIES[sid];
    if (!a || !a.w) return null;
    let k = 0; for (let i = 0; i < si; i++) k += st.z[i][0].split(" ").length;
    const n = st.z[si][0].split(" ").length, w0 = a.w[k], w1 = a.w[k + n - 1];
    if (!w0 || !w1) return null;
    const nxt = a.w[k + n];
    return { f: a.f, s: Math.max(0, w0[0] - 0.08), e: nxt ? Math.min(w1[1] + 0.3, nxt[0] - 0.12) : w1[1] + 0.3 };
  }
  // Het verhaaltje als blob laden: daarin kan altijd gezocht worden, ook als het bestand uit de offline-cache komt
  // (de offline-cache ondersteunt geen 'bereik'-verzoeken, waardoor de telefoon anders vooraan begon).
  const BLOBS = {};
  function blobUrl(f) { return BLOBS[f] || (BLOBS[f] = fetch("audio/" + f).then((r) => r.blob()).then((b) => URL.createObjectURL(b))); }
  async function playSeg(seg) {
    stop(); if (!seg) return;
    try { A().player.pause(); } catch (e) {}
    let url; try { url = await blobUrl(seg.f); } catch (e) { url = "audio/" + seg.f; }
    const au = (qAudio = new Audio(url));
    const zoek = () => { try { if (Math.abs(au.currentTime - seg.s) > 0.3) au.currentTime = seg.s; } catch (e) {} };
    let gestart = false;
    au.addEventListener("loadedmetadata", zoek, { once: true });
    au.addEventListener("canplay", () => { if (gestart) return; gestart = true; zoek(); au.play().catch(() => {}); });
    let eind = 0;
    const plan = () => { clearTimeout(eind); eind = setTimeout(() => { if (au.currentTime >= seg.e - 0.15) au.pause(); else plan(); }, Math.max(30, (seg.e - au.currentTime) * 1000)); };
    au.addEventListener("playing", plan);
    au.addEventListener("seeked", () => { if (!au.paused) plan(); });
    au.addEventListener("timeupdate", () => {
      if (au.currentTime < seg.s - 0.4) { zoek(); return; }
      if (au.currentTime >= seg.e) au.pause();
    });
    qStop = setTimeout(() => { try { au.pause(); } catch (e) {} }, (seg.e - seg.s) * 1000 + 6000);
    au.load();
  }
  function quiz(sid, done) {
    style();
    const a = A(), st = (window.STORIES || {})[sid];
    const recept = !!(window.RECEPTEN && window.RECEPTEN[sid]);
    if (!st || st.z.length < 3) { ev("story", { sid, recept }); return done(); }
    const z = st.z, n = z.length, tr = (i) => z[i][z[i].length - 1];
    const idx = a.shuffle([...Array(n).keys()]);
    const opts3 = (k) => a.shuffle([k].concat(a.shuffle(idx.filter((x) => x !== k && tr(x) !== tr(k))).slice(0, 2)));
    const Q = [];
    Q.push({ type: "listen", k: idx[0], o: opts3(idx[0]) });
    Q.push({ type: "meaning", k: idx[1], o: opts3(idx[1]) });
    if (recept && n >= 5) { const s = a.shuffle([...Array(n - 2).keys()].map((x) => x + 1)).slice(0, 2).sort((p, q) => p - q); Q.push({ type: "order", k: s[0], o: a.shuffle(s) }); }
    else Q.push({ type: "listen", k: idx[2], o: opts3(idx[2]) });
    let qi = 0, goed = 0;
    function show() {
      if (qi >= Q.length) { stop(); const perfect = goed === Q.length; addXP(goed); a.save(); X().c.story++; if (recept) X().recs[sid] = 1; X().c.recipes = Object.keys(X().recs).length; ev("quiz", { perfect }); return done(); }
      const q = Q[qi], pct = Math.round((qi / Q.length) * 100);
      const title = q.type === "listen" ? t("qListen") : q.type === "meaning" ? t("qMeaning") : t("qOrder");
      const top = q.type === "listen" ? `<button class="btn blue" id="qp" style="width:auto;margin:0 auto 12px;display:block">${t("replay")}</button>`
        : q.type === "meaning" ? `<div class="quiz-sent"><span class="${a.tgtClass}">${a.esc(a.plain(z[q.k][0]))}</span></div>` : "";
      a.$app.innerHTML = `<div class="lesson"><div class="lbar"><button class="close" id="xq" aria-label="Sluiten">✕</button><div class="pbar"><i style="width:${pct}%"></i></div></div>
        <div class="lbody"><div class="q-title">🧠 ${title}</div>${top}<div class="choices">${q.o.map((o, i) => `<button class="choice" data-i="${i}"><span class="mean">${a.esc(tr(o))}</span></button>`).join("")}</div></div>
        <div class="lfoot" id="foot"><button class="btn" id="check" disabled>${t("check")}</button></div></div>`;
      document.getElementById("xq").onclick = () => { stop(); ev("story", { sid, recept }); done(); };
      if (q.type === "listen") { const seg = segment(sid, q.k); document.getElementById("qp").onclick = () => playSeg(seg); setTimeout(() => playSeg(seg), 300); }
      let sel = -1; const chk = document.getElementById("check");
      a.$app.querySelectorAll(".choice").forEach((b) => (b.onclick = () => { if (b.dataset.locked) return; a.$app.querySelectorAll(".choice").forEach((x) => x.classList.remove("sel")); b.classList.add("sel"); sel = +b.dataset.i; chk.disabled = false; }));
      chk.onclick = () => {
        const ok = q.o[sel] === q.k; if (ok) goed++;
        a.$app.querySelectorAll(".choice").forEach((b) => { b.dataset.locked = 1; const o = q.o[+b.dataset.i]; if (o === q.k) b.classList.add("right"); else if (+b.dataset.i === sel) b.classList.add("wrong"); });
        const foot = document.getElementById("foot"); foot.className = "lfoot " + (ok ? "ok" : "bad");
        foot.innerHTML = `<div class="fb"><span class="em">${ok ? "✅" : "❌"}</span><div style="flex:1"><b>${ok ? rnd(t("right")) : t("answer")}</b>${ok ? "" : `<div class="solm">${a.esc(tr(q.k))}</div>`}</div></div><button class="btn ${ok ? "" : "red"}" id="qn">${t("next")}</button>`;
        a.sfx(ok ? "ok" : "bad");
        document.getElementById("qn").onclick = () => { qi++; show(); };
      };
    }
    show();
  }

  /* ---------- gesprek naspelen ---------- */
  function rolRow(ui) {
    const a = A(), u = a.UNITS[ui]; if (!u || !a.DIALOGS[u.id]) return "";
    return `<button class="row" onclick="location.hash='#/rol/${ui}'"><span class="ic">🎭</span><span class="tx"><b>${t("rol")}</b><small>${t("rolSub", a.meName)}</small></span></button>`;
  }
  function rol(ui) {
    style();
    const a = A(), u = a.UNITS[ui], d = u && a.DIALOGS[u.id];
    if (!d) return (location.hash = "#/");
    a.setColor(u.color || "#7c4dff");
    const lines = d.lines, scores = [];
    let i = 0, alive = true;
    a.$app.innerHTML = `<div class="lesson"><div class="lbar"><button class="close" id="xq" aria-label="Sluiten">✕</button><div class="pbar"><i id="rp" style="width:0%"></i></div></div>
      <div class="lbody"><div class="q-title">🎭 ${a.esc(a.dTitle(d))}</div><div class="chat" id="ch"></div><div id="turn"></div></div>
      <div class="lfoot" id="foot"><button class="btn" id="rnext" disabled>${t("next")}</button></div></div>`;
    const ch = document.getElementById("ch"), turn = document.getElementById("turn"), nxt = document.getElementById("rnext");
    document.getElementById("xq").onclick = () => { alive = false; a.stopListen(); location.hash = "#/unit/" + ui; };
    const bubble = (l, me) => { const b = document.createElement("button"); b.className = "msg" + (me ? " me" : ""); b.innerHTML = `<span class="who">${a.who(l.s)}</span>${a.T(l)}<span class="m mean">${a.esc(a.mean(l))}</span>`; b.onclick = () => a.play(l); ch.appendChild(b); b.scrollIntoView({ block: "nearest", behavior: "smooth" }); return b; };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    async function playWait(l) {
      if (a.hasAudio && !a.hasAudio(l)) { await wait(1600); return; } // nog geen opname: even lezen en door
      await a.play(l);
      await new Promise((r) => { const p = a.player, end = () => { p.removeEventListener("ended", end); r(); }; p.addEventListener("ended", end); setTimeout(end, 9000); });
    }
    async function step() {
      const rp = document.getElementById("rp"); if (!alive || !rp) return; // intussen weggeklikt
      rp.style.width = Math.round((i / lines.length) * 100) + "%";
      if (i >= lines.length) return finish();
      const l = lines[i];
      if (l.s !== a.me) { const b = bubble(l, false); b.classList.add("on"); await playWait(l); b.classList.remove("on"); await wait(350); i++; return step(); }
      const b = bubble(l, true); b.classList.add("on");
      const kan = a.kanLuisteren(l) && (await window.Luister.kan().catch(() => false));
      turn.innerHTML = `<div class="rol-turn">${kan ? `<b>${t("yourTurn")}</b><button class="rec" id="mic">🎤</button><div class="muted" id="rs" style="font-weight:700"></div><div id="us"></div>` : `<b>${t("sayAloud")}</b>`}
        <div class="spkrow" style="margin-top:8px;justify-content:center;display:flex;gap:8px"><button class="btn blue" id="mod" style="width:auto">🔊 ${t("model")}</button>${kan ? `<button class="btn ghost" id="sk" style="width:auto">${t("skip")}</button>` : ""}</div></div>`;
      turn.scrollIntoView({ block: "nearest" });
      document.getElementById("mod").onclick = () => a.play(l);
      nxt.disabled = kan; let best = 0, n = 0, bezig = false;
      const verder = () => { a.stopListen(); scores.push(kan ? best : null); b.classList.remove("on"); turn.innerHTML = ""; nxt.disabled = true; nxt.onclick = null; i++; step(); };
      nxt.onclick = verder;
      if (kan) {
        document.getElementById("sk").onclick = verder;
        const mic = document.getElementById("mic"), rs = document.getElementById("rs");
        mic.onclick = async () => {
          if (bezig) { a.stopListen(); return; }
          bezig = true; const r = await a.luisterRonde(mic, rs, a.tgt(l)); bezig = false;
          if (r === "stuk") { nxt.disabled = false; return; }
          if (!r) return;
          n++; best = Math.max(best, r.score);
          document.getElementById("us").innerHTML = a.uitslagHTML(r, n); rs.textContent = "";
          a.sfx(r.score >= 0.7 ? "ok" : "bad");
          if (r.score >= 0.92) ev("spreek");
          if (r.score >= 0.7 || n >= 2) nxt.disabled = false;
        };
      }
    }
    function finish() {
      const sc = scores.filter((x) => x !== null), gem = sc.length ? Math.round((sc.reduce((p, q) => p + q, 0) / sc.length) * 100) : null;
      addXP(10); a.save(); a.sfx("done");
      a.$app.innerHTML = `<div class="lesson"><div class="end"><div class="trophy">🎭</div><h2>${t("rolDone")}</h2>
        <div class="tiles3"><div><b>💬 ${N(lines.filter((l) => l.s === a.me).length)}</b><small>${t("lines")}</small></div>${gem !== null ? `<div><b>🎯 ${N(gem)}%</b><small>${t("gem")}</small></div>` : ""}<div><b>⭐ ${N(10)}</b><small>${t("xp")}</small></div></div>
        </div><div class="lfoot"><button class="btn unit" id="rk">${t("next")}</button></div></div>`;
      document.getElementById("rk").onclick = () => (location.hash = "#/unit/" + ui);
      ev("rol");
    }
    setTimeout(step, 300);
  }


  /* ---------- voortgang overzetten (code kopiëren en plakken) ---------- */
  async function zip(txt) {
    if (window.CompressionStream) {
      const cs = new Blob([txt]).stream().pipeThrough(new CompressionStream("gzip"));
      const buf = new Uint8Array(await new Response(cs).arrayBuffer()); let b = "";
      for (let i = 0; i < buf.length; i += 0x8000) b += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
      return "Z" + btoa(b);
    }
    return "J" + btoa(unescape(encodeURIComponent(txt)));
  }
  async function unzip(code) {
    const k = code[0], b = atob(code.slice(1));
    if (k === "J") return decodeURIComponent(escape(b));
    const bytes = Uint8Array.from(b, (c) => c.charCodeAt(0));
    const ds = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
    return await new Response(ds).text();
  }
  function samen(a, b) { // a = huidige voortgang, b = binnenkomende; het beste van beide houden
    const o = Object.assign({}, a);
    o.xp = Math.max(a.xp || 0, b.xp || 0);
    if ((b.lastDay || "") > (a.lastDay || "") || ((b.lastDay || "") === (a.lastDay || "") && (b.streak || 0) > (a.streak || 0))) { o.lastDay = b.lastDay; o.streak = b.streak; }
    o.dayXp = Object.assign({}, a.dayXp || {}); Object.entries(b.dayXp || {}).forEach(([d, v]) => (o.dayXp[d] = Math.max(o.dayXp[d] || 0, v)));
    o.lessons = Object.assign({}, a.lessons || {}); Object.entries(b.lessons || {}).forEach(([k, v]) => { const c = o.lessons[k] || {}; o.lessons[k] = { done: !!(c.done || v.done), n: Math.max(c.n || 0, v.n || 0) }; });
    o.items = Object.assign({}, a.items || {}); Object.entries(b.items || {}).forEach(([k, v]) => { const c = o.items[k]; if (!c || ((v && v.s) || 0) > (c.s || 0)) o.items[k] = v; });
    const ea = a.ex || {}, eb = b.ex || {}; o.ex = Object.assign({}, ea);
    o.ex.c = Object.assign({}, ea.c || {}); Object.entries(eb.c || {}).forEach(([k, v]) => (o.ex.c[k] = Math.max(o.ex.c[k] || 0, v)));
    o.ex.med = Object.assign({}, eb.med || {}, ea.med || {}); o.ex.recs = Object.assign({}, eb.recs || {}, ea.recs || {});
    o.ex.race = Object.assign({}, ea.race || {}); Object.entries(eb.race || {}).forEach(([k, v]) => (o.ex.race[k] = Math.max(o.ex.race[k] || 0, v)));
    return o;
  }
  function transferHTML() {
    style();
    return `<div class="xcard" style="margin-top:16px"><b>🔄 ${t("ov")}</b><div class="muted" style="font-size:13px;font-weight:600;margin:4px 0 10px">${t("ovSub")}</div>
      <div style="display:flex;gap:8px"><button class="btn blue" id="ovmaak" style="font-size:15px">${t("ovMaak")}</button><button class="btn ghost" id="ovinv" style="font-size:15px">${t("ovInv")}</button></div>
      <div id="ovbox"></div></div>
      <div class="muted" style="font-size:11px;text-align:center;margin:14px 0 4px;direction:ltr">${A().appId === "FR" ? "🎵 La Marseillaise: U.S. Navy Band · Cancan: Musopen · 🎹 Piano: Salamander Grand Piano – Alexander Holm (CC BY 3.0)" : A().appId === "HE" ? "🎵 Hatikva: U.S. Navy Band" : A().appId === "RU" ? "🎵 God Save the King: U.S. Navy Band · Rule, Britannia!: U.S. Army Strings · Land of Hope and Glory: U.S. Army Band" : "🎵 Wilhelmus: U.S. Navy Band"}</div>`;
  }
  function transferBind() {
    const a = A(), box = document.getElementById("ovbox"); if (!box) return;
    const TA = 'style="width:100%;height:90px;margin-top:10px;border-radius:12px;border:2px solid #ddd;padding:8px;font:12px monospace;direction:ltr"';
    document.getElementById("ovmaak").onclick = async () => {
      const code = a.appId + ":" + (await zip(JSON.stringify(a.S)));
      box.innerHTML = `<p class="muted" style="font-size:13px;font-weight:600;margin-top:10px">${t("ovUitleg")}</p><textarea id="ovcode" readonly ${TA}>${code}</textarea><button class="btn" id="ovkop" style="margin-top:8px">${t("ovKopie")}</button>`;
      document.getElementById("ovkop").onclick = async () => {
        const ta = document.getElementById("ovcode"); ta.select();
        let ok = false; try { await navigator.clipboard.writeText(code); ok = true; } catch (e) { try { ok = document.execCommand("copy"); } catch (e2) {} }
        a.toast(t("ovGekopieerd"));
        if (!ok && navigator.share) navigator.share({ text: code }).catch(() => {});
      };
    };
    document.getElementById("ovinv").onclick = () => {
      box.innerHTML = `<p class="muted" style="font-size:13px;font-weight:600;margin-top:10px">${t("ovPlak")}</p><textarea id="ovin" ${TA}></textarea><button class="btn" id="ovzet" style="margin-top:8px">${t("ovZet")}</button>`;
      document.getElementById("ovzet").onclick = async () => {
        const raw = document.getElementById("ovin").value.replace(/\s+/g, ""), i = raw.indexOf(":");
        if (i < 0) return a.toast(t("ovFout"));
        if (raw.slice(0, i) !== a.appId) return a.toast(t("ovApp"));
        let b; try { b = JSON.parse(await unzip(raw.slice(i + 1))); } catch (e) { return a.toast(t("ovFout")); }
        if (!b || typeof b !== "object" || !b.lessons) return a.toast(t("ovFout"));
        const m = samen(a.S, b); a.setS(m); a.save(); a.toast(t("ovKlaar", N(m.xp || 0)));
        setTimeout(() => (location.hash = "#/"), 1200);
      };
    };
  }
  window.Extra = { ev, homeHTML, medals, race, quiz, rol, rolRow, stop, addXP, transferHTML, transferBind };
})();
