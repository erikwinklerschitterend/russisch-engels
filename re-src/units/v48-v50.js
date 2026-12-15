// Продвинутый уровень, разделы 9–11
U({ id: "v48", lv: 2, ru: "Мнения и споры", sub: "Giving opinions", icon: "💬", color: "#495057",
  tip: `<p>Британцы редко говорят прямо «Вы не правы». Мнение смягчают:</p>
<ul>
<li>Высказать мнение: <b>I think…, In my opinion…, I reckon…</b> (разговорное), <b>As far as I'm concerned…</b></li>
<li>Согласиться: <b>I couldn't agree more.</b> (Полностью согласна.) <b>That's a good point.</b></li>
<li>Не согласиться вежливо: <b>I see what you mean, but…</b>, <b>I'm not so sure about that.</b>, <b>I'm afraid I disagree.</b></li>
<li><b>Разделительные вопросы</b> (question tags) — просят согласия: <i>It's a great idea, <b>isn't it</b>? You don't like it, <b>do you</b>?</i></li>
</ul>`,
  culture: "Британцы мастера преуменьшения (understatement): «It's a bit chilly» может означать мороз, а «I'm not entirely convinced» — «Это полная ерунда».",
  items: [
    ["an opinion", "мнение", 1, "🧠"], ["to agree", "соглашаться", 1, "👍"], ["to disagree", "не соглашаться", 1, "👎"], ["a point", "довод, мысль", 1, "☝️"], ["an argument", "спор; аргумент", 1, "🗯️"],
    ["true", "правда, верный", 1, "✔️"], ["fair", "справедливый", 1, "⚖️"], ["probably", "вероятно", 1, "🤔"], ["definitely", "определённо", 1, "💯"], ["to reckon", "считать, полагать", 1, "🧐"],
    ["In my opinion, it's too expensive.", "По-моему, это слишком дорого."], ["I couldn't agree more.", "Полностью согласна."], ["I see what you mean, but…", "Я понимаю, что вы имеете в виду, но…"], ["That's a good point.", "Это хороший довод."], ["I'm not so sure about that.", "Я в этом не уверена."], ["It's a great idea, isn't it?", "Отличная идея, правда?"]
  ],
  dialog: { ru: "Спор о Лондоне", lines: [
    ["E", "London is the best place to live, isn't it?", "Лондон — лучшее место для жизни, правда?"], ["Y", "I see what you mean, but in my opinion, it's too expensive.", "Понимаю, о чём ты, но, по-моему, тут слишком дорого."],
    ["E", "That's a good point. But there's so much to do!", "Хороший довод. Но здесь столько всего можно делать!"], ["Y", "I'm not so sure about that. I never have time anyway!", "Я в этом не уверена. У меня всё равно никогда нет времени!"],
    ["E", "Fair enough. Let's agree to disagree.", "Справедливо. Останемся каждый при своём мнении."], ["Y", "I couldn't agree more!", "Полностью согласна!"] ] },
  stories: [
    { s: "E", t: "Спор за ужином", z: [["At dinner we had an argument about football.", "За ужином мы поспорили о футболе."], ["My opinion: my team is the best. Kate didn't agree.", "Моё мнение: моя команда лучшая. Кейт не согласилась."], ["\"That's not true,\" she said. She had a point.", "«Это неправда», — сказала она. В её словах был резон."], ["We disagree about many things, but we never fight.", "Мы во многом не согласны, но никогда не ссоримся."]] },
    { s: "F", t: "Британское преуменьшение", z: [["My boss probably reckons the project is a disaster.", "Мой начальник, вероятно, считает, что проект — катастрофа."], ["But he only says: \"It's not ideal.\"", "Но говорит только: «Не идеально»."], ["That's fair. He's very British.", "Справедливо. Он очень британец."], ["It definitely means: \"Start again!\"", "Это определённо значит: «Начинайте заново!»"]] },
    { s: "M", t: "Собрание жильцов", z: [["\"In my opinion, it's too expensive,\" said Mrs Jones about the new garden.", "«По-моему, это слишком дорого», — сказала миссис Джонс про новый сад."], ["\"I see what you mean, but the children need a place to play.\"", "«Я понимаю, что вы имеете в виду, но детям нужно где-то играть»."], ["\"That's a good point,\" said Mr Patel.", "«Это хороший довод», — сказал мистер Патель."], ["\"I'm not so sure about that,\" said Mrs Jones.", "«Я в этом не уверена», — сказала миссис Джонс."], ["Finally I said: \"A cheaper garden? It's a great idea, isn't it?\" \"I couldn't agree more!\"", "Наконец я сказал: «Сад подешевле? Отличная идея, правда?» — «Полностью согласна!»"]] }
  ] });

U({ id: "v49", lv: 2, ru: "Идиомы и юмор", sub: "Idioms and humour", icon: "😄", color: "#f76707",
  tip: `<p>Идиомы нельзя переводить дословно — запоминайте их целиком:</p>
<ul>
<li><b>It's raining cats and dogs.</b> — Льёт как из ведра (буквально «дождь из кошек и собак»).</li>
<li><b>It's a piece of cake.</b> — Проще простого.</li>
<li><b>It's not my cup of tea.</b> — Это не моё, мне это не по душе.</li>
<li><b>to break the ice</b> — растопить лёд, начать разговор.</li>
<li><b>to pull someone's leg</b> — подшучивать над кем-то, разыгрывать.</li>
<li><b>Bob's your uncle!</b> — И всё готово! Вуаля!</li>
</ul>
<p>Британский юмор часто сухой и ироничный: шутку говорят с совершенно серьёзным лицом.</p>`,
  culture: "Британцы любят смеяться над собой. Мистер Бин, Монти Пайтон и «Офис» — классика британского юмора, которую знают во всём мире.",
  items: [
    ["a joke", "шутка", 1, "🃏"], ["funny", "смешной", 1, "😆"], ["humour", "юмор", 1, "🤡"], ["an idiom", "идиома", 1, "🧩"], ["sarcastic", "саркастичный", 1, "🙃"],
    ["to laugh", "смеяться", 1, "😂"], ["to tease", "дразнить", 1, "😜"], ["serious", "серьёзный", 1, "😐"], ["silly", "глупый, дурацкий", 1, "🤪"], ["a pun", "каламбур", 1, "🔤"],
    ["It's raining cats and dogs.", "Льёт как из ведра."], ["It's a piece of cake.", "Проще простого."], ["It's not my cup of tea.", "Это не по мне."], ["Are you pulling my leg?", "Ты меня разыгрываешь?"], ["That's a good way to break the ice.", "Это хороший способ растопить лёд."], ["Bob's your uncle!", "И всё готово!"]
  ],
  dialog: { ru: "Идиомы за чаем", lines: [
    ["E", "Look outside. It's raining cats and dogs!", "Посмотри на улицу. Льёт как из ведра!"], ["Y", "Cats and dogs? Are you pulling my leg?", "Кошками и собаками? Ты меня разыгрываешь?"],
    ["E", "No, it's an idiom. It means it's raining a lot.", "Нет, это идиома. Значит, что идёт сильный дождь."], ["Y", "English idioms are not my cup of tea!", "Английские идиомы — это не моё!"],
    ["E", "Ha! You see? You're already using them.", "Ха! Видишь? Ты их уже используешь."], ["Y", "Well, it's a piece of cake, then!", "Ну, тогда это проще простого!"] ] },
  stories: [
    { s: "E", t: "Сухой юмор", z: [["British humour is often very sarcastic.", "Британский юмор часто очень саркастичный."], ["We tell a joke with a serious face.", "Мы рассказываем шутку с серьёзным лицом."], ["My friends love to tease me about my cooking.", "Друзья обожают подшучивать над тем, как я готовлю."], ["\"Your soup is very… brave, Erik.\" Funny!", "«Твой суп очень… смелый, Эрик». Смешно!"]] },
    { s: "F", t: "Каламбуры", z: [["My dad loves silly puns.", "Мой папа обожает дурацкие каламбуры."], ["\"Why did the cow go to space? To see the moooon!\"", "«Зачем корова полетела в космос? Чтобы увидеть Луну-у-у!»"], ["Nobody laughs, but he laughs for ten minutes.", "Никто не смеётся, а он смеётся десять минут."], ["Every idiom is a little story.", "Каждая идиома — маленькая история."]] },
    { s: "M", t: "Первый день в Англии", z: [["My Russian friend arrived on a wet day. \"It's raining cats and dogs!\" I said.", "Моя русская подруга приехала в дождливый день. «Льёт как из ведра!» — сказал я."], ["\"Are you pulling my leg?\" she asked. She looked for the cats.", "«Ты меня разыгрываешь?» — спросила она. Она искала кошек."], ["I explained the idiom. \"That's a good way to break the ice,\" she laughed.", "Я объяснил идиому. «Хороший способ растопить лёд», — засмеялась она."], ["\"Football? It's not my cup of tea.\" \"English? It's a piece of cake!\"", "«Футбол? Это не по мне». — «Английский? Проще простого!»"], ["Learn ten idioms a week and Bob's your uncle!", "Учите по десять идиом в неделю — и всё готово!"]] }
  ] });

U({ id: "v50", lv: 2, ru: "Путешествие по Британии", sub: "Travelling around Britain", icon: "🗺️", color: "#2b8a3e",
  tip: `<p>Описываем путешествие: <b>Past Simple</b> и <b>Past Continuous</b> вместе.</p>
<ul>
<li><b>Past Continuous</b> (was/were + -ing) — фон, действие в процессе: <i>We were driving along the coast…</i></li>
<li>Past Simple — короткое событие на этом фоне: <i>…when we saw a seal.</i></li>
<li><b>while</b> — пока, в то время как: <i>While I was taking photos, it started to rain.</i></li>
</ul>
<p>Полезное: <i>a day trip</i> (поездка на день), <i>a rail card</i> (скидочная карта на поезда), <i>a B&B</i>, <i>a sight</i> (достопримечательность), <i>breathtaking</i> (захватывающий дух).</p>`,
  culture: "Стоунхенджу около 5000 лет — он старше египетских пирамид. А город Бат знаменит римскими банями, которые построили почти 2000 лет назад.",
  items: [
    ["a day trip", "поездка на один день", 1, "🚗"], ["a sight", "достопримечательность", 1, "📸"], ["a seal", "тюлень", 1, "🦭"], ["a cliff", "скала, утёс", 1, "🪨"], ["a lighthouse", "маяк", 1, "🗼"],
    ["ancient", "древний", 1, "🗿"], ["breathtaking", "захватывающий дух", 1, "😮"], ["a souvenir", "сувенир", 1, "🎁"], ["a timetable", "расписание", 1, "🕘"], ["to explore", "исследовать, осматривать", 1, "🧭"],
    ["We were driving along the coast when we saw a seal.", "Мы ехали вдоль побережья, когда увидели тюленя."], ["While I was taking photos, it started to rain.", "Пока я фотографировала, пошёл дождь."], ["Stonehenge is older than the pyramids.", "Стоунхендж старше пирамид."], ["The view from the cliffs was breathtaking.", "Вид со скал захватывал дух."], ["Let's take a day trip to Bath.", "Давай съездим на день в Бат."], ["I bought a souvenir for my mum.", "Я купила сувенир для мамы."]
  ],
  dialog: { ru: "Корнуолл", lines: [
    ["E", "How was Cornwall?", "Как съездила в Корнуолл?"], ["Y", "Amazing! We were driving along the coast when we saw a seal.", "Потрясающе! Мы ехали вдоль побережья и увидели тюленя."],
    ["E", "Lucky you! Did you see the lighthouse?", "Повезло! А маяк видела?"], ["Y", "Yes. The view from the cliffs was breathtaking.", "Да. Вид со скал захватывал дух."],
    ["E", "And the weather?", "А погода?"], ["Y", "While I was taking photos, it started to rain. Of course!", "Пока я фотографировала, пошёл дождь. Конечно!"] ] },
  stories: [
    { s: "E", t: "Поездка в Бат", z: [["On Saturday we took a day trip to Bath.", "В субботу мы съездили на день в Бат."], ["The Roman Baths are the most famous sight.", "Римские бани — самая знаменитая достопримечательность."], ["We saw no seals there, of course, but lots of tourists!", "Тюленей мы там, конечно, не видели, зато туристов — уйма!"], ["On the way home we stopped at the cliffs near a lighthouse.", "По дороге домой мы остановились у скал возле маяка."]] },
    { s: "F", t: "Древние камни", z: [["Stonehenge is an ancient circle of stones.", "Стоунхендж — древний круг из камней."], ["At sunrise it was breathtaking.", "На рассвете это было захватывающее зрелище."], ["I bought a small stone souvenir in the shop.", "В магазине я купила маленький каменный сувенир."], ["Check the bus timetable before you go, and take time to explore.", "Перед поездкой проверьте расписание автобусов и не спешите всё осмотреть."]] },
    { s: "E", t: "На побережье", z: [["We were driving along the coast when we saw a seal.", "Мы ехали вдоль побережья, когда увидели тюленя."], ["While I was taking photos, it started to rain.", "Пока я фотографировал, пошёл дождь."], ["\"Stonehenge is older than the pyramids,\" said my friend in the car.", "«Стоунхендж старше пирамид», — сказала подруга в машине."], ["\"Let's take a day trip there tomorrow!\"", "«Давай завтра съездим туда на день!»"], ["The view from the cliffs was breathtaking. I bought a souvenir for my mum.", "Вид со скал захватывал дух. Я купил сувенир для мамы."]] }
  ] });
