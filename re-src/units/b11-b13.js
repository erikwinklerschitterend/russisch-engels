// Начальный уровень, разделы 12–14
U({ id: "b11", lv: 0, ru: "Покупки и деньги", sub: "Shopping", icon: "🛍️", color: "#e67700",
  tip: `<p>Британские деньги — <b>фунт стерлингов</b> (£). В фунте 100 <b>пенсов</b> (p).</p>
<ul>
<li><i>£4.50</i> читают так: <b>four pounds fifty</b>. Слово «pence» в цене часто не говорят.</li>
<li>В разговоре фунт часто называют <b>quid</b>: <i>It's five quid</i> (это пять фунтов).</li>
<li><b>How much is this?</b> — Сколько это стоит? <b>How much are these?</b> — Сколько стоят эти?</li>
<li><b>this / these</b> — этот / эти (рядом), <b>that / those</b> — тот / те (подальше).</li>
<li>На кассе спросят: <i>Do you need a bag?</i> (Вам нужен пакет?) и <i>Card or cash?</i> (Картой или наличными?)</li>
</ul>`,
  culture: "Британцы почти везде платят картой или телефоном. А в очереди в магазине стоят очень терпеливо: влезть без очереди считается страшной грубостью.",
  items: [
    ["money", "деньги", 1, "💷"], ["a pound", "фунт", 1, "💷"], ["cash", "наличные", 1, "💵"], ["a card", "банковская карта", 1, "💳"], ["a bag", "пакет, сумка", 1, "🛍️"],
    ["cheap", "дешёвый", 1, "🏷️"], ["expensive", "дорогой", 1, "💎"], ["a queue", "очередь", 1, "🧍"], ["a receipt", "чек", 1, "🧾"], ["a size", "размер", 1, "📏"],
    ["How much is this?", "Сколько это стоит?"], ["It's four pounds fifty.", "Четыре фунта пятьдесят."], ["Can I pay by card?", "Можно заплатить картой?"], ["Do you need a bag?", "Вам нужен пакет?"], ["I'm just looking, thanks.", "Я просто смотрю, спасибо."], ["Do you have this in a medium?", "У вас есть это в размере M?"]
  ],
  dialog: { ru: "В магазине одежды", lines: [
    ["F", "Hello! Can I help you?", "Здравствуйте! Вам помочь?"], ["Y", "I'm just looking, thanks.", "Я просто смотрю, спасибо."],
    ["Y", "Excuse me, how much is this?", "Извините, сколько это стоит?"], ["F", "It's twenty pounds.", "Двадцать фунтов."],
    ["Y", "Do you have this in a medium?", "У вас есть это в размере M?"], ["F", "Yes, here you are.", "Да, вот, пожалуйста."], ["Y", "Great. Can I pay by card?", "Отлично. Можно заплатить картой?"] ] },
  stories: [
    { s: "E", t: "На рынке", z: [["On Saturday I go to the market.", "В субботу я иду на рынок."], ["I don't need a card there. I need cash.", "Карта мне там не нужна. Нужны наличные."], ["The apples are cheap: one pound a bag.", "Яблоки дешёвые: фунт за пакет."], ["But the cheese is expensive!", "А вот сыр дорогой!"]] },
    { s: "F", t: "Очередь", z: [["In the supermarket there is a long queue.", "В супермаркете длинная очередь."], ["Nobody pushes. Everybody waits.", "Никто не толкается. Все ждут."], ["A man says: \"Sorry, are you in the queue?\"", "Мужчина говорит: «Простите, вы в очереди?»"], ["At last I pay and take my receipt.", "Наконец я плачу и беру чек."], ["The size of the queue? Very British!", "Размер очереди? Очень по-британски!"]] },
    { s: "E", t: "Новый свитер", z: [["\"How much is this jumper?\" \"It's thirty pounds fifty.\"", "«Сколько стоит этот свитер?» — «Тридцать фунтов пятьдесят»."], ["\"Do you have this in a medium?\" \"Yes, here you are.\"", "«У вас есть такой в размере M?» — «Да, вот, пожалуйста»."], ["\"Can I pay by card?\" \"Of course.\"", "«Можно заплатить картой?» — «Конечно»."], ["\"Do you need a bag?\" \"No, thanks.\"", "«Вам нужен пакет?» — «Нет, спасибо»."], ["My friend in the shop? She's just looking!", "А моя подруга в магазине? Она просто смотрит!"]] }
  ] });

U({ id: "b12", lv: 0, ru: "Работа и профессии", sub: "Jobs", icon: "💼", color: "#495057",
  tip: `<p>О профессии говорят с артиклем <b>a / an</b>:</p>
<ul>
<li><i>I'm <b>a</b> teacher. She's <b>an</b> engineer.</i> По-русски «Я учитель», а по-английски артикль обязателен.</li>
<li><b>What do you do?</b> — Кем вы работаете? (буквально «Что вы делаете?»). Это вопрос о профессии!</li>
<li><b>Present Simple</b> — для того, что происходит регулярно: <i>I work in a hospital.</i> С <i>he / she / it</i> добавляется <b>-s</b>: <i>She work<b>s</b> in a bank.</i></li>
<li>Вопрос и отрицание — с помощью <b>do / does</b>: <i>Do you like your job? He doesn't work on Sundays.</i></li>
</ul>`,
  culture: "В Британии бесплатная государственная медицина — NHS. Это один из самых крупных работодателей в мире: в нём работает больше миллиона человек.",
  items: [
    ["a teacher", "учитель", 1, "👩‍🏫"], ["a doctor", "врач", 1, "👨‍⚕️"], ["a nurse", "медсестра, медбрат", 1, "👩‍⚕️"], ["a driver", "водитель", 1, "🚌"], ["a cook", "повар", 1, "👨‍🍳"],
    ["an engineer", "инженер", 1, "👷"], ["an office", "офис", 1, "🏢"], ["a hospital", "больница", 1, "🏥"], ["a job", "работа (место)", 1, "💼"], ["a boss", "начальник", 1, "🧑‍💼"],
    ["What do you do?", "Кем вы работаете?"], ["I'm a teacher.", "Я учитель."], ["She works in a hospital.", "Она работает в больнице."], ["Do you like your job?", "Вам нравится ваша работа?"], ["I work from home.", "Я работаю из дома."], ["He doesn't work on Sundays.", "Он не работает по воскресеньям."]
  ],
  dialog: { ru: "На вечеринке", lines: [
    ["E", "So, what do you do?", "А кем ты работаешь?"], ["Y", "I'm an engineer. And you?", "Я инженер. А ты?"],
    ["E", "I'm a bus driver. Do you like your job?", "Я водитель автобуса. Тебе нравится твоя работа?"], ["Y", "Yes, very much. I work from home.", "Да, очень. Я работаю из дома."],
    ["E", "Lucky you! My boss is very strict.", "Везёт тебе! А у меня очень строгий начальник."], ["Y", "Oh no!", "Ой-ой!"] ] },
  stories: [
    { s: "E", t: "Работа Эрика", z: [["I'm a bus driver in London.", "Я водитель автобуса в Лондоне."], ["My sister Kate is a teacher.", "Моя сестра Кейт — учительница."], ["Her husband is a doctor.", "Её муж — врач."], ["And my friend Tom? He's a nurse, and a very good cook!", "А мой друг Том? Он медбрат и очень хороший повар!"]] },
    { s: "F", t: "Новая работа", z: [["I'm an engineer.", "Я инженер."], ["I have a new job in a big office.", "У меня новая работа в большом офисе."], ["My boss is from India.", "Мой начальник из Индии."], ["The office is near the hospital and the Tube station.", "Офис рядом с больницей и станцией метро."]] },
    { s: "M", t: "Ночная смена", z: [["\"What do you do, Tom?\" people ask.", "«Кем ты работаешь, Том?» — спрашивают люди."], ["\"I'm a nurse. I work in a hospital.\"", "«Я медбрат. Работаю в больнице»."], ["\"Do you like your job?\" \"Yes, but I work at night.\"", "«Тебе нравится твоя работа?» — «Да, но я работаю по ночам»."], ["My wife works from home. She's a writer.", "Моя жена работает из дома. Она писательница."], ["She doesn't work on Sundays. I do!", "Она не работает по воскресеньям. А я работаю!"]] }
  ] });

U({ id: "b13", lv: 0, ru: "Свободное время", sub: "Free time", icon: "⚽", color: "#0ca678",
  tip: `<p>Как сказать, что вы любите делать:</p>
<ul>
<li><b>I like + -ing</b>: <i>I like read<b>ing</b>. I love danc<b>ing</b>.</i></li>
<li><b>play</b> — для игр и спорта: <i>play football, play tennis</i>. <b>play the</b> — для инструментов: <i>play the guitar</i>.</li>
<li><b>go + -ing</b> — для занятий с движением: <i>go swimming, go shopping, go running</i>.</li>
<li>Как часто: <b>always</b> (всегда), <b>often</b> (часто), <b>sometimes</b> (иногда), <b>never</b> (никогда). Они стоят перед глаголом: <i>I often go to the cinema.</i></li>
</ul>`,
  culture: "Футбол придумали в Англии, а «Премьер-лигу» смотрят по всему миру. Но многие британцы в выходные с не меньшим удовольствием копаются в своём саду.",
  items: [
    ["football", "футбол", 1, "⚽"], ["music", "музыка", 1, "🎵"], ["a book", "книга", 1, "📖"], ["a film", "фильм", 1, "🎬"], ["the cinema", "кинотеатр", 1, "🍿"],
    ["swimming", "плавание", 1, "🏊"], ["the guitar", "гитара", 1, "🎸"], ["a hobby", "хобби", 1, "🎨"], ["gardening", "садоводство", 1, "🌱"], ["walking", "пешие прогулки", 1, "🥾"],
    ["What do you do in your free time?", "Что вы делаете в свободное время?"], ["I like reading.", "Я люблю читать."], ["I play the guitar.", "Я играю на гитаре."], ["Let's go to the cinema!", "Пойдём в кино!"], ["I often go swimming.", "Я часто хожу плавать."], ["I never watch football.", "Я никогда не смотрю футбол."]
  ],
  dialog: { ru: "Планы на вечер", lines: [
    ["E", "What do you do in your free time?", "Что ты делаешь в свободное время?"], ["Y", "I like reading, and I often go swimming.", "Я люблю читать и часто хожу плавать."],
    ["E", "Do you like football?", "Ты любишь футбол?"], ["Y", "No, I never watch football!", "Нет, я никогда не смотрю футбол!"],
    ["E", "OK… Let's go to the cinema!", "Ладно… Пойдём в кино!"], ["Y", "Good idea! Which film?", "Хорошая идея! На какой фильм?"] ] },
  stories: [
    { s: "E", t: "Суббота с футболом", z: [["I love football.", "Я обожаю футбол."], ["On Saturday I play football with my friends.", "В субботу я играю в футбол с друзьями."], ["In the evening I listen to music or read a book.", "Вечером я слушаю музыку или читаю книгу."], ["On Sunday we watch a film at the cinema.", "В воскресенье мы смотрим фильм в кинотеатре."]] },
    { s: "F", t: "Хобби Эммы", z: [["My hobby is swimming.", "Моё хобби — плавание."], ["My husband plays the guitar. Very loudly!", "Мой муж играет на гитаре. Очень громко!"], ["My mother loves gardening.", "Моя мама обожает садоводство."], ["And my father? He goes walking in the hills every weekend.", "А папа? Он каждые выходные ходит в походы по холмам."]] },
    { s: "M", t: "Не футбол", z: [["\"What do you do in your free time, Tom?\"", "«Что ты делаешь в свободное время, Том?»"], ["\"I like reading. I never watch football.\"", "«Я люблю читать. Футбол я никогда не смотрю»."], ["\"I play the guitar, and I often go swimming.\"", "«Я играю на гитаре и часто хожу плавать»."], ["\"Let's go to the cinema!\" says Erik.", "«Пойдём в кино!» — говорит Эрик."], ["\"OK, but not a football film!\"", "«Ладно, но только не фильм про футбол!»"]] }
  ] });
