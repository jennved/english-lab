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
