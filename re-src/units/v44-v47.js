// Продвинутый уровень, разделы 5–8
U({ id: "v44", lv: 2, ru: "Британская кухня 2", sub: "Classic British dishes", icon: "🐟", color: "#e67700",
  tip: `<p>Как описать вкус и блюдо:</p>
<ul>
<li><i>crispy</i> (хрустящий), <i>tender</i> (нежный), <i>rich</i> (сытный, жирный), <i>bland</i> (пресный), <i>spicy</i> (острый), <i>sweet</i>, <i>sour</i>, <i>salty</i>.</li>
<li><b>It tastes…</b> — на вкус…, <b>It smells…</b> — пахнет…, <b>It looks…</b> — выглядит…: <i>It tastes delicious.</i> (без <i>-ly</i>!)</li>
<li>Британские «десерты» часто называют <b>pudding</b>, даже если это торт. А <b>Yorkshire pudding</b> — вообще не сладкий!</li>
<li>Фразовые глаголы кухни: <i>cut up</i> (нарезать), <i>heat up</i> (разогреть), <i>pour in</i> (влить), <i>take out</i> (вынуть).</li>
</ul>`,
  culture: "Рыбу с картошкой фри (fish and chips) британцы едят уже больше 150 лет. Во время Второй мировой войны это блюдо даже не выдавали по карточкам — его продавали свободно.",
  items: [
    ["fish and chips", "рыба с картошкой фри", 1, "🐟"], ["batter", "жидкое тесто (кляр)", 1, "🥣"], ["crispy", "хрустящий", 1, "😋"], ["vinegar", "уксус", 1, "🍶"], ["peas", "горох, горошек", 1, "🫛"],
    ["a sponge cake", "бисквит", 1, "🍰"], ["a pudding", "пудинг; десерт", 1, "🍮"], ["gravy", "мясная подливка", 1, "🥫"], ["a recipe", "рецепт", 1, "📖"], ["a frying pan", "сковорода", 1, "🍳"],
    ["It tastes delicious.", "Это очень вкусно."], ["Heat the oil in a large pan.", "Разогрейте масло в большой кастрюле."], ["Fry the fish until it's golden.", "Жарьте рыбу до золотистого цвета."], ["Would you like salt and vinegar?", "Посолить и полить уксусом?"], ["Take the cake out of the oven.", "Выньте торт из духовки."], ["Could I have the recipe?", "Можно мне рецепт?"]
  ],
  dialog: { ru: "В закусочной fish and chips", lines: [
    ["M", "Next, please! What can I get you?", "Следующий, пожалуйста! Что вам?"], ["Y", "Fish and chips, please, with mushy peas.", "Рыбу с картошкой, пожалуйста, и гороховое пюре."],
    ["M", "Would you like salt and vinegar?", "Посолить и полить уксусом?"], ["Y", "Yes, please. Is the fish fresh?", "Да, пожалуйста. Рыба свежая?"],
    ["M", "Caught this morning! Eat it while it's hot.", "Поймана сегодня утром! Ешьте, пока горячая."], ["Y", "Mmm, it tastes delicious. So crispy!", "Ммм, очень вкусно. Такая хрустящая!"] ] },
  stories: [
    { s: "M", t: "Рыба с картошкой", z: [["Friday night is fish and chips night.", "Вечер пятницы — вечер рыбы с картошкой."], ["Cut the potatoes into thick chips.", "Нарежьте картошку толстыми брусками."], ["Mix flour, water and a little salt to make the batter.", "Смешайте муку, воду и немного соли — это кляр."], ["Heat the oil and fry the chips.", "Разогрейте масло и обжарьте картошку."], ["Dip the fish in the batter and fry it until it's golden.", "Обмакните рыбу в кляр и жарьте до золотистого цвета."], ["Serve it with peas, salt and vinegar. Crispy and hot!", "Подавайте с горошком, солью и уксусом. Хрустящая и горячая!"]] },
    { s: "F", t: "Торт королевы Виктории", z: [["Victoria sponge was Queen Victoria's favourite cake.", "Бисквит «Виктория» был любимым тортом королевы Виктории."], ["Mix the butter and the sugar.", "Смешайте масло с сахаром."], ["Add the eggs and the flour.", "Добавьте яйца и муку."], ["Pour the batter into two tins and bake for twenty minutes.", "Разлейте тесто в две формы и выпекайте двадцать минут."], ["Spread jam and cream on one cake and put the other on top.", "Намажьте один корж джемом и сливками и накройте вторым."], ["Serve it with tea, of course!", "Подавайте, конечно, с чаем!"]] },
    { s: "E", t: "Йоркширский пудинг", z: [["A Yorkshire pudding is not a dessert. It's eaten with roast beef.", "Йоркширский пудинг — не десерт. Его едят с ростбифом."], ["Mix eggs, flour and milk into a batter.", "Смешайте яйца, муку и молоко в жидкое тесто."], ["Heat a little oil in the tin in a very hot oven.", "Разогрейте немного масла в форме в очень горячей духовке."], ["Pour in the batter. Don't open the oven!", "Влейте тесто. Не открывайте духовку!"], ["Take them out after twenty minutes. Tall and golden!", "Выньте через двадцать минут. Высокие и золотистые!"], ["Fill them with gravy. My grandmother gave me the recipe.", "Наполните их подливкой. Рецепт мне дала бабушка."]] }
  ] });

U({ id: "v45", lv: 2, ru: "Литература", sub: "Books and writers", icon: "📚", color: "#5f3dc4",
  tip: `<p><b>Косвенная речь</b> — пересказываем чужие слова, сдвигая время «на шаг назад»:</p>
<ul>
<li><i>"I love this book."</i> → <i>She said (that) she <b>loved</b> the book.</i></li>
<li><i>"I've read it."</i> → <i>He said he <b>had read</b> it.</i></li>
<li><i>"I will write."</i> → <i>She said she <b>would</b> write.</i></li>
<li><b>say</b> что-то, но <b>tell</b> кому-то: <i>He said that… / He told me that…</i></li>
</ul>
<p>Полезные слова: <i>a novel</i> (роман), <i>a play</i> (пьеса), <i>a poem</i> (стихотворение), <i>the plot</i> (сюжет), <i>a character</i> (персонаж).</p>`,
  culture: "Шекспир придумал или впервые записал сотни английских слов и выражений, которые используют до сих пор — например, «lonely» (одинокий) и «break the ice» (растопить лёд).",
  items: [
    ["a novel", "роман", 1, "📕"], ["a play", "пьеса", 1, "🎭"], ["a poem", "стихотворение", 1, "📜"], ["a writer", "писатель", 1, "✍️"], ["a character", "персонаж", 1, "🧙"],
    ["the plot", "сюжет", 1, "🧩"], ["a detective", "сыщик, детектив", 1, "🕵️"], ["a library", "библиотека", 1, "🏛️"], ["the theatre", "театр", 1, "🎟️"], ["to borrow", "брать взаймы", 1, "🤲"],
    ["Have you read any Shakespeare?", "Вы читали что-нибудь из Шекспира?"], ["She said she loved the book.", "Она сказала, что ей очень понравилась книга."], ["The plot is very exciting.", "Сюжет очень захватывающий."], ["Sherlock Holmes lived in Baker Street.", "Шерлок Холмс жил на Бейкер-стрит."], ["Can I borrow this book?", "Можно взять эту книгу почитать?"], ["I couldn't put it down!", "Я не могла оторваться!"]
  ],
  dialog: { ru: "Книжный клуб", lines: [
    ["F", "Have you read any Shakespeare?", "Вы читали что-нибудь из Шекспира?"], ["Y", "Yes, Hamlet, in Russian. Now I'm reading Sherlock Holmes in English.", "Да, «Гамлета», на русском. А сейчас читаю Шерлока Холмса по-английски."],
    ["F", "How do you like it?", "Как вам?"], ["Y", "The plot is very exciting. I couldn't put it down!", "Сюжет очень захватывающий. Я не могла оторваться!"],
    ["F", "Agatha Christie is great too.", "Агата Кристи тоже прекрасна."], ["Y", "Can I borrow one of her books?", "Можно взять почитать одну из её книг?"] ] },
  stories: [
    { s: "F", t: "Шекспир", z: [["Shakespeare wrote plays, poems and sonnets.", "Шекспир писал пьесы, поэмы и сонеты."], ["Every year thousands of people watch his plays at the Globe Theatre.", "Каждый год тысячи людей смотрят его пьесы в театре «Глобус»."], ["He wasn't a novelist. He was a writer for the theatre.", "Он не был романистом. Он писал для театра."], ["My favourite character is Juliet.", "Мой любимый персонаж — Джульетта."]] },
    { s: "E", t: "Сыщик с Бейкер-стрит", z: [["Sherlock Holmes is the most famous detective in the world.", "Шерлок Холмс — самый знаменитый сыщик в мире."], ["The plot of every story is like a puzzle.", "Сюжет каждого рассказа похож на головоломку."], ["I found the books in my local library.", "Я нашёл эти книги в местной библиотеке."], ["Now I'm reading a new novel every week. You can borrow books for free!", "Теперь я читаю по новому роману в неделю. Книги можно брать бесплатно!"]] },
    { s: "F", t: "Книжный клуб", z: [["At our book club, Mary asked: \"Have you read any Shakespeare?\"", "В нашем книжном клубе Мэри спросила: «Вы читали что-нибудь из Шекспира?»"], ["Olga said she loved Hamlet.", "Ольга сказала, что ей очень нравится «Гамлет»."], ["Then we talked about Sherlock Holmes, who lived in Baker Street.", "Потом мы говорили о Шерлоке Холмсе, который жил на Бейкер-стрит."], ["\"The plot is very exciting,\" Olga said. \"I couldn't put it down!\"", "«Сюжет очень захватывающий, — сказала Ольга. — Я не могла оторваться!»"], ["\"Can I borrow this book?\" she asked. Of course she could.", "«Можно взять эту книгу почитать?» — спросила она. Конечно, можно."]] }
  ] });

U({ id: "v46", lv: 2, ru: "Музыка и кино", sub: "Music and film", icon: "🎸", color: "#d6336c",
  tip: `<p><b>Второй условный тип</b> — для воображаемых ситуаций:</p>
<ul>
<li><b>If</b> + Past Simple, <b>would</b> + глагол: <i>If I <b>met</b> Paul McCartney, I <b>would</b> ask for a photo.</i> — Если бы я встретила…, я бы…</li>
<li>С <b>be</b> часто говорят <b>were</b> для всех лиц: <i>If I were you, I'd watch this film.</i> — На твоём месте я бы посмотрела этот фильм.</li>
</ul>
<p>Выражаем мнение о фильме: <i>It's worth watching</i> (стоит посмотреть), <i>It was a bit boring</i>, <i>The acting was brilliant</i>, <i>It made me laugh / cry</i>.</p>`,
  culture: "The Beatles из Ливерпуля — самая продаваемая группа в истории музыки. А агента 007 Джеймса Бонда придумал британский писатель Ян Флеминг.",
  items: [
    ["a band", "группа (музыкальная)", 1, "🎤"], ["a song", "песня", 1, "🎶"], ["a concert", "концерт", 1, "🎫"], ["a singer", "певец, певица", 1, "🧑‍🎤"], ["an actor", "актёр", 1, "🎬"],
    ["a comedy", "комедия", 1, "😂"], ["a series", "сериал", 1, "📺"], ["the lyrics", "слова песни", 1, "📝"], ["brilliant", "блестящий, великолепный", 1, "🌟"], ["boring", "скучный", 1, "🥱"],
    ["If I were you, I'd watch this film.", "На твоём месте я бы посмотрела этот фильм."], ["It's worth watching.", "Это стоит посмотреть."], ["The acting was brilliant.", "Игра актёров была великолепной."], ["It made me laugh.", "Я смеялась."], ["Who's your favourite band?", "Какая ваша любимая группа?"], ["If I met a Beatle, I'd ask for a photo.", "Если бы я встретила кого-то из «Битлз», я бы попросила фото."]
  ],
  dialog: { ru: "Что посмотреть вечером?", lines: [
    ["E", "Have you seen the new James Bond film?", "Ты смотрела новый фильм про Джеймса Бонда?"], ["Y", "Not yet. Is it good?", "Ещё нет. Он хороший?"],
    ["E", "It's worth watching. The acting was brilliant.", "Стоит посмотреть. Игра актёров великолепная."], ["Y", "I prefer comedies. Mr Bean made me laugh so much!", "Я больше люблю комедии. Мистер Бин меня так смешил!"],
    ["E", "If I were you, I'd watch both!", "На твоём месте я бы посмотрел оба!"], ["Y", "OK, Bond tonight, Mr Bean tomorrow.", "Ладно, сегодня Бонд, завтра Мистер Бин."] ] },
  stories: [
    { s: "E", t: "Ливерпуль", z: [["Last year I went to Liverpool, the city of the Beatles.", "В прошлом году я ездил в Ливерпуль, город «Битлз»."], ["Every evening a band played in a small club.", "Каждый вечер в маленьком клубе играла группа."], ["The singer sang old Beatles songs.", "Певец пел старые песни «Битлз»."], ["Everyone knew the lyrics. What a concert!", "Все знали слова. Вот это был концерт!"]] },
    { s: "F", t: "Вечер сериалов", z: [["My favourite actor plays in a British series about the police.", "Мой любимый актёр играет в британском сериале про полицию."], ["My husband prefers comedy.", "Мой муж предпочитает комедии."], ["He thinks crime series are boring.", "Он считает детективные сериалы скучными."], ["I think the acting is brilliant!", "А я считаю, что игра актёров великолепна!"]] },
    { s: "M", t: "Если бы…", z: [["\"Who's your favourite band?\" my daughter asks.", "«Какая твоя любимая группа?» — спрашивает дочка."], ["\"The Beatles. If I met a Beatle, I'd ask for a photo!\"", "«„Битлз“. Если бы я встретил кого-то из них, я бы попросил фото!»"], ["She shows me a new film. \"It's worth watching, Dad.\"", "Она показывает мне новый фильм. «Это стоит посмотреть, папа»."], ["The acting was brilliant, and it made me laugh.", "Игра актёров была великолепной, и я смеялся."], ["\"If I were you, I'd watch it again,\" she says.", "«На твоём месте я бы посмотрела его ещё раз», — говорит она."]] }
  ] });

U({ id: "v47", lv: 2, ru: "Образование", sub: "School and university", icon: "🎓", color: "#0b7285",
  tip: `<p>Британская система образования отличается от российской:</p>
<ul>
<li><b>primary school</b> (4–11 лет), <b>secondary school</b> (11–16), потом <b>sixth form</b> или колледж (16–18).</li>
<li>Экзамены: <b>GCSEs</b> в 16 лет, <b>A levels</b> в 18 — по их результатам поступают в университет.</li>
<li><b>a term</b> — четверть/семестр (их три в году), <b>a degree</b> — диплом/степень, <b>a lecture</b> — лекция.</li>
<li>Внимание: <b>public school</b> в Англии — это дорогая <i>частная</i> школа (например, Итон), а государственная — <b>state school</b>.</li>
</ul>
<p>Грамматика: <b>had to</b> (приходилось) — прошедшее от <i>have to</i>: <i>We had to wear a uniform.</i></p>`,
  culture: "Оксфордскому университету больше 900 лет. Он старше империи ацтеков! Его давний соперник — Кембридж; каждый год их команды соревнуются в гребле на Темзе.",
  items: [
    ["a uniform", "школьная форма", 1, "👔"], ["a subject", "предмет", 1, "📐"], ["an exam", "экзамен", 1, "📝"], ["homework", "домашнее задание", 1, "📒"], ["a term", "четверть, семестр", 1, "🗓️"],
    ["a degree", "диплом, учёная степень", 1, "🎓"], ["a lecture", "лекция", 1, "👩‍🏫"], ["a student", "студент", 1, "🧑‍🎓"], ["to pass", "сдать (экзамен)", 1, "✅"], ["to fail", "провалить", 1, "❌"],
    ["We had to wear a uniform.", "Нам приходилось носить форму."], ["What subject did you study?", "Какой предмет вы изучали?"], ["I passed all my exams.", "Я сдала все экзамены."], ["I have a degree in economics.", "У меня диплом по экономике."], ["The lecture starts at nine.", "Лекция начинается в девять."], ["Oxford is older than the Aztec Empire.", "Оксфорд старше империи ацтеков."]
  ],
  dialog: { ru: "Школьные воспоминания", lines: [
    ["E", "Did you have to wear a uniform at school?", "Тебе приходилось носить форму в школе?"], ["Y", "No, but we had a lot of homework.", "Нет, зато нам задавали много домашних заданий."],
    ["E", "We had to wear a uniform: a jacket and a tie!", "А нам приходилось носить форму: пиджак и галстук!"], ["Y", "What subject did you study at university?", "Что ты изучал в университете?"],
    ["E", "History. And you?", "Историю. А ты?"], ["Y", "I have a degree in economics. I passed all my exams!", "У меня диплом по экономике. Я сдала все экзамены!"] ] },
  stories: [
    { s: "M", t: "Школьная форма", z: [["At my school we had to wear a uniform.", "В моей школе нам приходилось носить форму."], ["My favourite subject was art.", "Моим любимым предметом было рисование."], ["Before every exam I did my homework all night.", "Перед каждым экзаменом я всю ночь делал домашнее задание."], ["The summer term was the best, with sports and sunshine.", "Летняя четверть была лучшей — спорт и солнце."]] },
    { s: "F", t: "Студенческая жизнь", z: [["I'm a student in Manchester.", "Я студентка в Манчестере."], ["I'm doing a degree in engineering.", "Я учусь на инженера."], ["Our first lecture starts at nine, but nobody is awake!", "Наша первая лекция начинается в девять, но никто не проснулся!"], ["This year I passed everything. Last year I failed one exam.", "В этом году я сдала всё. В прошлом году провалила один экзамен."]] },
    { s: "E", t: "Оксфорд", z: [["\"Oxford is older than the Aztec Empire,\" says our guide.", "«Оксфорд старше империи ацтеков», — говорит наш гид."], ["\"What subject did you study?\" my friend asks me.", "«Что ты изучал?» — спрашивает меня подруга."], ["\"History. I have a degree from London.\"", "«Историю. У меня лондонский диплом»."], ["\"We had to wear a uniform at my school,\" I say. \"Did you?\"", "«В моей школе приходилось носить форму, — говорю я. — А у тебя?»"], ["\"No. But I passed all my exams!\"", "«Нет. Зато я сдала все экзамены!»"]] }
  ] });
