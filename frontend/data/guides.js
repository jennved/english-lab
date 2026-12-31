// Формат описан в docs/architecture/guides.md. Правильный ответ не зависит от порядка вариантов.
const guideRecords = [
  {
    "id": "saytell",
    "title": "Say или tell",
    "section": "Близкие глаголы",
    "order": 0,
    "intro": "Сравните две формы передачи одного сообщения.",
    "examples": [
      {
        "label": "say",
        "line": "Mia <em>said</em> she was tired.",
        "translation": "Мия сказала, что устала.",
        "explanation": "После said сразу идёт сообщение."
      },
      {
        "label": "tell",
        "line": "Mia <em>told</em> me she was tired.",
        "translation": "Мия сказала мне, что устала.",
        "explanation": "В этой конструкции после told указываем, кому передали сообщение."
      },
      {
        "label": "say to",
        "line": "Mia <em>said</em> to me, “I’m tired.”",
        "translation": "Мия сказала мне «Я устала».",
        "explanation": "С say перед адресатом ставим to."
      }
    ],
    "quiz": {
      "prompt": "She ___ us that the train was late.",
      "choices": [
        "said",
        "told"
      ],
      "answer": "told",
      "explanation": "Перед us без предлога в этом предложении нужен told."
    },
    "next": "say",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/say-or-tell",
    "status": "draft",
    "review": "pending"
  },
  {
    "id": "bringtake",
    "title": "Bring или take",
    "section": "Близкие глаголы",
    "order": 10,
    "intro": "Выберите направление движения относительно говорящего.",
    "examples": [
      {
        "label": "Сюда",
        "line": "Please <em>bring</em> the book here.",
        "translation": "Принеси сюда книгу, пожалуйста.",
        "explanation": "Книга движется к говорящему."
      },
      {
        "label": "Отсюда",
        "line": "Please <em>take</em> the book to school.",
        "translation": "Отнеси книгу в школу, пожалуйста.",
        "explanation": "Книгу уносят от говорящего в другое место."
      }
    ],
    "quiz": {
      "prompt": "Я здесь. Can you ___ my bag here?",
      "choices": [
        "take",
        "bring"
      ],
      "answer": "bring",
      "explanation": "Сумку просят принести к говорящему."
    },
    "next": "bring",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/bring-or-take",
    "status": "draft",
    "review": "pending"
  },
  {
    "id": "be",
    "title": "Глагол to be",
    "section": "Основы",
    "order": 20,
    "card": {
      "question": "Как сказать, кто я и где я?",
      "example": "I am at home."
    },
    "intro": "В русском можно сказать «Я дома» или «Она врач». В английском между подлежащим и местом, профессией или признаком нужна связка. В настоящем времени у be три формы — am, is и are.",
    "examples": [
      {
        "label": "I",
        "line": "I <i>am</i> at home.",
        "translation": "Я дома.",
        "explanation": "С I используем am."
      },
      {
        "label": "She",
        "line": "She <i>is</i> at home.",
        "translation": "Она дома.",
        "explanation": "С he, she и it используем is."
      },
      {
        "label": "They",
        "line": "They <i>are</i> at home.",
        "translation": "Они дома.",
        "explanation": "С you, we и they используем are."
      }
    ],
    "quiz": {
      "prompt": "We ___ ready.",
      "choices": [
        "is",
        "am",
        "are"
      ],
      "answer": "are",
      "explanation": "С we, you и they используем are."
    },
    "next": "order",
    "source": "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-simple-be",
    "status": "published",
    "review": "rule-checked",
    "note": [
      "Как задать вопрос и ответить коротко?",
      "Перенесите am, is или are в начало. Для отрицания поставьте not после связки. В утвердительном кратком ответе сохраните полную форму глагола.",
      "Is Mia at home? — Yes, she is. / No, she isn’t.",
      "Мия дома? — Да. / Нет."
    ]
  },
  {
    "id": "articles",
    "title": "Артикли a и an",
    "section": "Артикли и количество",
    "order": 30,
    "card": {
      "question": "Как выбрать a или an?",
      "example": "an hour · a university"
    },
    "intro": "A и an ставим перед исчисляемым существительным в единственном числе, когда говорим об одном из многих. Выберите слово и обратите внимание на первый звук.",
    "examples": [
      {
        "label": "book",
        "line": "<i>a</i> book",
        "translation": "книга",
        "explanation": "Перед согласным звуком /b/ ставим a."
      },
      {
        "label": "apple",
        "line": "<i>an</i> apple",
        "translation": "яблоко",
        "explanation": "Перед гласным звуком /æ/ ставим an."
      },
      {
        "label": "hour",
        "line": "<i>an</i> hour",
        "translation": "час",
        "explanation": "Буква h не произносится. Слово начинается с гласного звука."
      },
      {
        "label": "university",
        "line": "<i>a</i> university",
        "translation": "университет",
        "explanation": "Начальный звук /j/ — согласный, как «й»."
      }
    ],
    "quiz": {
      "prompt": "It takes ___ hour.",
      "choices": [
        "a",
        "an"
      ],
      "answer": "an",
      "explanation": "В hour буква h не произносится, поэтому an."
    },
    "next": "definiteArticle",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/a-an-and-the",
    "status": "published",
    "review": "rule-checked"
  },
  {
    "id": "timeprep",
    "title": "Предлоги времени",
    "section": "Основы",
    "order": 40,
    "card": {
      "question": "Как указать день или время?",
      "example": "on Monday · at nine"
    },
    "intro": "Русское «в» перед временем переводится по-разному. Для точного часа нужен at, для дня или даты — on, для месяца, года или сезона — in. Сравните, как меняется одна и та же фраза.",
    "examples": [
      {
        "label": "Время",
        "line": "The class starts <em>at</em> nine.",
        "translation": "Занятие начинается в девять.",
        "explanation": "Для точного времени используем at."
      },
      {
        "label": "День",
        "line": "The class starts <em>on</em> Monday.",
        "translation": "Занятие начинается в понедельник.",
        "explanation": "Перед названием дня недели ставим on."
      },
      {
        "label": "Месяц",
        "line": "The class starts <em>in</em> May.",
        "translation": "Занятие начинается в мае.",
        "explanation": "Перед названием месяца ставим in."
      }
    ],
    "quiz": {
      "prompt": "We meet ___ Friday.",
      "choices": [
        "in",
        "at",
        "on"
      ],
      "answer": "on",
      "explanation": "Friday — день недели, поэтому on Friday."
    },
    "next": "articles",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/at-on-and-in-time",
    "status": "published",
    "review": "rule-checked",
    "note": [
      "Почему in the morning, но on Friday morning?",
      "Часть дня сама по себе обычно требует in. Если указываем ещё и день недели, используем on. Перед next Friday, last week и every morning предлог не ставим.",
      "We meet on Friday morning. We meet again next Friday.",
      "Мы встречаемся в пятницу утром. Следующая встреча — в следующую пятницу."
    ],
    "reading": true
  },
  {
    "id": "ability",
    "title": "Модальный глагол can",
    "section": "Основы",
    "order": 50,
    "card": {
      "question": "Как сказать, что я умею делать?",
      "example": "I can swim."
    },
    "intro": "Can показывает умение или возможность. Для всех лиц форма одна. После can ставьте начальную форму глагола без to. Сравните утверждение, вопрос и отрицание.",
    "examples": [
      {
        "label": "Утверждение",
        "line": "She <i>can</i> <em>swim</em>.",
        "translation": "Она умеет плавать.",
        "explanation": "После can используем глагол без to. Даже с she у swim нет окончания -s."
      },
      {
        "label": "Вопрос",
        "line": "<i>Can</i> she <em>swim</em>?",
        "translation": "Она умеет плавать?",
        "explanation": "Переносим can перед подлежащим. Does здесь не нужен."
      },
      {
        "label": "Отрицание",
        "line": "She <i>can</i><strong>not</strong> <em>swim</em>.",
        "translation": "Она не умеет плавать.",
        "explanation": "В полной форме cannot пишется слитно. Сокращённая форма — can’t."
      }
    ],
    "quiz": {
      "prompt": "Can he ___ a bike?",
      "choices": [
        "rides",
        "ride",
        "to ride"
      ],
      "answer": "ride",
      "explanation": "После can ставим начальную форму ride без to."
    },
    "next": "order",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/can",
    "status": "published",
    "review": "rule-checked",
    "note": [
      "Как понять, это вопрос об умении или просьба?",
      "Вопрос Can you swim? обычно касается умения. Когда собеседник стоит рядом с окном, вопрос о том, может ли он его закрыть, скорее всего означает просьбу.",
      "Can you close the window, please?",
      "Закрой, пожалуйста, окно."
    ]
  },
  {
    "id": "lookverbs",
    "title": "Сочетания с look",
    "section": "Глаголы и предлоги",
    "order": 50,
    "intro": "Замените слово после look и сравните значения.",
    "examples": [
      {
        "label": "at",
        "line": "I <em>look at</em> the dog.",
        "translation": "Я смотрю на собаку.",
        "explanation": "Look at означает направить взгляд на кого-то или что-то."
      },
      {
        "label": "for",
        "line": "I <em>look for</em> the dog.",
        "translation": "Я ищу собаку.",
        "explanation": "Look for означает пытаться найти."
      },
      {
        "label": "after",
        "line": "I <em>look after</em> the dog.",
        "translation": "Я присматриваю за собакой.",
        "explanation": "Look after означает заботиться или присматривать."
      }
    ],
    "quiz": {
      "prompt": "Я ищу ключи. I’m looking ___ my keys.",
      "choices": [
        "after",
        "at",
        "for"
      ],
      "answer": "for",
      "explanation": "Поиск передаёт сочетание look for."
    },
    "next": "phrase",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/look",
    "status": "draft",
    "review": "pending"
  },
  {
    "id": "there",
    "title": "There is и there are",
    "section": "Предложение",
    "order": 70,
    "card": {
      "question": "Как сказать, что где-то что-то есть?",
      "example": "There are two books."
    },
    "intro": "There is и there are вводят новый предмет в разговор. В русском переводе обычно сначала называют место. В английской фразе начните с there, затем выберите is или are по числу предметов.",
    "examples": [
      {
        "label": "Одна книга",
        "line": "There <i>is</i> a book on the desk.",
        "translation": "На столе лежит книга.",
        "explanation": "Один предмет — is. Перед book нужен артикль a."
      },
      {
        "label": "Две книги",
        "line": "There <i>are</i> two books on the desk.",
        "translation": "На столе лежат две книги.",
        "explanation": "Несколько предметов — are. У books появляется окончание -s."
      },
      {
        "label": "Вода",
        "line": "There <i>is</i> some water on the desk.",
        "translation": "На столе есть вода.",
        "explanation": "Здесь water обозначает вещество. С неисчисляемым существительным используем is."
      }
    ],
    "quiz": {
      "prompt": "There ___ three cups on the table.",
      "choices": [
        "is",
        "are"
      ],
      "answer": "are",
      "explanation": "Three cups — множественное число. Нужна форма are."
    },
    "next": "be",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/there-is-there-s-and-there-are",
    "status": "published",
    "review": "rule-checked",
    "note": [
      "Что меняется, если книгу уже назвали?",
      "В первой фразе мы сообщаем, что книга есть. Во второй собеседник уже знает о книге, и мы уточняем, где она.",
      "There’s a book on the desk. The book is next to the lamp.",
      "На столе лежит книга. Она рядом с лампой."
    ]
  },
  {
    "id": "collocations",
    "title": "Make или do",
    "section": "Сочетаемость",
    "order": 80,
    "intro": "Выберите дополнение и сравните сочетания.",
    "examples": [
      {
        "label": "homework",
        "line": "I <em>do</em> my homework.",
        "translation": "Я делаю домашнее задание.",
        "explanation": "Делать домашнее задание — do homework."
      },
      {
        "label": "breakfast",
        "line": "I <em>make</em> breakfast.",
        "translation": "Я готовлю завтрак.",
        "explanation": "Готовить завтрак — make breakfast."
      },
      {
        "label": "a mistake",
        "line": "I <em>make</em> a mistake.",
        "translation": "Я допускаю ошибку.",
        "explanation": "Совершать ошибку — make a mistake."
      }
    ],
    "quiz": {
      "prompt": "I ___ my homework after school.",
      "choices": [
        "make",
        "do"
      ],
      "answer": "do",
      "explanation": "С homework используем do."
    },
    "next": "phrase",
    "source": null,
    "status": "draft",
    "review": "pending"
  },
  {
    "id": "personal",
    "title": "Личные местоимения",
    "section": "Местоимения",
    "order": 90,
    "card": {
      "question": "Когда выбирать I, а когда me?",
      "example": "She sees him. He sees her."
    },
    "intro": "Сравните две роли. Сначала местоимение отвечает на вопрос «кто видит?», затем — «кого видит Сэм?».",
    "examples": [
      {
        "label": "I / me",
        "line": "<b>I</b> see Sam. Sam sees <b>me</b>.",
        "translation": "Я вижу Сэма. Сэм видит меня.",
        "explanation": "I обозначает того, кто видит. Me обозначает того, кого видят."
      },
      {
        "label": "you / you",
        "line": "<b>You</b> see Sam. Sam sees <b>you</b>.",
        "translation": "Ты видишь Сэма. Сэм видит тебя.",
        "explanation": "Форма you одинакова в обеих ролях. Она подходит и при обращении к нескольким людям."
      },
      {
        "label": "he / him",
        "line": "<b>He</b> sees Sam. Sam sees <b>him</b>.",
        "translation": "Он видит Сэма. Сэм видит его.",
        "explanation": "После he в Present Simple глагол принимает форму sees. После глагола в роли дополнения используем him."
      },
      {
        "label": "she / her",
        "line": "<b>She</b> sees Sam. Sam sees <b>her</b>.",
        "translation": "Она видит Сэма. Сэм видит её.",
        "explanation": "She — подлежащее. Her здесь отвечает на вопрос «кого?»."
      },
      {
        "label": "it / it",
        "line": "<b>It</b> sees Sam. Sam sees <b>it</b>.",
        "translation": "Котёнок видит Сэма. Сэм видит его.",
        "explanation": "Здесь it заменяет слово kitten (котёнок). В обеих ролях можно использовать it."
      },
      {
        "label": "we / us",
        "line": "<b>We</b> see Sam. Sam sees <b>us</b>.",
        "translation": "Мы видим Сэма. Сэм видит нас.",
        "explanation": "В роли подлежащего используем we. После see и после предлога, например with us, нужна форма us."
      },
      {
        "label": "they / them",
        "line": "<b>They</b> see Sam. Sam sees <b>them</b>.",
        "translation": "Они видят Сэма. Сэм видит их.",
        "explanation": "Здесь речь о нескольких людях. They обозначает группу, которая видит Сэма, а them — группу, которую видит Сэм."
      }
    ],
    "quiz": {
      "prompt": "Мия рядом. Sam can see ___.",
      "choices": [
        "she",
        "her",
        "hers"
      ],
      "answer": "her",
      "explanation": "Мия — та, кого видит Сэм. После see здесь нужна объектная форма her."
    },
    "next": "possessives",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/pronouns-personal-i-me-you-him-it-they-etc",
    "status": "published",
    "review": "rule-checked"
  },
  {
    "id": "possessives",
    "title": "Притяжательные формы",
    "section": "Местоимения",
    "order": 100,
    "card": {
      "question": "Когда ставить my, а когда mine?",
      "example": "my book · mine"
    },
    "intro": "Перед существительным нужна форма вроде my. Если из контекста понятно, о каком предмете речь, всю группу my book можно заменить словом mine.",
    "examples": [
      {
        "label": "I",
        "line": "This is <b>my</b> book. This book is <b>mine</b>.",
        "translation": "Это моя книга. Эта книга — моя.",
        "explanation": "My стоит перед book. Mine заменяет сочетание my book."
      },
      {
        "label": "you",
        "line": "This is <b>your</b> book. This book is <b>yours</b>.",
        "translation": "Это твоя книга. Эта книга — твоя.",
        "explanation": "В конце yours пишем s без апострофа."
      },
      {
        "label": "he",
        "line": "This is <b>his</b> book. This book is <b>his</b>.",
        "translation": "Это его книга. Эта книга — его.",
        "explanation": "Обе формы совпадают. Роль понятна по соседним словам."
      },
      {
        "label": "she",
        "line": "This is <b>her</b> book. This book is <b>hers</b>.",
        "translation": "Это её книга. Эта книга — её.",
        "explanation": "Her определяет слово book. Hers употребляется самостоятельно."
      },
      {
        "label": "we",
        "line": "This is <b>our</b> book. This book is <b>ours</b>.",
        "translation": "Это наша книга. Эта книга — наша.",
        "explanation": "Перед book используем our, самостоятельно — ours."
      },
      {
        "label": "they",
        "line": "This is <b>their</b> book. This book is <b>theirs</b>.",
        "translation": "Это их книга. Эта книга — их.",
        "explanation": "Their стоит перед существительным. Theirs заменяет всю группу."
      }
    ],
    "quiz": {
      "prompt": "Это наша комната. This room is ___.",
      "choices": [
        "we",
        "our",
        "ours"
      ],
      "answer": "ours",
      "explanation": "После пропуска нет существительного. Всю группу our room заменяет ours."
    },
    "next": "reflexive",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/pronouns-possessive-my-mine-your-yours-etc",
    "status": "published",
    "review": "rule-checked"
  },
  {
    "id": "reflexive",
    "title": "Возвратные и усилительные формы",
    "order": 110,
    "section": "Местоимения",
    "card": {
      "question": "Чем herself отличается от her?",
      "example": "She sees herself."
    },
    "intro": "В зеркале Мия может увидеть себя или стоящую рядом Анну. Сравните, когда нужна возвратная форма, а когда достаточно обычного местоимения.",
    "examples": [
      {
        "label": "herself",
        "line": "She sees <b>herself</b>.",
        "translation": "Она видит себя.",
        "explanation": "Мия видит собственное отражение. Действие направлено на того же человека."
      },
      {
        "label": "her",
        "line": "She sees <b>her</b>.",
        "translation": "Она видит её.",
        "explanation": "В этом примере she — Мия, а her — Анна. Это два разных человека."
      },
      {
        "label": "she herself",
        "line": "She <b>herself</b> sees Anna.",
        "translation": "Она сама видит Анну.",
        "explanation": "Herself подчёркивает, кто именно видит Анну. Если его убрать, предложение останется грамматически правильным."
      }
    ],
    "quiz": {
      "prompt": "Я вижу себя в зеркале. I see ___ in the mirror.",
      "choices": [
        "me",
        "myself",
        "mine"
      ],
      "answer": "myself",
      "explanation": "Когда I и дополнение обозначают одного человека, здесь нужна возвратная форма myself."
    },
    "next": "reciprocal",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/pronouns-reflexive-myself-themselves-etc",
    "status": "published",
    "review": "rule-checked",
    "note": [
      "«Себя» или «сама»?",
      "В Mia saw herself слово herself отвечает на вопрос «кого?». В Mia herself called us оно подчёркивает, кто позвонил. Если убрать усиление, останется законченное сообщение.",
      "Mia herself called us. → Mia called us.",
      "Мия сама нам позвонила. → Мия нам позвонила."
    ],
    "reading": true
  },
  {
    "id": "reciprocal",
    "title": "Взаимные местоимения",
    "order": 120,
    "section": "Местоимения",
    "card": {
      "question": "Друг друга или самих себя?",
      "example": "They draw each other."
    },
    "intro": "Each other и one another обозначают взаимное действие. В паре оно направлено от одного человека к другому и обратно. Если каждый действует по отношению к себе, меняется и местоимение.",
    "examples": [
      {
        "label": "each other",
        "line": "They draw <b>each other</b>.",
        "translation": "Они рисуют друг друга.",
        "explanation": "Анна рисует Лео, а Лео рисует Анну. Действие взаимно."
      },
      {
        "label": "one another",
        "line": "They draw <b>one another</b>.",
        "translation": "Они рисуют друг друга.",
        "explanation": "Здесь one another и each other взаимозаменяемы. Обе формы подходят и для двух людей, и для группы."
      },
      {
        "label": "themselves",
        "line": "They draw <b>themselves</b>.",
        "translation": "Они рисуют самих себя.",
        "explanation": "Теперь каждый создаёт автопортрет. Это возвратное значение."
      }
    ],
    "quiz": {
      "prompt": "Они помогают друг другу. They help ___.",
      "choices": [
        "themselves",
        "each other",
        "ourselves"
      ],
      "answer": "each other",
      "explanation": "Each other передаёт взаимность. Themselves означало бы «самим себе»."
    },
    "next": "demonstratives",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/each-other-one-another",
    "status": "published",
    "review": "rule-checked",
    "note": [
      "Обязательно ли различать двоих и группу?",
      "Нет. Обе формы подходят для двух и более участников. Each other встречается чаще. Важно, чтобы действие было взаимным.",
      "The three neighbours help each other.",
      "Три соседа помогают друг другу."
    ],
    "reading": true
  },
  {
    "id": "demonstratives",
    "title": "Указательные местоимения",
    "order": 130,
    "section": "Местоимения",
    "card": {
      "question": "Как выбрать this, that, these или those?",
      "example": "This is my book."
    },
    "intro": "Выбор зависит от расстояния и числа. На близкий предмет указываем this, на далёкий — that. Если предметов несколько, используем соответственно these и those.",
    "examples": [
      {
        "label": "Рядом · 1",
        "line": "<b>This</b> is my book.",
        "translation": "Это моя книга.",
        "explanation": "Одна книга рядом. This употребляется с is."
      },
      {
        "label": "Рядом · 2",
        "line": "<b>These</b> are my books.",
        "translation": "Это мои книги.",
        "explanation": "Книг несколько. Меняются сразу три формы — these, are и books."
      },
      {
        "label": "Далеко · 1",
        "line": "<b>That</b> is my book.",
        "translation": "Вон та книга моя.",
        "explanation": "Для одной книги в отдалении выбираем that и is."
      },
      {
        "label": "Далеко · 2",
        "line": "<b>Those</b> are my books.",
        "translation": "Вон те книги мои.",
        "explanation": "Для нескольких книг в отдалении выбираем those и are."
      }
    ],
    "quiz": {
      "prompt": "Вон те ключи мои. ___ are my keys over there.",
      "choices": [
        "This",
        "That",
        "These",
        "Those"
      ],
      "answer": "Those",
      "explanation": "Ключей несколько, а over there указывает на расстояние."
    },
    "next": "indefinite",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/this-that-these-those",
    "status": "published",
    "review": "rule-checked",
    "note": [
      "Можно ли обойтись без существительного?",
      "Если вы показываете на предмет и собеседник понимает, о чём речь, слово books можно опустить. Число по-прежнему видно по этим двум словам — these и are.",
      "These are mine. Those are yours.",
      "Эти мои. Те твои."
    ]
  },
  {
    "id": "indefinite",
    "title": "Неопределённые местоимения",
    "order": 140,
    "section": "Местоимения",
    "card": {
      "question": "Как сказать «кто-то», «кто-нибудь» или «никто»?",
      "example": "Someone is here."
    },
    "intro": "Someone, anyone, no one и everyone говорят о людях, не называя имён. Все четыре слова согласуются с глаголом в единственном числе, даже когда перевод начинается со слова «все».",
    "examples": [
      {
        "label": "someone",
        "line": "<b>Someone</b> is here.",
        "translation": "Здесь кто-то есть.",
        "explanation": "Говорящий знает, что в комнате есть человек, но не называет его."
      },
      {
        "label": "anyone",
        "line": "Is <b>anyone</b> here?",
        "translation": "Здесь кто-нибудь есть?",
        "explanation": "В нейтральном вопросе о присутствии людей обычно подходит anyone."
      },
      {
        "label": "no one",
        "line": "<b>No one</b> is here.",
        "translation": "Здесь никого нет.",
        "explanation": "Отрицание уже выражено словами no one. Ещё одно not не требуется."
      },
      {
        "label": "everyone",
        "line": "<b>Everyone</b> is here.",
        "translation": "Все здесь.",
        "explanation": "Хотя речь идёт о нескольких людях, с everyone используется форма единственного числа is."
      }
    ],
    "quiz": {
      "prompt": "Все готовы. Everyone ___ ready.",
      "choices": [
        "am",
        "is",
        "are"
      ],
      "answer": "is",
      "explanation": "Everyone требует согласования в единственном числе."
    },
    "next": "personal",
    "source": "https://dictionary.cambridge.org/grammar/british-grammar/pronouns-indefinite-body-one-thing-where",
    "status": "published",
    "review": "rule-checked",
    "note": [
      "Где поставить прилагательное?",
      "После неопределённого местоимения признак ставим вслед за ним. Сравните a new colleague и someone new. Так же строится something interesting.",
      "I met someone new today.",
      "Сегодня я познакомился с новым человеком."
    ],
    "reading": true
  }
];
