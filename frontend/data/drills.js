// Для самостоятельной практики используются другие фразы, чем в методичках.
const drills = {
  nounPractice: {
    title: "Практика с существительными", section: "Существительные",
    tasks: [
      {lesson:"nounNumber", prompt:"There are two ___ near the station.", choices:["cafés", "café", "café’s"], answer:"cafés",
        explanation:"После two ставим существительное во множественном числе. Здесь достаточно добавить -s."},
      {lesson:"nounNumber", prompt:"Three ___ are playing outside.", choices:["childs", "child", "children"], answer:"children",
        explanation:"У child особая форма множественного числа — children."},
      {lesson:"countability", prompt:"Could I have two ___ of water?", choices:["glass", "glasses"], answer:"glasses",
        explanation:"Считаем стаканы. К glass добавляем -es, а слово water остаётся в единственном числе."},
      {lesson:"countability", prompt:"She gave me a useful ___ of advice.", choices:["piece", "pieces"], answer:"piece",
        explanation:"Advice не считаем поштучно. Здесь имеется в виду один совет, поэтому a useful piece of advice."},
      {lesson:"nounOwner", context:"У двух сестёр один велосипед.", prompt:"This is my ___ bike.", choices:["sister’s", "sisters’"], answer:"sisters’",
        explanation:"Сестёр две. У формы sisters уже есть -s, апостроф ставим после неё."},
      {lesson:"nounOwner", context:"Игрушки принадлежат детям.", prompt:"These are the ___ toys.", choices:["childrens’", "children’s", "child’s"], answer:"children’s",
        explanation:"Множественное число children не оканчивается на -s. Для принадлежности добавляем ’s."}
    ]
  },
  articlePractice: {
    title: "Практика с артиклями и количеством", section: "Артикли и количество",
    tasks: [
      {lesson:"articles", prompt:"We saw ___ old bridge.", choices:["a","an"], answer:"an",
        explanation:"Первый звук в old гласный. Именно это слово стоит сразу после артикля."},
      {lesson:"articles", prompt:"Sam wears ___ uniform at school.", choices:["an","a"], answer:"a",
        explanation:"Uniform начинается с согласного звука /j/, как первое слово в you and me."},
      {lesson:"definiteArticle", prompt:"We rented a boat. ___ boat was blue.", choices:["A","The"], answer:"The",
        explanation:"Речь идёт именно о той лодке, которую мы взяли напрокат."},
      {lesson:"zeroArticle", context:"Речь о музыке вообще.", prompt:"My sister loves ___ music.", choices:["a","the","Без артикля"], answer:"Без артикля",
        explanation:"Music — неисчисляемое слово. Не выделяем конкретную музыку, поэтому артикль пропускаем."},
      {lesson:"quantity", prompt:"How ___ bags do you have?", choices:["many","much"], answer:"many",
        explanation:"Вопрос о числе сумок. Перед исчисляемым bags выбираем many."},
      {lesson:"someAny", prompt:"We don’t have ___ tickets left at all.", choices:["some","any"], answer:"any",
        explanation:"В этом отрицании don’t have any tickets означает, что билетов совсем не осталось."}
    ]
  }
};

drills.constructionPractice = {
  title:"Практика с used to и get", section:"Конструкции",
  tasks:[
    {lesson:"usedTo",context:"Раньше я жила одна, теперь живу с сестрой.",prompt:"I ___ live alone.",choices:["am used to","used to","get used to"],answer:"used to",
      explanation:"Старая ситуация изменилась. Перед начальной формой live выбираем used to."},
    {lesson:"gettingUsed",context:"Ночные смены стали привычным делом.",prompt:"I’m used to ___ at night.",choices:["working","work","worked"],answer:"working",
      explanation:"Be used to показывает состояние. После предлога to ставим форму working."},
    {lesson:"gettingUsed",context:"Я всё ещё привыкаю к новому расписанию.",prompt:"I’m still ___ used to my new schedule.",choices:["get","got","getting"],answer:"getting",
      explanation:"Изменения продолжаются прямо сейчас. Поэтому используем am getting used to."},
    {lesson:"pastHabits",prompt:"Did your town ___ to have a cinema?",choices:["used","use"],answer:"use",
      explanation:"В вопросе о прошлом уже стоит did. В письменной речи выбираем use to."},
    {lesson:"getMeaning",context:"Когда вы добрались до отеля?",prompt:"When did you get ___ the hotel?",choices:["to","at","in"],answer:"to",
      explanation:"С названием пункта назначения нужно get to the hotel."},
    {lesson:"getPassive",context:"Посылка потерялась в пути.",prompt:"The parcel got ___ on the way.",choices:["lose","losing","lost"],answer:"lost",
      explanation:"С посылкой что-то произошло. Здесь нужна форма lost."},
    {lesson:"getDone",context:"Я отдала велосипед в мастерскую.",prompt:"I had my bike ___ yesterday.",choices:["fix","fixed","to fix"],answer:"fixed",
      explanation:"Велосипед починил мастер. После had и предмета my bike нужна форма fixed."}
  ]
};
drills.adjectivePractice = {
  title:"Практика с прилагательными",section:"Прилагательные",
  tasks:[
    {lesson:"adjectivePlace",context:"Речь о том, как выглядит комната.",prompt:"The room looks ___.",choices:["brightly","bright"],answer:"bright",
      explanation:"Looks связывает подлежащее с его признаком. Bright описывает комнату."},
    {lesson:"adjectiveOrder",prompt:"We saw a ___ house.",choices:["lovely blue","blue lovely"],answer:"lovely blue",
      explanation:"В нейтральной фразе оценка lovely идёт перед цветом blue."},
    {lesson:"edIng",context:"Новость вызвала у нас волнение.",prompt:"We were ___ about the news.",choices:["exciting","excited"],answer:"excited",
      explanation:"Мы испытываем эмоцию, поэтому выбираем excited. Сама новость могла быть exciting."},
    {lesson:"adjCompare",prompt:"This bag is ___ than mine.",choices:["heavy","heavier","more heavier"],answer:"heavier",
      explanation:"В heavy меняем -y на -ier. Сравнение уже выражено окончанием."},
    {lesson:"equalCompare",prompt:"The second puzzle is just as ___ as the first.",choices:["hard","harder"],answer:"hard",
      explanation:"Обе задачи одинаково сложны. Между двумя as ставим hard."},
    {lesson:"adjPrep",prompt:"Are you interested ___ joining the club?",choices:["at","of","in"],answer:"in",
      explanation:"Сочетание interested in требует предлога in. Здесь после него стоит joining."}
  ]
};
drills.adverbPractice = {
  title:"Практика с наречиями",section:"Наречия",
  tasks:[
    {lesson:"adverbForm",prompt:"The children waited ___.",choices:["patiently","patient"],answer:"patiently",
      explanation:"Наречие patiently описывает, как дети ждали."},
    {lesson:"adverbPosition",prompt:"He packed ___ before the trip.",choices:["quickly his bag","his bag quickly"],answer:"his bag quickly",
      explanation:"В нейтральном порядке прямое дополнение his bag ставим после packed, затем добавляем quickly."},
    {lesson:"frequency",prompt:"We ___ walk to school.",choices:["usually","are usually"],answer:"usually",
      explanation:"Walk уже выполняет роль глагола. Перед ним ставим usually, без are."},
    {lesson:"adverbPairs",context:"Я почти не вижу дорогу.",prompt:"I can ___ see the road.",choices:["hard","hardly"],answer:"hardly",
      explanation:"Hardly означает «почти не». Оно стоит между can и see."},
    {lesson:"tooEnough",prompt:"Do we have ___ chairs for everyone?",choices:["enough","too"],answer:"enough",
      explanation:"Спрашиваем, хватит ли стульев. Enough ставим перед chairs."},
    {lesson:"adverbCompare",context:"Теперь он играет лучше, чем раньше.",prompt:"He plays ___ than before.",choices:["well","better","best"],answer:"better",
      explanation:"Сравнительная форма наречия well — better."}
  ]
};

drills.expressionPractice = {
  title:"Практика от would rather до wish",section:"Конструкции",
  tasks:[
    {lesson:"wouldRather",context:"Я бы предпочла забронировать билеты сегодня.",prompt:"I’d rather ___ the tickets today.",choices:["book","to book","booking"],answer:"book",
      explanation:"Выбор и действие принадлежат одному человеку. После rather достаточно начальной формы book."},
    {lesson:"hadBetter",context:"Дороги обледенели. Нам лучше не ехать на машине.",prompt:"We’d better ___ today.",choices:["don’t drive","not drive","not to drive"],answer:"not drive",
      explanation:"Отрицание ставим перед глаголом без to. Получается had better not drive."},
    {lesson:"supposedTo",context:"По вчерашней договорённости звонить должна была я.",prompt:"I ___ supposed to call yesterday.",choices:["am","were","was"],answer:"was",
      explanation:"Договорённость относится к прошлому. С I в этом случае используем was."},
    {lesson:"haveTo",context:"Секретный код запрещено передавать другим.",prompt:"You ___ share this code.",choices:["don’t have to","mustn’t"],answer:"mustn’t",
      explanation:"Делиться кодом запрещено. Don’t have to оставило бы вам выбор."},
    {lesson:"makeLet",context:"Нам разрешили пользоваться словарём.",prompt:"They allowed us ___ a dictionary.",choices:["use","using","to use"],answer:"to use",
      explanation:"После allowed us нужен инфинитив с to. При замене allowed на let получилось бы let us use."},
    {lesson:"soSuch",prompt:"The guide spoke ___ quickly that I missed the address.",choices:["so","such"],answer:"so",
      explanation:"Quickly описывает, как говорил гид. Перед наречием нужен усилитель so."},
    {lesson:"wishIfOnly",context:"Я не знаю её номера. Как жаль!",prompt:"I wish I ___ her number right now.",choices:["know","knew","had known"],answer:"knew",
      explanation:"Вы хотели бы знать номер сейчас. После wish для такой воображаемой ситуации ставим Past Simple — knew."}
  ]
};

drills.conditionalPractice = {
  title:"Практика с условными предложениями",section:"Условные предложения",
  tasks:[
    {lesson:"conditionals",context:"Выберите вариант с обычной пунктуацией. Условие идёт первым.",prompt:"___ we’ll go inside.",choices:["If it gets cold","If it gets cold,","If, it gets cold"],answer:"If it gets cold,",
      explanation:"Условие заканчивается словом cold. Перед основной частью после начального условия ставим запятую."},
    {lesson:"zeroConditional",context:"Так происходит каждый раз, когда я забываю пароль.",prompt:"If I forget my password, the app ___ me a code.",choices:["send","sends","sending"],answer:"sends",
      explanation:"Это обычная работа приложения. В Present Simple подлежащее the app требует формы sends."},
    {lesson:"firstConditional",context:"Завтра мы поедем на велосипеде, если погода позволит.",prompt:"If the weather ___ nice tomorrow, we’ll cycle there.",choices:["will be","is","would be"],answer:"is",
      explanation:"В обычном условии о будущем после if ставим Present Simple. Will уже есть в результате — we’ll cycle."},
    {lesson:"firstConditional",context:"Сестра точно прилетит. Вы обещаете позвонить в момент её прилёта.",prompt:"I’ll call you ___ she lands.",choices:["when","unless","in case"],answer:"when",
      explanation:"Речь о времени ожидаемого события. When she lands — «когда она приземлится»."},
    {lesson:"secondConditional",context:"У нашей квартиры нет сада. Представьте, что он есть.",prompt:"If we ___ a garden, we’d grow roses.",choices:["would have","have","had"],answer:"had",
      explanation:"Мы мысленно меняем настоящее. Had — форма Past Simple глагола have, а we’d grow значит «мы бы выращивали»."},
    {lesson:"secondConditional",context:"Дайте совет от своего лица.",prompt:"If I were you, I ___ a second opinion.",choices:["would get","will get","get"],answer:"would get",
      explanation:"If I were you означает «на вашем месте». Дальше говорим, как поступили бы сами — I would get a second opinion."},
    {lesson:"thirdConditional",context:"Мы вчера не увидели объявление и пропустили концерт.",prompt:"If we had seen the notice, we ___ to the concert.",choices:["will go","would have gone","would go"],answer:"would have gone",
      explanation:"Мысленно меняем итог вчерашнего вечера. После would have нужна третья форма go — gone."},
    {lesson:"mixedConditionals",context:"Вчера я забыла взять карту. Сейчас мы заблудились.",prompt:"If I had packed the map, we ___ lost now.",choices:["wouldn’t be","wouldn’t have been","won’t be"],answer:"wouldn’t be",
      explanation:"Карту можно было взять вчера. Результат нужен сейчас, поэтому используем wouldn’t be."},
    {lesson:"mixedConditionals",context:"Я не умею плавать. Именно поэтому вчера я осталась на берегу.",prompt:"If I knew how to swim, I ___ you in the lake yesterday.",choices:["would join","will join","would have joined"],answer:"would have joined",
      explanation:"Умение относится к человеку в целом, а упущенная возможность — ко вчерашнему дню. Результат в прошлом требует would have joined."},
    {lesson:"unlessProvided",context:"Магазин закрывается в шесть. Если мы не поторопимся, то опоздаем.",prompt:"We’ll be too late ___ we hurry.",choices:["if","unless","provided that"],answer:"unless",
      explanation:"Unless we hurry означает то же, что if we don’t hurry. Если поторопиться, ещё можно успеть."},
    {lesson:"unlessProvided",context:"В правилах написано, что камеру можно взять при условии возврата в пятницу.",prompt:"You may borrow the camera ___ you return it on Friday.",choices:["provided that","unless","in case of"],answer:"provided that",
      explanation:"После provided that названо обязательное условие разрешения — вернуть камеру в пятницу."},
    {lesson:"inCaseIf",context:"Беру запасную ручку заранее, вдруг первая перестанет писать.",prompt:"I’ll take a spare pen ___ this one stops working.",choices:["if","in case of","in case"],answer:"in case",
      explanation:"Запасную ручку берут до того, как она понадобится. In case вводит целое предложение о возможной неприятности."}
  ]
};
