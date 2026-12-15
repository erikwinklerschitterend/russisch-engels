// Начальный уровень, разделы 5–8
U({ id: "b04", lv: 0, ru: "Еда и напитки", sub: "Food and drink", icon: "🍞", color: "#d9480f",
  tip: `<p>Как вежливо заказать или попросить:</p>
<ul>
<li><b>Can I have…, please?</b> — Можно мне…? Это самая обычная фраза в кафе и магазине.</li>
<li><b>I'd like…</b> (= I would like) — Я бы хотел(а)… Ещё вежливее.</li>
<li><b>Would you like…?</b> — Не хотите ли…? Ответ: <i>Yes, please</i> или <i>No, thank you</i>.</li>
<li>Без <b>please</b> просьба звучит грубовато. Британцы говорят «please» и «thank you» очень часто — даже кассиру и водителю автобуса.</li>
<li><i>Some</i> — немного (в утверждениях и просьбах), <i>any</i> — в вопросах и отрицаниях: <i>Is there any milk?</i></li>
</ul>`,
  culture: "Британцы выпивают около 100 миллионов чашек чая в день. Чаще всего — чёрный чай с молоком.",
  items: [
    ["bread", "хлеб", 1, "🍞"], ["milk", "молоко", 1, "🥛"], ["cheese", "сыр", 1, "🧀"], ["an egg", "яйцо", 1, "🥚"], ["an apple", "яблоко", 1, "🍎"],
    ["coffee", "кофе", 1, "☕"], ["sugar", "сахар", 1, "🍬"], ["breakfast", "завтрак", 1, "🍳"], ["lunch", "обед", 1, "🥪"], ["dinner", "ужин", 1, "🍽️"],
    ["Can I have a cup of tea, please?", "Можно мне чашку чая, пожалуйста?"], ["Tea with milk, please.", "Чай с молоком, пожалуйста."], ["I'm hungry.", "Я голоден / голодна."], ["Would you like some cake?", "Хотите торта?"], ["Yes, please!", "Да, пожалуйста!"], ["It's delicious!", "Очень вкусно!"]
  ],
  dialog: { ru: "В кафе", lines: [
    ["F", "Hello! What would you like?", "Здравствуйте! Что вы хотите?"], ["Y", "Can I have a cup of tea, please?", "Можно мне чашку чая, пожалуйста?"],
    ["F", "With milk and sugar?", "С молоком и сахаром?"], ["Y", "Tea with milk, please. No sugar.", "Чай с молоком, пожалуйста. Без сахара."],
    ["F", "Would you like some cake?", "Хотите торта?"], ["Y", "Yes, please! I'm hungry.", "Да, пожалуйста! Я голодная."] ] },
  stories: [
    { s: "E", t: "Британский завтрак", z: [["I love breakfast.", "Я люблю завтрак."], ["On Saturday I make eggs, bread and cheese.", "В субботу я готовлю яйца, хлеб и сыр."], ["I drink coffee with milk.", "Я пью кофе с молоком."], ["After breakfast I eat an apple.", "После завтрака я ем яблоко."]] },
    { s: "F", t: "Обед на работе", z: [["At one o'clock it's lunch time.", "В час — время обеда."], ["I have a cheese sandwich and an apple.", "У меня бутерброд с сыром и яблоко."], ["My colleague has a big lunch: soup, bread and a cake!", "У моего коллеги большой обед: суп, хлеб и пирожное!"], ["For dinner I eat with my family.", "Ужинаю я с семьёй."]] },
    { s: "E", t: "Чай у бабушки", z: [["I visit my grandmother.", "Я навещаю бабушку."], ["\"Would you like some cake, Erik?\"", "«Хочешь торта, Эрик?»"], ["\"Yes, please! I'm hungry.\"", "«Да, пожалуйста! Я голоден»."], ["\"And a cup of tea?\" \"Tea with milk, please.\"", "«И чашку чая?» — «Чай с молоком, пожалуйста»."], ["The cake is delicious!", "Торт очень вкусный!"]] }
  ] });

U({ id: "b05", lv: 0, ru: "Дом", sub: "At home", icon: "🏠", color: "#7048e8",
  tip: `<p>Как сказать «есть, находится» о вещах и местах:</p>
<ul>
<li><b>There is</b> + одна вещь: <i>There is a sofa in the living room.</i> — В гостиной есть диван.</li>
<li><b>There are</b> + много: <i>There are two bedrooms.</i> — Там две спальни.</li>
<li>Вопрос: <b>Is there…? / Are there…?</b></li>
<li>Предлоги места: <b>in</b> (в), <b>on</b> (на), <b>under</b> (под), <b>next to</b> (рядом с).</li>
<li>Британцы говорят <b>flat</b> (квартира), а американцы — <i>apartment</i>. Первый этаж в Британии — <b>ground floor</b>, а <i>first floor</i> — это уже второй этаж!</li>
</ul>`,
  culture: "Типичный английский дом — «terraced house»: узкий кирпичный дом в длинном ряду одинаковых домов, часто с маленьким садом сзади.",
  items: [
    ["a flat", "квартира", 1, "🏢"], ["a room", "комната", 1, "🚪"], ["the kitchen", "кухня", 1, "🍳"], ["the bathroom", "ванная", 1, "🛁"], ["the bedroom", "спальня", 1, "🛏️"],
    ["the living room", "гостиная", 1, "🛋️"], ["a table", "стол", 1, "🪑"], ["a chair", "стул", 1, "🪑"], ["a garden", "сад", 1, "🌷"], ["the stairs", "лестница", 1, "🪜"],
    ["There is a sofa in the living room.", "В гостиной есть диван."], ["There are two bedrooms.", "Там две спальни."], ["Where is the bathroom?", "Где ванная?"], ["The keys are on the table.", "Ключи на столе."], ["The cat is under the bed.", "Кошка под кроватью."], ["Welcome to my home!", "Добро пожаловать ко мне домой!"]
  ],
  dialog: { ru: "В гостях у Эрика", lines: [
    ["E", "Welcome to my home! Come in.", "Добро пожаловать ко мне домой! Заходи."], ["Y", "Thank you! What a lovely flat!", "Спасибо! Какая чудесная квартира!"],
    ["E", "This is the living room, and there is the kitchen.", "Это гостиная, а вон там кухня."], ["Y", "Where is the bathroom?", "Где ванная?"],
    ["E", "Upstairs, next to the bedroom.", "Наверху, рядом со спальней."], ["Y", "And who is this under the bed?", "А кто это под кроватью?"], ["E", "That's my cat, Biscuit!", "Это моя кошка Бисквит!"] ] },
  stories: [
    { s: "E", t: "Моя квартира", z: [["I live in a small flat in London.", "Я живу в маленькой квартире в Лондоне."], ["There is one room, a kitchen and a bathroom.", "Там одна комната, кухня и ванная."], ["The bedroom is also the living room!", "Спальня — это одновременно и гостиная!"], ["It's small, but I love it.", "Она маленькая, но я её люблю."]] },
    { s: "F", t: "Дом с садом", z: [["My family lives in a house with a garden.", "Моя семья живёт в доме с садом."], ["There is a big table in the kitchen.", "На кухне большой стол."], ["Every chair has a different colour.", "Каждый стул своего цвета."], ["The children run up and down the stairs.", "Дети бегают вверх и вниз по лестнице."]] },
    { s: "E", t: "Где ключи?", z: [["Oh no! Where are my keys?", "О нет! Где мои ключи?"], ["They aren't in the kitchen. They aren't in the bathroom.", "Их нет на кухне. Их нет в ванной."], ["The cat is under the bed. She has my keys!", "Кошка под кроватью. У неё мои ключи!"], ["Now the keys are on the table.", "Теперь ключи на столе."], ["Thank you, Biscuit!", "Спасибо, Бисквит!"]] }
  ] });

U({ id: "b06", lv: 0, ru: "Цвета и одежда", sub: "Colours and clothes", icon: "👕", color: "#c2255c",
  tip: `<p>В английском прилагательное стоит <b>перед</b> существительным и <b>не меняется</b> по родам и числам:</p>
<ul>
<li><i>a red coat, a red dress, red shoes</i> — всегда просто <b>red</b>.</li>
<li>«Я ношу» = <b>I'm wearing</b> (сейчас) или <b>I wear</b> (обычно).</li>
<li>Британское написание: <b>colour</b>, <b>favourite</b> (американское: color, favorite).</li>
<li><b>Trousers</b> (брюки), <b>jeans</b>, <b>shorts</b> — всегда во множественном числе: <i>My trousers <b>are</b> black.</i></li>
</ul>`,
  culture: "В Англии без зонта и непромокаемой куртки лучше не выходить: погода может поменяться за пять минут.",
  items: [
    ["red", "красный", 1, "🔴"], ["blue", "синий, голубой", 1, "🔵"], ["green", "зелёный", 1, "🟢"], ["yellow", "жёлтый", 1, "🟡"], ["black", "чёрный", 1, "⚫"],
    ["white", "белый", 1, "⚪"], ["a coat", "пальто", 1, "🧥"], ["a dress", "платье", 1, "👗"], ["shoes", "туфли, обувь", 1, "👞"], ["an umbrella", "зонт", 1, "☂️"],
    ["What's your favourite colour?", "Какой ваш любимый цвет?"], ["My favourite colour is blue.", "Мой любимый цвет — синий."], ["I'm wearing a red coat.", "На мне красное пальто."], ["My trousers are black.", "Мои брюки чёрные."], ["This dress is beautiful.", "Это платье красивое."], ["Take an umbrella!", "Возьми зонт!"]
  ],
  dialog: { ru: "Перед выходом", lines: [
    ["E", "Ready? Let's go!", "Готова? Пойдём!"], ["Y", "Wait! Which coat? The red or the black?", "Подожди! Какое пальто? Красное или чёрное?"],
    ["E", "The red one. It's beautiful.", "Красное. Оно красивое."], ["Y", "Thanks! What's your favourite colour?", "Спасибо! Какой твой любимый цвет?"],
    ["E", "Blue. Oh, and take an umbrella!", "Синий. Ой, и возьми зонт!"], ["Y", "Rain again? Of course!", "Опять дождь? Ну конечно!"] ] },
  stories: [
    { s: "F", t: "Радуга", z: [["After the rain I see a rainbow.", "После дождя я вижу радугу."], ["Red, yellow, green, blue…", "Красный, жёлтый, зелёный, синий…"], ["My daughter says: \"Mummy, it's beautiful!\"", "Дочка говорит: «Мамочка, как красиво!»"], ["The sky is not black and white today.", "Небо сегодня не чёрно-белое."]] },
    { s: "E", t: "Новое пальто", z: [["I need a new coat.", "Мне нужно новое пальто."], ["In the shop there is a green coat and a black coat.", "В магазине есть зелёное пальто и чёрное пальто."], ["I buy the green coat and new shoes.", "Я покупаю зелёное пальто и новые ботинки."], ["And of course a big umbrella!", "И, конечно, большой зонт!"]] },
    { s: "F", t: "Свадьба Кейт", z: [["My friend Kate is getting married.", "Моя подруга Кейт выходит замуж."], ["She's wearing a white dress. It's beautiful!", "На ней белое платье. Оно прекрасно!"], ["I'm wearing a blue dress and a red coat.", "На мне синее платье и красное пальто."], ["Erik's trousers are black and his shoes are new.", "Брюки у Эрика чёрные, а ботинки новые."], ["And it's raining. Take an umbrella!", "И идёт дождь. Возьмите зонт!"]] }
  ] });

U({ id: "b07", lv: 0, ru: "Время и дни недели", sub: "Time and days", icon: "🕒", color: "#1098ad",
  tip: `<p>Который час?</p>
<ul>
<li><b>It's three o'clock.</b> — Три часа.</li>
<li><b>half past three</b> — половина четвёртого (буквально «половина после трёх»). Внимание: в русском считают к следующему часу, а в английском — от прошедшего!</li>
<li><b>quarter past</b> — четверть после, <b>quarter to</b> — без четверти.</li>
<li>Дни недели и месяцы всегда пишутся <b>с заглавной буквы</b>: <i>Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday</i>.</li>
<li>Предлоги: <b>at</b> + время (<i>at five</i>), <b>on</b> + день (<i>on Monday</i>), <b>in</b> + месяц (<i>in May</i>).</li>
</ul>`,
  culture: "Колокол Биг-Бен на башне в Лондоне весит больше 13 тонн. Название «Big Ben» относится именно к колоколу, а не к часам или башне.",
  items: [
    ["Monday", "понедельник", 1, "📅"], ["Tuesday", "вторник", 1, "📅"], ["Wednesday", "среда", 1, "📅"], ["Friday", "пятница", 1, "🎉"], ["Sunday", "воскресенье", 1, "☀️"],
    ["today", "сегодня", 1, "📍"], ["tomorrow", "завтра", 1, "➡️"], ["yesterday", "вчера", 1, "⬅️"], ["a week", "неделя", 1, "🗓️"], ["the weekend", "выходные", 1, "🛋️"],
    ["What time is it?", "Который час?"], ["It's three o'clock.", "Три часа."], ["It's half past seven.", "Половина восьмого."], ["See you on Saturday!", "Увидимся в субботу!"], ["I work from Monday to Friday.", "Я работаю с понедельника по пятницу."], ["The shop opens at nine.", "Магазин открывается в девять."]
  ],
  dialog: { ru: "Договариваемся о встрече", lines: [
    ["E", "Are you free on Saturday?", "Ты свободна в субботу?"], ["Y", "Yes! What time?", "Да! Во сколько?"],
    ["E", "At half past two, at the station.", "В половине третьего, на вокзале."], ["Y", "Great. What time is it now?", "Отлично. А сколько сейчас времени?"],
    ["E", "It's three o'clock. I'm late for work!", "Три часа. Я опаздываю на работу!"], ["Y", "Go! See you on Saturday!", "Беги! Увидимся в субботу!"] ] },
  stories: [
    { s: "E", t: "Моя неделя", z: [["On Monday I work.", "В понедельник я работаю."], ["On Tuesday and Wednesday I work too.", "Во вторник и в среду тоже работаю."], ["On Friday evening I go to the pub.", "В пятницу вечером я иду в паб."], ["And on Sunday? On Sunday I sleep!", "А в воскресенье? В воскресенье я сплю!"]] },
    { s: "F", t: "Вчера, сегодня, завтра", z: [["Yesterday it rained all day.", "Вчера весь день шёл дождь."], ["Today it's sunny.", "Сегодня солнечно."], ["Tomorrow? Rain again, of course.", "Завтра? Опять дождь, конечно."], ["But this weekend we're going to the sea, rain or sun!", "Но в эти выходные мы едем на море — в дождь или в солнце!"]] },
    { s: "E", t: "Биг-Бен", z: [["What time is it? I look at Big Ben.", "Который час? Я смотрю на Биг-Бен."], ["It's half past seven.", "Половина восьмого."], ["The shop opens at nine. I have time.", "Магазин открывается в девять. У меня есть время."], ["I work from Monday to Friday, but not today.", "Я работаю с понедельника по пятницу, но не сегодня."], ["Today is Saturday!", "Сегодня суббота!"]] }
  ] });
