// В текстовых уроках label служит подзаголовком. В интерактивных — подписью кнопки.
const comparisonSource = cambridgeGrammar + "comparison-adjectives-bigger-biggest-more-interesting";

guideRecords.push(
  {
    id: "adjectivePlace", title: "Где ставить прилагательное", section: "Прилагательные", order: 10,
    card: {question: "Как описать предмет или человека?", example: "a quiet room · The room is quiet."},
    intro: "Прилагательное отвечает на вопрос «какой?». В английском можно включить признак в название предмета или сообщить о нём отдельной фразой.",
    reading: true, headings: true,
    examples: [
      {label: "Перед существительным", line: "We need a <em>quiet</em> room.", translation: "Нам нужна тихая комната.",
        explanation: "Слово quiet уточняет, какая комната нужна. Артикль a относится ко всей группе a quiet room."},
      {label: "После глагола-связки", line: "The room <i>is</i> <em>quiet</em>.", translation: "В комнате тихо.",
        explanation: "Теперь мы сообщаем, какая комната. В русском переводе глагол можно опустить, а в английской фразе нужна связка is."},
      {label: "Как выглядит или кажется", line: "These rooms <i>look</i> <em>quiet</em>.", translation: "Эти комнаты кажутся тихими.",
        explanation: "Look здесь означает «выглядеть». Quiet описывает комнаты. Похожим образом работают seem («казаться») и become («становиться»)."}
    ],
    note: ["Что меняется во множественном числе?", "Окончание множественного числа получает существительное. У прилагательного одна форма для одного и нескольких предметов.",
      "One quiet room. Two quiet rooms.", "Одна тихая комната. Две тихие комнаты.", cambridgeGrammar+"adjectives-forms"],
    quiz: {prompt:"The kitchen smells ___.", choices:["nice","nicely"], answer:"nice",
      explanation:"Smells здесь передаёт впечатление от запаха. Прилагательное nice описывает его качество."},
    next:"adjectiveOrder", source:cambridgeGrammar+"adjective-phrases-position", status:"published", review:"rule-checked"
  },
  {
    id:"adjectiveOrder", title:"Порядок прилагательных", section:"Прилагательные", order:20,
    card:{question:"Почему a small red bag звучит естественно?", example:"a small red bag"},
    intro:"Когда у предмета несколько признаков, обычно сначала даём оценку, затем описываем размер, форму, возраст, цвет, происхождение и материал. Для начала достаточно сравнить по два признака.",
    reading:true, headings:true,
    examples:[
      {label:"Оценка перед размером",line:"They live in a <em>lovely little</em> house.",translation:"Они живут в чудесном маленьком доме.",
        explanation:"Lovely передаёт отношение говорящего к дому. Little описывает размер."},
      {label:"Размер перед цветом",line:"She picked up a <em>small red</em> bag.",translation:"Она подняла маленькую красную сумку.",
        explanation:"Small указывает на размер, red — на цвет. Между этими признаками обычно не ставят and."},
      {label:"Материал ближе к предмету",line:"I found an <em>old wooden</em> box.",translation:"Я нашёл старую деревянную коробку.",
        explanation:"Wooden box говорит, из чего сделана коробка. Old добавляет информацию о возрасте."}
    ],
    note:["Обязательно ли запоминать весь ряд?", "Считайте его подсказкой для нейтральной речи. Если признаков много, часть удобнее вынести в отдельное предложение.",
      "It’s a small red bag. It’s made of leather.", "Это маленькая красная сумка. Она сделана из кожи."],
    quiz:{prompt:"I bought a ___ table.",choices:["wooden round","round wooden"],answer:"round wooden",explanation:"В нейтральном описании форма round стоит перед материалом wooden."},
    next:"edIng", source:cambridgeGrammar+"adjectives-order", status:"published", review:"rule-checked"
  },
  {
    id:"edIng", title:"Прилагательные на -ed и -ing", section:"Прилагательные", order:30,
    card:{question:"Как сказать «мне скучно» и не назвать себя скучным?",example:"I’m bored. · I’m boring."},
    intro:"У пар вроде bored и boring окончания помогают понять, кто испытывает чувство и что его вызывает. Представьте, что вы сидите на длинной лекции.",
    reading:true, headings:true,
    examples:[
      {label:"Что я чувствую?",line:"I’m <em>bored</em>.",translation:"Мне скучно.",
        explanation:"Bored описывает ваше состояние. По той же модели I’m interested означает «мне интересно»."},
      {label:"Какое впечатление я произвожу?",line:"I’m <em>boring</em>.",translation:"Со мной скучно.",
        explanation:"Теперь вы говорите о том, как на вас реагируют другие. Обе фразы грамматически верны, но для жалобы на лекцию подходит первая."},
      {label:"Причина и реакция вместе",line:"The ending was <em>surprising</em>. We were <em>surprised</em>.",translation:"Концовка была неожиданной. Мы удивились.",
        explanation:"Концовка вызвала удивление, зрители его испытали. Сначала определите роль каждого участника."}
    ],
    note:["Может ли человек быть interesting?", "Да. Когда рассказчик увлекает слушателей, он вызывает у них интерес. Поэтому человек тоже может быть источником эмоции.",
      "The woman we met was interesting. We were interested in her stories.", "С нашей собеседницей было интересно. Нас увлекли её истории."],
    quiz:{prompt:"I need a rest. I’m ___.", choices:["tiring","tired"],answer:"tired",explanation:"Говорящий чувствует усталость. Tiring описывает то, что утомляет, например a tiring trip."},
    next:"adjCompare", source:britishCouncil+"a1-a2-grammar/adjectives-ending-ed-ing", status:"published",review:"rule-checked"
  },
  {
    id:"adjCompare", title:"Степени сравнения", section:"Прилагательные", order:40,
    card:{question:"Как сказать «дешевле» и «самый дешёвый»?",example:"cheap · cheaper · the cheapest"},
    intro:"Сравнительная степень сопоставляет два варианта. Превосходная выделяет один из группы. Представьте, что вы выбираете поезд, и сравните два билета или все доступные варианты.",
    contexts:["Два варианта","Вся группа"],
    examples:[
      pairedExample("cheap",
        ["This ticket is <em>cheaper</em> than that one.", "Этот билет дешевле того.", "К короткому cheap добавляем -er. После than называем второй предмет сравнения."],
        ["This is <i>the</i> <em>cheapest</em> ticket.", "Это самый дешёвый билет.", "К cheap добавляем -est. Перед превосходной степенью с существительным здесь ставим the."]),
      pairedExample("expensive",
        ["This ticket is <em>more expensive</em> than that one.", "Этот билет дороже того.", "С длинным expensive используем more. Само прилагательное остаётся прежним."],
        ["This is <i>the</i> <em>most expensive</em> ticket.", "Это самый дорогой билет.", "Для наивысшей степени используем most. Окончание -est уже не нужно."]),
      pairedExample("good",
        ["This route is <em>better</em> than the other one.", "Этот маршрут лучше другого.", "У good особая форма better. Выражение more better дублирует сравнение."],
        ["This is <i>the</i> <em>best</em> route.", "Это лучший маршрут.", "Запомните всю тройку good → better → best. У bad похожее исключение — bad → worse → worst."])
    ],
    note:["Что происходит с написанием?", "На конце nice уже есть e, поэтому получается nicer. В big удваиваем g, а у easy меняем y после согласной на i. Для двухсложных слов полезно проверять форму в словаре.",
      "nice → nicer → nicest · big → bigger → biggest · easy → easier → easiest", "приятный · большой · лёгкий",britishCouncil+"a1-a2-grammar/comparative-adjectives"],
    quiz:{prompt:"This way is ___ than the main road.", choices:["shorter","shortest","more shorter"], answer:"shorter",explanation:"Сравниваем две дороги. Для short достаточно окончания -er."},
    next:"equalCompare", source:comparisonSource, status:"published", review:"rule-checked"
  },
  {
    id:"equalCompare",title:"Сравнение с as … as",section:"Прилагательные",order:50,
    card:{question:"Как сказать «такой же» или «не такой»?",example:"as fast as · not as fast as"},
    intro:"В конструкции as … as между двумя as ставим обычную форму прилагательного или наречия. Представьте два маршрута до университета.",
    reading:true,headings:true,
    examples:[
      {label:"Одинаковое время в пути",line:"The bus is <i>as</i> <em>fast</em> <i>as</i> the train.",translation:"Автобус такой же быстрый, как поезд.",
        explanation:"Оба маршрута занимают 20 минут. Слово fast остаётся в начальной форме."},
      {label:"Автобус едет дольше",line:"The bus is <strong>not</strong> <i>as</i> <em>fast</em> <i>as</i> the train.",translation:"Автобус не такой быстрый, как поезд.",
        explanation:"Теперь автобусу нужно 30 минут, а поезду 20. Первый предмет уступает второму по скорости."}
    ],
    note:["Как выразить ту же мысль через than?", "Начните с более быстрого транспорта и используйте faster than. Так вы опишете ту же разницу с другой стороны.",
      "The train is faster than the bus.", "Поезд быстрее автобуса.", comparisonSource],
    quiz:{prompt:"Both bags weigh five kilos. Mine is as ___ as yours.", choices:["heavier","heavy"],answer:"heavy",explanation:"Вес одинаковый. Между as и as нужна исходная форма heavy."},
    next:"adjPrep",source:cambridgeGrammar+"comparison-comparisons-of-equality-as-tall-as-his-father",status:"published",review:"rule-checked"
  },
  {
    id:"adjPrep",title:"Прилагательные с предлогами",section:"Прилагательные",order:60,
    card:{question:"Когда выбирать at, in или of?",example:"good at · interested in · afraid of"},
    intro:"Английский предлог трудно предсказать по русскому переводу. Запоминайте прилагательное вместе с предлогом и короткой фразой, которая вам пригодится.",
    reading:true,headings:true,
    examples:[
      {label:"Good at — что хорошо получается", line:"Mia is <em>good at</em> drawing.",translation:"Мия хорошо рисует.",
        explanation:"После at можно назвать предмет или занятие. Сравните good at maths и good at drawing."},
      {label:"Interested in — что интересно",line:"I’m <em>interested in</em> photography.",translation:"Я увлекаюсь фотографией.",
        explanation:"In связывает интерес с его предметом. По той же модели можно сказать interested in taking photos."},
      {label:"Afraid of — чего боятся",line:"He’s <em>afraid of</em> heights.",translation:"Он боится высоты.",
        explanation:"В русском переводе нет предлога, но в английской фразе перед heights нужно of."}
    ],
    note:["Почему после предлога появляется -ing?", "Чтобы назвать действие после at, in или of, используйте форму на -ing. Она занимает то же место, что и существительное.",
      "I’m afraid of making mistakes.", "Я боюсь ошибаться."],
    quiz:{prompt:"Leo is good ___ remembering names.",choices:["in","at","of"],answer:"at",explanation:"Когда говорим об умении, выбираем good at. Дальше идёт remembering."},
    next:"adverbForm",source:britishCouncil+"a1-a2-grammar/adjectives-prepositions",status:"published",review:"rule-checked"
  }
);
