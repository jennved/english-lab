// В обоих вариантах сохраняем условие и результат. Меняются порядок и пунктуация.
function busExample(topic, label, condition, result, translation, reversed, explanation) {
  const example = pairedExample(label,
    [`If ${condition}, ${result}.`, translation, explanation],
    [`${result} if ${condition}.`, reversed, explanation + " Условие стоит в конце, запятая перед if здесь не нужна."]);
  return { ...example, topic };
}

const basicConditionals = britishCouncil + "b1-b2-grammar/conditionals-zero-first-second";
const pastConditionals = britishCouncil + "b1-b2-grammar/conditionals-third-mixed";
const ifGrammar = cambridgeGrammar + "conditionals-if";

guideRecords.push(
  {
    id:"conditionals", title:"Как выбрать условное предложение", section:"Условные предложения", order:10,
    card:{question:"Это привычка, план, предположение или другое прошлое?",example:"If I miss … · If I missed … · If I had missed …"},
    intro:"Вы идёте на остановку. Что будете делать, если автобус уйдёт без вас? Выберите ситуацию и посмотрите, как меняются условие после if и его результат. Затем поменяйте части местами.",
    contexts:["Сначала условие","Сначала результат"],
    examples:[
      busExample("zeroConditional", "Обычно", "I <em>miss</em> the bus", "I <em>walk</em> home",
        "Если я не успеваю на автобус, то иду домой пешком.", "Я иду домой пешком, если не успеваю на автобус.",
        "Zero Conditional. Это мой обычный маршрут. Так я поступаю каждый раз, когда автобус уходит без меня. В обеих частях стоит Present Simple."),
      busExample("firstConditional", "План на сегодня", "I <em>miss</em> the bus", "I<i>’ll</i> <em>walk</em> home",
        "Если я не успею на автобус, то пойду домой пешком.", "Я пойду домой пешком, если не успею на автобус.",
        "First Conditional. До отправления минута, и я могу опоздать. В условии остаётся miss, а в результате появляется ’ll — сокращение от will."),
      busExample("secondConditional", "Маловероятно", "I <em>missed</em> the bus", "I <i>would</i> <em>walk</em> home",
        "Если бы я не успела на автобус, то пошла бы домой пешком.", "Я пошла бы домой пешком, если бы не успела на автобус.",
        "Second Conditional. До отправления ещё полчаса. Я лишь представляю, как поступила бы. Форма missed здесь относится к возможному событию впереди."),
      busExample("thirdConditional", "Вчера", "I <i>had</i> <em>missed</em> the bus", "I <i>would have</i> <em>walked</em> home",
        "Если бы я вчера не успела на автобус, то пошла бы домой пешком.", "Я пошла бы домой пешком, если бы вчера не успела на автобус.",
        "Third Conditional. Вчера я успела на автобус. Теперь представляю другой исход уже завершившейся поездки. На прошлое указывают had missed и would have walked.")
    ],
    note:["Где нужна запятая?", "Когда начинаете с условия, запятая отмечает его конец. Если сразу называете результат, перед if запятую обычно опускают. В обоих случаях условием остаётся часть с if.",
      "If it rains, we’ll stay in. We’ll stay in if it rains.", "Если пойдёт дождь, мы останемся дома. Мы останемся дома, если пойдёт дождь.",basicConditionals],
    quiz:{prompt:"Я уже в автобусе. Что было бы, если бы я опоздала? If I ___ the bus, I would have walked home.",choices:["miss","missed","had missed"],answer:"had missed",
      explanation:"Поездка уже началась. Говорящая представляет, что было бы, если бы она не успела на этот автобус. Для такого условия нужен Past Perfect."},
    next:"zeroConditional",source:ifGrammar,status:"published",review:"rule-checked"
  },
  {
    id:"zeroConditional",title:"Zero Conditional",section:"Условные предложения",order:20,
    card:{question:"Как рассказать о том, что обычно происходит?",example:"If I’m tired, I make mistakes."},
    intro:"Вас спрашивают, как вы добираетесь на работу в дождь. Чтобы ответить, не нужно смотреть прогноз. Вы рассказываете, как поступаете каждый раз в такой ситуации.",
    reading:true,headings:true,
    examples:[
      {label:"Личная привычка",line:"If it <em>rains</em>, I <em>take</em> the tram.",
        translation:"Если идёт дождь, я еду на трамвае.",
        explanation:"Вместо «если» здесь можно сказать «всякий раз, когда». В обеих частях используем Present Simple. У rains есть окончание -s из-за it, а с I глагол take остаётся без окончания."},
      {label:"Правило, которое действует для всех",
        before:"У входа в офис висит инструкция для тех, кто забыл пропуск.",
        line:"If you <em>forget</em> your pass, you <em>sign in</em> at reception.",
        translation:"Если вы забываете пропуск, вы регистрируетесь на стойке приёма.",
        explanation:"Это правило офиса. Оно действует и сегодня, и в любой другой рабочий день. Zero Conditional подходит для инструкций такого рода, привычек и закономерностей."},
      {label:"Когда подходит when",line:"When it <em>rains</em>, I <em>take</em> the tram.",
        translation:"Когда идёт дождь, я еду на трамвае.",
        explanation:"Мы по-прежнему говорим о повторяющейся ситуации. When чуть сильнее подчёркивает, в какие дни я так поступаю, а if выделяет само условие."}
    ],
    note:["А если речь только о завтрашней поездке?", "Теперь нужно сообщить о разовом плане. В части с if останется rains, а в результате появится will. Так получается First Conditional.",
      "If it rains tomorrow, I’ll take the tram.", "Если завтра пойдёт дождь, я поеду на трамвае.",cambridgeGrammar+"if-or-when"],
    quiz:{prompt:"Обычная привычка. If my sister works late, she ___ a taxi home.",choices:["take","takes","taking"],answer:"takes",
      explanation:"Речь о привычке. В Present Simple с she у take появляется окончание -s."},
    next:"firstConditional",source:basicConditionals,status:"published",review:"rule-checked"
  },
  {
    id:"firstConditional",title:"First Conditional",section:"Условные предложения",order:30,
    card:{question:"Почему после if о будущем можно сказать в настоящем?",example:"If he calls, I’ll answer."},
    intro:"Лео может приехать вечерним поездом. Он ещё не купил билет, но вы уже готовы его встретить. С помощью First Conditional можно договориться о том, что вы сделаете, если поездка состоится.",
    reading:true,headings:true,
    examples:[
      {label:"Возможное событие и план",
        line:"If Leo <em>comes</em> tonight, I<i>’ll</i> <em>meet</em> him at the station.",
        translation:"Если Лео приедет сегодня вечером, я встречу его на вокзале.",
        explanation:"По-русски оба действия стоят в будущем. В обычном английском условии после if используем Present Simple — comes. В основной части I’ll meet означает I will meet."},
      {label:"План может измениться",
        line:"If the train <i>is</i> late, I <i>might</i> <em>take</em> a taxi.",
        translation:"Если поезд опоздает, я, возможно, возьму такси.",
        explanation:"Результат зависит от задержки поезда. С will это звучало бы как принятое решение. Might оставляет выбор открытым."},
      {label:"Билет уже куплен",
        line:"<i>When</i> Leo <em>arrives</em>, I<i>’ll</i> <em>call</em> you.",
        translation:"Когда Лео приедет, я тебе позвоню.",
        explanation:"Говорящий уверен, что Лео приедет. Осталось уточнить момент звонка. С if слушатель мог бы подумать, что сам приезд всё ещё под вопросом."}
    ],
    note:["Почему иногда встречается if he will…?", "В косвенном вопросе if можно перевести как «ли». Тогда вы сообщаете, чего пока не знаете. В таком вопросе will может указывать на будущее.",
      "I don’t know if he’ll come tonight.", "Я не знаю, приедет ли он сегодня вечером.",cambridgeGrammar+"if"],
    quiz:{prompt:"If the last train ___ on time, we’ll be home by ten.",choices:["will leave","leaves","leave"],answer:"leaves",
      explanation:"Это условие поездки. После if выбираем Present Simple, а к глаголу с the last train добавляем -s."},
    next:"secondConditional",source:ifGrammar,status:"published",review:"rule-checked"
  },
  {
    id:"secondConditional",title:"Second Conditional",section:"Условные предложения",order:40,
    card:{question:"Как представить другую жизнь или дать совет?",example:"If I lived closer, I’d walk."},
    intro:"От вашего дома до университета час на автобусе. Друг живёт за углом и каждое утро идёт пешком. Как сказать, что вы на его месте поступали бы так же?",
    reading:true,headings:true,
    examples:[
      {label:"Сейчас всё устроено иначе",line:"If I <em>lived</em> closer, I<i>’d</i> <em>walk</em> to class.",
        translation:"Если бы я жила ближе, я бы ходила на занятия пешком.",
        explanation:"Вы живёте далеко и представляете другую ситуацию сейчас. Форма Past Simple у lived показывает, что вы мысленно отдаляетесь от действительности. I’d walk здесь означает I would walk."},
      {label:"Насколько реальным кажется переезд?",
        before:"Сравните две фразы об одной и той же квартире. В первой вы уже договариваетесь с хозяйкой. Во второй квартира пока слишком дорогая.",
        line:"If I <em>move</em> there, I<i>’ll</i> <em>walk</em> to class.",
        translation:"Если я туда перееду, то буду ходить на занятия пешком.",
        explanation:"Переезд — вполне реальный план. Вы выбираете First Conditional.",
        contrast:{line:"If I <em>moved</em> there, I<i>’d</i> <em>walk</em> to class.",
          translation:"Если бы я туда переехала, я бы ходила на занятия пешком.",
          explanation:"Пока вы только примеряете эту возможность. Выбор формы передаёт взгляд говорящего на ситуацию."}},
      {label:"Совет другу",line:"If I <i>were</i> you, I<i>’d</i> <em>ask</em> about the rent.",
        translation:"На твоём месте я бы спросила, сколько стоит аренда.",
        explanation:"Вы представляете себя на месте другого человека. Выражение If I were you удобно запомнить целиком. В воображаемых ситуациях с I, he и she встречается и was, особенно в разговоре."}
    ],
    note:["А если я говорю о возможности?", "Would обозначает, что вы сделали бы. Could подходит, когда важна сама возможность. В этом примере близость к дому позволила бы обедать дома.",
      "If I lived closer, I could go home for lunch.", "Если бы я жила ближе, я могла бы ходить домой на обед.",ifGrammar],
    quiz:{prompt:"У меня нет балкона. If I ___ a balcony, I’d grow tomatoes.",choices:["have","would have","had"],answer:"had",
      explanation:"Вы представляете квартиру с балконом сейчас. В условии нужна форма Past Simple от have — had."},
    next:"thirdConditional",source:basicConditionals,status:"published",review:"rule-checked"
  },
  {
    id:"thirdConditional",title:"Third Conditional",section:"Условные предложения",order:50,
    card:{question:"Как представить другой исход вчерашнего дня?",example:"If I had left earlier, I would have caught the train."},
    intro:"Вчера вы вышли из дома в восемь и опоздали на поезд. Сегодня вспоминаете, что могли выйти на десять минут раньше. Third Conditional позволяет мысленно изменить прошлое и представить, чем тогда закончилась бы история.",
    reading:true,headings:true,
    examples:[
      {label:"Сначала восстановите, что произошло",
        line:"I <em>left</em> at eight and <em>missed</em> the train.",
        translation:"Я вышла в восемь и опоздала на поезд.",
        explanation:"Здесь два реальных события. Оба глагола стоят в Past Simple. Теперь изменим первую деталь и посмотрим, что могло бы измениться вслед за ней."},
      {label:"А если бы я вышла раньше?",
        line:"If I <i>had</i> <em>left</em> earlier, I <i>would have</i> <em>caught</em> the train.",
        translation:"Если бы я вышла раньше, я бы успела на поезд.",
        explanation:"Сначала заменяем реальное время выхода воображаемым. После if ставим Past Perfect — had left. Затем называем другой результат в прошлом — would have caught. Caught — третья форма глагола catch."},
      {label:"Как расшифровать два ’d в одной фразе?",
        line:"If I<i>’d</i> <em>left</em> earlier, I<i>’d</i> <i>have</i> <em>caught</em> the train.",
        translation:"Если бы я вышла раньше, я бы успела на поезд.",
        explanation:"Смотрите на следующее слово. В I’d left после ’d стоит третья форма left, поэтому раскрываем сокращение как had. В I’d have caught за ’d идёт начальная форма have, поэтому здесь скрыто would."}
    ],
    note:["Что делать, если результат был лишь возможен?", "Когда вы не уверены, что десяти минут хватило бы, замените would на might. Сочетание have caught сохраняется.",
      "If I’d left earlier, I might have caught the train.", "Если бы я вышла раньше, я, возможно, успела бы на поезд.",ifGrammar],
    quiz:{prompt:"Вчера будильник не прозвонил. If it had rung, I ___ up on time.",choices:["would have woken","will wake","would wake"],answer:"would have woken",
      explanation:"И звонок, и пробуждение относятся ко вчерашнему утру. Для воображаемого результата в прошлом нужны would have и третья форма wake — woken."},
    next:"mixedConditionals",source:pastConditionals,status:"published",review:"rule-checked"
  },
  {
    id:"mixedConditionals",title:"Mixed Conditionals",section:"Условные предложения",order:60,
    card:{question:"Что делать, если условие и результат относятся к разному времени?",example:"If I had slept well, I wouldn’t be tired now."},
    intro:"Вы плохо спали ночью и сейчас клюёте носом на лекции. Причина осталась в прошлом, а её последствие ощущается до сих пор. Чтобы выбрать формы глаголов, задайте два вопроса. Когда действовало условие? Когда проявляется результат?",
    reading:true,headings:true,
    examples:[
      {label:"Условие в прошлом, результат сейчас",
        line:"If I <i>had</i> <em>slept</em> well last night, I <i>would</i><strong>n’t</strong> <em>be</em> tired now.",
        translation:"Если бы я выспалась прошлой ночью, я бы сейчас не чувствовала такой усталости.",
        explanation:"Ночь закончилась. Чтобы представить другую ночь, берём had slept из Third Conditional. Усталость ощущается сейчас, поэтому во второй части используем wouldn’t be из Second Conditional."},
      {label:"Что изменится, если и результат уже в прошлом?",
        line:"If I <i>had</i> <em>slept</em> well, I <i>would</i><strong>n’t</strong> <i>have</i> <em>fallen</em> asleep in class this morning.",
        translation:"Если бы я выспалась, я бы не уснула сегодня утром на занятии.",
        explanation:"Утреннее занятие закончилось. В обеих частях речь о прошлом, поэтому здесь обычный Third Conditional. Сравните wouldn’t be tired now и wouldn’t have fallen asleep."},
      {label:"Постоянная особенность, результат в прошлом",
        before:"Ваш друг боится высоты. Вчера он отказался подняться с вами на смотровую площадку.",
        line:"If he <i>were</i><strong>n’t</strong> afraid of heights, he <i>would have</i> <em>joined</em> us yesterday.",
        translation:"Если бы он не боялся высоты, он бы вчера пошёл с нами.",
        explanation:"Страх высоты был у друга и вчера, и раньше, и остаётся сейчас. Представляем человека без этого страха с помощью weren’t. Другой исход вчерашней прогулки выражаем через would have joined."}
    ],
    note:["Можно ли ориентироваться только на now и yesterday?", "Эти слова помогают, но время часто понятно из ситуации. Если вы сейчас стоите у закрытой двери и вспоминаете забытый ключ, слушатель поймёт, в какой момент вам хочется попасть внутрь.",
      "If I’d brought my key, we could get in.", "Если бы я взяла ключ, мы могли бы войти."],
    quiz:{prompt:"Вчера я не зарядила телефон, и сейчас он разряжен. If I’d charged it, it ___ dead now.",choices:["won’t be","wouldn’t be","wouldn’t have been"],answer:"wouldn’t be",
      explanation:"Зарядить телефон нужно было вчера. Результат относится к настоящему, поэтому выбираем wouldn’t be."},
    next:"unlessProvided",source:pastConditionals,status:"published",review:"rule-checked"
  },
  {
    id:"unlessProvided",title:"Unless, as long as и provided that",section:"Условные предложения",order:70,
    card:{question:"Как назвать исключение или договориться об условии?",example:"unless it rains · provided that it’s dry"},
    intro:"Вы с друзьями договорились перенести тренировку в зал, если начнётся дождь. Можно отдельно назвать то, что изменит планы, или объяснить, при каком условии вы останетесь на улице.",
    reading:true,headings:true,
    examples:[
      {label:"Unless выделяет исключение",
        line:"We<i>’ll</i> <em>train</em> outside <i>unless</i> it <em>rains</em>.",
        translation:"Мы будем тренироваться на улице, если не пойдёт дождь.",
        explanation:"Основной план — тренироваться на улице. Дождь станет исключением. По смыслу unless it rains здесь совпадает с if it doesn’t rain. В варианте с unless дополнительно ставить doesn’t не нужно."},
      {label:"As long as называет условие",
        line:"We <i>can</i> <em>train</em> outside <i>as long as</i> the court <i>is</i> dry.",
        translation:"Мы можем тренироваться на улице при условии, что корт сухой.",
        explanation:"Здесь тренер даёт разрешение и сразу объясняет, от чего оно зависит. Если дождь закончился, а корт ещё мокрый, условие по-прежнему не выполнено."},
      {label:"Как то же правило может звучать в объявлении",
        line:"Players <i>may</i> <em>use</em> the court <i>provided that</i> it <i>is</i> dry.",
        translation:"Игрокам разрешено пользоваться кортом при условии, что он сухой.",
        explanation:"Provided that подходит для письменных правил и звучит официальнее, чем as long as. В обоих вариантах мы называем требование, которое нужно выполнить."}
    ],
    note:["Как проверить себя с unless?", "Замените unless на if и перенесите отрицание в условие. Убедитесь, что у вас сохранилось то же исключение.",
      "Unless you call, I’ll leave at six. If you don’t call, I’ll leave at six.", "Если ты не позвонишь, я уйду в шесть.",cambridgeGrammar+"unless"],
    quiz:{prompt:"Я пойду пешком, если не пойдёт дождь. I’ll walk ___ it rains.",choices:["if","unless","provided that"],answer:"unless",
      explanation:"Дождь может изменить план. Unless it rains означает «если не пойдёт дождь»."},
    next:"inCaseIf",source:cambridgeGrammar+"conditionals-other-expressions-unless-should-as-long-as",status:"published",review:"rule-checked"
  },
  {
    id:"inCaseIf",title:"In case и if",section:"Условные предложения",order:80,
    card:{question:"Действовать заранее или дождаться события?",example:"Take an umbrella in case it rains."},
    intro:"До выхода из дома вы смотрите на тучи. Дождь может так и не начаться. Как объяснить, что зонт вы берёте уже сейчас, а раскроете его только при первых каплях?",
    reading:true,headings:true,
    examples:[
      {label:"Сначала положить зонт в сумку",
        line:"I<i>’ll</i> <em>take</em> an umbrella <i>in case</i> it <em>rains</em>.",
        translation:"Я возьму зонт на случай дождя.",
        explanation:"Вы берёте зонт до выхода. Возможный дождь — причина подготовиться заранее. Даже если весь день будет солнечно, зонт всё равно поедет с вами."},
      {label:"Потом решить, открывать ли его",
        line:"I<i>’ll</i> <em>open</em> it <i>if</i> it <em>rains</em>.",
        translation:"Я раскрою его, если пойдёт дождь.",
        explanation:"Теперь действие зависит от погоды. Пока дождя нет, зонт лежит в сумке. Если нужно дождаться события и только потом действовать, выбирайте if."},
      {label:"Как меняется смысл при замене одного союза",
        line:"I<i>’ll</i> <em>save</em> a copy <i>in case</i> you <em>need</em> it.",
        translation:"Я сохраню копию на случай, если она тебе понадобится.",
        explanation:"Я сохраню её заранее. Можешь пока не решать, нужна ли она тебе.",
        contrast:{line:"I<i>’ll</i> <em>save</em> a copy <i>if</i> you <em>need</em> it.",
          translation:"Я сохраню копию, если она тебе нужна.",
          explanation:"Сначала я хочу узнать, нужна ли тебе копия. От твоего ответа зависит моё действие."}}
    ],
    note:["Что означает in case of на табличках?", "После in case of ставят существительное. В инструкциях это часто означает «при наступлении события». Инструкцию выполняют, когда событие произошло.",
      "In case of fire, use the stairs.", "При пожаре пользуйтесь лестницей."],
    quiz:{prompt:"Скачаю карту заранее, вдруг пропадёт связь. I’ll download the map ___ we lose signal.",choices:["if","in case of","in case"],answer:"in case",
      explanation:"Карту нужно скачать до возможной потери связи. Дальше стоит целое предложение we lose signal, поэтому после in case предлог of не нужен."},
    next:"wishIfOnly",source:cambridgeGrammar+"in-case-of",status:"published",review:"rule-checked"
  }
);
