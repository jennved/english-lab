const topics = {
  order: ["Вопросы с do и does", "Вопросы с do и does", "вопросы word order"],
  voice: ["Активный и пассивный залог", "Active & Passive Voice", "залоги"],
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
  order: ["Как задать вопрос с do или does?", "Does she work here?"],
  voice: ["Как перенести внимание на результат?", "Lunch is prepared by the chef."],
  tenses: ["Как выбрать время действия?", "Past · Present · Future"],
};

// В каждом примере оба имени могут быть подлежащим. Перестановка меняет смысл.
const orderExamples = [
  { words: ["Mia", "helps", "Leo"], translations: ["Мия помогает Лео.", "Лео помогает Мии."] },
  { words: ["Max", "calls", "Anna"], translations: ["Макс звонит Анне.", "Анна звонит Максу."] },
  { words: ["Kate", "sees", "Tom"], translations: ["Кейт видит Тома.", "Том видит Кейт."] }
];

// Один смысл, два способа расставить акценты.
const voiceExamples = [
  {label:"Обед", subject:"The chef", verb:"prepares", object:"lunch", passive:"is", participle:"prepared", translation:"Повар готовит обед."},
  {label:"Письма", subject:"Mia", verb:"writes", object:"the letters", passive:"are", participle:"written", translation:"Мия пишет письма."},
  {label:"Окно", subject:"Leo", verb:"opened", object:"the window", passive:"was", participle:"opened", translation:"Лео открыл окно."}
];
