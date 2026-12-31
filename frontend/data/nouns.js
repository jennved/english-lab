// Пара примеров для сравнения. В режиме reading обе фразы видны сразу.
function pairedExample(label, first, second) {
  const sample = ([line, translation, explanation]) => ({line, translation, explanation});
  return {label, ...sample(first), contrast: sample(second)};
}

const articleSource = "https://dictionary.cambridge.org/grammar/british-grammar/a-an-and-the";
guideRecords.push(
  {
    id: "nounNumber", title: "Множественное число", section: "Существительные", order: 10,
    card: {question: "Когда добавлять -s, а когда меняется всё слово?", example: "a box · two boxes"},
    intro: "Большинство существительных получают окончание -s. Выберите слово и измените количество. Обратите внимание, как is меняется на are.",
    contexts: ["Один", "Два"],
    examples: [
      pairedExample("book",
        ["<em>One book</em> <i>is</i> missing.", "Не хватает одной книги.", "После one ставим существительное в единственном числе. С ним согласуется is."],
        ["<em>Two books</em> <i>are</i> missing.", "Не хватает двух книг.", "У большинства существительных добавляем -s. С books используем are."]),
      pairedExample("box",
        ["<em>One box</em> <i>is</i> missing.", "Не хватает одной коробки.", "Box оканчивается на -x. Сравните с формой после two."],
        ["<em>Two boxes</em> <i>are</i> missing.", "Не хватает двух коробок.", "После -x добавляем -es. В boxes слышен дополнительный слог /ɪz/."]),
      pairedExample("city",
        ["<em>One city</em> <i>is</i> on the map.", "На карте отмечен один город.", "Перед последней буквой y стоит согласная t."],
        ["<em>Two cities</em> <i>are</i> on the map.", "На карте отмечены два города.", "После согласной меняем -y на -ies. После гласной сохраняем y, как в day → days."]),
      pairedExample("child",
        ["<em>One child</em> <i>is</i> asleep.", "Один ребёнок спит.", "Child обозначает одного ребёнка."],
        ["<em>Two children</em> <i>are</i> asleep.", "Двое детей спят.", "Children уже означает «дети». Дополнительное -s не требуется."])
    ],
    quiz: {prompt: "Two ___ are open.", choices: ["box", "boxes", "boxs"], answer: "boxes",
      explanation: "Two требует множественного числа. После -x добавляем -es."},
    next: "countability", source: "https://dictionary.cambridge.org/grammar/british-grammar/nouns-form",
    status: "published", review: "rule-checked"
  },
  {
    id: "countability", reading: true, title: "Исчисляемые и неисчисляемые", section: "Существительные", order: 20,
    card: {question: "Почему можно заказать two coffees?", example: "some coffee · two coffees"},
    intro: "Предметы можно считать по одному. Когда речь о веществе или продукте, для подсчёта часто нужна мера или упаковка. Сравните три примера.",
    examples: [
      pairedExample("coffee",
        ["We ordered <em>some coffee</em>.", "Мы заказали кофе.", "Говорим о напитке без указания числа чашек."],
        ["We ordered <em>two coffees</em>.", "Мы заказали две чашки кофе.", "В кафе a coffee означает одну порцию. Поэтому можно сказать two coffees."]),
      pairedExample("bread",
        ["We bought <em>some bread</em>.", "Мы купили хлеб.", "В значении продукта bread обычно неисчисляемое."],
        ["We bought <em>two loaves</em> of bread.", "Мы купили две буханки хлеба.", "Считаем буханки. Во множественном числе loaf превращается в loaves."]),
      pairedExample("water",
        ["We brought <em>some water</em>.", "Мы принесли воду.", "Water обозначает вещество. Объём не уточняем."],
        ["We brought <em>two bottles</em> of water.", "Мы принесли две бутылки воды.", "Число относится к bottles. Форма water остаётся прежней."])
    ],
    quiz: {prompt: "I need two ___ of bread for a sandwich.", choices: ["slice", "slices"], answer: "slices",
      explanation: "Считаем ломтики. После two нужна форма slices, а bread остаётся без окончания."},
    next: "nounOwner", source: "https://dictionary.cambridge.org/grammar/british-grammar/nouns-countable-and-uncountable",
    status: "published", review: "rule-checked"
  },
  {
    id: "nounOwner", reading: true, title: "Притяжательная форма ’s и ’", section: "Существительные", order: 30,
    card: {question: "Как показать, кому принадлежит вещь?", example: "the girl’s room · the girls’ room"},
    intro: "Комната одна, а владельцев может быть несколько. Апостроф ставим у слова, которое называет владельца.",
    examples: [
      pairedExample("girl",
        ["This is the <em>girl’s</em> room.", "Это комната девочки.", "К girl в единственном числе добавляем ’s."],
        ["This is the <em>girls’</em> room.", "Это комната девочек.", "Множественное число girls уже оканчивается на -s. После него добавляем только апостроф."]),
      pairedExample("child",
        ["This is the <em>child’s</em> room.", "Это комната ребёнка.", "Один владелец. К child добавляем ’s."],
        ["This is the <em>children’s</em> room.", "Это комната детей.", "Во множественном числе children нет конечного -s, поэтому добавляем ’s."])
    ],
    quiz: {prompt: "У двух братьев одна комната. This is the ___ room.", choices: ["brother’s", "brothers’"], answer: "brothers’",
      explanation: "Сначала образуем множественное число brothers, затем ставим апостроф после s."},
    next: "articles", source: "https://dictionary.cambridge.org/grammar/british-grammar/possessive-s",
    status: "published", review: "rule-checked"
  },
  {
    id: "definiteArticle", title: "Когда нужен the", section: "Артикли и количество", order: 40,
    card: {question: "Любой предмет или тот самый?", example: "a key · the key"},
    intro: "Скажите одну и ту же просьбу в двух ситуациях. Если собеседник понимает, какой именно предмет нужен, используйте the.",
    contexts: ["Любой", "Тот самый"],
    examples: [
      pairedExample("pen",
        ["Can I borrow <i>a</i> pen?", "Можно взять ручку?", "Вам нужно записать номер. Подойдёт любая ручка."],
        ["Can I borrow <i>the</i> pen?", "Можно взять ту самую ручку?", "Вы оба смотрите на одну ручку на столе. Она уже понятна из ситуации, даже если вы о ней ещё не говорили."]),
      pairedExample("key",
        ["Can you bring me <i>a</i> key?", "Можешь принести мне один из ключей?", "Есть несколько одинаковых ключей. Подойдёт любой."],
        ["Can you bring me <i>the</i> key?", "Можешь принести мне тот ключ?", "Вы только что обсудили ключ от гаража, и собеседник знает, о каком ключе речь."]),
      pairedExample("umbrella",
        ["Can you bring me <i>an</i> umbrella?", "Можешь принести мне какой-нибудь зонт?", "Подойдёт любой зонт. Перед гласным звуком в umbrella выбираем an."],
        ["Can you bring me <i>the</i> umbrella?", "Можешь принести мне тот зонт?", "Вы оба знаете, какой зонт имеется в виду. Начальный звук здесь уже не влияет на выбор артикля."])
    ],
    quiz: {prompt: "I saw a cat. ___ cat was asleep.", choices: ["A", "The"], answer: "The",
      explanation: "Во второй фразе речь о том же коте. Собеседник уже может его определить."},
    next: "zeroArticle", source: articleSource, status: "published", review: "rule-checked"
  },
  {
    id: "zeroArticle", reading: true, title: "Нулевой артикль", section: "Артикли и количество", order: 50,
    card: {question: "Когда можно обойтись без артикля?", example: "I like music. · I like the music."},
    intro: "Когда говорим о чём-то в целом, перед неисчисляемым существительным или существительным во множественном числе артикль обычно не нужен.",
    examples: [
      pairedExample("music",
        ["I like <em>music</em>.", "Я люблю музыку.", "Music здесь неисчисляемое. Вы рассказываете об интересах."],
        ["I like <i>the</i> <em>music</em>.", "Мне нравится эта музыка.", "Вы в кафе. Вы говорите о музыке, которая играет сейчас."]),
      pairedExample("dogs",
        ["I like <em>dogs</em>.", "Я люблю собак.", "Речь о собаках в целом. Используем множественное число без артикля."],
        ["I like <i>the</i> <em>dogs</em>.", "Мне нравятся эти собаки.", "Вы обсуждаете собак, которых только что увидели в приюте."]),
      pairedExample("coffee",
        ["I like <em>coffee</em>.", "Я люблю кофе.", "Вы говорите о своих вкусах. Вид или порция кофе не важны."],
        ["I like <i>the</i> <em>coffee</em>.", "Мне нравится этот кофе.", "Вы пробуете кофе, который вам только что подали."])
    ],
    quiz: {prompt: "Речь обо всех слонах. I know that ___ elephants need water.", choices: ["the", "Без артикля", "an"], answer: "Без артикля",
      explanation: "Множественное число elephants обозначает здесь весь вид."},
    next: "quantity", source: articleSource, status: "published", review: "rule-checked"
  },
  {
    id: "quantity", reading: true, title: "Much, many и a lot of", section: "Артикли и количество", order: 60,
    card: {question: "Как спросить «сколько»?", example: "How much water? · How many bottles?"},
    intro: "В вопросах о количестве перед неисчисляемым словом ставим how much, перед исчисляемым во множественном числе — how many. A lot of подходит для обоих вариантов.",
    examples: [
      pairedExample("water",
        ["How <i>much</i> water do we need?", "Сколько воды нам нужно?", "Спрашиваем об объёме воды. С неисчисляемым water используем much."],
        ["We need <i>a lot of</i> water.", "Нам нужно много воды.", "В обычной разговорной речи в таком утверждении естественно звучит a lot of."]),
      pairedExample("bottles",
        ["How <i>many</i> bottles do we need?", "Сколько бутылок нам нужно?", "Бутылки можно пересчитать. После many нужно множественное число."],
        ["We need <i>a lot of</i> bottles.", "Нам нужно много бутылок.", "A lot of подходит и для исчисляемых слов во множественном числе."])
    ],
    quiz: {prompt: "How ___ time do we have?", choices: ["many", "much"], answer: "much",
      explanation: "Здесь time означает продолжительность. Для вопроса «сколько времени» нужно how much time."},
    next: "someAny", source: "https://dictionary.cambridge.org/grammar/british-grammar/much-many-a-lot-of-lots-of-quantifiers",
    status: "published", review: "rule-checked"
  },
  {
    id: "someAny", reading: true, title: "Some и any", section: "Артикли и количество", order: 70,
    card: {question: "Почему в вопросе иногда встречается some?", example: "Is there any tea? · Would you like some tea?"},
    intro: "В утверждениях чаще встречается some, в отрицаниях и нейтральных вопросах — any. Сравните цель двух вопросов про чай.",
    examples: [
      {label:"Есть", line:"We have <i>some</i> tea.", translation:"У нас есть немного чая.", explanation:"Сообщаем, что чай есть. Точное количество не важно."},
      {label:"Нет", line:"We don’t have <i>any</i> tea.", translation:"У нас совсем нет чая.", explanation:"Отрицание don’t вместе с any означает, что чая не осталось."},
      {label:"Уточнить", line:"Is there <i>any</i> tea?", translation:"Чай есть?", explanation:"Вы не знаете, есть ли чай. Это нейтральный вопрос."},
      {label:"Предложить", line:"Would you like <i>some</i> tea?", translation:"Хотите чаю?", explanation:"Вы предлагаете чай. В таких вопросах часто используют some."}
    ],
    quiz: {prompt: "There isn’t ___ milk left at all.", choices: ["some", "any"], answer: "any",
      explanation: "В этом отрицании isn’t any означает, что молока совсем не осталось."},
    next: "there", source: "https://dictionary.cambridge.org/grammar/british-grammar/some-and-any",
    status: "published", review: "rule-checked"
  }
);

// Дополнительные пояснения остаются видимыми независимо от выбора ученика.
const guideNotes = {
  nounNumber: [
    "Почему news is, а не news are?",
    "Буква s на конце ещё не означает множественное число. В английском news согласуется с глаголом в единственном числе.",
    "The news is good.", "Новости хорошие.",
    "https://dictionary.cambridge.org/grammar/british-grammar/nouns-singular-and-plural"
  ],
  countability: [
    "Как сказать «один совет»?",
    "В русском можно посчитать советы, а английское advice обычно неисчисляемое. Для одного совета используйте a piece of advice, для нескольких — a few pieces of advice.",
    "Can I give you a piece of advice?", "Можно дать тебе совет?"
  ],
  nounOwner: [
    "Почему на слух трудно отличить girl’s от girls’?",
    "Эти формы звучат одинаково. В разговоре число владельцев понятно из ситуации, а на письме его показывает положение апострофа.",
    "The two girls share a room. This is the girls’ room.", "Две девочки живут в одной комнате. Это их комната."
  ],
  articles: [
    "А если перед существительным есть прилагательное?",
    "Ориентируйтесь на звук сразу после артикля. Перед bike звучит согласный /b/, а перед old — гласный. Поэтому a bike превращается в an old bike.",
    "I found an old bike.", "Я нашёл старый велосипед."
  ],
  definiteArticle: [
    "Всегда ли при первом упоминании нужно a или an?",
    "Если вы находитесь в комнате с одной дверью, собеседник сразу поймёт, какую дверь вы имеете в виду. Обсуждать её заранее не нужно.",
    "Could you close the door?", "Можешь закрыть дверь?"
  ],
  zeroArticle: [
    "А если предмет один?",
    "В обычном предложении исчисляемому существительному в единственном числе нужно определяющее слово. Сравните a dog, the dog и my dog. Перед my дополнительный артикль не нужен.",
    "I like dogs. I have a dog.", "Я люблю собак. У меня есть собака."
  ],
  quantity: [
    "Почему how much, если книг несколько?",
    "В вопросе о цене how much относится к сумме денег. Число предметов не меняет это выражение.",
    "How much are these books?", "Сколько стоят эти книги?"
  ],
  someAny: [
    "Может ли any стоять в утверждении?",
    "Да, если any значит «любой». Говорящий разрешает выбрать один из вариантов без ограничений.",
    "You can take any seat.", "Можете занять любое место.",
    "https://dictionary.cambridge.org/grammar/british-grammar/any"
  ]
};
