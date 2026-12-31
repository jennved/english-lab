// В каждой паре сохраняем контекст, чтобы можно было сравнить смысл форм.
const usedToSource = cambridgeGrammar + "used-to";
const getSource = cambridgeGrammar + "get";
guideRecords.push(
  {
    id:"usedTo",title:"Used to, be used to и get used to",section:"Конструкции",order:10,
    card:{question:"«Раньше делала», «привыкла» или «привыкаю»?",example:"used to work · used to working"},
    intro:"Мия год работала из дома, а потом вернулась в офис. На вопрос «Как тебе работается дома?» в первую неделю и через полгода она ответила бы по-разному. А что она скажет, когда работа из дома останется в прошлом?",
    reading:true,headings:true,
    examples:[
      {label:"Первая неделя · привыкаю",line:"I’m <i>getting used to</i> <em>working</em> from home.",
        translation:"Я привыкаю работать из дома.",explanation:"Раньше дорога до офиса помогала Мии настроиться на работу. Теперь между завтраком и первым звонком всего пять минут, и Мия ещё осваивается. В I’m getting used to слышно, что привыкание идёт прямо сейчас."},
      {label:"Через полгода · уже привычно",line:"I <i>am used to</i> <em>working</em> from home.",
        translation:"Я привыкла работать из дома.",explanation:"Новый распорядок стал для Мии обычным. По-русски мы говорим «привыкла», и это звучит как прошедшее время. По-английски Мия описывает своё состояние сейчас, поэтому выбирает am. Если убрать am и заменить working на work, смысл изменится."},
      {label:"После возвращения в офис · раньше",line:"I <i>used to</i> <em>work</em> from home.",
        translation:"Раньше я работала из дома.",explanation:"Теперь собеседник понимает, что прежде Мия работала из дома, а сейчас всё изменилось. О том, легко ли ей тогда было привыкнуть к такому режиму, эта фраза ничего не говорит."}
    ],
    note:["Когда писать work, а когда working?", "В значении «раньше» после used to идёт начальная форма глагола. В be used to и get used to слово to — предлог. После него ставят существительное, местоимение или форму на -ing.",
      "I’m used to the noise. I’m used to it.", "Я привыкла к шуму. Я к нему привыкла.", "https://www.perfect-english-grammar.com/used-to.html"],
    quiz:{prompt:"Раньше мы жили здесь. We used to ___ here.",choices:["living","live"],answer:"live",
      explanation:"Говорим о прежнем месте жительства. После used to без be или get нужна начальная форма live."},
    next:"pastHabits",source:usedToSource,status:"published",review:"rule-checked"
  },
  {
    id:"pastHabits",title:"Used to, would и Past Simple",section:"Конструкции",order:20,
    card:{question:"Как рассказать о детстве или о разовом событии?",example:"We used to live here. · We would go fishing."},
    intro:"Сначала определите, что именно вы вспоминаете. Для прежнего состояния, повторяющегося действия и отдельного события подходят разные формы.",
    reading:true,headings:true,
    examples:[
      {label:"Состояние или ситуация в прошлом",line:"We <i>used to</i> <em>live</em> by a lake.",translation:"Раньше мы жили у озера.",
        explanation:"Жизнь у озера была обычной ситуацией. Сейчас мы там не живём. Для такого описания обычно не используют would."},
      {label:"Повторяющееся действие",line:"Every Sunday, Dad <i>would</i> <em>take</em> us fishing.",translation:"Каждое воскресенье папа брал нас на рыбалку.",
        explanation:"Мы уже задали время рассказа. Теперь would передаёт повторение. Здесь также можно сказать Dad used to take us fishing."},
      {label:"Один конкретный случай",line:"One Sunday, I <em>caught</em> my first fish.",translation:"Однажды в воскресенье я поймал свою первую рыбу.",
        explanation:"Первую рыбу поймали один раз. Нужен Past Simple. Он подходит и для привычек, если повторение понятно из контекста."}
    ],
    note:["Куда исчезает d в вопросе?", "В письменных заданиях после did и didn’t выбирайте use to. Прошедшее время уже выражено вспомогательным глаголом.",
      "Did you use to swim there? — No, I didn’t.", "Ты раньше там плавал? — Нет.",usedToSource],
    quiz:{prompt:"We didn’t ___ to have a car.",choices:["use","used"],answer:"use",
      explanation:"Для нейтральной письменной формы выбираем didn’t use to have."},
    next:"gettingUsed",source:britishCouncil+"b1-b2-grammar/past-habits-used-to-would-past-simple",status:"published",review:"rule-checked"
  },
  {
    id:"gettingUsed",title:"Get used to и be used to",section:"Конструкции",order:30,
    card:{question:"Как показать процесс привыкания и результат?",example:"I’m getting used to it. · I’m used to it."},
    intro:"Get used to описывает переход к привычному состоянию. Be used to описывает само состояние. Сравните, что можно сказать про ранние подъёмы.",
    reading:true,headings:true,
    examples:[
      {label:"Пока трудно",line:"I’m <strong>not</strong> <i>used to</i> <em>getting up</em> early.",translation:"Мне непривычно рано вставать.",
        explanation:"Отрицаем состояние. Not стоит после am. Говорящий может вставать рано каждый день и всё ещё испытывать трудности."},
      {label:"Постепенно становится легче",line:"I’m <i>getting used to</i> <em>getting up</em> early.",translation:"Я привыкаю рано вставать.",
        explanation:"Первое getting относится к процессу привыкания. Второе входит в get up — «вставать». После предлога to оно принимает форму getting up."},
      {label:"Привыкание заняло месяц",line:"I <i>got used to</i> it in a month.",translation:"Я привыкла к этому за месяц.",
        explanation:"Got указывает на завершившийся переход. It заменяет уже знакомое getting up early."}
    ],
    note:["Как поддержать человека?", "Привыкание можно отнести в будущее. После will ставьте get в начальной форме. В конце достаточно it, если понятно, о чём речь.",
      "You’ll get used to it.", "Ты к этому привыкнешь."],
    quiz:{prompt:"Are you used to ___ on the left?",choices:["drive","driving"],answer:"driving",
      explanation:"Вопрос о том, привычно ли водить по левой стороне. После be used to нужно driving."},
    next:"getMeaning",source:usedToSource,status:"published",review:"rule-checked"
  },
  {
    id:"getMeaning",title:"Значения get",section:"Конструкции",order:40,
    card:{question:"Получить, стать или добраться?",example:"get a message · get cold · get to work"},
    intro:"Посмотрите, что следует за get. Предмет часто подсказывает значение «получить», признак — «стать», а место назначения — «добраться». Точный перевод зависит от ситуации.",
    reading:true,headings:true,
    examples:[
      {label:"Get + предмет",line:"I <i>got</i> <em>a message</em> from Leo.",translation:"Мне пришло сообщение от Лео.",
        explanation:"В этой фразе got означает «получил». В просьбе Can you get me some water? тот же глагол можно перевести как «принести»."},
      {label:"Get + прилагательное",line:"The soup is <i>getting</i> <em>cold</em>.",translation:"Суп остывает.",
        explanation:"The soup is cold описывает уже холодный суп. Getting cold показывает, как меняется его температура."},
      {label:"Get to + место",line:"We <i>got to</i> <em>the station</em> at six.",translation:"Мы добрались до станции в шесть.",
        explanation:"Указан момент прибытия. We left at six означало бы, что в шесть мы отправились в путь."}
    ],
    note:["Почему get home без to?", "Home в значении «домой» само указывает направление. Так же ведут себя here и there. Перед названием места, например the airport, обычно ставим to.",
      "When did you get home?", "Когда ты добрался домой?",cambridgeGrammar+"get-or-go"],
    quiz:{prompt:"Становится темно. It’s getting ___.",choices:["darkly","dark"],answer:"dark",
      explanation:"Для изменения состояния после get нужно прилагательное dark."},
    next:"getPassive",source:getSource,status:"published",review:"rule-checked"
  },
  {
    id:"getPassive",title:"Get + V3 и пассивный залог",section:"Конструкции",order:50,
    card:{question:"Как сказать «мой рейс задержали»?",example:"was delayed · got delayed"},
    intro:"Если действие произошло с предметом или человеком, в разговорной речи вместо be иногда используют get. V3 — третья форма глагола, например delayed, chosen или broken.",
    reading:true,headings:true,
    examples:[
      {label:"Нейтральное сообщение",line:"Our flight <i>was</i> <em>delayed</em>.",translation:"Наш рейс задержали.",
        explanation:"Was delayed подойдёт для объявления или письма. Пассажиру важен факт задержки."},
      {label:"Рассказ о том, что случилось",line:"Our flight <i>got</i> <em>delayed</em>.",translation:"У нас задержали рейс.",
        explanation:"Got delayed звучит разговорнее. Такой вариант часто описывает неожиданное или неприятное событие."},
      {label:"Хорошие новости тоже возможны",line:"Mia <i>got</i> <em>promoted</em>.",translation:"Мию повысили.",
        explanation:"Повышение — приятное событие. Конструкция сама по себе не говорит, хорошо это или плохо."}
    ],
    note:["Как построить вопрос?", "С got в Past Simple используйте did и верните get в начальную форму. В варианте с was достаточно переставить was в начало.",
      "Did the flight get delayed? · Was the flight delayed?", "Рейс задержали?"],
    quiz:{prompt:"Two windows got ___ in the storm.",choices:["broke","broken","break"],answer:"broken",
      explanation:"Окна подверглись действию. После got нужна третья форма break → broke → broken."},
    next:"getDone",source:cambridgeGrammar+"get-passive",status:"published",review:"rule-checked"
  },
  {
    id:"getDone",title:"Have и get something done",section:"Конструкции",order:60,
    card:{question:"Починить самому или отдать в ремонт?",example:"I fixed it. · I got it fixed."},
    intro:"Когда вы договариваетесь, чтобы кто-то сделал работу для вас, используйте have или get + предмет + V3. Сравните три способа рассказать о ремонте телефона.",
    reading:true,headings:true,
    examples:[
      {label:"Сделала сама",line:"I <em>repaired</em> my phone.",translation:"Я сама починила телефон.",
        explanation:"Подлежащее I называет того, кто выполнил ремонт."},
      {label:"Организовала ремонт",line:"I <i>had</i> my phone <em>repaired</em>.",translation:"Мне починили телефон в мастерской.",
        explanation:"Я заказала ремонт. Между had и repaired стоит предмет, с которым работал мастер."},
      {label:"Разговорный вариант",line:"I <i>got</i> my phone <em>repaired</em>.",translation:"Я отдала телефон в ремонт, и его починили.",
        explanation:"Здесь got заменяет had. Если назвать исполнителя, конструкция изменится — I got Leo to repair my phone означает «Я уговорила Лео починить телефон»."}
    ],
    note:["Почему это не Past Perfect?", "Посмотрите на порядок слов. В had repaired формы глагола идут подряд. В had my phone repaired между ними стоит предмет. В другом контексте have + предмет + V3 может описывать и неприятность, например кражу.",
      "I had my phone stolen.", "У меня украли телефон.",getSource],
    quiz:{prompt:"Мастер заменил мне экран. I got my screen ___.",choices:["replace","replacing","replaced"],answer:"replaced",
      explanation:"После предмета my screen ставим третью форму replaced. Время уже показано словом got."},
    next:"wouldRather",source:cambridgeGrammar+"have-something-done",status:"published",review:"rule-checked"
  }
);
