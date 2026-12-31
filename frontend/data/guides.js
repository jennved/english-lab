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
    "intro": "Представьте, что вам пишут «Ты где?». По-русски достаточно двух слов — «Я дома». В английском ответе I’m at home легко пропустить на слух короткое ’m. Это и есть глагол am.",
    "examples": [
      {
        "label": "I",
        "line": "I <i>am</i> at home.",
        "translation": "Я дома.",
        "explanation": "Только с I нужна форма am. В разговоре I am обычно сокращают до I’m."
      },
      {
        "label": "She",
        "line": "She <i>is</i> at home.",
        "translation": "Она дома.",
        "explanation": "С he, she и it нужна форма is. Имя одного человека ведёт себя так же. Mia is at home можно сократить до Mia’s at home."
      },
      {
        "label": "They",
        "line": "They <i>are</i> at home.",
        "translation": "Они дома.",
        "explanation": "С we, they и you нужна форма are. Даже если обращаетесь к одному человеку, говорите You’re at home."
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
      "Из She is at home легко получить вопрос. Переставьте is перед she и сохраните остальную часть фразы. В ответе можно опустить at home, ведь место уже понятно. В коротком «да» оставьте is полностью. В «нет» к нему добавляется not, и эти слова можно сократить до isn’t.",
      "Is Mia at home? — Yes, she is. / No, she isn’t.",
      "Мия дома? — Да. / Нет."
    ],
    "rule": {
      "title": "Зачем нужен be, если никто ничего не делает?",
      "text": "В предложении I am at home глагол am связывает человека с местом. Так же можно назвать профессию (I am a doctor — «Я врач») или описать состояние (I am tired — «Я устала»). Во всех трёх случаях форму be выбираем по тому, о ком говорим. Посмотрим, что произойдёт, если дома окажется кто-то другой."
    }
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
    "intro": "Вы просите у подруги ручку. Подойдёт любая, лишь бы писала. По-английски это Can I borrow a pen? Подруга ещё не знает, какую именно ручку вы возьмёте.",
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
        "explanation": "В hour буква h не произносится. Слово начинается так же, как our, поэтому вслух артикль и слово легко произнести вместе — an hour."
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
    "review": "rule-checked",
    "rule": {
      "title": "Как услышать нужный артикль",
      "text": "A и an — две формы одного артикля. Здесь он нужен, потому что речь об одном предмете, который можно посчитать, и конкретный предмет ещё не выбран. Произнесите следующее слово вслух. Если первым слышен согласный звук, ставьте a, если гласный — an. Особенно полезно сравнить hour и university, где первая буква может сбить с толку."
    }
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
    "intro": "Вы записываетесь на курс и хотите уточнить, когда он начнётся. Секретарь может назвать месяц, день или точное время. Во всех трёх ответах по-русски прозвучит «в», а в английском предлог будет зависеть от того, насколько точно указано время.",
    "examples": [
      {
        "label": "In — в каком месяце?",
        "line": "The class starts <em>in</em> May.",
        "translation": "Занятие начинается в мае.",
        "explanation": "Пока известен только месяц. Занятие состоится в какой-то момент внутри этого периода. Так же говорят о годах и временах года — in 2027, in spring."
      },
      {
        "label": "On — в какой день?",
        "line": "The class starts <em>on</em> Monday.",
        "translation": "Занятие начинается в понедельник.",
        "explanation": "Теперь в календаре можно отметить конкретный день. On подойдёт и для полной даты, например on 12 May. Если занятия проходят каждый понедельник, можно сказать on Mondays."
      },
      {
        "label": "At — во сколько?",
        "line": "The class starts <em>at</em> nine.",
        "translation": "Занятие начинается в девять.",
        "explanation": "Для времени на часах используйте at. Так же говорят at noon («в полдень») и at midnight («в полночь»). День и час можно объединить в одном ответе — on Monday at nine."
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
    "reading": true,
    "headings": true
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
    "intro": "У бассейна вам могут задать два похожих вопроса. Can you swim? — «Ты умеешь плавать?» А Can I swim here? — «Здесь можно плавать?» В первом случае речь об умении, во втором — о разрешении.",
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
    ],
    "rule": {
      "title": "Почему в She can swim нет окончания -s?",
      "text": "Обычно в Present Simple мы говорим She swims. Когда хотим сказать, что она умеет плавать, перед swim появляется модальный глагол can. У него одна форма для всех лиц, а следующий глагол остаётся в начальной форме без to. Сам can помогает и задать вопрос, и выразить отрицание."
    }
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
    "intro": "«Что лежит на столе?» и «Где моя книга?» могут относиться к одной и той же книге. Но в первом случае вы только собираетесь о ней рассказать, а во втором собеседник уже знает, о какой книге речь.",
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
      "А если спрашивают именно о книге?",
      "На вопрос Where’s my book? естественно ответить It’s on the desk. Собеседник уже назвал книгу, поэтому можно заменить её словом it и сразу сказать, где она. А вот как обе конструкции работают в одном разговоре.",
      "There’s a book on the desk. Is it yours?",
      "На столе лежит книга. Она твоя?"
    ],
    "rule": {
      "title": "С чего начать ответ",
      "text": "Если первым делом хочется сказать «там есть…», начните с there is или there are. Само место удобно назвать в конце. В предложении There is a book on the desk слово there помогает ввести книгу в разговор, а где она лежит, сообщает on the desk. Отдельно переводить there словом «там» здесь не нужно."
    }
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
    "intro": "Вы заметили Сэма в толпе и помахали ему. Он тоже вас увидел. По-русски в первом предложении вы скажете «я», а во втором — «меня». В английском для этих двух ролей тоже есть разные формы.",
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
    "review": "rule-checked",
    "rule": {
      "title": "От чего зависит выбор между I и me?",
      "text": "В I see Sam действие выполняю я. Для подлежащего подходит I. В Sam sees me действие выполняет Сэм, а я отвечаю на вопрос «кого он видит?». Здесь нужна форма дополнения me. Ту же форму выбираем после предлога, например в with me — «со мной». Попробуйте заменить рассказчика и посмотрите, какие местоимения совпадают в обеих ролях."
    }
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
    "intro": "На столе лежат две одинаковые книги. На вопрос «Чья это книга?» можно ответить «Это моя книга» или просто «Моя». По-русски слово «моя» остаётся тем же. По-английски понадобятся my и mine.",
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
    "review": "rule-checked",
    "rule": {
      "title": "Нужно ли повторять название предмета?",
      "text": "Когда вы называете предмет, ставьте my перед ним. Можно даже добавить описание — my old book («моя старая книга»). Если собеседнику уже ясно, что речь о книге, достаточно одного Mine. Оно заменяет сразу всю группу my book, поэтому повторять book после mine не нужно."
    },
    "note": [
      "Почему hers и yours пишутся без апострофа?",
      "Мы ставим апостроф в Mia’s book, чтобы показать связь книги с именем Mia. В словах hers, yours, ours и theirs значение принадлежности уже заложено в самой форме.",
      "This copy is hers. Where’s yours?",
      "Этот экземпляр её. А где твой?"
    ]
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
