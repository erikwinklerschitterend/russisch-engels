// Продвинутый уровень, разделы 1–4
U({ id: "v40", lv: 2, ru: "Собеседование", sub: "A job interview", icon: "🤝", color: "#343a40",
  tip: `<p><b>Present Perfect</b> (have/has + 3-я форма) — опыт и результат, когда время не названо:</p>
<ul>
<li><i>I've worked as an engineer for five years.</i> — Я работаю инженером пять лет (и сейчас тоже).</li>
<li><b>for</b> + отрезок времени (<i>for ten years</i>), <b>since</b> + точка отсчёта (<i>since 2019</i>).</li>
<li>Если время названо, нужен Past Simple: <i>I <b>graduated</b> in 2015.</i></li>
</ul>
<p>На собеседовании любят вопросы <i>What are your strengths?</i> (сильные стороны) и <i>Why do you want this job?</i> Британцы ценят скромность: лучше <i>I'm quite good at…</i>, чем <i>I'm the best at…</i></p>`,
  culture: "Резюме в Британии называют «CV» (curriculum vitae). Фотографию, возраст и семейное положение в нём обычно не указывают.",
  items: [
    ["a CV", "резюме", 1, "📄"], ["experience", "опыт", 1, "🧭"], ["skills", "навыки", 1, "🛠️"], ["a salary", "зарплата (годовой оклад)", 1, "💷"], ["a colleague", "коллега", 1, "🧑‍🤝‍🧑"],
    ["a strength", "сильная сторона", 1, "💪"], ["a weakness", "слабая сторона", 1, "🪶"], ["full-time", "на полный рабочий день", 1, "⏰"], ["to apply for", "подавать заявку на", 1, "✉️"], ["to hire", "нанимать", 1, "🤝"],
    ["Tell me about yourself.", "Расскажите о себе."], ["I've worked as an engineer for five years.", "Я работаю инженером пять лет."], ["Why do you want this job?", "Почему вы хотите эту работу?"], ["I'm a quick learner.", "Я быстро учусь."], ["When can you start?", "Когда вы можете приступить?"], ["We'll be in touch.", "Мы с вами свяжемся."]
  ],
  dialog: { ru: "Собеседование", lines: [
    ["M", "Thank you for coming. Tell me about yourself.", "Спасибо, что пришли. Расскажите о себе."], ["Y", "I've worked as an engineer for five years, mostly in Moscow.", "Я пять лет работаю инженером, в основном в Москве."],
    ["M", "Why do you want this job?", "Почему вы хотите эту работу?"], ["Y", "I'd like to work in an international team, and I'm a quick learner.", "Я хотела бы работать в международной команде, и я быстро учусь."],
    ["M", "What are your weaknesses?", "Какие у вас слабые стороны?"], ["Y", "Sometimes I work too hard!", "Иногда я слишком много работаю!"], ["M", "When can you start?", "Когда вы можете приступить?"], ["Y", "Next month, if that's convenient.", "В следующем месяце, если вам удобно."] ] },
  stories: [
    { s: "F", t: "Резюме", z: [["I'm writing my CV in English.", "Я пишу резюме на английском."], ["I have ten years of experience and many skills.", "У меня десять лет опыта и много навыков."], ["The salary is good and the colleagues seem nice.", "Зарплата хорошая, а коллеги кажутся приятными."], ["I click \"send\". Now I wait.", "Я нажимаю «отправить». Теперь жду."]] },
    { s: "E", t: "Сильные и слабые стороны", z: [["My sister Kate is applying for a full-time job.", "Моя сестра Кейт подаёт заявку на работу на полный день."], ["\"What's your biggest strength?\" I ask.", "«Какая у тебя самая сильная сторона?» — спрашиваю я."], ["\"I'm very organised.\" \"And your weakness?\"", "«Я очень организованная». — «А слабая?»"], ["\"Chocolate!\" They hired her anyway.", "«Шоколад!» Её всё равно взяли на работу."]] },
    { s: "F", t: "После собеседования", z: [["\"Tell me about yourself,\" said the manager.", "«Расскажите о себе», — сказала менеджер."], ["\"I've worked as an engineer for five years. I'm a quick learner.\"", "«Я пять лет работаю инженером. Я быстро учусь»."], ["\"Why do you want this job?\" \"Because I love new challenges.\"", "«Почему вы хотите эту работу?» — «Потому что люблю новые задачи»."], ["\"When can you start?\" \"Next month.\"", "«Когда можете приступить?» — «В следующем месяце»."], ["\"Thank you. We'll be in touch.\" Three days later they called!", "«Спасибо. Мы с вами свяжемся». Через три дня позвонили!"]] }
  ] });

U({ id: "v41", lv: 2, ru: "Аренда жилья", sub: "Renting a flat", icon: "🔑", color: "#7950f2",
  tip: `<p><b>Модальные глаголы</b> для правил и обязанностей:</p>
<ul>
<li><b>must</b> — должен (правило, сильная необходимость): <i>You must pay the deposit before you move in.</i></li>
<li><b>have to</b> — приходится (внешняя необходимость): <i>We have to pay council tax.</i></li>
<li><b>don't have to</b> — не обязательно: <i>You don't have to pay for water.</i></li>
<li><b>mustn't</b> — нельзя: <i>You mustn't smoke in the flat.</i> Не путайте с <i>don't have to</i>!</li>
<li><b>Is … included?</b> — … включено в стоимость?</li>
</ul>`,
  culture: "Помимо арендной платы, в Англии платят «council tax» — местный налог на жильё. На эти деньги вывозят мусор, ремонтируют дороги и содержат библиотеки.",
  items: [
    ["a landlord", "арендодатель", 1, "🧔"], ["a tenant", "арендатор", 1, "🙋"], ["the rent", "арендная плата", 1, "💷"], ["a deposit", "залог", 1, "🏦"], ["bills", "счета (коммунальные)", 1, "🧾"],
    ["furnished", "меблированный", 1, "🛋️"], ["a contract", "договор", 1, "📑"], ["the heating", "отопление", 1, "♨️"], ["a neighbour", "сосед", 1, "🏘️"], ["to move in", "въехать", 1, "📦"],
    ["How much is the rent?", "Какая арендная плата?"], ["Are bills included?", "Коммунальные услуги включены?"], ["You must pay a deposit.", "Нужно внести залог."], ["You mustn't smoke in the flat.", "В квартире курить нельзя."], ["The heating doesn't work.", "Отопление не работает."], ["When can I move in?", "Когда я могу въехать?"]
  ],
  dialog: { ru: "Осмотр квартиры", lines: [
    ["M", "So, this is the flat. It's fully furnished.", "Итак, вот квартира. Она полностью меблирована."], ["Y", "It's lovely. How much is the rent?", "Чудесная. Какая арендная плата?"],
    ["M", "Twelve hundred pounds a month.", "Тысяча двести фунтов в месяц."], ["Y", "Are bills included?", "Коммунальные включены?"],
    ["M", "Water is included, but you have to pay for gas and electricity.", "Вода включена, а газ и электричество придётся оплачивать."], ["Y", "OK. When can I move in?", "Хорошо. Когда я могу въехать?"], ["M", "Next week, after you sign the contract.", "На следующей неделе, когда подпишете договор."] ] },
  stories: [
    { s: "E", t: "Хороший арендодатель", z: [["My landlord is an old man called Mr Green.", "Мой арендодатель — пожилой мистер Грин."], ["I'm a good tenant. I always pay the rent on time.", "Я хороший арендатор. Всегда плачу вовремя."], ["When I moved in, I paid a deposit of one month's rent.", "Когда я въезжал, я внёс залог в размере месячной платы."], ["The bills are expensive in winter.", "Зимой счета большие."]] },
    { s: "F", t: "Холодная квартира", z: [["Our new flat is furnished, but the heating is old.", "Наша новая квартира меблирована, но отопление старое."], ["In the contract it says: \"No pets.\"", "В договоре написано: «Без домашних животных»."], ["Our neighbour has three cats!", "А у нашей соседки три кошки!"], ["We moved in in November. It was very cold.", "Мы въехали в ноябре. Было очень холодно."]] },
    { s: "E", t: "Звонок арендодателю", z: [["\"Mr Green, the heating doesn't work.\"", "«Мистер Грин, отопление не работает»."], ["\"I'm sorry. I'll send someone tomorrow.\"", "«Простите. Завтра пришлю мастера»."], ["\"And are bills included this month?\" \"No, I'm afraid not.\"", "«А в этом месяце счета включены?» — «Боюсь, что нет»."], ["\"Remember, you mustn't smoke in the flat.\" \"I don't smoke!\"", "«И помните: курить в квартире нельзя». — «Я не курю!»"], ["A new tenant asks: \"How much is the rent? When can I move in?\"", "Новый арендатор спрашивает: «Сколько стоит аренда? Когда можно въехать?»"]] }
  ] });

U({ id: "v42", lv: 2, ru: "Монархия и история", sub: "Kings, queens and history", icon: "👑", color: "#b8860b",
  tip: `<p><b>Пассивный залог</b> (be + 3-я форма) — когда важно действие, а не тот, кто его выполнил:</p>
<ul>
<li><i>The Tower <b>was built</b> in the 11th century.</i> — Тауэр был построен в XI веке.</li>
<li><i>The castle <b>is visited</b> by millions of people.</i> — Замок посещают миллионы людей.</li>
<li>Кто сделал — через <b>by</b>: <i>written by Shakespeare</i>.</li>
</ul>
<p><b>used to</b> — так было раньше, а теперь нет: <i>Kings used to live in the Tower.</i></p>
<p>Века: <i>the eleventh century</i> (XI век), <i>in the 1600s</i> (в 1600-х).</p>`,
  culture: "Елизавета II правила 70 лет — дольше всех британских монархов. После неё королём стал её сын Карл III.",
  items: [
    ["a king", "король", 1, "🤴"], ["a queen", "королева", 1, "👸"], ["a castle", "замок", 1, "🏰"], ["a crown", "корона", 1, "👑"], ["a century", "век, столетие", 1, "📜"],
    ["a war", "война", 1, "⚔️"], ["Parliament", "парламент", 1, "🏛️"], ["the government", "правительство", 1, "🏢"], ["history", "история", 1, "📖"], ["to rule", "править", 1, "🗝️"],
    ["It was built in the eleventh century.", "Он был построен в одиннадцатом веке."], ["The castle is visited by millions of tourists.", "Замок посещают миллионы туристов."], ["Kings used to live here.", "Раньше здесь жили короли."], ["The Queen ruled for seventy years.", "Королева правила семьдесят лет."], ["Who was the first king of England?", "Кто был первым королём Англии?"], ["History was my favourite subject.", "История была моим любимым предметом."]
  ],
  dialog: { ru: "Экскурсия в Тауэр", lines: [
    ["E", "The Tower was built almost a thousand years ago.", "Тауэр построили почти тысячу лет назад."], ["Y", "Kings used to live here, didn't they?", "Раньше здесь жили короли, да?"],
    ["E", "Yes, and it was also a prison.", "Да, а ещё здесь была тюрьма."], ["Y", "And where are the Crown Jewels?", "А где королевские драгоценности?"],
    ["E", "Over there. They're guarded day and night.", "Вон там. Их охраняют днём и ночью."], ["Y", "History was my favourite subject at school!", "История была моим любимым предметом в школе!"] ] },
  stories: [
    { s: "E", t: "Короли и королевы", z: [["Britain has a king, but Parliament makes the laws.", "В Британии есть король, но законы принимает парламент."], ["The government works in Westminster.", "Правительство работает в Вестминстере."], ["A thousand years ago kings ruled alone, and there were many wars.", "Тысячу лет назад короли правили единолично, и было много войн."], ["Today the crown is mostly a symbol.", "Сегодня корона — в основном символ."]] },
    { s: "F", t: "Замок Виндзор", z: [["Windsor Castle is the oldest lived-in castle in the world.", "Виндзорский замок — старейший обитаемый замок в мире."], ["It was built in the eleventh century.", "Он был построен в одиннадцатом веке."], ["Today the castle is visited by millions of tourists.", "Сегодня замок посещают миллионы туристов."], ["The Queen ruled for seventy years and often stayed here.", "Королева правила семьдесят лет и часто здесь жила."], ["History is everywhere in this place.", "Здесь история повсюду."]] },
    { s: "M", t: "Вопрос учителя", z: [["\"Who was the first king of England?\" asks the teacher.", "«Кто был первым королём Англии?» — спрашивает учитель."], ["Nobody knows. \"It was Athelstan, in the tenth century!\"", "Никто не знает. «Это был Этельстан, в десятом веке!»"], ["\"Kings used to live in the Tower of London,\" he says.", "«Раньше короли жили в лондонском Тауэре», — говорит он."], ["History was my favourite subject at school.", "История была моим любимым предметом в школе."], ["I still remember his lessons.", "Я до сих пор помню его уроки."]] }
  ] });

U({ id: "v43", lv: 2, ru: "Шотландия, Уэльс, Ирландия", sub: "Four nations", icon: "🏴", color: "#1864ab",
  tip: `<p>Великобритания — это четыре страны: <b>England, Scotland, Wales</b> и <b>Northern Ireland</b>. Вместе — <b>the United Kingdom</b> (UK).</p>
<ul>
<li>Не называйте шотландца или валлийца «English» — он <b>Scottish</b> или <b>Welsh</b>, а все вместе — <b>British</b>.</li>
<li>Определительные придаточные: <b>who</b> — о людях, <b>which</b> — о вещах, <b>where</b> — о местах: <i>Edinburgh is the city <b>where</b> the festival takes place.</i></li>
<li>Артикль <b>the</b> нужен с названиями стран-объединений и гор: <i>the UK, the Highlands</i>, но не с городами: <i>Edinburgh, Cardiff, Belfast</i>.</li>
</ul>`,
  culture: "В Уэльсе есть деревня с одним из самых длинных названий в мире: Llanfairpwllgwyngyll… — всего 58 букв!",
  items: [
    ["Scotland", "Шотландия", 1, "🏴"], ["Wales", "Уэльс", 1, "🐉"], ["Northern Ireland", "Северная Ирландия", 1, "☘️"], ["the United Kingdom", "Соединённое Королевство", 1, "🇬🇧"], ["Scottish", "шотландский", 1, "🏴"],
    ["Welsh", "валлийский", 1, "🐉"], ["a mountain", "гора", 1, "🏔️"], ["a coast", "побережье", 1, "🌊"], ["a festival", "фестиваль", 1, "🎭"], ["an accent", "акцент", 1, "🗣️"],
    ["Edinburgh is the capital of Scotland.", "Эдинбург — столица Шотландии."], ["People in Wales speak Welsh and English.", "В Уэльсе говорят на валлийском и английском."], ["He's not English, he's Scottish!", "Он не англичанин, он шотландец!"], ["I can't understand his accent.", "Я не понимаю его акцент."], ["It's the city where the festival takes place.", "Это город, где проходит фестиваль."], ["The coast is beautiful but wild.", "Побережье красивое, но дикое."]
  ],
  dialog: { ru: "Поезд в Эдинбург", lines: [
    ["Y", "Is Edinburgh the capital of Scotland?", "Эдинбург — столица Шотландии?"], ["E", "Yes. And in August there's a huge festival.", "Да. А в августе там огромный фестиваль."],
    ["M", "Excuse me, is this seat taken? Are ye going tae Edinburgh?", "Извините, место занято? Едете в Эдинбург?"], ["Y", "Sorry… I can't understand his accent.", "Простите… Я не понимаю его акцент."],
    ["E", "He's Scottish! He asked if we're going to Edinburgh.", "Он шотландец! Он спросил, едем ли мы в Эдинбург."], ["Y", "Oh! Yes, we are. Is it a beautiful city?", "А! Да, едем. Это красивый город?"], ["M", "The best in the world!", "Лучший в мире!"] ] },
  stories: [
    { s: "E", t: "Четыре страны", z: [["The United Kingdom has four nations: England, Scotland, Wales and Northern Ireland.", "В Соединённом Королевстве четыре страны: Англия, Шотландия, Уэльс и Северная Ирландия."], ["Scottish people are proud of their mountains.", "Шотландцы гордятся своими горами."], ["Welsh people are proud of their language.", "Валлийцы гордятся своим языком."], ["In Northern Ireland I visited the Giant's Causeway on the coast.", "В Северной Ирландии я побывал на Мостовой гигантов на побережье."]] },
    { s: "F", t: "Акценты", z: [["Every place has its own accent.", "В каждом месте свой акцент."], ["In Glasgow I understood nothing at first!", "В Глазго я сначала ничего не понимала!"], ["In Wales the signs are in two languages.", "В Уэльсе указатели на двух языках."], ["At the festival in Edinburgh I heard twenty accents in one day.", "На фестивале в Эдинбурге я за день услышала двадцать акцентов."]] },
    { s: "E", t: "Шотландец в поезде", z: [["\"Edinburgh is the capital of Scotland,\" I tell my friend.", "«Эдинбург — столица Шотландии», — говорю я подруге."], ["A man says something. \"I can't understand his accent,\" she whispers.", "Мужчина что-то говорит. «Я не понимаю его акцент», — шепчет она."], ["\"He's not English, he's Scottish!\" I say.", "«Он не англичанин, он шотландец!» — говорю я."], ["He tells us about the city where the festival takes place.", "Он рассказывает нам о городе, где проходит фестиваль."], ["Later we see the coast. It's beautiful but wild.", "Потом мы видим побережье. Оно красивое, но дикое."]] }
  ] });
