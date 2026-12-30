// Формы глаголов берём из общей таблицы. У каждого примера есть собственный контекст.
const contexts = {
  work: ["at home", "работает дома", "работала дома", "будет работать дома"],
  write: ["a letter", "пишет письмо", "написала письмо", "напишет письмо"],
  go: ["to school", "ходит в школу", "ходила в школу", "пойдёт в школу"],
  study: ["English", "изучает английский", "изучала английский", "будет изучать английский"],
  swim: ["in the lake", "плавает в озере", "плавала в озере", "будет плавать в озере"],
  run: ["in the park", "бегает в парке", "бегала в парке", "будет бегать в парке"],
  sing: ["in a choir", "поёт в хоре", "пела в хоре", "будет петь в хоре"],
  sleep: ["well", "хорошо спит", "хорошо спала", "будет хорошо спать"],
  read: ["a book", "читает книгу", "прочитала книгу", "прочитает книгу"],
  eat: ["an apple", "ест яблоко", "съела яблоко", "съест яблоко"],
  dance: [
    "with her friends",
    "танцует с друзьями",
    "танцевала с друзьями",
    "будет танцевать с друзьями",
  ],
  walk: ["in the park", "гуляет в парке", "гуляла в парке", "будет гулять в парке"],
  cook: ["dinner", "готовит ужин", "приготовила ужин", "приготовит ужин"],
  play: ["tennis", "играет в теннис", "играла в теннис", "будет играть в теннис"],
  speak: ["to the teacher", "говорит с учителем", "поговорила с учителем", "поговорит с учителем"],
  ride: ["a horse", "ездит верхом", "ездила верхом", "будет ездить верхом"],
  say: ["hello", "здоровается", "поздоровалась", "поздоровается", "saytell"],
  tell: [
    "me a story",
    "рассказывает мне историю",
    "рассказала мне историю",
    "расскажет мне историю",
    "saytell",
  ],
  bring: ["coffee here", "приносит сюда кофе", "принесла сюда кофе", "принесёт сюда кофе", "bringtake"],
  take: [
    "lunch to school",
    "берёт обед в школу",
    "взяла обед в школу",
    "возьмёт обед в школу",
    "bringtake",
  ],
  make: ["breakfast", "готовит завтрак", "приготовила завтрак", "приготовит завтрак", "collocations"],
  do: ["her homework", "делает уроки", "сделала уроки", "сделает уроки", "collocations"],
};
const entries = {};
for (const [base, s, past, part, ing, ru] of [
  ...verbRows,
  ["say", "says", "said", "said", "saying", "сказать, говорить"],
  ["tell", "tells", "told", "told", "telling", "рассказать, сообщить"],
  ["bring", "brings", "brought", "brought", "bringing", "приносить, принести"],
  ["take", "takes", "took", "taken", "taking", "брать, взять, отнести"],
  ["make", "makes", "made", "made", "making", "делать, создавать"],
  ["do", "does", "did", "done", "doing", "делать"],
]) {
  const [tail, ...examples] = contexts[base];
  entries[base] = {
    base,
    ru,
    forms: [s, past, part, ing],
    tail,
    examples,
    topic: examples[3] || "tense10",
  };
}
const extra = {
  book: [
    "book",
    "книга",
    "Существительное",
    "This book is mine.",
    "Эта книга моя.",
    "articles",
    ["books"],
  ],
  apple: [
    "apple",
    "яблоко",
    "Существительное",
    "I have an apple.",
    "У меня есть яблоко.",
    "articles",
    ["apples"],
  ],
  water: [
    "water",
    "вода",
    "Существительное",
    "There is some water in the glass.",
    "В стакане есть вода.",
    "there",
    [],
  ],
  homework: [
    "homework",
    "домашнее задание",
    "Существительное",
    "I do my homework after school.",
    "Я делаю уроки после школы.",
    "collocations",
    [],
  ],
  look: [
    "look after",
    "присматривать за, заботиться о",
    "Фразовый глагол",
    "I look after my sister.",
    "Я присматриваю за сестрой.",
    "lookverbs",
    ["looks after", "looked after", "looking after"],
  ],
  lookfor: [
    "look for",
    "искать",
    "Сочетание с предлогом",
    "I’m looking for my keys.",
    "Я ищу ключи.",
    "lookverbs",
    ["looks for", "looked for", "looking for"],
  ],
  lookat: [
    "look at",
    "смотреть на",
    "Сочетание с предлогом",
    "Look at the sky.",
    "Посмотри на небо.",
    "lookverbs",
    ["looks at", "looked at", "looking at"],
  ],
};
for (const [id, [base, ru, type, en, translation, topic, aliases]] of Object.entries(extra))
  entries[id] = { base, ru, type, en, translation, topic, aliases };
const nouns = {
  work: "работа",
  cook: "повар",
  run: "пробежка",
  walk: "прогулка",
  swim: "заплыв",
  dance: "танец",
};
const keys = Object.keys(entries);
