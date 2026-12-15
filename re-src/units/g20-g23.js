// Средний уровень, разделы 1–4
U({ id: "g20", lv: 1, ru: "Поездка в Лондон", sub: "Travelling to London", icon: "✈️", color: "#1f6feb",
  tip: `<p><b>Present Continuous</b> (be + -ing) — для того, что происходит сейчас или запланировано на ближайшее время:</p>
<ul>
<li><i>I'm flying to London tomorrow.</i> — Завтра я лечу в Лондон.</li>
<li><i>We're staying in a hotel.</i> — Мы остановимся в гостинице.</li>
<li>Сравните: <i>I work in Moscow</i> (обычно) и <i>I'm working in London this week</i> (временно, сейчас).</li>
</ul>
<p>На паспортном контроле спросят: <b>What's the purpose of your visit?</b> — Цель визита? Ответ: <i>I'm here on holiday</i> (в отпуске) или <i>on business</i> (по работе).</p>`,
  culture: "Хитроу — один из самых загруженных аэропортов мира. Из него в центр Лондона можно доехать на метро, на поезде Heathrow Express или на «Elizabeth line».",
  items: [
    ["a passport", "паспорт", 1, "🛂"], ["a suitcase", "чемодан", 1, "🧳"], ["a flight", "рейс, полёт", 1, "✈️"], ["the airport", "аэропорт", 1, "🛫"], ["luggage", "багаж", 1, "🧳"],
    ["arrivals", "зал прилёта", 1, "🛬"], ["a visa", "виза", 1, "📄"], ["a holiday", "отпуск, каникулы", 1, "🏖️"], ["abroad", "за границей, за границу", 1, "🌍"], ["delayed", "задержанный (рейс)", 1, "⏳"],
    ["I'm flying to London tomorrow.", "Завтра я лечу в Лондон."], ["How long are you staying?", "Сколько вы здесь пробудете?"], ["I'm here on holiday.", "Я здесь в отпуске."], ["Where is the baggage reclaim?", "Где выдача багажа?"], ["My flight is delayed.", "Мой рейс задерживается."], ["We're staying for two weeks.", "Мы пробудем здесь две недели."]
  ],
  dialog: { ru: "Паспортный контроль", lines: [
    ["M", "Good morning. Your passport, please.", "Доброе утро. Ваш паспорт, пожалуйста."], ["Y", "Here you are.", "Вот, пожалуйста."],
    ["M", "What's the purpose of your visit?", "Какова цель вашего визита?"], ["Y", "I'm here on holiday.", "Я здесь в отпуске."],
    ["M", "How long are you staying?", "Сколько вы здесь пробудете?"], ["Y", "Two weeks. I'm visiting a friend in London.", "Две недели. Я в гостях у друга в Лондоне."], ["M", "Enjoy your stay!", "Приятного пребывания!"] ] },
  stories: [
    { s: "F", t: "Сборы", z: [["I'm packing my suitcase.", "Я собираю чемодан."], ["Passport? Yes. Visa? Yes. Umbrella? Of course!", "Паспорт? Есть. Виза? Есть. Зонт? Конечно!"], ["My flight is early tomorrow morning.", "Мой рейс завтра рано утром."], ["It's my first holiday abroad.", "Это мой первый отпуск за границей."], ["At the airport I check in my luggage. Now arrivals in London!", "В аэропорту я сдаю багаж. А теперь — зал прилёта в Лондоне!"]] },
    { s: "E", t: "Эрик ждёт", z: [["I'm waiting at arrivals.", "Я жду в зале прилёта."], ["My friend's flight is delayed.", "Рейс моей подруги задерживается."], ["One hour… two hours…", "Час… два часа…"], ["At last! I see her with a big suitcase and a smile.", "Наконец-то! Я вижу её с большим чемоданом и улыбкой."]] },
    { s: "F", t: "Первый день", z: [["\"How long are you staying?\" the officer asks.", "«Сколько вы здесь пробудете?» — спрашивает офицер."], ["\"Two weeks. I'm here on holiday.\"", "«Две недели. Я здесь в отпуске»."], ["Then I ask: \"Where is the baggage reclaim?\"", "Потом я спрашиваю: «Где выдача багажа?»"], ["Erik is waiting for me. We're staying in his flat.", "Эрик меня ждёт. Мы остановимся у него в квартире."], ["\"I'm flying home in two weeks,\" I say. \"Too soon!\"", "«Я лечу домой через две недели, — говорю я. — Слишком скоро!»"]] }
  ] });

U({ id: "g21", lv: 1, ru: "В гостинице", sub: "At the hotel", icon: "🛎️", color: "#ae3ec9",
  tip: `<p>Вежливые просьбы с <b>could</b> и <b>would</b>:</p>
<ul>
<li><b>Could I…?</b> — Можно мне…? (вежливее, чем <i>Can I…?</i>): <i>Could I have a towel, please?</i></li>
<li><b>Could you…?</b> — Не могли бы вы…?: <i>Could you call a taxi, please?</i></li>
<li><b>Would you mind + -ing</b> — Вы не против…?: <i>Would you mind opening the window?</i></li>
<li><b>I've booked…</b> — Я забронировал(а)… (Present Perfect: действие совершено, результат важен сейчас).</li>
</ul>
<p><b>B&B</b> (bed and breakfast) — небольшая гостиница, часто семейная, с завтраком.</p>`,
  culture: "Классический «Full English breakfast»: яичница, бекон, сосиски, фасоль в томатном соусе, жареные помидоры, грибы и тосты.",
  items: [
    ["a reservation", "бронь", 1, "📋"], ["a single room", "одноместный номер", 1, "🛏️"], ["a double room", "двухместный номер", 1, "🛏️"], ["a key", "ключ", 1, "🔑"], ["a towel", "полотенце", 1, "🧺"],
    ["the lift", "лифт", 1, "🛗"], ["reception", "стойка регистрации", 1, "🛎️"], ["Wi-Fi", "вай-фай", 1, "📶"], ["the floor", "этаж; пол", 1, "🏢"], ["noisy", "шумный", 1, "🔊"],
    ["I've booked a double room.", "Я забронировал(а) двухместный номер."], ["Could I have another towel, please?", "Можно мне ещё одно полотенце?"], ["What's the Wi-Fi password?", "Какой пароль от вай-фая?"], ["What time is breakfast?", "Во сколько завтрак?"], ["The room is too noisy.", "В номере слишком шумно."], ["Could you call a taxi, please?", "Не могли бы вы вызвать такси?"]
  ],
  dialog: { ru: "Заселение", lines: [
    ["F", "Good evening! How can I help?", "Добрый вечер! Чем могу помочь?"], ["Y", "Hello. I've booked a double room.", "Здравствуйте. Я забронировала двухместный номер."],
    ["F", "Your name, please?", "Ваша фамилия, пожалуйста?"], ["Y", "Ivanova. What time is breakfast?", "Иванова. Во сколько завтрак?"],
    ["F", "From seven to ten. Here's your key. Room 305, third floor.", "С семи до десяти. Вот ваш ключ. Номер 305, третий этаж."], ["Y", "Thank you. What's the Wi-Fi password?", "Спасибо. Какой пароль от вай-фая?"], ["F", "It's on the key card.", "Он на карточке-ключе."] ] },
  stories: [
    { s: "F", t: "Маленький B&B", z: [["We have a reservation at a small B&B in York.", "У нас бронь в маленьком B&B в Йорке."], ["It's not a hotel. There is no lift and no reception.", "Это не гостиница. Там нет лифта и стойки регистрации."], ["Mrs Brown gives us the key and a towel.", "Миссис Браун даёт нам ключ и полотенце."], ["Our room is a double room on the top floor.", "У нас двухместный номер на верхнем этаже."]] },
    { s: "E", t: "Шумный номер", z: [["My hotel room is very noisy.", "Мой номер в гостинице очень шумный."], ["The Wi-Fi doesn't work and the window doesn't open.", "Вай-фай не работает, а окно не открывается."], ["I go to reception.", "Я иду на ресепшен."], ["They give me a new room on the fifth floor. Perfect!", "Мне дают новый номер на пятом этаже. Отлично!"]] },
    { s: "F", t: "Утро в Йорке", z: [["\"What time is breakfast?\" \"From seven.\"", "«Во сколько завтрак?» — «С семи»."], ["\"Could I have another towel, please?\" \"Of course.\"", "«Можно мне ещё одно полотенце?» — «Конечно»."], ["\"What's the Wi-Fi password?\" \"It's 'teatime'.\"", "«Какой пароль от вай-фая?» — «Teatime»."], ["After breakfast I ask: \"Could you call a taxi, please?\"", "После завтрака я спрашиваю: «Не могли бы вы вызвать такси?»"], ["The room is lovely and not too noisy.", "Номер чудесный и не слишком шумный."]] }
  ] });

U({ id: "g22", lv: 1, ru: "Как пройти?", sub: "Asking the way", icon: "🗺️", color: "#2b8a3e",
  tip: `<p>Повелительное наклонение очень простое — это просто глагол: <b>Turn left. Go past the church. Cross the road.</b></p>
<ul>
<li><b>take the first / second turning on the left</b> — второй поворот налево.</li>
<li><b>at the traffic lights</b> — на светофоре, <b>at the roundabout</b> — на круговом перекрёстке.</li>
<li><b>go past</b> — пройти мимо, <b>go along</b> — идти вдоль, <b>cross</b> — перейти.</li>
<li><b>How far is it?</b> — Далеко это? <b>It's a five-minute walk.</b> — Пять минут пешком.</li>
<li>Ещё вежливее спросить: <i>Could you tell me the way to…, please?</i></li>
</ul>`,
  culture: "В Британии очень много круговых перекрёстков — «roundabouts». В городе Суиндон есть даже «Magic Roundabout»: пять маленьких кругов вокруг одного большого!",
  items: [
    ["a corner", "угол", 1, "↪️"], ["traffic lights", "светофор", 1, "🚦"], ["a roundabout", "круговой перекрёсток", 1, "🔄"], ["a bridge", "мост", 1, "🌉"], ["a map", "карта", 1, "🗺️"],
    ["far", "далеко", 1, "🏞️"], ["near", "близко, рядом", 1, "📍"], ["behind", "позади, за", 1, "🔙"], ["between", "между", 1, "↔️"], ["lost", "потерявшийся", 1, "😕"],
    ["Could you tell me the way to the station?", "Не подскажете, как пройти к вокзалу?"], ["Take the second turning on the left.", "Второй поворот налево."], ["Go past the church.", "Пройдите мимо церкви."], ["Cross the road at the traffic lights.", "Перейдите дорогу на светофоре."], ["It's a five-minute walk.", "Это пять минут пешком."], ["I think I'm lost.", "Кажется, я заблудилась."]
  ],
  dialog: { ru: "Я заблудилась", lines: [
    ["Y", "Excuse me, I think I'm lost.", "Извините, кажется, я заблудилась."], ["M", "Where do you want to go?", "Куда вам нужно?"],
    ["Y", "Could you tell me the way to the station?", "Не подскажете, как пройти к вокзалу?"], ["M", "Go past the church and cross the road at the traffic lights.", "Пройдите мимо церкви и перейдите дорогу на светофоре."],
    ["Y", "How far is it?", "Это далеко?"], ["M", "Not far. It's a five-minute walk.", "Недалеко. Пять минут пешком."], ["Y", "Thanks a lot!", "Большое спасибо!"] ] },
  stories: [
    { s: "F", t: "Без карты", z: [["My phone is dead and I don't have a map.", "Мой телефон сел, а карты у меня нет."], ["I'm on the corner of two streets. Where's the bridge?", "Я стою на углу двух улиц. Где мост?"], ["A man says: \"Go to the traffic lights, then the roundabout.\"", "Мужчина говорит: «Дойдите до светофора, потом до кругового перекрёстка»."], ["The bridge isn't far. It's very near!", "Мост недалеко. Он совсем рядом!"]] },
    { s: "E", t: "Кафе между банком и почтой", z: [["My favourite café is between the bank and the post office.", "Моё любимое кафе находится между банком и почтой."], ["Behind the café there is a small garden.", "За кафе есть маленький садик."], ["Tourists are often lost here.", "Туристы здесь часто теряются."], ["I always help them. It's a good way to make friends!", "Я всегда им помогаю. Это хороший способ завести друзей!"]] },
    { s: "F", t: "Путь к вокзалу", z: [["\"Could you tell me the way to the station?\"", "«Не подскажете, как пройти к вокзалу?»"], ["\"Take the second turning on the left.\"", "«Второй поворот налево»."], ["\"Go past the church and cross the road at the traffic lights.\"", "«Пройдите мимо церкви и перейдите дорогу на светофоре»."], ["\"It's a five-minute walk.\"", "«Это пять минут пешком»."], ["Ten minutes later I say again: \"I think I'm lost!\"", "Через десять минут я снова говорю: «Кажется, я заблудилась!»"]] }
  ] });

U({ id: "g23", lv: 1, ru: "Британская кухня", sub: "British food", icon: "🥧", color: "#e8590c",
  tip: `<p>Рецепты по-английски пишут в повелительном наклонении: <b>Mix, add, cut, bake</b>.</p>
<ul>
<li>Исчисляемые: <i>an apple, two apples</i> — <b>How many?</b> Неисчисляемые: <i>flour, butter, milk</i> — <b>How much?</b></li>
<li><b>a little</b> + неисчисляемое (немного молока), <b>a few</b> + исчисляемое (несколько яблок).</li>
<li>Порядок действий: <b>first</b> (сначала), <b>then</b> (потом), <b>after that</b> (после этого), <b>finally</b> (в конце).</li>
</ul>
<p>Слушайте рецепты в историях этого раздела: картинка показывает каждый шаг!</p>`,
  culture: "Споры о сконах вечны: в Девоне сначала мажут сливки, а потом джем, а в Корнуолле — наоборот, сначала джем.",
  items: [
    ["flour", "мука", 1, "🌾"], ["butter", "сливочное масло", 1, "🧈"], ["jam", "варенье, джем", 1, "🍓"], ["cream", "сливки", 1, "🥛"], ["an oven", "духовка", 1, "♨️"],
    ["a potato", "картофелина", 1, "🥔"], ["an onion", "луковица", 1, "🧅"], ["a carrot", "морковь", 1, "🥕"], ["to mix", "смешивать", 1, "🥣"], ["to bake", "печь (в духовке)", 1, "🧁"],
    ["First, mix the flour and the butter.", "Сначала смешайте муку и масло."], ["Then add a little milk.", "Потом добавьте немного молока."], ["Bake it for twenty minutes.", "Выпекайте двадцать минут."], ["How much sugar do we need?", "Сколько нам нужно сахара?"], ["Cut the apples into small pieces.", "Нарежьте яблоки маленькими кусочками."], ["It smells wonderful!", "Пахнет чудесно!"]
  ],
  dialog: { ru: "На кухне у бабушки Роуз", lines: [
    ["F", "Today we're making an apple crumble.", "Сегодня мы готовим яблочный крамбл."], ["Y", "Lovely! How much sugar do we need?", "Здорово! Сколько нам нужно сахара?"],
    ["F", "Not much. First, cut the apples.", "Немного. Сначала нарежь яблоки."], ["Y", "Into small pieces?", "Маленькими кусочками?"],
    ["F", "Yes. Then mix the flour and the butter.", "Да. Потом смешай муку и масло."], ["Y", "Mmm, it smells wonderful!", "Ммм, пахнет чудесно!"] ] },
  stories: [
    { s: "F", t: "Сконы бабушки Роуз", z: [["Today I'm making scones, the British way.", "Сегодня я пеку сконы, по-британски."], ["First, mix the flour and the butter with your fingers.", "Сначала разотрите муку с маслом пальцами."], ["Then add a little sugar and some milk.", "Потом добавьте немного сахара и молока."], ["Make a soft dough, but don't work it too much.", "Замесите мягкое тесто, но не мните его слишком долго."], ["Cut out round scones.", "Вырежьте круглые сконы."], ["Bake them in a hot oven for twelve minutes.", "Выпекайте их в горячей духовке двенадцать минут."], ["Eat them warm with jam and cream. And a cup of tea!", "Ешьте тёплыми с джемом и сливками. И с чашкой чая!"]] },
    { s: "E", t: "Пастуший пирог", z: [["Shepherd's pie is a classic British dinner.", "Пастуший пирог — классический британский ужин."], ["Cut an onion and a carrot into small pieces.", "Нарежьте луковицу и морковку маленькими кусочками."], ["Fry them with the minced lamb.", "Обжарьте их с бараньим фаршем."], ["Add some gravy and cook it for twenty minutes.", "Добавьте немного мясного соуса и тушите двадцать минут."], ["Boil the potatoes.", "Отварите картошку."], ["Mash them with butter and milk.", "Разомните её с маслом и молоком."], ["Put the potato on top of the meat and bake it.", "Выложите пюре поверх мяса и запекайте."], ["Delicious on a cold, rainy evening!", "Объедение холодным дождливым вечером!"]] },
    { s: "F", t: "Яблочный крамбл", z: [["My favourite pudding is apple crumble.", "Мой любимый десерт — яблочный крамбл."], ["Cut the apples into small pieces.", "Нарежьте яблоки маленькими кусочками."], ["Add sugar and a little cinnamon.", "Добавьте сахар и немного корицы."], ["Mix the flour, the butter and the sugar.", "Смешайте муку, масло и сахар."], ["Put the crumble on top of the apples.", "Выложите крошку поверх яблок."], ["Bake it for thirty minutes. It smells wonderful!", "Выпекайте тридцать минут. Пахнет чудесно!"], ["Eat it hot with custard.", "Ешьте горячим с заварным кремом."]] }
  ] });
