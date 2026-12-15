// Продвинутый уровень, разделы 12–14
U({ id: "v51", lv: 2, ru: "Экология и общество", sub: "The environment", icon: "♻️", color: "#2f9e44",
  tip: `<p>Говорим о проблемах и решениях:</p>
<ul>
<li><b>should / ought to</b> — следует: <i>We should use less plastic.</i></li>
<li><b>It's important to…</b>, <b>We need to…</b> — важно…, нам нужно…</li>
<li><b>more / less / fewer</b>: <i>less plastic</i> (неисчисляемое), <i>fewer cars</i> (исчисляемое).</li>
<li>Пассив в настоящем: <i>Rubbish <b>is collected</b> every Tuesday.</i> — Мусор вывозят по вторникам.</li>
<li>Британцы говорят <b>rubbish</b> (мусор) и <b>bin</b> (мусорное ведро), американцы — <i>trash</i> и <i>garbage</i>.</li>
</ul>`,
  culture: "В Британии мусор сортируют: у многих домов стоят разноцветные баки для бумаги, стекла, пластика и пищевых отходов. Вывозят их по расписанию — раз в неделю или раз в две.",
  items: [
    ["the environment", "окружающая среда", 1, "🌍"], ["rubbish", "мусор", 1, "🗑️"], ["a bin", "мусорный бак", 1, "🚮"], ["plastic", "пластик", 1, "🧴"], ["pollution", "загрязнение", 1, "🏭"],
    ["climate change", "изменение климата", 1, "🌡️"], ["energy", "энергия", 1, "⚡"], ["to recycle", "перерабатывать", 1, "♻️"], ["to waste", "тратить впустую", 1, "🚱"], ["a volunteer", "волонтёр", 1, "🙌"],
    ["We should use less plastic.", "Нам следует использовать меньше пластика."], ["Rubbish is collected every Tuesday.", "Мусор вывозят каждый вторник."], ["Which bin is for glass?", "Какой бак для стекла?"], ["Don't waste water.", "Не тратьте воду впустую."], ["It's important to recycle.", "Важно сдавать отходы в переработку."], ["I work as a volunteer on Saturdays.", "По субботам я работаю волонтёром."]
  ],
  dialog: { ru: "Сортировка мусора", lines: [
    ["Y", "Erik, which bin is for glass?", "Эрик, какой бак для стекла?"], ["E", "The green one. Paper goes in the blue one.", "Зелёный. Бумага — в синий."],
    ["Y", "When is the rubbish collected?", "Когда вывозят мусор?"], ["E", "Every Tuesday. It's important to recycle here.", "Каждый вторник. Здесь важно сортировать отходы."],
    ["Y", "In Russia we're starting too. We should all use less plastic.", "В России тоже начинают. Всем нам следует использовать меньше пластика."], ["E", "I couldn't agree more!", "Полностью согласен!"] ] },
  stories: [
    { s: "F", t: "Чистый пляж", z: [["I care about the environment.", "Мне не всё равно, что будет с природой."], ["On the beach there was so much rubbish.", "На пляже было столько мусора."], ["We filled ten bins with plastic!", "Мы заполнили пластиком десять мусорных баков!"], ["Pollution is a big problem for the sea.", "Загрязнение — большая проблема для моря."]] },
    { s: "E", t: "Меньше энергии", z: [["Climate change worries me.", "Изменение климата меня тревожит."], ["Now I save energy at home.", "Теперь я экономлю энергию дома."], ["I recycle everything and I try not to waste food.", "Я сдаю всё в переработку и стараюсь не выбрасывать еду."], ["On Saturdays my friend works as a volunteer in the park.", "По субботам мой друг работает волонтёром в парке."]] },
    { s: "F", t: "Новые соседи", z: [["My new neighbours asked: \"Which bin is for glass?\"", "Новые соседи спросили: «Какой бак для стекла?»"], ["\"The green one. Rubbish is collected every Tuesday.\"", "«Зелёный. Мусор вывозят каждый вторник»."], ["\"It's important to recycle,\" I said. \"We should use less plastic.\"", "«Важно сортировать отходы, — сказала я. — Нам следует использовать меньше пластика»."], ["\"And don't waste water!\" said my daughter.", "«И не тратьте воду впустую!» — добавила моя дочка."], ["Now they work as volunteers with me.", "Теперь они волонтёрят вместе со мной."]] }
  ] });

U({ id: "v52", lv: 2, ru: "Официальный английский", sub: "Formal English", icon: "✉️", color: "#364fc7",
  tip: `<p>В официальных письмах и звонках язык другой:</p>
<ul>
<li>Обращение: <b>Dear Mr Smith</b> / <b>Dear Ms Jones</b> (если знаете имя), <b>Dear Sir or Madam</b> (если не знаете).</li>
<li>Окончание: <b>Yours sincerely</b> (если писали по имени), <b>Yours faithfully</b> (если «Dear Sir or Madam»), менее строго — <b>Kind regards</b>.</li>
<li>Вместо <i>I want</i> — <b>I would like to…</b>, вместо <i>Can you…?</i> — <b>Could you please…?</b> / <b>I would be grateful if you could…</b></li>
<li><b>I am writing to…</b> — Я пишу, чтобы… — классическое начало письма.</li>
<li>В официальном стиле не сокращают: <i>I am</i>, а не <i>I'm</i>.</li>
</ul>`,
  culture: "Британцы очень любят формулу «I hope this email finds you well» — «Надеюсь, у вас всё хорошо» — в начале деловых писем.",
  items: [
    ["Dear Sir or Madam", "Уважаемые господа", 1, "✉️"], ["Yours faithfully", "С уважением (если имя неизвестно)", 1, "🖋️"], ["Kind regards", "С наилучшими пожеланиями", 1, "🤝"], ["a complaint", "жалоба", 1, "😤"], ["a refund", "возврат денег", 1, "💸"],
    ["an attachment", "вложение (в письме)", 1, "📎"], ["an enquiry", "запрос", 1, "❓"], ["urgent", "срочный", 1, "🚨"], ["to confirm", "подтверждать", 1, "✅"], ["to reply", "отвечать", 1, "↩️"],
    ["I am writing to make a complaint.", "Я пишу, чтобы подать жалобу."], ["I would like a full refund.", "Я хотела бы получить полный возврат денег."], ["Please find attached my CV.", "Моё резюме во вложении."], ["I would be grateful if you could reply soon.", "Буду признательна за скорый ответ."], ["Could you please confirm the date?", "Не могли бы вы подтвердить дату?"], ["I look forward to hearing from you.", "С нетерпением жду вашего ответа."]
  ],
  dialog: { ru: "Звонок в службу поддержки", lines: [
    ["F", "Good morning, customer service. How may I help you?", "Доброе утро, служба поддержки. Чем могу помочь?"], ["Y", "Good morning. I am calling to make a complaint.", "Доброе утро. Я звоню, чтобы подать жалобу."],
    ["F", "I'm sorry to hear that. What's the problem?", "Очень жаль это слышать. В чём проблема?"], ["Y", "My order arrived broken. I would like a full refund.", "Мой заказ пришёл сломанным. Я хотела бы полный возврат денег."],
    ["F", "Of course. Could you please confirm your order number?", "Конечно. Не могли бы вы подтвердить номер заказа?"], ["Y", "Yes, it's in the email. I look forward to hearing from you.", "Да, он в письме. Жду вашего ответа."] ] },
  stories: [
    { s: "F", t: "Письмо незнакомцу", z: [["When I don't know the name, I write \"Dear Sir or Madam\".", "Когда я не знаю имени, я пишу «Уважаемые господа»."], ["At the end I write \"Yours faithfully\".", "В конце пишу «Yours faithfully»."], ["To colleagues I just write \"Kind regards\".", "Коллегам я пишу просто «Kind regards»."], ["Yesterday I wrote a complaint and asked for a refund.", "Вчера я написала жалобу и попросила вернуть деньги."]] },
    { s: "E", t: "Срочное письмо", z: [["I sent an urgent email to a hotel.", "Я отправил срочное письмо в гостиницу."], ["I forgot the attachment!", "Я забыл вложение!"], ["Then I sent a second enquiry: \"Please confirm my booking.\"", "Потом отправил второй запрос: «Пожалуйста, подтвердите мою бронь»."], ["They replied in five minutes. Very professional!", "Они ответили через пять минут. Очень профессионально!"]] },
    { s: "F", t: "Сломанный чайник", z: [["\"Dear Sir or Madam, I am writing to make a complaint.\"", "«Уважаемые господа, я пишу, чтобы подать жалобу»."], ["\"The kettle I bought last week does not work. I would like a full refund.\"", "«Чайник, который я купила на прошлой неделе, не работает. Я хотела бы полный возврат денег»."], ["\"Please find attached a copy of my receipt.\"", "«Копия чека — во вложении»."], ["\"I would be grateful if you could reply soon. Could you please confirm the refund?\"", "«Буду признательна за скорый ответ. Не могли бы вы подтвердить возврат?»"], ["\"I look forward to hearing from you. Yours faithfully, Olga Petrova.\"", "«С нетерпением жду вашего ответа. С уважением, Ольга Петрова»."]] }
  ] });

U({ id: "v53", lv: 2, ru: "Светская беседа", sub: "The art of small talk", icon: "🥂", color: "#c2255c",
  tip: `<p><b>Small talk</b> — лёгкая беседа ни о чём. В Британии это важный навык: на вечеринке, у кофемашины на работе, в лифте.</p>
<ul>
<li>Безопасные темы: <b>погода</b>, выходные, путешествия, еда, домашние животные.</li>
<li>Не принято сразу спрашивать о зарплате, политике, возрасте или весе.</li>
<li>Поддерживайте разговор встречными вопросами: <i>And you? How about you? Really? What was it like?</i></li>
<li>Закончить вежливо: <i>Anyway, it was lovely talking to you!</i> / <i>I'd better go and get a drink.</i></li>
<li>Слушая, говорите короткие реплики: <b>Oh really? / That sounds lovely! / Fair enough!</b></li>
</ul>`,
  culture: "На британской вечеринке хозяйка дома обязательно спросит «Are you all right for drinks?» — «У вас есть что выпить?». А прощание может занять полчаса: сначала «Right, we should go», потом ещё много разговоров у двери!",
  items: [
    ["a party", "вечеринка", 1, "🎉"], ["a guest", "гость", 1, "🧑"], ["a host", "хозяин (вечера)", 1, "🏠"], ["small talk", "светская беседа", 1, "💬"], ["a pet", "домашний питомец", 1, "🐶"],
    ["lovely", "прекрасный, милый", 1, "😊"], ["actually", "на самом деле", 1, "🤓"], ["anyway", "в любом случае; ну ладно", 1, "👉"], ["awkward", "неловкий", 1, "😬"], ["to chat", "болтать", 1, "🗨️"],
    ["How do you know the host?", "Откуда вы знаете хозяина?"], ["That sounds lovely!", "Звучит чудесно!"], ["Have you been here before?", "Вы здесь уже бывали?"], ["What do you think of London so far?", "Как вам пока Лондон?"], ["Anyway, it was lovely talking to you.", "Ну что ж, было очень приятно поговорить."], ["Are you all right for drinks?", "Вам принести что-нибудь выпить?"]
  ],
  dialog: { ru: "Вечеринка у Эрика", lines: [
    ["M", "Hi! I'm Ben. How do you know the host?", "Привет! Я Бен. Откуда вы знаете хозяина?"], ["Y", "Erik and I met in a café. And you?", "Мы с Эриком познакомились в кафе. А вы?"],
    ["M", "We work together. What do you think of London so far?", "Мы вместе работаем. Как вам пока Лондон?"], ["Y", "I love it, apart from the weather!", "Мне нравится, кроме погоды!"],
    ["M", "Ha! Fair enough. Have you been to Scotland?", "Ха! Справедливо. А в Шотландии бывали?"], ["Y", "Not yet, but I'm going next month.", "Пока нет, но собираюсь в следующем месяце."], ["M", "That sounds lovely!", "Звучит чудесно!"], ["Y", "Anyway, it was lovely talking to you.", "Ну что ж, было очень приятно поговорить."] ] },
  stories: [
    { s: "E", t: "Моя вечеринка", z: [["Last Saturday I had a party in my flat.", "В прошлую субботу я устроил вечеринку у себя в квартире."], ["Twenty guests came. As the host, I made a lot of tea!", "Пришло двадцать гостей. Как хозяин, я заварил море чая!"], ["Everyone made small talk about the weather.", "Все вели светскую беседу о погоде."], ["Then we talked about our pets for two hours.", "Потом два часа говорили о своих питомцах."]] },
    { s: "F", t: "Неловкая пауза", z: [["At a party I met a lovely man.", "На вечеринке я познакомилась с милым мужчиной."], ["Actually, I didn't know what to say. It was awkward.", "Вообще-то я не знала, что сказать. Было неловко."], ["So I talked about the rain. He was happy to chat!", "Тогда я заговорила о дожде. Он охотно поддержал разговор!"], ["Anyway, now we are good friends.", "Как бы то ни было, теперь мы хорошие друзья."]] },
    { s: "M", t: "Новая знакомая", z: [["At Erik's party I met his Russian friend.", "На вечеринке у Эрика я познакомился с его русской подругой."], ["\"How do you know the host?\" \"We met in a café.\"", "«Откуда вы знаете хозяина?» — «Мы познакомились в кафе»."], ["\"Have you been here before?\" \"No. What do you think of London so far?\"", "«Вы здесь уже бывали?» — «Нет. А вам как Лондон?»"], ["Erik came over: \"Are you all right for drinks?\" \"That sounds lovely!\"", "Подошёл Эрик: «Вам принести что-нибудь выпить?» — «Было бы чудесно!»"], ["\"Anyway, it was lovely talking to you,\" she said with a smile. Her English was perfect.", "«Ну что ж, было очень приятно поговорить», — сказала она с улыбкой. Её английский был безупречен."]] }
  ] });
