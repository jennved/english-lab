// Краткие опоры для уже разобранных в уроках правил. Ключ совпадает с id урока.
// У таблицы первый столбец обозначает строку. В схеме одна строка — один порядок слов.
const guideTables = {
  be: {
    title: "Какую форму be выбрать", compact: true,
    columns: ["Кто", "Форма", "Сокращение"],
    rows: [
      ["I", "<i>am</i>", "I’m"],
      ["he, she, it", "<i>is</i>", "he’s, she’s, it’s"],
      ["you, we, they", "<i>are</i>", "you’re, we’re, they’re"]
    ]
  },
  timeprep: {
    title: "От месяца к точному времени",
    columns: ["Предлог", "Когда", "Пример"],
    rows: [
      ["<i>in</i>", "Месяц, год, сезон", "in May"],
      ["<i>on</i>", "День, дата", "on Monday"],
      ["<i>at</i>", "Точное время", "at nine"]
    ]
  },
  personal: {
    title: "Две формы личных местоимений", compact: true,
    columns: ["Кто?", "Кого?", "С кем?"],
    rows: [
      ["I", "me", "with me"], ["you", "you", "with you"], ["he", "him", "with him"],
      ["she", "her", "with her"], ["it", "it", "with it"], ["we", "us", "with us"], ["they", "them", "with them"]
    ]
  },
  possessives: {
    title: "С названием предмета и без него", compact: true,
    columns: ["Кто", "Перед словом", "Отдельно"],
    rows: [
      ["I", "my book", "mine"], ["you", "your book", "yours"], ["he", "his book", "his"],
      ["she", "her book", "hers"], ["we", "our book", "ours"], ["they", "their book", "theirs"]
    ]
  },
  demonstratives: {
    title: "Число и расстояние", compact: true,
    columns: ["Сколько", "Рядом", "Далеко"],
    rows: [
      ["Один предмет", "this", "that"],
      ["Несколько", "these", "those"]
    ]
  },
  quantity: {
    title: "Как спросить и ответить о количестве",
    columns: ["О чём речь", "Вопрос", "Ответ"],
    rows: [
      ["Объём воды", "How <i>much</i> water?", "A lot of water."],
      ["Число бутылок", "How <i>many</i> bottles?", "A lot of bottles."]
    ]
  },
  adjCompare: {
    title: "Три степени сравнения",
    columns: ["Начальная форма", "Сравнительная", "Превосходная"],
    rows: [
      ["cheap", "cheap<em>er</em>", "the cheap<em>est</em>"],
      ["expensive", "<em>more</em> expensive", "the <em>most</em> expensive"],
      ["good", "<em>better</em>", "the <em>best</em>"],
      ["bad", "<em>worse</em>", "the <em>worst</em>"]
    ]
  },
  usedTo: {
    title: "Как различить три конструкции",
    columns: ["Смысл", "Форма с глаголом", "Пример"],
    rows: [
      ["Привыкаю", "<i>get used to</i> + <em>doing</em>", "I’m getting used to working from home."],
      ["Уже привычно", "<i>be used to</i> + <em>doing</em>", "I’m used to working from home."],
      ["Раньше делала", "<i>used to</i> + <em>do</em>", "I used to work from home."]
    ]
  },
  haveTo: {
    title: "Есть ли у вас выбор?",
    columns: ["Смысл", "Форма", "Что делать"],
    rows: [
      ["Обязательно", "<i>have to</i> / <i>must</i>", "Показать билет"],
      ["Необязательно", "<i>do</i><strong>n’t</strong> <i>have to</i>", "Можно не печатать билет"],
      ["Запрещено", "<i>must</i><strong>n’t</strong>", "Вспышку использовать нельзя"]
    ]
  },
  wishIfOnly: {
    title: "Что хочется изменить?",
    columns: ["Ситуация", "После wish или if only", "Пример"],
    rows: [
      ["Желание о настоящем", "Past Simple", "I wish I <em>had</em> an umbrella."],
      ["Сожаление о прошлом", "Past Perfect", "If only I <i>had</i> <em>taken</em> it!"],
      ["Ожидание перемен", "<i>would</i> + глагол", "I wish it <i>would</i> <em>stop</em> raining."]
    ]
  }
};

const guidePatterns = {
  ability: {
    title: "Где стоит can",
    rows: [
      ["Утверждение", "He", "<i>can</i>", "<em>read</em>."],
      ["Вопрос", "<i>Can</i>", "he", "<em>read</em>?"],
      ["Отрицание", "He", "<i>can</i><strong>not</strong>", "<em>read</em>."]
    ]
  },
  order: {
    title: "Как собрать вопрос",
    rows: [
      ["О ней", "<i>Does</i>", "she", "<em>work</em>", "here?"],
      ["О них", "<i>Do</i>", "they", "<em>work</em>", "here?"]
    ]
  },
  makeLet: {
    title: "После какого слова нужно to",
    rows: [
      ["Заставить", "<em>make</em>", "me", "<em>stay</em>"],
      ["Разрешить", "<em>let</em>", "me", "<em>stay</em>"],
      ["Разрешить", "<em>allow</em>", "me", "<i>to</i> <em>stay</em>"]
    ]
  },
  wouldRather: {
    title: "Кто выполнит действие?",
    rows: [
      ["Я сама", "I<i>’d rather</i>", "<em>go</em>."],
      ["Другой человек", "I<i>’d rather</i>", "you", "<em>went</em>."]
    ]
  },
  getDone: {
    title: "Кто выполнил ремонт?",
    rows: [
      ["Я сама", "I", "<em>fixed</em>", "my bike."],
      ["По моей просьбе", "I", "<i>had</i>", "my bike", "<em>fixed</em>."],
      ["Разговорный вариант", "I", "<i>got</i>", "my bike", "<em>fixed</em>."]
    ]
  },
  tooEnough: {
    title: "Где поставить too и enough",
    rows: [
      ["Слишком горячий", "<i>too</i>", "<em>hot</em>"],
      ["Достаточно прохладный", "<em>cool</em>", "<i>enough</i>"],
      ["Достаточно чая", "<i>enough</i>", "<em>tea</em>"]
    ]
  },
  frequency: {
    title: "Где поставить usually",
    rows: [
      ["Перед действием", "I", "<em>usually</em>", "walk."],
      ["После связки", "I", "<i>am</i>", "<em>usually</em>", "early."],
      ["После can", "I", "<i>can</i>", "<em>usually</em>", "help."]
    ]
  }
};

guideTables.conditionals = {
  title: "Как связаны условие и результат",
  afterExamples: true,
  columns: ["Тип", "Когда употреблять", "Обычная схема"],
  links: ["zeroConditional", "firstConditional", "secondConditional", "thirdConditional", "mixedConditionals", "mixedConditionals"],
  rows: [
    ["Zero Conditional", "Так бывает обычно", "If + Present Simple, Present Simple"],
    ["First Conditional", "Реальный вариант на будущее", "If + Present Simple, <i>will</i> + глагол"],
    ["Second Conditional", "Воображаемая ситуация сейчас или в будущем", "If + Past Simple, <i>would</i> + глагол"],
    ["Third Conditional", "Другой исход в прошлом", "If + Past Perfect, <i>would have</i> + третья форма"],
    ["Mixed Conditionals", "Условие в прошлом, результат сейчас", "If + Past Perfect, <i>would</i> + глагол"],
    ["Mixed Conditionals", "Постоянное свойство, результат в прошлом", "If + Past Simple, <i>would have</i> + третья форма"]
  ]
};
guideTables.mixedConditionals = {
  title: "Два направления во времени",
  columns: ["Связь", "Условие после if", "Результат"],
  rows: [
    ["Тогда → сейчас", "<i>had</i> + третья форма", "<i>would</i> + глагол"],
    ["Общее свойство → тогда", "Past Simple", "<i>would have</i> + третья форма"]
  ]
};
guidePatterns.thirdConditional = {
  title: "Две части предложения",
  rows: [
    ["Условие", "If I", "<i>had</i>", "<em>left</em> earlier,"],
    ["Результат", "I", "<i>would have</i>", "<em>caught</em> the train."]
  ]
};
