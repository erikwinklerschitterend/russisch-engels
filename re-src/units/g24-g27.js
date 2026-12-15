// Средний уровень, разделы 5–8
U({ id: "g24", lv: 1, ru: "В пабе", sub: "At the pub", icon: "🍺", color: "#9c6644",
  tip: `<p>Паб (<b>pub</b>, от <i>public house</i>) — это не просто бар, а место встреч всего района.</p>
<ul>
<li>В большинстве пабов нет официантов: заказывают и платят <b>at the bar</b> (у стойки).</li>
<li><b>It's my round.</b> — Моя очередь угощать. Друзья по очереди покупают напитки на всю компанию.</li>
<li><b>a pint</b> — пинта (около 0,57 л), <b>a half</b> — полпинты.</li>
<li><b>What can I get you?</b> — Что вам взять? <b>I'll have…</b> — Мне, пожалуйста…</li>
<li>Will для спонтанного решения: <i>I'll have the fish and chips.</i></li>
</ul>`,
  culture: "Некоторым пабам Англии больше 500 лет. А «Sunday roast» — жаркое с овощами и йоркширским пудингом — многие британцы едят именно в пабе.",
  items: [
    ["a pint", "пинта", 1, "🍺"], ["a glass of wine", "бокал вина", 1, "🍷"], ["orange juice", "апельсиновый сок", 1, "🧃"], ["a menu", "меню", 1, "📜"], ["the bar", "барная стойка", 1, "🍻"],
    ["a round", "круг (угощение на всех)", 1, "🔄"], ["crisps", "чипсы", 1, "🥔"], ["a roast", "жаркое", 1, "🍖"], ["thirsty", "испытывающий жажду", 1, "🥤"], ["cheers", "ваше здоровье; спасибо", 1, "🥂"],
    ["What can I get you?", "Что вам взять?"], ["I'll have a pint, please.", "Мне пинту, пожалуйста."], ["It's my round.", "Моя очередь угощать."], ["Is this seat free?", "Это место свободно?"], ["Can we see the menu?", "Можно посмотреть меню?"], ["Cheers, mate!", "Спасибо, дружище! / Будем!"]
  ],
  dialog: { ru: "Пятница в пабе", lines: [
    ["E", "What can I get you?", "Что тебе взять?"], ["Y", "A glass of white wine, please.", "Бокал белого вина, пожалуйста."],
    ["E", "And crisps?", "И чипсы?"], ["Y", "Yes, please. Next time it's my round.", "Да, пожалуйста. В следующий раз — моя очередь угощать."],
    ["E", "Deal! Is this seat free?", "Договорились! Это место свободно?"], ["M", "Yes, go ahead.", "Да, пожалуйста, садитесь."], ["Y", "Cheers!", "Будем здоровы!"] ] },
  stories: [
    { s: "E", t: "Пинта у стойки", z: [["On Friday evening I go to my local pub.", "В пятницу вечером я иду в свой местный паб."], ["I'm thirsty, so I go to the bar.", "Мне хочется пить, поэтому я иду к стойке."], ["\"A pint, please, and a glass of wine.\"", "«Пинту, пожалуйста, и бокал вина»."], ["My friend wants orange juice. She's driving.", "Подруга хочет апельсиновый сок. Она за рулём."], ["I don't need a menu. I know it by heart!", "Меню мне не нужно. Я знаю его наизусть!"]] },
    { s: "M", t: "Воскресное жаркое", z: [["On Sunday we have a roast at the pub.", "В воскресенье мы едим жаркое в пабе."], ["Beef, potatoes, vegetables and a Yorkshire pudding.", "Говядина, картошка, овощи и йоркширский пудинг."], ["After lunch we buy a round of drinks.", "После обеда мы покупаем всем по напитку."], ["The children eat crisps. Everyone says: \"Cheers!\"", "Дети едят чипсы. Все говорят: «Будем!»"]] },
    { s: "E", t: "Новые друзья", z: [["The pub is full. \"Excuse me, is this seat free?\"", "Паб полон. «Извините, это место свободно?»"], ["\"Yes, sit down!\" says an old man.", "«Да, садитесь!» — говорит пожилой мужчина."], ["\"Can we see the menu?\" I ask the barman.", "«Можно посмотреть меню?» — спрашиваю я бармена."], ["Later I say to the old man: \"It's my round. What can I get you?\"", "Потом я говорю пожилому мужчине: «Моя очередь угощать. Что вам взять?»"], ["\"I'll have a pint, please. Cheers, mate!\"", "«Мне пинту, пожалуйста. Спасибо, дружище!»"]] }
  ] });

U({ id: "g25", lv: 1, ru: "Здоровье", sub: "At the doctor's", icon: "🩺", color: "#e03131",
  tip: `<p>Как сказать, что болит:</p>
<ul>
<li><b>I have a headache / a sore throat / a temperature.</b> — У меня болит голова / горло / температура.</li>
<li><b>My back hurts.</b> — У меня болит спина. <b>It hurts here.</b> — Болит вот здесь.</li>
<li><b>I feel sick.</b> — Меня тошнит. <b>I feel ill.</b> — Я заболела.</li>
<li>Советы с <b>should</b>: <i>You should stay in bed.</i> — Вам стоит полежать в постели.</li>
<li>Участковый врач в Британии — <b>GP</b> (general practitioner). Запись — <b>an appointment</b>.</li>
<li>Экстренная помощь — <b>999</b>, несрочные медицинские вопросы — <b>111</b>.</li>
</ul>`,
  culture: "Лекарства по рецепту в Англии стоят одинаково — фиксированную сумму за упаковку, а детям и пенсионерам выдаются бесплатно.",
  items: [
    ["a headache", "головная боль", 1, "🤕"], ["a sore throat", "больное горло", 1, "🗣️"], ["a cold", "простуда", 1, "🤧"], ["a temperature", "температура (жар)", 1, "🌡️"], ["medicine", "лекарство", 1, "💊"],
    ["a prescription", "рецепт (врачебный)", 1, "📝"], ["an appointment", "запись (на приём)", 1, "📅"], ["my back", "моя спина", 1, "🧍"], ["a cough", "кашель", 1, "😷"], ["healthy", "здоровый", 1, "💪"],
    ["I don't feel well.", "Я плохо себя чувствую."], ["I'd like to make an appointment.", "Я хотела бы записаться на приём."], ["My back hurts.", "У меня болит спина."], ["You should stay in bed.", "Вам стоит полежать в постели."], ["Take this twice a day.", "Принимайте это два раза в день."], ["Get well soon!", "Выздоравливайте скорее!"]
  ],
  dialog: { ru: "У врача", lines: [
    ["F", "Hello. What seems to be the problem?", "Здравствуйте. На что жалуетесь?"], ["Y", "I don't feel well. I have a sore throat and a cough.", "Я плохо себя чувствую. У меня болит горло и кашель."],
    ["F", "Do you have a temperature?", "У вас есть температура?"], ["Y", "Yes, thirty-eight.", "Да, тридцать восемь."],
    ["F", "It's a bad cold. You should stay in bed.", "Это сильная простуда. Вам стоит полежать в постели."], ["Y", "Do I need medicine?", "Мне нужно лекарство?"], ["F", "Here's a prescription. Take this twice a day.", "Вот рецепт. Принимайте два раза в день."] ] },
  stories: [
    { s: "E", t: "Простуда", z: [["I have a headache and a sore throat.", "У меня болит голова и горло."], ["I think it's a cold.", "Думаю, это простуда."], ["I have a temperature too.", "У меня ещё и температура."], ["I buy some medicine at the chemist's and go to bed.", "Я покупаю лекарство в аптеке и ложусь в постель."]] },
    { s: "F", t: "Запись к врачу", z: [["My back hurts and I have a bad cough.", "У меня болит спина и сильный кашель."], ["I call my GP for an appointment.", "Я звоню своему врачу, чтобы записаться."], ["The doctor gives me a prescription.", "Врач выписывает мне рецепт."], ["\"Eat well and walk every day. Stay healthy!\"", "«Хорошо питайтесь и гуляйте каждый день. Будьте здоровы!»"]] },
    { s: "E", t: "Бедный Том", z: [["Tom calls me: \"I don't feel well.\"", "Том звонит мне: «Мне нехорошо»."], ["\"I'd like to make an appointment, but the doctor is busy.\"", "«Я хотел записаться к врачу, но он занят»."], ["\"My back hurts and I have a temperature.\"", "«У меня болит спина и температура»."], ["\"You should stay in bed,\" I say. \"Take this twice a day.\"", "«Тебе стоит полежать в постели, — говорю я. — Принимай это два раза в день»."], ["I bring him soup and say: \"Get well soon!\"", "Я приношу ему суп и говорю: «Выздоравливай скорее!»"]] }
  ] });

U({ id: "g26", lv: 1, ru: "Вежливость по-британски", sub: "Being polite", icon: "🫖", color: "#0b7285",
  tip: `<p>Британская вежливость — это целое искусство:</p>
<ul>
<li><b>Sorry</b> говорят постоянно: когда кто-то наступил <i>вам</i> на ногу, британец тоже скажет «Sorry!».</li>
<li>Просьбы смягчают: не <i>Give me…</i>, а <b>Could you possibly…?</b> или <b>Would you mind…?</b></li>
<li><b>I'm afraid…</b> — «боюсь, что…» — смягчает плохую новость: <i>I'm afraid we're closed.</i></li>
<li>Прямое «нет» звучит резко. Говорят <i>That's not quite right</i> или <i>I'm not sure about that</i>.</li>
<li>Не перебивайте и соблюдайте очередь (<b>queue</b>) — это святое!</li>
</ul>`,
  culture: "По данным одного опроса, британцы извиняются примерно восемь раз в день. А фраза «Not bad» у них может значить «очень хорошо»!",
  items: [
    ["sorry", "простите, извините", 1, "😔"], ["excuse me", "извините (обращение)", 1, "🙋"], ["polite", "вежливый", 1, "🎩"], ["rude", "грубый", 1, "😠"], ["a favour", "одолжение, услуга", 1, "🤝"],
    ["to queue", "стоять в очереди", 1, "🧍"], ["to interrupt", "перебивать", 1, "✋"], ["to apologise", "извиняться", 1, "🙇"], ["kind", "добрый, любезный", 1, "💛"], ["of course", "конечно", 1, "👌"],
    ["I'm so sorry!", "Мне так жаль! / Простите, пожалуйста!"], ["Would you mind closing the window?", "Вы не против закрыть окно?"], ["Could you do me a favour?", "Не могли бы вы сделать мне одолжение?"], ["I'm afraid we're closed.", "Боюсь, мы уже закрыты."], ["After you.", "Только после вас."], ["That's very kind of you.", "Это очень любезно с вашей стороны."]
  ],
  dialog: { ru: "В поезде", lines: [
    ["Y", "Excuse me, would you mind closing the window?", "Извините, вы не против закрыть окно?"], ["M", "Of course. Sorry, it's a bit cold.", "Конечно. Простите, действительно прохладно."],
    ["Y", "That's very kind of you.", "Это очень любезно с вашей стороны."], ["M", "Could you do me a favour? Watch my bag for a minute?", "Не сделаете мне одолжение? Присмотрите минутку за моей сумкой?"],
    ["Y", "Of course, no problem.", "Конечно, без проблем."], ["M", "Thanks! I'm so sorry to bother you.", "Спасибо! Простите, что беспокою."] ] },
  stories: [
    { s: "E", t: "Sorry!", z: [["A man steps on my foot on the Tube.", "В метро мужчина наступает мне на ногу."], ["And who says sorry? I do!", "А кто говорит «простите»? Я!"], ["In England it's rude to push and polite to apologise.", "В Англии толкаться грубо, а извиняться вежливо."], ["Sorry, sorry, sorry. All day long!", "Простите, простите, простите. Целый день!"], ["\"Excuse me,\" says the man. Then he smiles.", "«Извините», — говорит мужчина. А потом улыбается."]] },
    { s: "F", t: "Добрая соседка", z: [["My neighbour is very kind.", "Моя соседка очень добрая."], ["She often does me a favour.", "Она часто делает мне одолжения."], ["She never interrupts and always queues.", "Она никогда не перебивает и всегда стоит в очереди."], ["\"Of course, dear,\" she says. That's very British!", "«Конечно, дорогая», — говорит она. Это очень по-британски!"], ["She's polite, even to her cat.", "Она вежлива даже со своей кошкой."]] },
    { s: "E", t: "Закрыто", z: [["At five past six I run to the bakery.", "В пять минут седьмого я бегу в булочную."], ["\"I'm afraid we're closed,\" says the baker.", "«Боюсь, мы уже закрыты», — говорит пекарь."], ["\"I'm so sorry! Could I have just one loaf?\"", "«Простите, пожалуйста! Можно мне всего одну буханку?»"], ["\"Here you are. That's very kind of you,\" I say.", "«Вот, держите». — «Это очень любезно с вашей стороны», — говорю я."], ["At the door an old lady waits. \"After you!\"", "У двери ждёт пожилая дама. «Только после вас!»"]] }
  ] });

U({ id: "g27", lv: 1, ru: "Прошлые выходные", sub: "Last weekend", icon: "🕰️", color: "#6741d9",
  tip: `<p><b>Past Simple</b> — прошедшее время для законченных действий:</p>
<ul>
<li>Правильные глаголы: + <b>-ed</b>: <i>visit → visited, watch → watched, stay → stayed</i>.</li>
<li>Неправильные глаголы надо запоминать: <i>go → <b>went</b>, have → <b>had</b>, see → <b>saw</b>, eat → <b>ate</b>, buy → <b>bought</b>, make → <b>made</b></i>.</li>
<li>Вопрос и отрицание — с <b>did</b>, а глагол без изменений: <i><b>Did</b> you <b>go</b> out? I <b>didn't</b> see it.</i></li>
<li><b>to be</b> в прошлом: <b>was</b> (I, he, she, it) / <b>were</b> (you, we, they).</li>
<li>Слова-подсказки: <i>yesterday, last week, two days ago</i>.</li>
</ul>`,
  culture: "Британцы обожают пикники, даже если небо серое. А если пошёл дождь — пикник просто продолжается в машине!",
  items: [
    ["went", "пошёл, поехал (go)", 1, "🚶"], ["saw", "увидел (see)", 1, "👀"], ["had", "имел; ел, пил (have)", 1, "🍽️"], ["bought", "купил (buy)", 1, "🛍️"], ["made", "сделал, приготовил (make)", 1, "🧑‍🍳"],
    ["visited", "навестил, посетил", 1, "🏡"], ["stayed", "остался, остановился", 1, "🛋️"], ["last weekend", "в прошлые выходные", 1, "📆"], ["ago", "тому назад", 1, "⏪"], ["a picnic", "пикник", 1, "🧺"],
    ["What did you do at the weekend?", "Что вы делали на выходных?"], ["I went to the seaside.", "Я ездила на море."], ["We had a picnic in the park.", "Мы устроили пикник в парке."], ["Did you have a good time?", "Вы хорошо провели время?"], ["I stayed at home.", "Я осталась дома."], ["It was great!", "Было здорово!"]
  ],
  dialog: { ru: "Понедельник утром", lines: [
    ["E", "Morning! What did you do at the weekend?", "Доброе утро! Что делала на выходных?"], ["Y", "I went to Brighton with friends.", "Ездила в Брайтон с друзьями."],
    ["E", "Brighton! Did you have a good time?", "Брайтон! Хорошо провели время?"], ["Y", "It was great! We had a picnic on the beach.", "Было здорово! Устроили пикник на пляже."],
    ["Y", "And you?", "А ты?"], ["E", "I stayed at home. It rained all weekend!", "Я остался дома. Все выходные шёл дождь!"] ] },
  stories: [
    { s: "E", t: "Субботние покупки", z: [["Last Saturday I went to the market.", "В прошлую субботу я ходил на рынок."], ["I saw a beautiful old clock.", "Я увидел красивые старинные часы."], ["I bought it for ten pounds.", "Я купил их за десять фунтов."], ["Then I had lunch and made a cake.", "Потом я пообедал и испёк пирог."]] },
    { s: "F", t: "У бабушки в Йоркшире", z: [["Last weekend I visited my grandmother in Yorkshire.", "В прошлые выходные я навестила бабушку в Йоркшире."], ["I stayed for two days.", "Я пробыла там два дня."], ["Two years ago she was very ill, but now she's fine.", "Два года назад она сильно болела, а сейчас здорова."], ["We had a picnic in the garden, in the rain!", "Мы устроили пикник в саду — под дождём!"]] },
    { s: "M", t: "Море", z: [["\"What did you do at the weekend, Tom?\"", "«Что ты делал на выходных, Том?»"], ["\"I went to the seaside with my children.\"", "«Ездил на море с детьми»."], ["\"We had a picnic on the beach. It was great!\"", "«Устроили пикник на пляже. Было здорово!»"], ["\"Did you have a good time?\" \"Yes, but my wife stayed at home.\"", "«Хорошо провели время?» — «Да, но жена осталась дома»."], ["\"She had a quiet weekend. She was very happy!\"", "«У неё были тихие выходные. Она была очень довольна!»"]] }
  ] });
