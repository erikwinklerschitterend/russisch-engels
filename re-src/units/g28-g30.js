// Средний уровень, разделы 9–11
U({ id: "g28", lv: 1, ru: "Достопримечательности Лондона", sub: "Sightseeing in London", icon: "🎡", color: "#364fc7",
  tip: `<p>Сравнение прилагательных:</p>
<ul>
<li>Короткие: + <b>-er</b> / <b>the -est</b>: <i>old → older → the oldest, big → bigger → the biggest</i>.</li>
<li>Длинные: <b>more</b> / <b>the most</b>: <i>beautiful → more beautiful → the most beautiful</i>.</li>
<li>Исключения: <i>good → better → the best, bad → worse → the worst</i>.</li>
<li>«чем» = <b>than</b>: <i>The Shard is taller than Big Ben.</i></li>
</ul>
<p>Present Perfect для опыта: <b>Have you ever been to…?</b> — Вы когда-нибудь бывали в…? <i>I've never been to Scotland.</i></p>`,
  culture: "Во многие большие музеи Лондона — Британский музей, Национальную галерею, Музей естествознания — вход бесплатный.",
  items: [
    ["a palace", "дворец", 1, "🏰"], ["a tower", "башня", 1, "🗼"], ["a gallery", "галерея", 1, "🖼️"], ["a river", "река", 1, "🏞️"], ["a guide", "гид", 1, "🧑‍🏫"],
    ["a tourist", "турист", 1, "📸"], ["free", "бесплатный; свободный", 1, "🆓"], ["famous", "знаменитый", 1, "⭐"], ["the oldest", "самый старый", 1, "🏛️"], ["taller", "выше (ростом)", 1, "📏"],
    ["Have you ever been to London?", "Вы когда-нибудь бывали в Лондоне?"], ["The museum is free.", "Музей бесплатный."], ["Can you take a photo of us?", "Можете нас сфотографировать?"], ["The view is amazing!", "Вид потрясающий!"], ["The Shard is taller than Big Ben.", "Шард выше Биг-Бена."], ["It's the best city in the world.", "Это лучший город в мире."]
  ],
  dialog: { ru: "На мосту", lines: [
    ["E", "Have you ever been to London before?", "Ты раньше бывала в Лондоне?"], ["Y", "No, never. The view is amazing!", "Нет, ни разу. Вид потрясающий!"],
    ["E", "That's Tower Bridge, and that's the Tower of London.", "Это Тауэрский мост, а это лондонский Тауэр."], ["Y", "Can you take a photo of me?", "Можешь меня сфотографировать?"],
    ["E", "Smile! Tomorrow we're going to the British Museum. It's free.", "Улыбнись! Завтра пойдём в Британский музей. Он бесплатный."], ["Y", "Great! London is the best city in the world.", "Здорово! Лондон — лучший город в мире."] ] },
  stories: [
    { s: "E", t: "Букингемский дворец", z: [["Every day thousands of tourists come to Buckingham Palace.", "Каждый день тысячи туристов приходят к Букингемскому дворцу."], ["Our guide tells us about the King.", "Наш гид рассказывает нам о короле."], ["Then we walk to a famous gallery.", "Потом мы идём в знаменитую галерею."], ["From the Tower we see the river Thames.", "С башни мы видим реку Темзу."]] },
    { s: "F", t: "Самое старое и самое высокое", z: [["The Tower of London is one of the oldest buildings in the city.", "Лондонский Тауэр — одно из старейших зданий в городе."], ["The Shard is much taller. It's new and made of glass.", "Шард намного выше. Он новый и из стекла."], ["The British Museum is free. I go there every month.", "Британский музей бесплатный. Я хожу туда каждый месяц."], ["Old and new, side by side. That's London!", "Старое и новое бок о бок. Это и есть Лондон!"]] },
    { s: "E", t: "Лондонский глаз", z: [["\"Have you ever been on the London Eye?\" my friend asks.", "«Ты когда-нибудь катался на „Лондонском глазе“?» — спрашивает подруга."], ["\"No, never!\" So we go.", "«Нет, ни разу!» Так что мы идём."], ["At the top she says: \"The view is amazing!\"", "Наверху она говорит: «Вид потрясающий!»"], ["\"Excuse me, can you take a photo of us?\"", "«Извините, можете нас сфотографировать?»"], ["\"London is the best city in the world,\" she says. I agree.", "«Лондон — лучший город в мире», — говорит она. Я согласен."]] }
  ] });

U({ id: "g29", lv: 1, ru: "Праздники", sub: "Holidays and festivals", icon: "🎄", color: "#c92a2a",
  tip: `<p>Даты по-английски:</p>
<ul>
<li>Порядковые числительные: <i>first, second, third, fourth, fifth… twenty-fifth</i>.</li>
<li>Пишут <b>25 December</b>, а говорят <i>the twenty-fifth of December</i>.</li>
<li>Поздравления: <b>Merry Christmas!</b> (С Рождеством!), <b>Happy New Year!</b>, <b>Happy birthday!</b></li>
<li>С праздниками используют <b>at</b>: <i>at Christmas, at Easter</i>, но <b>on</b> с конкретным днём: <i>on Christmas Day</i>.</li>
</ul>
<p>Британские праздники: <b>Pancake Day</b> (масленичный вторник, едят блины!), <b>Bonfire Night</b> (5 ноября, костры и фейерверки), <b>Boxing Day</b> (26 декабря).</p>`,
  culture: "На Рождество британцы открывают «Christmas crackers» — хлопушки с бумажной короной, шуткой и маленьким подарком внутри. Корону надевают прямо за праздничным столом.",
  items: [
    ["Christmas", "Рождество", 1, "🎄"], ["a present", "подарок", 1, "🎁"], ["a greetings card", "поздравительная открытка", 1, "💌"], ["fireworks", "фейерверк", 1, "🎆"], ["a bonfire", "костёр", 1, "🔥"],
    ["Easter", "Пасха", 1, "🐣"], ["pancakes", "блины, блинчики", 1, "🥞"], ["a cracker", "рождественская хлопушка", 1, "🎉"], ["a turkey", "индейка", 1, "🦃"], ["to celebrate", "праздновать", 1, "🥳"],
    ["Merry Christmas!", "С Рождеством!"], ["Happy New Year!", "С Новым годом!"], ["What are you doing for Christmas?", "Что вы делаете на Рождество?"], ["We celebrate on the twenty-fifth of December.", "Мы празднуем двадцать пятого декабря."], ["Remember, remember the fifth of November!", "Помните, помните пятое ноября!"], ["Thank you for the lovely present!", "Спасибо за чудесный подарок!"]
  ],
  dialog: { ru: "Перед Рождеством", lines: [
    ["E", "What are you doing for Christmas?", "Что ты делаешь на Рождество?"], ["Y", "In Russia we celebrate on the seventh of January.", "В России мы празднуем седьмого января."],
    ["E", "Really? Then come to my family on the twenty-fifth!", "Правда? Тогда приходи к моей семье двадцать пятого!"], ["Y", "Thank you! What do you eat?", "Спасибо! А что вы едите?"],
    ["E", "Turkey, potatoes and Christmas pudding. And we pull crackers!", "Индейку, картошку и рождественский пудинг. И взрываем хлопушки!"], ["Y", "Lovely! Merry Christmas!", "Чудесно! С Рождеством!"] ] },
  stories: [
    { s: "F", t: "Блины во вторник", z: [["Today is Pancake Day! I'm making pancakes.", "Сегодня Блинный день! Я пеку блинчики."], ["Mix flour, eggs and milk.", "Смешайте муку, яйца и молоко."], ["Pour a little batter into a hot pan.", "Налейте немного теста на горячую сковороду."], ["Toss the pancake in the air! Oops!", "Подбросьте блин в воздух! Ой!"], ["Eat it with lemon and sugar, the British way.", "Ешьте с лимоном и сахаром, по-британски."]] },
    { s: "E", t: "Ночь костров", z: [["On the fifth of November we have Bonfire Night.", "Пятого ноября у нас Ночь костров."], ["We make a big bonfire in the park.", "Мы разводим большой костёр в парке."], ["Then there are fireworks. Beautiful!", "Потом фейерверк. Красота!"], ["At Easter we eat chocolate eggs, and at Christmas we eat turkey.", "На Пасху мы едим шоколадные яйца, а на Рождество — индейку."]] },
    { s: "F", t: "Рождество у Эммы", z: [["\"What are you doing for Christmas?\" my friend asks.", "«Что ты делаешь на Рождество?» — спрашивает подруга."], ["\"My family comes to me. We celebrate on the twenty-fifth.\"", "«Ко мне приезжает семья. Мы празднуем двадцать пятого»."], ["We pull crackers and wear paper crowns.", "Мы взрываем хлопушки и надеваем бумажные короны."], ["My mother says: \"Thank you for the lovely present!\"", "Мама говорит: «Спасибо за чудесный подарок!»"], ["At midnight on the thirty-first: \"Happy New Year!\"", "В полночь тридцать первого: «С Новым годом!»"]] }
  ] });

U({ id: "g30", lv: 1, ru: "Спорт", sub: "Sport", icon: "🏏", color: "#2f9e44",
  tip: `<p><b>Can / can't</b> — умение: <i>I can swim. She can't ski.</i> Вопрос: <i>Can you play tennis?</i></p>
<ul>
<li><b>be good at</b> + существительное или -ing: <i>I'm good at running. He's bad at football.</i></li>
<li><b>win</b> (выиграть) — <i>won</i>, <b>lose</b> (проиграть) — <i>lost</i>, <b>a draw</b> — ничья.</li>
<li><b>a match</b> — матч, <b>a team</b> — команда, <b>a fan</b> — болельщик.</li>
<li>Британцы говорят <b>football</b>, а не <i>soccer</i>. И <b>nil</b> вместо «ноль» в счёте: <i>two–nil</i> (2:0).</li>
</ul>`,
  culture: "Крикет — национальная игра Англии. Тестовый матч может длиться до пяти дней, с перерывом на обед и на чай!",
  items: [
    ["a match", "матч", 1, "🏟️"], ["a team", "команда", 1, "👥"], ["a fan", "болельщик", 1, "📣"], ["a goal", "гол", 1, "🥅"], ["to win", "выигрывать", 1, "🏆"],
    ["to lose", "проигрывать", 1, "😞"], ["tennis", "теннис", 1, "🎾"], ["cricket", "крикет", 1, "🏏"], ["a gym", "спортзал", 1, "🏋️"], ["fit", "в хорошей форме", 1, "💪"],
    ["Who won the match?", "Кто выиграл матч?"], ["We lost two–nil.", "Мы проиграли два–ноль."], ["Can you play tennis?", "Вы умеете играть в теннис?"], ["I'm not very good at running.", "Я не очень хорошо бегаю."], ["Which team do you support?", "За какую команду вы болеете?"], ["I go to the gym twice a week.", "Я хожу в спортзал два раза в неделю."]
  ],
  dialog: { ru: "После матча", lines: [
    ["E", "Did you watch the match last night?", "Ты смотрела вчера матч?"], ["Y", "Yes! Who won the match?", "Да! А кто выиграл?"],
    ["E", "Arsenal. We lost two–nil. Which team do you support?", "«Арсенал». Мы проиграли два–ноль. А ты за какую команду болеешь?"], ["Y", "I don't like football. I prefer tennis.", "Я не люблю футбол. Мне больше нравится теннис."],
    ["E", "Can you play tennis?", "Ты умеешь играть в теннис?"], ["Y", "Yes, a little. Let's play on Saturday!", "Да, немного. Давай сыграем в субботу!"] ] },
  stories: [
    { s: "E", t: "Футбольный болельщик", z: [["I'm a big football fan.", "Я большой футбольный болельщик."], ["On Saturday my team has a match.", "В субботу у моей команды матч."], ["We score a goal in the last minute!", "Мы забиваем гол на последней минуте!"], ["We win! But last week we lost.", "Мы выигрываем! А на прошлой неделе проиграли."]] },
    { s: "F", t: "Уимблдон", z: [["Every summer I watch tennis at Wimbledon.", "Каждое лето я смотрю теннис на Уимблдоне."], ["People eat strawberries and cream.", "Люди едят клубнику со сливками."], ["My brother prefers cricket. It's very long!", "Мой брат предпочитает крикет. Он очень долгий!"], ["I go to the gym because I want to be fit.", "Я хожу в спортзал, потому что хочу быть в форме."]] },
    { s: "M", t: "Спортсмен Том", z: [["\"Can you play tennis, Tom?\" \"No, I'm not very good at it.\"", "«Ты умеешь играть в теннис, Том?» — «Нет, у меня не очень получается»."], ["\"I'm not very good at running either.\"", "«И бегаю я тоже не очень»."], ["\"But I go to the gym twice a week.\"", "«Зато я хожу в спортзал два раза в неделю»."], ["\"Which team do you support?\" \"Manchester United.\"", "«За какую команду болеешь?» — «За „Манчестер Юнайтед“»."], ["\"Who won the match?\" \"Not us. We lost two–nil.\"", "«Кто выиграл матч?» — «Не мы. Мы проиграли два–ноль»."]] }
  ] });
