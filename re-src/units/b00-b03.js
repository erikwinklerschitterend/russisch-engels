// Начальный уровень, разделы 1–4
U({ id: "b00", lv: 0, ru: "Звуки английского", sub: "Sounds", icon: "🔤", color: "#1f6feb",
  tip: `<p>В английском буквы часто читаются не так, как пишутся. Поэтому всегда <b>сначала слушайте</b>, потом повторяйте.</p>
<ul>
<li><b>th</b> — такого звука в русском нет. Кончик языка между зубами: <i>three, thank you</i> (глухой), <i>this, mother</i> (звонкий). Не говорите «сри» или «зис»!</li>
<li><b>w</b> — губы трубочкой, быстрое «у»: <i>water, window</i>. Это не русское «в».</li>
<li><b>h</b> — лёгкий выдох, мягче русского «х»: <i>house, hello</i>.</li>
<li><b>Долгие и короткие гласные</b> различают слова: <i>ship</i> (корабль) и <i>sheep</i> (овца), <i>full</i> (полный) и <i>fool</i> (дурак).</li>
<li>Звонкие согласные на конце <b>не оглушаются</b>: <i>bed</i> (кровать) ≠ <i>bet</i> (пари), <i>dog</i> ≠ <i>dock</i>.</li>
</ul>
<p>В этом курсе звучит <b>британский английский</b> — так говорят в Лондоне и по всей Англии.</p>`,
  culture: "В Англии почти в каждом городе свой акцент. Говорят, что акцент меняется примерно каждые 40 километров!",
  items: [
    ["three", "три", 1, "3️⃣"], ["thank you", "спасибо", 1, "🙏"], ["mother", "мама, мать", 1, "👩"], ["this", "этот, это", 1, "👉"], ["water", "вода", 1, "💧"],
    ["window", "окно", 1, "🪟"], ["house", "дом", 1, "🏠"], ["hello", "привет; здравствуйте", 1, "👋"], ["ship", "корабль", 1, "🚢"], ["sheep", "овца", 1, "🐑"],
    ["bed", "кровать", 1, "🛏️"], ["dog", "собака", 1, "🐕"], ["tea", "чай", 1, "🍵"], ["rain", "дождь", 1, "🌧️"], ["yes", "да", 1, "✅"], ["no", "нет", 1, "❌"]
  ],
  dialog: { ru: "Первая встреча", lines: [
    ["E", "Hello!", "Привет!"], ["Y", "Hello!", "Привет!"], ["E", "Tea?", "Чаю?"], ["Y", "Yes, thank you.", "Да, спасибо."],
    ["E", "Rain again!", "Опять дождь!"], ["Y", "Yes! Rain, rain, rain.", "Да! Дождь, дождь, дождь."] ] },
  stories: [
    { s: "E", t: "Три", z: [["Hello! This is my house.", "Привет! Это мой дом."], ["My mother has three cats.", "У моей мамы три кошки."], ["Look! A cat in the window.", "Смотрите! Кошка в окне."], ["Thank you, cat!", "Спасибо, кошка!"]] },
    { s: "E", t: "Корабль и овца", z: [["I live near the sea.", "Я живу у моря."], ["I see a big ship on the water.", "Я вижу большой корабль на воде."], ["And on the hill I see a sheep.", "А на холме я вижу овцу."], ["A ship and a sheep. Two words, two sounds!", "Корабль и овца. Два слова, два звука!"]] },
    { s: "E", t: "Дождливый вечер", z: [["It is evening. It is raining.", "Вечер. Идёт дождь."], ["My dog is in bed.", "Моя собака лежит в кровати."], ["I make tea.", "Я завариваю чай."], ["Do I want to go out? No!", "Хочу ли я выйти на улицу? Нет!"], ["Tea, a dog and a bed. Yes, please!", "Чай, собака и кровать. Да, пожалуйста!"]] }
  ] });

U({ id: "b01", lv: 0, ru: "Знакомство", sub: "Hello and goodbye", icon: "👋", color: "#e8434f",
  tip: `<p>В английском есть только одно слово для «ты» и «вы»: <b>you</b>. Вежливость передают словами <b>please</b> (пожалуйста) и <b>thank you</b> (спасибо).</p>
<ul>
<li><b>I am</b> = я (есть). В русском глагол «быть» в настоящем времени обычно пропускают, а в английском — <b>никогда</b>: <i>I am Anna</i>, а не <i>I Anna</i>.</li>
<li>В разговоре сокращают: <b>I'm</b> = I am, <b>you're</b> = you are.</li>
<li><b>Nice to meet you</b> — «приятно познакомиться». Ответ: <i>Nice to meet you too</i>.</li>
<li>Британцы часто здороваются вопросом <b>How are you?</b> Это просто приветствие: отвечайте коротко <i>Fine, thanks. And you?</i></li>
</ul>`,
  culture: "Британцы редко обнимаются при знакомстве: обычно достаточно рукопожатия или просто улыбки и «Hi!».",
  items: [
    ["hi", "привет", 1, "👋"], ["good morning", "доброе утро", 1, "🌅"], ["good afternoon", "добрый день", 1, "☀️"], ["good evening", "добрый вечер", 1, "🌙"], ["goodbye", "до свидания", 1, "👋"],
    ["What's your name?", "Как вас зовут?"], ["My name is Erik.", "Меня зовут Эрик."], ["I'm from Russia.", "Я из России."], ["Where are you from?", "Откуда вы?"], ["Nice to meet you.", "Приятно познакомиться."],
    ["How are you?", "Как дела?"], ["I'm fine, thanks.", "Хорошо, спасибо."], ["And you?", "А у вас?"], ["please", "пожалуйста (просьба)", 1, "🙏"], ["See you later!", "Увидимся!"], ["Have a nice day!", "Хорошего дня!"]
  ],
  dialog: { ru: "В парке", lines: [
    ["E", "Hi! I'm Erik. What's your name?", "Привет! Я Эрик. Как вас зовут?"], ["Y", "Hi, Erik! My name is Anna.", "Привет, Эрик! Меня зовут Анна."],
    ["E", "Nice to meet you, Anna. Where are you from?", "Приятно познакомиться, Анна. Откуда вы?"], ["Y", "I'm from Russia. And you?", "Я из России. А вы?"],
    ["E", "I'm from London. How are you?", "Я из Лондона. Как дела?"], ["Y", "I'm fine, thanks.", "Хорошо, спасибо."], ["E", "See you later!", "Увидимся!"], ["Y", "Goodbye! Have a nice day!", "До свидания! Хорошего дня!"] ] },
  stories: [
    { s: "E", t: "Утро Эрика", z: [["Good morning! My name is Erik.", "Доброе утро! Меня зовут Эрик."], ["I live in London.", "Я живу в Лондоне."], ["At eight o'clock I say hi to my neighbour.", "В восемь часов я здороваюсь с соседом."], ["\"Good morning, Mr Patel!\"", "«Доброе утро, мистер Патель!»"], ["\"Hi, Erik! Have a nice day!\"", "«Привет, Эрик! Хорошего дня!»"]] },
    { s: "F", t: "Новая коллега", z: [["I'm Emma. I work in an office.", "Я Эмма. Я работаю в офисе."], ["Today we have a new colleague.", "Сегодня у нас новая коллега."], ["\"Hello! What's your name?\"", "«Здравствуйте! Как вас зовут?»"], ["\"My name is Olga. I'm from Russia.\"", "«Меня зовут Ольга. Я из России»."], ["\"Nice to meet you, Olga!\"", "«Приятно познакомиться, Ольга!»"]] },
    { s: "E", t: "Вечер в пабе", z: [["In the evening I go to the pub.", "Вечером я иду в паб."], ["\"Good evening, Erik! How are you?\"", "«Добрый вечер, Эрик! Как дела?»"], ["\"I'm fine, thanks. And you?\"", "«Хорошо, спасибо. А у тебя?»"], ["\"A cup of tea, please.\" Yes, tea in a pub!", "«Чашку чая, пожалуйста». Да, чай в пабе!"], ["At ten I say: \"Goodbye! See you later!\"", "В десять я говорю: «До свидания! Увидимся!»"]] }
  ] });

U({ id: "b02", lv: 0, ru: "Числа и возраст", sub: "Numbers", icon: "🔢", color: "#f59f00",
  tip: `<p>Числа от 1 до 12: <i>one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve</i>.</p>
<ul>
<li>13–19 оканчиваются на <b>-teen</b> с ударением в конце: <i>thir<b>teen</b>, four<b>teen</b></i>.</li>
<li>Десятки оканчиваются на <b>-ty</b> с ударением в начале: <i><b>thir</b>ty, <b>for</b>ty</i>. Не путайте <i>fifteen</i> (15) и <i>fifty</i> (50)!</li>
<li>Возраст говорят с глаголом <b>to be</b>: <i>I am thirty</i> (мне тридцать), буквально «я есть тридцать». Можно добавить <i>years old</i>.</li>
<li>Телефонные номера читают по одной цифре, а 0 часто называют <b>«oh»</b>: <i>oh-seven-seven…</i></li>
</ul>`,
  culture: "Британские мобильные номера начинаются с 07, а номер экстренных служб — 999.",
  items: [
    ["one", "один", 1, "1️⃣"], ["two", "два", 1, "2️⃣"], ["four", "четыре", 1, "4️⃣"], ["five", "пять", 1, "5️⃣"], ["ten", "десять", 1, "🔟"],
    ["twelve", "двенадцать", 1, "🕛"], ["fifteen", "пятнадцать", 1, "1️⃣5️⃣"], ["twenty", "двадцать", 1, "2️⃣0️⃣"], ["fifty", "пятьдесят", 1, "5️⃣0️⃣"], ["a hundred", "сто", 1, "💯"],
    ["How old are you?", "Сколько вам лет?"], ["I'm thirty years old.", "Мне тридцать лет."], ["What's your phone number?", "Какой у вас номер телефона?"], ["How many?", "Сколько?"], ["I have two children.", "У меня двое детей."], ["My birthday is in May.", "Мой день рождения в мае."]
  ],
  dialog: { ru: "День рождения", lines: [
    ["E", "It's my birthday today!", "У меня сегодня день рождения!"], ["Y", "Happy birthday, Erik! How old are you?", "С днём рождения, Эрик! Сколько тебе лет?"],
    ["E", "I'm thirty-five. And you?", "Мне тридцать пять. А тебе?"], ["Y", "I'm thirty years old.", "Мне тридцать лет."],
    ["E", "What's your phone number?", "Какой у тебя номер телефона?"], ["Y", "It's oh-seven-nine-one-two…", "Ноль-семь-девять-один-два…"] ] },
  stories: [
    { s: "F", t: "Считаем овец", z: [["I'm Emma. I can't sleep.", "Я Эмма. Я не могу уснуть."], ["So I count sheep: one, two, three, four, five…", "Поэтому я считаю овец: одна, две, три, четыре, пять…"], ["Six, seven, eight, nine, ten…", "Шесть, семь, восемь, девять, десять…"], ["At sheep number twelve I'm asleep!", "На двенадцатой овце я уже сплю!"]] },
    { s: "E", t: "В автобусе", z: [["I take the number fifteen bus.", "Я еду на пятнадцатом автобусе."], ["Not fifty, fifteen!", "Не пятидесятом, а пятнадцатом!"], ["There are twenty people on the bus.", "В автобусе двадцать человек."], ["The ticket is a hundred pence. That's one pound.", "Билет стоит сто пенсов. Это один фунт."]] },
    { s: "M", t: "Бабушка Роуз", z: [["I'm Tom. My grandmother Rose is ninety years old.", "Я Том. Моей бабушке Роуз девяносто лет."], ["\"How old are you, Grandma?\"", "«Сколько тебе лет, бабушка?»"], ["\"I'm twenty-one!\" she says, and laughs.", "«Мне двадцать один!» — говорит она и смеётся."], ["She has two children and five grandchildren.", "У неё двое детей и пятеро внуков."], ["Her birthday is in May. How many candles? A lot!", "Её день рождения в мае. Сколько свечей? Много!"]] }
  ] });

U({ id: "b03", lv: 0, ru: "Семья", sub: "My family", icon: "👨‍👩‍👧", color: "#2f9e44",
  tip: `<p>В русском нет артиклей, а в английском они очень важны:</p>
<ul>
<li><b>a / an</b> — «один, какой-то» (неопределённый): <i>I have <b>a</b> brother</i>. Перед гласным звуком — <b>an</b>: <i>an aunt, an uncle</i>.</li>
<li><b>the</b> — «тот самый, известный»: <i><b>the</b> brother of Erik</i>.</li>
<li>Притяжательные слова: <b>my</b> (мой), <b>your</b> (твой/ваш), <b>his</b> (его), <b>her</b> (её), <b>our</b> (наш), <b>their</b> (их).</li>
<li>«У меня есть» = <b>I have</b> (или <i>I've got</i>). У него/неё: <b>he has</b>, <b>she has</b>.</li>
<li>Принадлежность: <b>'s</b>. <i>Erik's sister</i> = сестра Эрика.</li>
</ul>`,
  culture: "Многие британцы называют маму «mum», а не «mom», как американцы. А бабушку и дедушку — «nan» или «granny» и «grandad».",
  items: [
    ["mum", "мама", 1, "👩"], ["dad", "папа", 1, "👨"], ["sister", "сестра", 1, "👧"], ["brother", "брат", 1, "👦"], ["son", "сын", 1, "👶"],
    ["daughter", "дочь", 1, "👧"], ["husband", "муж", 1, "🤵"], ["wife", "жена", 1, "👰"], ["grandmother", "бабушка", 1, "👵"], ["grandfather", "дедушка", 1, "👴"],
    ["I have a sister.", "У меня есть сестра."], ["This is my husband.", "Это мой муж."], ["Are you married?", "Вы замужем? / Вы женаты?"], ["Do you have children?", "У вас есть дети?"], ["Her name is Kate.", "Её зовут Кейт."], ["We are a big family.", "У нас большая семья."]
  ],
  dialog: { ru: "Фотографии семьи", lines: [
    ["E", "Look, this is my family.", "Смотри, это моя семья."], ["Y", "Is this your sister?", "Это твоя сестра?"],
    ["E", "Yes. Her name is Kate. Do you have children?", "Да. Её зовут Кейт. У тебя есть дети?"], ["Y", "Yes, I have a son and a daughter.", "Да, у меня сын и дочь."],
    ["E", "Lovely! Are you married?", "Чудесно! Ты замужем?"], ["Y", "Yes. This is my husband.", "Да. Это мой муж."] ] },
  stories: [
    { s: "E", t: "Воскресенье у мамы", z: [["On Sunday I go to my mum and dad.", "В воскресенье я еду к маме и папе."], ["My sister Kate is there too.", "Моя сестра Кейт тоже там."], ["My brother lives in Scotland, far away.", "Мой брат живёт в Шотландии, далеко."], ["Mum makes a big Sunday lunch.", "Мама готовит большой воскресный обед."]] },
    { s: "F", t: "Моя дочь", z: [["I'm Emma. I have a husband, a son and a daughter.", "Я Эмма. У меня муж, сын и дочь."], ["My daughter is five. She loves her grandmother.", "Моей дочери пять лет. Она обожает бабушку."], ["Her grandfather tells her stories.", "Дедушка рассказывает ей сказки."], ["My son says: \"Grandad, one more story, please!\"", "Сын говорит: «Дедушка, ещё одну сказку, пожалуйста!»"]] },
    { s: "E", t: "Большая семья", z: [["My friend Sam is married. His wife is from Poland.", "Мой друг Сэм женат. Его жена из Польши."], ["\"Do you have children?\" I ask.", "«У вас есть дети?» — спрашиваю я."], ["\"Yes, four!\" says Sam.", "«Да, четверо!» — говорит Сэм."], ["\"Her name is Kate, his name is Ben…\"", "«Её зовут Кейт, его зовут Бен…»"], ["\"We are a big family!\"", "«У нас большая семья!»"]] }
  ] });
