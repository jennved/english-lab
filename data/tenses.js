const aspects = ["Simple", "Continuous", "Perfect", "Perfect Continuous"],
  times = ["Past", "Present", "Future"];
// [когда используется, маркеры, время в примере, примеры]
const D = [
  [
    [
      "*Завершённое действие* в прошлом. Также *цепочка событий*: пришёл, сел, открыл.",
      "yesterday, ago, last week, in 2020",
      "yesterday",
      [
        "I saw him yesterday.|Я видел его вчера.",
        "She got up and left.|Она встала и ушла.",
        "Did you call me?|Ты мне звонил?",
      ],
    ],
    [
      "*Привычки*, *регулярные действия*, *факты* и *расписания*.",
      "always, usually, often, never, every day",
      "every day",
      [
        "Water boils at 100 °C.|Вода кипит при 100 °C.",
        "He doesn’t eat meat.|Он не ест мясо.",
        "Do you live here?|Ты здесь живёшь?",
      ],
    ],
    [
      "*Решение в момент речи*, *обещание*, *прогноз*.",
      "tomorrow, next week, soon, I think",
      "tomorrow",
      [
        "I will help you.|Я тебе помогу.",
        "It won’t rain.|Дождя не будет.",
        "Will you marry me?|Ты выйдешь за меня?",
      ],
    ],
  ],
  [
    [
      "Действие шло *в определённый момент прошлого*. Часто его *прерывает* другое действие (Past Simple).",
      "while, when, at 5 pm yesterday",
      "at 5 pm yesterday",
      [
        "I was sleeping when you called.|Я спал, когда ты позвонил.",
        "They weren’t listening.|Они не слушали.",
        "What were you doing?|Что ты делал?",
      ],
    ],
    [
      "Происходит *прямо сейчас* или *временно* в этот период. Ещё — *договорённости* на будущее.",
      "now, at the moment, today, Look!",
      "now",
      [
        "She is reading now.|Она сейчас читает.",
        "I’m not joking.|Я не шучу.",
        "Are you coming tonight?|Ты придёшь вечером?",
      ],
    ],
    [
      "Действие будет *в процессе* в определённый момент будущего.",
      "at 5 pm tomorrow, this time next week",
      "at 5 pm tomorrow",
      [
        "This time tomorrow I’ll be flying.|Завтра в это время я буду лететь.",
        "He won’t be working at noon.|В полдень он не будет работать.",
        "Will you be using the car?|Ты будешь брать машину?",
      ],
    ],
  ],
  [
    [
      "Действие закончилось *раньше другого момента* в прошлом.",
      "before, after, by then, already",
      "before noon",
      [
        "The train had left before we came.|Поезд ушёл до нашего прихода.",
        "I hadn’t seen it before.|Раньше я этого не видел.",
        "Had you eaten?|Ты уже поел (к тому моменту)?",
      ],
    ],
    [
      "Есть *результат сейчас* или *жизненный опыт*. Точное прошедшее время *не называется*.",
      "already, just, yet, ever, never, this week",
      "this week",
      [
        "I have lost my keys.|Я потерял ключи.",
        "She hasn’t finished yet.|Она ещё не закончила.",
        "Have you ever been to London?|Ты бывал в Лондоне?",
      ],
    ],
    [
      "Действие завершится *к определённому моменту в будущем*.",
      "by Friday, by then, by 2030",
      "by Friday",
      [
        "I will have finished by six.|Я закончу к шести.",
        "They won’t have arrived by then.|К тому времени они не приедут.",
        "Will you have read it?|Ты успеешь это прочитать?",
      ],
    ],
  ],
  [
    [
      "Действие длилось *какое-то время до момента* в прошлом.",
      "for, since, before, all day",
      "for two hours before noon",
      [
        "He had been waiting for an hour.|Он ждал уже час.",
        "I hadn’t been sleeping well.|До этого я плохо спал.",
        "Had it been raining?|До этого шёл дождь?",
      ],
    ],
    [
      "Началось в прошлом и *всё ещё идёт* (или только что закончилось, и виден след).",
      "for, since, how long, all day",
      "for two hours",
      [
        "I have been learning English for a year.|Я учу английский год.",
        "She hasn’t been feeling well.|Ей нездоровится в последнее время.",
        "How long have you been waiting?|Сколько ты уже ждёшь?",
      ],
    ],
    [
      "*Сколько времени* действие уже будет длиться к моменту в будущем.",
      "for … by …",
      "for two hours by noon",
      [
        "By May I will have been working here for a year.|К маю будет год, как я тут работаю.",
        "He won’t have been driving long.|Он к тому моменту будет за рулём недолго.",
        "Will you have been studying for long?|Ты к тому времени долго будешь учиться?",
      ],
    ],
  ],
];
const RU = {
  yesterday: "вчера",
  ago: "назад",
  "last week": "на прошлой неделе",
  "in 2020": "в 2020 году",
  always: "всегда",
  usually: "обычно",
  often: "часто",
  never: "никогда",
  "every day": "каждый день",
  tomorrow: "завтра",
  "next week": "на следующей неделе",
  soon: "скоро",
  "I think": "я думаю",
  while: "пока, в то время как",
  when: "когда",
  "at 5 pm yesterday": "вчера в 17:00",
  now: "сейчас",
  "at the moment": "в данный момент",
  today: "сегодня",
  "Look!": "Смотри!",
  "at 5 pm tomorrow": "завтра в 17:00",
  "this time next week": "в это время на следующей неделе",
  before: "до того как",
  after: "после того как",
  "by then": "к тому времени",
  already: "уже",
  just: "только что",
  yet: "ещё, уже (в вопросах и отрицаниях)",
  ever: "когда-либо",
  "this week": "на этой неделе",
  "by Friday": "к пятнице",
  "by 2030": "к 2030 году",
  for: "в течение (как долго)",
  since: "с какого-то момента",
  "all day": "весь день",
  "how long": "как долго",
  "for … by …": "столько-то времени к такому-то моменту",
};
// Начальная форма, 3-е лицо, Past Simple, причастие, форма на -ing, одно учебное значение.
const verbRows = [
  ["work", "works", "worked", "worked", "working", "работать"],
  ["write", "writes", "wrote", "written", "writing", "писать"],
  ["go", "goes", "went", "gone", "going", "идти"],
  ["study", "studies", "studied", "studied", "studying", "учиться"],
  ["swim", "swims", "swam", "swum", "swimming", "плавать"],
  ["run", "runs", "ran", "run", "running", "бегать"],
  ["sing", "sings", "sang", "sung", "singing", "петь"],
  ["sleep", "sleeps", "slept", "slept", "sleeping", "спать"],
  ["read", "reads", "read", "read", "reading", "читать"],
  ["eat", "eats", "ate", "eaten", "eating", "есть"],
  ["dance", "dances", "danced", "danced", "dancing", "танцевать"],
  ["walk", "walks", "walked", "walked", "walking", "гулять"],
  ["cook", "cooks", "cooked", "cooked", "cooking", "готовить"],
  ["play", "plays", "played", "played", "playing", "играть"],
  ["speak", "speaks", "spoke", "spoken", "speaking", "говорить"],
  ["ride", "rides", "rode", "ridden", "riding", "ездить верхом"],
];
const verbs = Object.fromEntries(verbRows.map((row) => [row[0], row.slice(1, 5)]));
