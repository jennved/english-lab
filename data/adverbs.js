guideRecords.push(
  {
    id:"adverbForm",title:"Прилагательное или наречие",section:"Наречия",order:10,
    card:{question:"Как отличить «осторожный» от «осторожно»?",example:"a careful driver · drives carefully"},
    intro:"Найдите слово, которое вы описываете. Для признака человека или предмета обычно нужно прилагательное. Чтобы показать, как выполняется действие, используйте наречие.",
    reading:true,headings:true,
    examples:[
      {label:"Какой водитель?",line:"Mia is a <em>careful</em> driver.",translation:"Мия — осторожный водитель.",
        explanation:"Careful описывает существительное driver. Эти два слова вместе отвечают на вопрос «какой она водитель?»"},
      {label:"Как она водит?",line:"Mia drives <em>carefully</em>.",translation:"Мия водит осторожно.",
        explanation:"Carefully относится к drives. Многие наречия образуются добавлением -ly к прилагательному."},
      {label:"Когда форма не меняется",line:"It’s a <em>fast</em> train. It moves <em>fast</em>.",translation:"Это скорый поезд. Он быстро едет.",
        explanation:"Fast описывает и предмет, и действие. Форма fastly здесь не употребляется."}
    ],
    note:["Good или well?", "Когда оцениваем результат действия, обычно используем well. В выражении a good cook оцениваем человека, а в cooks well — то, как он готовит.",
      "Leo is a good cook. He cooks well.", "Лео — хороший повар. Он хорошо готовит.", "https://www.perfect-english-grammar.com/adjectives-and-adverbs.html"],
    quiz:{prompt:"Please speak ___. The baby is asleep.",choices:["quiet","quietly"],answer:"quietly",explanation:"Уточняем, как говорить. К действию speak относится наречие quietly."},
    next:"adverbPosition",source:cambridgeGrammar+"adverbs-forms",status:"published",review:"rule-checked"
  },
  {
    id:"adverbPosition",title:"Как, где и когда",section:"Наречия",order:20,
    card:{question:"Куда поставить подробности действия?",example:"read the note carefully"},
    intro:"Сначала соберите основу предложения. Если нужно добавить сразу несколько подробностей, удобный нейтральный порядок в конце фразы — как, где, когда.",
    reading:true,headings:true,
    examples:[
      {label:"Действие и его объект",line:"Leo read <em>the note</em>.",translation:"Лео прочитал записку.",
        explanation:"Глагол read и его дополнение the note обычно стоят рядом."},
      {label:"Добавляем способ действия",line:"Leo read the note <em>carefully</em>.",translation:"Лео внимательно прочитал записку.",
        explanation:"Наречие carefully ставим после дополнения. Можно также поставить его перед глаголом — Leo carefully read the note."},
      {label:"Добавляем место и время",line:"Leo read the note <em>carefully</em> <i>at home</i> <b>last night</b>.",translation:"Вчера вечером дома Лео внимательно прочитал записку.",
        explanation:"At home отвечает на вопрос «где?», last night — «когда?». Целая группа слов может выполнять ту же работу, что и одно наречие."}
    ],
    note:["Можно ли начать со времени?", "Да. Если вы хотите сразу задать время рассказа, вынесите обстоятельство времени в начало.",
      "Last night, Leo read the note at home.", "Вчера вечером Лео прочитал записку дома."],
    quiz:{prompt:"She opened ___.",choices:["carefully the door","the door carefully"],answer:"the door carefully",explanation:"В этом нейтральном варианте the door стоит сразу после opened."},
    next:"frequency",source:cambridgeGrammar+"adverbs-and-adverb-phrases-position",status:"published",review:"rule-checked"
  },
  {
    id:"frequency", title:"Как часто · always, often, never",section:"Наречия",order:30,
    card:{question:"Где поставить usually и почему?",example:"I usually walk. · I’m usually early."},
    intro:"Наречия частоты показывают, как часто что-то происходит. Для коротких слов usually, often и never удобнее сначала найти глагол.",
    reading:true,headings:true,
    examples:[
      {label:"Перед обычным глаголом",line:"I <em>usually</em> <i>walk</i> to work.",translation:"Обычно я хожу на работу пешком.",
        explanation:"В предложении один смысловой глагол walk. Ставим usually между I и walk."},
      {label:"После am, is или are",line:"I <i>am</i> <em>usually</em> early.",translation:"Обычно я прихожу заранее.",
        explanation:"Когда be служит связкой, наречие обычно следует за ним. В сокращённой форме получится I’m usually early."},
      {label:"После первого вспомогательного глагола",line:"I <i>have</i> <em>never</em> missed the bus.",translation:"Я ни разу не опоздал на автобус.",
        explanation:"В группе have missed наречие ставим между have и missed. Never уже выражает отрицание, поэтому not не требуется."}
    ],
    note:["А если частота выражена целой фразой?", "Twice a week и every morning обычно ставят в конце. Их также можно поставить в начало, если важен распорядок.",
      "I work from home twice a week.", "Я работаю из дома два раза в неделю.", "https://www.perfect-english-grammar.com/adverbs-of-frequency.html"],
    quiz:{prompt:"Mia ___ on time.",choices:["is always","always does","does always"],answer:"is always",explanation:"Здесь нужна связка is. Наречие always ставим после неё."},
    next:"adverbPairs",source:britishCouncil+"english-grammar-reference/how-often",status:"published",review:"rule-checked"
  },
  {
    id:"adverbPairs",title:"Hard и hardly, late и lately",section:"Наречия",order:40,
    card:{question:"Что меняет окончание -ly?",example:"work hard · hardly work"},
    intro:"Hard и late сами по себе могут описывать действие. С добавлением -ly у каждого появляется другое значение. Сравните пары целиком.",
    reading:true,headings:true,
    examples:[
      pairedExample("Усердно или почти никак",
        ["I work <em>hard</em>.", "Я много и усердно работаю.", "Hard после work описывает усилие."],
        ["I <em>hardly</em> work.", "Я почти не работаю.", "Hardly обычно стоит перед смысловым глаголом и означает «почти не»."]),
      pairedExample("Поздно или в последнее время",
        ["I got home <em>late</em>.", "Я поздно вернулся домой.", "Late указывает, что я вернулся позже обычного."],
        ["I’ve been very busy <em>lately</em>.", "В последнее время я очень занят.", "Lately относится к недавнему периоду, который связан с настоящим."])
    ],
    note:["Что значит hardly ever?", "Вместе эти слова означают «почти никогда». В английской фразе дополнительное отрицание не требуется.",
      "We hardly ever argue.", "Мы почти никогда не спорим.",cambridgeGrammar+"late-or-lately"],
    quiz:{prompt:"Связь плохая. I can ___ hear you.",choices:["hard","hardly"],answer:"hardly",explanation:"Собеседника почти не слышно. После can выбираем hardly."},
    next:"tooEnough",source:cambridgeGrammar+"hardly",status:"published",review:"rule-checked"
  },
  {
    id:"tooEnough",title:"Too и enough",section:"Наречия",order:50,
    card:{question:"Слишком много или уже достаточно?",example:"too hot · cool enough"},
    intro:"Too указывает на превышение нужной меры. Enough говорит, что нужная мера достигнута. Представьте, что вы ждёте, пока остынет чай.",
    reading:true,headings:true,
    examples:[
      {label:"Слишком горячий",line:"The tea is <i>too</i> <em>hot</em> to drink.",translation:"Чай слишком горячий, чтобы его пить.",
        explanation:"Ставим too перед прилагательным. Very hot означает «очень горячий», а too hot указывает, что температура мешает пить."},
      {label:"Уже можно пить",line:"The tea is <em>cool</em> <i>enough</i> to drink.",translation:"Чай достаточно остыл, его можно пить.",
        explanation:"Когда оцениваем признак, enough идёт после прилагательного. Так же строится slowly enough — «достаточно медленно»."},
      {label:"Хватит ли на всех?",line:"We have <i>enough</i> <em>tea</em> for everyone.",translation:"Чая хватит на всех.",
        explanation:"Теперь речь о количестве чая. Перед существительным ставим enough."}
    ],
    note:["Как сказать «недостаточно»?", "Добавьте отрицание к глаголу. Позиция enough сохранится — после прилагательного или перед существительным.",
      "It isn’t warm enough. We don’t have enough time.", "Недостаточно тепло. У нас не хватает времени.",cambridgeGrammar+"too"],
    quiz:{prompt:"The bag is ___ for my laptop.",choices:["enough big","big enough"],answer:"big enough",explanation:"Big — прилагательное. Enough ставим после него."},
    next:"adverbCompare",source:cambridgeGrammar+"enough",status:"published",review:"rule-checked"
  },
  {
    id:"adverbCompare",title:"Сравнение наречий",section:"Наречия",order:60,
    card:{question:"Как сказать «быстрее» или «более внимательно»?",example:"faster · more carefully · better"},
    intro:"Сравнивать можно и действия. Посмотрите, как меняется наречие, если кто-то стал выполнять действие быстрее, аккуратнее или лучше.",
    reading:true,headings:true,
    examples:[
      {label:"Короткая форма",line:"Leo runs <em>faster</em> than I do.",translation:"Лео бегает быстрее меня.",
        explanation:"Fast превращается в faster. В конце do заменяет повторный глагол run."},
      {label:"Наречие на -ly",line:"I read the instructions <em>more carefully</em> this time.",translation:"На этот раз я прочитал инструкцию внимательнее.",
        explanation:"Для carefully добавляем more. Сравнение с прошлым разом понятно и без than."},
      {label:"Особая форма",line:"She sings <em>better</em> now.",translation:"Теперь она поёт лучше.",
        explanation:"Well меняется на better. Ещё одна особая пара — badly и worse."}
    ],
    note:["Как выделить лучший результат?", "Если сравниваем всю группу, у fast появляется окончание -est. После глагола здесь можно обойтись без the.",
      "Who ran fastest?", "Кто пробежал быстрее всех?"],
    quiz:{prompt:"Could you speak ___, please?",choices:["more slowly","more slower"],answer:"more slowly",explanation:"Для slowly используем more. Два показателя сравнения в more slower лишние."},
    next:"adjCompare",source:cambridgeGrammar+"comparison-adverbs-worse-more-easily",status:"published",review:"rule-checked"
  }
);
