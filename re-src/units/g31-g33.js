// Средний уровень, разделы 12–14
U({ id: "g31", lv: 1, ru: "Природа и сельская местность", sub: "The countryside", icon: "🐑", color: "#5c940d",
  tip: `<p><b>Going to</b> — для планов и намерений:</p>
<ul>
<li><i>We're going to walk to the top of the hill.</i> — Мы собираемся подняться на вершину холма.</li>
<li><i>It's going to rain.</i> — Сейчас пойдёт дождь (видно по тучам).</li>
</ul>
<p>Предлоги движения: <b>up</b> (вверх), <b>down</b> (вниз), <b>across</b> (через, поперёк), <b>through</b> (сквозь), <b>along</b> (вдоль), <b>over</b> (через, над).</p>
<p>В Англии много общественных троп — <b>public footpaths</b>. По ним можно ходить даже через частные поля, но закрывайте за собой калитку (<b>gate</b>)!</p>`,
  culture: "Озёрный край (Lake District) на северо-западе Англии вдохновлял поэтов: Уильям Вордсворт написал там знаменитое стихотворение о нарциссах.",
  items: [
    ["a hill", "холм", 1, "⛰️"], ["a field", "поле", 1, "🌾"], ["a lake", "озеро", 1, "🏞️"], ["a forest", "лес", 1, "🌲"], ["a village", "деревня", 1, "🏡"],
    ["a cow", "корова", 1, "🐄"], ["a path", "тропинка", 1, "🥾"], ["a gate", "калитка, ворота", 1, "🚪"], ["fresh air", "свежий воздух", 1, "🌬️"], ["quiet", "тихий", 1, "🤫"],
    ["We're going to walk up the hill.", "Мы собираемся подняться на холм."], ["Please close the gate.", "Пожалуйста, закройте калитку."], ["It's going to rain.", "Сейчас пойдёт дождь."], ["Follow the path through the forest.", "Идите по тропинке через лес."], ["The village is so quiet.", "Деревня такая тихая."], ["I love the fresh air here.", "Я обожаю здешний свежий воздух."]
  ],
  dialog: { ru: "Прогулка в горах", lines: [
    ["E", "We're going to walk up that hill.", "Мы собираемся подняться вон на тот холм."], ["Y", "It looks far! How long does it take?", "Выглядит далеко! Сколько идти?"],
    ["E", "About two hours. Follow the path through the forest.", "Часа два. Идём по тропинке через лес."], ["Y", "Look at those black clouds. It's going to rain.", "Посмотри на те чёрные тучи. Сейчас пойдёт дождь."],
    ["E", "Don't worry, there's a pub in the village.", "Не волнуйся, в деревне есть паб."], ["Y", "Perfect! I love the fresh air here.", "Отлично! Обожаю здешний свежий воздух."] ] },
  stories: [
    { s: "E", t: "Озёрный край", z: [["Last summer I went to the Lake District.", "Прошлым летом я ездил в Озёрный край."], ["Every day I walked up a hill.", "Каждый день я поднимался на холм."], ["From the top I saw a lake, a forest and green fields.", "С вершины я видел озеро, лес и зелёные поля."], ["In the evening I slept in a small village.", "Вечером я ночевал в маленькой деревне."]] },
    { s: "F", t: "Корова на тропинке", z: [["I'm walking along a path across a field.", "Я иду по тропинке через поле."], ["There is a cow in front of the gate!", "Перед калиткой стоит корова!"], ["She looks at me. I look at her.", "Она смотрит на меня. Я смотрю на неё."], ["It's so quiet. Only fresh air and one big cow.", "Так тихо. Только свежий воздух и одна большая корова."], ["After ten minutes she walks away. Thank you, cow!", "Через десять минут она уходит. Спасибо, корова!"]] },
    { s: "E", t: "Дождь в деревне", z: [["\"We're going to walk up the hill,\" I say.", "«Мы собираемся подняться на холм», — говорю я."], ["\"Follow the path through the forest.\"", "«Идите по тропинке через лес»."], ["\"Please close the gate,\" says a farmer.", "«Пожалуйста, закройте калитку», — говорит фермер."], ["Then he looks at the sky: \"It's going to rain.\"", "Потом он смотрит на небо: «Сейчас пойдёт дождь»."], ["He's right. We sit in the pub. \"The village is so quiet. I love the fresh air here!\"", "Он прав. Мы сидим в пабе. «Деревня такая тихая. Обожаю здешний свежий воздух!»"]] }
  ] });

U({ id: "g32", lv: 1, ru: "Телефон и интернет", sub: "Phone and internet", icon: "📱", color: "#1c7ed6",
  tip: `<p>Разговор по телефону начинается не так, как по-русски:</p>
<ul>
<li>Представляются так: <b>Hello, it's Anna.</b> или <b>Anna speaking.</b> (не «I am Anna»).</li>
<li><b>Can I speak to…?</b> — Можно поговорить с…? <b>Hold on, please.</b> — Подождите минутку.</li>
<li><b>Can I leave a message?</b> — Можно оставить сообщение? <b>I'll call you back.</b> — Я вам перезвоню.</li>
<li>Фразовые глаголы: <i>call back</i> (перезвонить), <i>hang up</i> (повесить трубку), <i>log in</i> (войти), <i>turn on / off</i> (включить / выключить).</li>
<li>Британцы говорят <b>mobile</b> (мобильный), а не <i>cell phone</i>.</li>
</ul>`,
  culture: "Знаменитые красные телефонные будки сегодня часто стоят без телефонов: в них устраивают мини-библиотеки, кофейни и даже пункты с дефибриллятором.",
  items: [
    ["a mobile", "мобильный телефон", 1, "📱"], ["a message", "сообщение", 1, "💬"], ["an email", "электронное письмо", 1, "📧"], ["a password", "пароль", 1, "🔐"], ["a charger", "зарядка", 1, "🔌"],
    ["a battery", "батарея, аккумулятор", 1, "🔋"], ["a website", "сайт", 1, "🌐"], ["to download", "скачивать", 1, "⬇️"], ["to call back", "перезвонить", 1, "📞"], ["online", "в сети, онлайн", 1, "💻"],
    ["Hello, it's Anna.", "Алло, это Анна."], ["Can I speak to Erik, please?", "Можно поговорить с Эриком?"], ["Hold on, please.", "Подождите минутку."], ["Can I leave a message?", "Можно оставить сообщение?"], ["My battery is low.", "У меня садится батарея."], ["I'll call you back later.", "Я перезвоню вам позже."]
  ],
  dialog: { ru: "Звонок на работу", lines: [
    ["F", "Hello, Green and Co.", "Алло, «Грин и компания»."], ["Y", "Hello, it's Anna. Can I speak to Erik, please?", "Здравствуйте, это Анна. Можно поговорить с Эриком?"],
    ["F", "I'm afraid he's in a meeting.", "Боюсь, он на совещании."], ["Y", "Can I leave a message?", "Можно оставить сообщение?"],
    ["F", "Of course. Hold on, please… OK.", "Конечно. Подождите минутку… Слушаю."], ["Y", "Please ask him to call me back. My battery is low.", "Пожалуйста, попросите его перезвонить мне. У меня садится батарея."] ] },
  stories: [
    { s: "E", t: "Где зарядка?", z: [["My mobile is dead. Where is my charger?", "Мой телефон сел. Где моя зарядка?"], ["The battery is at zero per cent.", "Батарея на нуле."], ["I can't read my messages or my emails.", "Я не могу прочитать ни сообщения, ни письма."], ["And I forgot my password!", "И я забыл пароль!"]] },
    { s: "F", t: "Бабушка онлайн", z: [["My grandmother is online now!", "Моя бабушка теперь онлайн!"], ["She has a website about her garden.", "У неё есть сайт о её саде."], ["She downloads recipes every day.", "Она каждый день скачивает рецепты."], ["\"I'm busy, dear. I'll call you back!\"", "«Я занята, дорогая. Я тебе перезвоню!»"]] },
    { s: "E", t: "Важный звонок", z: [["The phone rings. \"Hello, it's Anna.\"", "Звонит телефон. «Алло, это Анна»."], ["\"Can I speak to Erik, please?\" \"Speaking!\"", "«Можно поговорить с Эриком?» — «Слушаю!»"], ["\"Hold on, please,\" I say, because my boss is talking to me.", "«Подождите минутку», — говорю я, потому что со мной говорит начальник."], ["\"Can I leave a message? My battery is low.\"", "«Можно я оставлю сообщение? У меня садится батарея»."], ["\"No problem. I'll call you back later!\"", "«Без проблем. Я перезвоню позже!»"]] }
  ] });

U({ id: "g33", lv: 1, ru: "Планы и мечты", sub: "Plans and dreams", icon: "🌟", color: "#f08c00",
  tip: `<p>Будущее в английском выражают по-разному:</p>
<ul>
<li><b>will</b> — решение в момент речи, обещание, прогноз: <i>I'll help you. It will be fine.</i></li>
<li><b>going to</b> — заранее принятое решение: <i>I'm going to learn to drive.</i></li>
<li><b>Present Continuous</b> — договорённость с датой: <i>I'm meeting Erik on Friday.</i></li>
<li>Мечты: <b>I'd like to…</b> (я бы хотела), <b>I hope to…</b> (надеюсь), <b>One day I want to…</b> (однажды я хочу…).</li>
<li>Условие: <b>If</b> + настоящее время, <b>will</b> + глагол: <i>If it's sunny, we'll go to the beach.</i></li>
</ul>`,
  culture: "Многие британцы мечтают о маленьком домике у моря — «a cottage by the sea» — где можно встречать старость с собакой и садом.",
  items: [
    ["a dream", "мечта", 1, "💭"], ["a plan", "план", 1, "📝"], ["the future", "будущее", 1, "🔮"], ["next year", "в следующем году", 1, "📆"], ["soon", "скоро", 1, "⏳"],
    ["to hope", "надеяться", 1, "🤞"], ["to learn", "учить, учиться", 1, "📚"], ["to move", "переезжать", 1, "📦"], ["a cottage", "загородный домик", 1, "🏡"], ["one day", "однажды", 1, "🌈"],
    ["What are your plans for next year?", "Какие у вас планы на следующий год?"], ["I'm going to learn to drive.", "Я собираюсь научиться водить."], ["One day I want to live by the sea.", "Однажды я хочу жить у моря."], ["I'll help you.", "Я вам помогу."], ["If it's sunny, we'll go to the beach.", "Если будет солнечно, мы пойдём на пляж."], ["I hope to see you soon!", "Надеюсь скоро увидеться!"]
  ],
  dialog: { ru: "Последний вечер в Лондоне", lines: [
    ["E", "So, what are your plans for next year?", "Ну, какие у тебя планы на следующий год?"], ["Y", "I'm going to improve my English.", "Я собираюсь подтянуть английский."],
    ["E", "Your English is already very good!", "Твой английский уже очень хороший!"], ["Y", "Thanks! One day I want to live in England.", "Спасибо! Однажды я хочу жить в Англии."],
    ["E", "I'll help you. If you come in spring, you can stay with me.", "Я помогу. Если приедешь весной, можешь пожить у меня."], ["Y", "Thank you! I hope to see you soon!", "Спасибо! Надеюсь скоро увидеться!"] ] },
  stories: [
    { s: "E", t: "Мечта Эрика", z: [["I have a dream.", "У меня есть мечта."], ["In the future I want a cottage by the sea.", "В будущем я хочу домик у моря."], ["My plan: next year I'm going to save money.", "Мой план: в следующем году я начну копить деньги."], ["Soon, maybe in ten years!", "Скоро — может быть, лет через десять!"]] },
    { s: "F", t: "Новая жизнь", z: [["I hope to move to Scotland.", "Я надеюсь переехать в Шотландию."], ["I'm going to learn to play the bagpipes!", "Я собираюсь научиться играть на волынке!"], ["My husband says: \"One day? No, now!\"", "Муж говорит: «Однажды? Нет, сейчас!»"], ["So we're moving to a cottage in the Highlands in May.", "Так что в мае мы переезжаем в домик в Шотландском нагорье."]] },
    { s: "E", t: "Планы на лето", z: [["\"What are your plans for next year, Tom?\"", "«Какие у тебя планы на следующий год, Том?»"], ["\"I'm going to learn to drive. And you?\"", "«Я собираюсь научиться водить. А у тебя?»"], ["\"One day I want to live by the sea.\"", "«Однажды я хочу жить у моря»."], ["\"I'll help you find a house. If it's sunny, we'll go to the beach!\"", "«Я помогу тебе найти дом. Если будет солнечно, пойдём на пляж!»"], ["\"Great! I hope to see you soon!\"", "«Отлично! Надеюсь скоро увидеться!»"]] }
  ] });
