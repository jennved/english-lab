const topics = {
  order: ["Вопросы с do и does", "Вопросы с do и does", "вопросы word order"],
  voice: ["Активный и пассивный залог", "Active & Passive Voice", "залоги"],
  phrase: ["Фразовые глаголы", "Look after", "заботиться присматривать"],
};
const words = {
  work: [
    "work",
    "работать · работа",
    "Глагол · I work here. — Я здесь работаю.<br>Существительное · I have work to do. — У меня есть работа.",
  ],
  look: [
    "look after",
    "присматривать за",
    "Фразовый глагол · She looks after her brother. — Она присматривает за братом.",
  ],
  cook: [
    "cook",
    "готовить · повар",
    "Глагол · We cook together. — Мы готовим вместе.<br>Существительное · He is a cook. — Он повар.",
  ],
};
const lessons = {
  saytell: [
    "Say или tell",
    "Сравните две формы передачи одного сообщения.",
    [
      [
        "say",
        "Mia <em>said</em> she was tired.",
        "После said сразу идёт сообщение.",
        "Мия сказала, что устала.",
      ],
      [
        "tell",
        "Mia <em>told</em> me she was tired.",
        "В этой конструкции после told указываем, кому передали сообщение.",
        "Мия сказала мне, что устала.",
      ],
      [
        "say to",
        "Mia <em>said</em> to me, “I’m tired.”",
        "С say перед адресатом ставим to.",
        "Мия сказала мне «Я устала».",
      ],
    ],
    "say",
  ],
  bringtake: [
    "Bring или take",
    "Выберите направление движения относительно говорящего.",
    [
      [
        "Сюда",
        "Please <em>bring</em> the book here.",
        "Книга движется к говорящему.",
        "Принеси сюда книгу, пожалуйста.",
      ],
      [
        "Отсюда",
        "Please <em>take</em> the book to school.",
        "Книгу уносят от говорящего в другое место.",
        "Отнеси книгу в школу, пожалуйста.",
      ],
    ],
    "bring",
  ],
  timeprep: [
    "Предлоги времени",
    "Выберите, когда начинается занятие.",
    [
      [
        "Время",
        "The class starts <em>at</em> nine.",
        "Для точного времени используем at.",
        "Занятие начинается в девять.",
      ],
      [
        "День",
        "The class starts <em>on</em> Monday.",
        "Перед названием дня недели ставим on.",
        "Занятие начинается в понедельник.",
      ],
      [
        "Месяц",
        "The class starts <em>in</em> May.",
        "Перед названием месяца ставим in.",
        "Занятие начинается в мае.",
      ],
    ],
    "articles",
  ],
  there: [
    "There is и there are",
    "Расскажите, что лежит на столе. Измените количество предметов.",
    [
      [
        "Одна книга",
        "There <i>is</i> a book on the desk.",
        "Один предмет — is. Перед book нужен артикль a.",
        "На столе лежит книга.",
      ],
      [
        "Две книги",
        "There <i>are</i> two books on the desk.",
        "Несколько предметов — are. У books появляется окончание -s.",
        "На столе лежат две книги.",
      ],
      [
        "Вода",
        "There <i>is</i> some water on the desk.",
        "Здесь water обозначает вещество. С неисчисляемым существительным используем is.",
        "На столе есть вода.",
      ],
    ],
    "be",
  ],
  ability: [
    "Модальный глагол can",
    "Измените тип предложения. Обратите внимание на место can.",
    [
      [
        "Утверждение",
        "She <i>can</i> <em>swim</em>.",
        "После can используем глагол без to. Даже с she у swim нет окончания -s.",
        "Она умеет плавать.",
      ],
      [
        "Вопрос",
        "<i>Can</i> she <em>swim</em>?",
        "Переносим can перед подлежащим. Does здесь не нужен.",
        "Она умеет плавать?",
      ],
      [
        "Отрицание",
        "She <i>can</i><strong>not</strong> <em>swim</em>.",
        "В полной форме cannot пишется слитно. Сокращённая форма — can’t.",
        "Она не умеет плавать.",
      ],
    ],
    "order",
  ],
  lookverbs: [
    "Сочетания с look",
    "Замените слово после look и сравните значения.",
    [
      [
        "at",
        "I <em>look at</em> the dog.",
        "Look at означает направить взгляд на кого-то или что-то.",
        "Я смотрю на собаку.",
      ],
      ["for", "I <em>look for</em> the dog.", "Look for означает пытаться найти.", "Я ищу собаку."],
      [
        "after",
        "I <em>look after</em> the dog.",
        "Look after означает заботиться или присматривать.",
        "Я присматриваю за собакой.",
      ],
    ],
    "phrase",
  ],

  be: [
    "Глагол to be",
    "Выберите, кто сейчас дома.",
    [
      ["I", "I <i>am</i> at home.", "С I используем am."],
      ["She", "She <i>is</i> at home.", "С he, she и it используем is."],
      ["They", "They <i>are</i> at home.", "С you, we и they используем are."],
    ],
    "order",
  ],
  articles: [
    "Артикли a и an",
    "Какой звук слышен в начале следующего слова?",
    [
      ["book", "<i>a</i> book", "Перед согласным звуком /b/ ставим a."],
      ["apple", "<i>an</i> apple", "Перед гласным звуком /æ/ ставим an."],
      ["hour", "<i>an</i> hour", "Буква h не произносится. Слово начинается с гласного звука."],
      ["university", "<i>a</i> university", "Начальный звук /j/ — согласный, как «й»."],
    ],
    "be",
  ],
  collocations: [
    "Make или do",
    "Выберите дополнение и сравните сочетания.",
    [
      ["homework", "I <em>do</em> my homework.", "Делать домашнее задание — do homework."],
      ["breakfast", "I <em>make</em> breakfast.", "Готовить завтрак — make breakfast."],
      ["a mistake", "I <em>make</em> a mistake.", "Совершать ошибку — make a mistake."],
    ],
    "phrase",
  ],
};
const checks = {
  saytell: [
    "She ___ us that the train was late.",
    ["said", "told"],
    1,
    "Перед us без предлога в этом предложении нужен told.",
    "say-or-tell",
  ],
  bringtake: [
    "Я здесь. Can you ___ my bag here?",
    ["take", "bring"],
    1,
    "Сумку просят принести к говорящему.",
    "bring-or-take",
  ],
  timeprep: [
    "We meet ___ Friday.",
    ["in", "at", "on"],
    2,
    "Friday — день недели, поэтому on Friday.",
    "at-on-and-in-time",
  ],
  there: [
    "There ___ three cups on the table.",
    ["is", "are"],
    1,
    "Three cups — множественное число. Нужна форма are.",
    "there-is-there-s-and-there-are",
  ],
  ability: [
    "Can he ___ a bike?",
    ["rides", "ride", "to ride"],
    1,
    "После can ставим начальную форму ride без to.",
    "can",
  ],
  lookverbs: [
    "Я ищу ключи. I’m looking ___ my keys.",
    ["after", "at", "for"],
    2,
    "Поиск передаёт сочетание look for.",
    "look",
  ],
  be: ["We ___ ready.", ["is", "am", "are"], 2, "С we, you и they используем are."],
  articles: ["It takes ___ hour.", ["a", "an"], 1, "В hour буква h не произносится, поэтому an."],
  collocations: ["I ___ my homework after school.", ["make", "do"], 1, "С homework используем do."],
};
const translations = {
  be: ["Я дома.", "Она дома.", "Они дома."],
  articles: ["книга", "яблоко", "час", "университет"],
  collocations: ["Я делаю домашнее задание.", "Я готовлю завтрак.", "Я допускаю ошибку."],
};
const sentenceSets = [
  [
    ["She", "They"],
    ["reads", "read"],
    ["books", "letters"],
    ["daily", "weekly"],
  ],
  [
    ["Она", "Они"],
    ["читает", "читают"],
    ["книги", "письма"],
    ["каждый день", "каждую неделю"],
  ],
];
const grammarCards = {
  parts: ["Какую роль играет каждое слово?", "She reads books daily."],
  basicOrder: ["Кто совершает действие и на кого оно направлено?", "Mia helps Leo. · SVO"],
  be: ["Как сказать, кто я и где я?", "I am at home."],
  articles: ["Как выбрать a или an?", "an hour · a university"],
  timeprep: ["Как указать день или время?", "on Monday · at nine"],
  ability: ["Как сказать, что я умею делать?", "I can swim."],
  order: ["Как задать вопрос с do или does?", "Does she work here?"],
  there: ["Как сказать, что где-то что-то есть?", "There are two books."],
  voice: ["Как перенести внимание на результат?", "Lunch is prepared by the chef."],
  tenses: ["Как выбрать время действия?", "Past · Present · Future"],
};

// В каждом примере оба имени могут быть подлежащим. Перестановка меняет смысл.
const orderExamples = [
  { words: ["Mia", "helps", "Leo"], translations: ["Мия помогает Лео.", "Лео помогает Мии."] },
  { words: ["Max", "calls", "Anna"], translations: ["Макс звонит Анне.", "Анна звонит Максу."] },
  { words: ["Kate", "sees", "Tom"], translations: ["Кейт видит Тома.", "Том видит Кейт."] }
];
