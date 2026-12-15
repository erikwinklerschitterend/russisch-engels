// Начальный уровень, разделы 9–11
U({ id: "b08", lv: 0, ru: "Погода", sub: "The weather", icon: "🌦️", color: "#1971c2",
  tip: `<p>О погоде в английском говорят через <b>it</b> — «оно»:</p>
<ul>
<li><b>It's raining.</b> — Идёт дождь. <b>It's sunny.</b> — Солнечно. <b>It's cold.</b> — Холодно.</li>
<li>В русском «Холодно» — одно слово, а в английском обязательно нужны подлежащее и глагол: <i>It is cold</i>.</li>
<li><b>-ing</b> показывает, что что-то происходит прямо сейчас: <i>It's snowing</i> (идёт снег).</li>
<li>Температуру в Британии обычно называют в градусах Цельсия: <i>It's ten degrees.</i></li>
</ul>
<p>Разговор о погоде — главный способ начать беседу в Англии. С незнакомцем, с соседом, в очереди: <i>Lovely day, isn't it?</i></p>`,
  culture: "Британцы шутят: «В Англии нет климата, есть только погода». За один день можно увидеть солнце, дождь, ветер и снова солнце.",
  items: [
    ["the sun", "солнце", 1, "☀️"], ["a cloud", "облако, туча", 1, "☁️"], ["the wind", "ветер", 1, "🌬️"], ["snow", "снег", 1, "❄️"], ["hot", "жарко; горячий", 1, "🥵"],
    ["cold", "холодно; холодный", 1, "🥶"], ["warm", "тепло; тёплый", 1, "🌤️"], ["wet", "мокрый, сырой", 1, "💦"], ["spring", "весна", 1, "🌸"], ["autumn", "осень", 1, "🍂"],
    ["What's the weather like?", "Какая погода?"], ["It's raining.", "Идёт дождь."], ["It's sunny today.", "Сегодня солнечно."], ["It's very windy.", "Очень ветрено."], ["Lovely day, isn't it?", "Чудесный день, правда?"], ["It's ten degrees.", "Десять градусов."]
  ],
  dialog: { ru: "Разговор на остановке", lines: [
    ["M", "Lovely day, isn't it?", "Чудесный день, правда?"], ["Y", "Yes, it's sunny today. Finally!", "Да, сегодня солнечно. Наконец-то!"],
    ["M", "But it's cold. Only ten degrees.", "Но холодно. Всего десять градусов."], ["Y", "In Moscow it's minus ten now!", "В Москве сейчас минус десять!"],
    ["M", "Oh dear! Is there snow?", "Ну и ну! А снег есть?"], ["Y", "Yes, a lot of snow.", "Да, очень много снега."] ] },
  stories: [
    { s: "E", t: "Все погоды за день", z: [["In the morning the sun is shining.", "Утром светит солнце."], ["At eleven there is a big black cloud.", "В одиннадцать — большая чёрная туча."], ["At twelve there is a strong wind.", "В двенадцать — сильный ветер."], ["At one o'clock, snow! In April!", "В час — снег! В апреле!"]] },
    { s: "F", t: "Весна и осень", z: [["I love spring in England. Everything is green.", "Я люблю весну в Англии. Всё зелёное."], ["The summer is warm, but not very hot.", "Лето тёплое, но не очень жаркое."], ["In autumn the trees are red and yellow.", "Осенью деревья красные и жёлтые."], ["But it's often wet and cold.", "Но часто бывает сыро и холодно."]] },
    { s: "M", t: "Светская беседа", z: [["I'm Tom. I'm waiting for the bus.", "Я Том. Я жду автобус."], ["A woman says: \"Lovely day, isn't it?\"", "Женщина говорит: «Чудесный день, правда?»"], ["I say: \"Yes, it's sunny today. But it's very windy.\"", "Я отвечаю: «Да, сегодня солнечно. Но очень ветрено»."], ["\"What's the weather like tomorrow?\" \"It's raining, of course!\"", "«А какая погода завтра?» — «Дождь, конечно!»"], ["We laugh. It's ten degrees, and the bus is late.", "Мы смеёмся. Десять градусов, а автобус опаздывает."]] }
  ] });

U({ id: "b09", lv: 0, ru: "В городе", sub: "In town", icon: "🏙️", color: "#5c940d",
  tip: `<p>Как спросить, где что находится:</p>
<ul>
<li><b>Where is the…?</b> / <b>Where's the…?</b> — Где…?</li>
<li><b>Excuse me</b> — извините (чтобы обратиться к человеку). <b>Sorry</b> — простите (если вы что-то сделали не так или не расслышали).</li>
<li><b>Is there a … near here?</b> — Есть ли тут поблизости…?</li>
<li>Направления: <b>left</b> (налево), <b>right</b> (направо), <b>straight on</b> (прямо), <b>opposite</b> (напротив), <b>near</b> (рядом).</li>
<li>Аптека в Британии — <b>chemist's</b> или <b>pharmacy</b>; самая известная сеть — Boots.</li>
</ul>`,
  culture: "Почти в каждом британском городе есть «High Street» — главная улица с магазинами, банками, кафе и почтой.",
  items: [
    ["a shop", "магазин", 1, "🏪"], ["a bank", "банк", 1, "🏦"], ["a supermarket", "супермаркет", 1, "🛒"], ["the post office", "почта", 1, "📮"], ["a chemist's", "аптека", 1, "💊"],
    ["a church", "церковь", 1, "⛪"], ["a park", "парк", 1, "🌳"], ["a museum", "музей", 1, "🏛️"], ["a street", "улица", 1, "🛣️"], ["a café", "кафе", 1, "☕"],
    ["Excuse me, where is the bank?", "Извините, где банк?"], ["Is there a chemist's near here?", "Здесь поблизости есть аптека?"], ["Turn left.", "Поверните налево."], ["Go straight on.", "Идите прямо."], ["It's on the right.", "Это справа."], ["It's opposite the church.", "Это напротив церкви."]
  ],
  dialog: { ru: "Где аптека?", lines: [
    ["Y", "Excuse me, is there a chemist's near here?", "Извините, здесь поблизости есть аптека?"], ["F", "Yes, on the High Street.", "Да, на главной улице."],
    ["Y", "Sorry? Where is the High Street?", "Простите? Где главная улица?"], ["F", "Go straight on and turn left.", "Идите прямо и поверните налево."],
    ["Y", "Thank you very much!", "Большое спасибо!"], ["F", "The chemist's is opposite the church.", "Аптека напротив церкви."] ] },
  stories: [
    { s: "E", t: "Субботние дела", z: [["On Saturday I go to town.", "В субботу я еду в город."], ["First I go to the bank.", "Сначала я иду в банк."], ["Then I go to the supermarket and the post office.", "Потом в супермаркет и на почту."], ["Last of all, the chemist's. My head hurts!", "И напоследок — в аптеку. У меня болит голова!"]] },
    { s: "F", t: "Тихий уголок", z: [["Near my house there is an old church.", "Рядом с моим домом есть старая церковь."], ["Behind the church there is a small park.", "За церковью — маленький парк."], ["On the same street there is a museum and a café.", "На той же улице есть музей и кафе."], ["It's my favourite place in London.", "Это моё любимое место в Лондоне."]] },
    { s: "M", t: "Турист", z: [["A tourist asks me: \"Excuse me, where is the bank?\"", "Турист спрашивает меня: «Извините, где банк?»"], ["\"Go straight on and turn left.\"", "«Идите прямо и поверните налево»."], ["\"The bank is on the right. It's opposite the church.\"", "«Банк справа. Он напротив церкви»."], ["\"And is there a chemist's near here?\" \"Yes, next to the bank.\"", "«А аптека здесь поблизости есть?» — «Да, рядом с банком»."]] }
  ] });

U({ id: "b10", lv: 0, ru: "Транспорт", sub: "Getting around", icon: "🚌", color: "#c92a2a",
  tip: `<p>Как сказать, на чём вы едете:</p>
<ul>
<li><b>by bus, by train, by car</b> — на автобусе, на поезде, на машине (без артикля!). Но <b>on foot</b> — пешком.</li>
<li><b>I go to work by bus.</b> — Я езжу на работу на автобусе.</li>
<li>Лондонское метро называют <b>the Tube</b> или <b>the Underground</b>.</li>
<li><b>a single</b> — билет в одну сторону, <b>a return</b> — туда и обратно.</li>
<li>В Британии машины ездят <b>по левой стороне</b>. Переходя улицу, сначала смотрите направо! На асфальте часто написано: <i>LOOK RIGHT</i>.</li>
</ul>`,
  culture: "Лондонское метро — самое старое в мире: первая линия открылась в 1863 году. А фразу «Mind the gap» («Осторожно, зазор») знает весь мир.",
  items: [
    ["a bus", "автобус", 1, "🚌"], ["a train", "поезд", 1, "🚆"], ["the Tube", "лондонское метро", 1, "🚇"], ["a taxi", "такси", 1, "🚕"], ["a bike", "велосипед", 1, "🚲"],
    ["a ticket", "билет", 1, "🎫"], ["the station", "вокзал, станция", 1, "🚉"], ["a bus stop", "автобусная остановка", 1, "🚏"], ["a car", "машина", 1, "🚗"], ["on foot", "пешком", 1, "🚶"],
    ["I go to work by bus.", "Я езжу на работу на автобусе."], ["A return ticket to Oxford, please.", "Билет до Оксфорда туда и обратно, пожалуйста."], ["When is the next train?", "Когда следующий поезд?"], ["Mind the gap!", "Осторожно, зазор!"], ["Which platform?", "Какая платформа?"], ["Look right!", "Посмотрите направо!"]
  ],
  dialog: { ru: "В кассе на вокзале", lines: [
    ["Y", "A return ticket to Oxford, please.", "Билет до Оксфорда туда и обратно, пожалуйста."], ["M", "That's twenty-eight pounds, please.", "С вас двадцать восемь фунтов."],
    ["Y", "When is the next train?", "Когда следующий поезд?"], ["M", "At ten fifteen.", "В десять пятнадцать."],
    ["Y", "Which platform?", "Какая платформа?"], ["M", "Platform four. Have a good trip!", "Четвёртая платформа. Хорошей поездки!"] ] },
  stories: [
    { s: "E", t: "Утром на работу", z: [["I go to work by bus.", "Я езжу на работу на автобусе."], ["But today the bus is late, so I take the Tube.", "Но сегодня автобус опаздывает, поэтому я еду на метро."], ["My friend Tom goes by bike.", "Мой друг Том ездит на велосипеде."], ["My boss? She goes by taxi, of course!", "А моя начальница? Она ездит на такси, конечно!"]] },
    { s: "F", t: "Красный автобус", z: [["I wait at the bus stop.", "Я жду на остановке."], ["A big red bus comes. It has two floors!", "Приезжает большой красный автобус. У него два этажа!"], ["I don't need a ticket. I pay with my card.", "Мне не нужен билет. Я плачу картой."], ["From the top I can see all of London.", "Сверху мне виден весь Лондон."], ["Then I walk to the station on foot.", "Потом иду на вокзал пешком."]] },
    { s: "E", t: "Поездка в Оксфорд", z: [["\"A return ticket to Oxford, please.\"", "«Билет до Оксфорда туда и обратно, пожалуйста»."], ["\"When is the next train?\" \"At ten.\"", "«Когда следующий поезд?» — «В десять»."], ["\"Which platform?\" \"Platform two.\"", "«Какая платформа?» — «Вторая»."], ["In London I hear: \"Mind the gap!\"", "В Лондоне я слышу: «Осторожно, зазор!»"], ["And on the street: \"Look right!\" Cars drive on the left here.", "А на улице: «Посмотрите направо!» Машины здесь ездят слева."]] }
  ] });
