const timesMenu = {},
  titles = {
    home: "English Lab",
    practice: "Соберите вопрос",
    transform: "Смена залога",
    builder: "Конструктор вопросов",
  };
for (const [id, v] of Object.entries({ ...topics, ...words })) titles[id] = v[0];
["Прошедшее", "Настоящее", "Будущее"].forEach((group, j) => {
  timesMenu[group] = aspects.map((name, k) => {
    const id = "tense" + j + k;
    titles[id] = times[j] + " " + name;
    return id;
  });
});
Object.assign(titles, {
  tenses: "Все времена",
  topics: "Каталог грамматики",
  words: "Словарь",
  saved: "Избранное",
});
const publishedGuides = guideRecords.filter(g => g.status === "published").sort((a,b) => a.order-b.order);
const lessons = Object.fromEntries(publishedGuides.map(g => [g.id,g]));
function guidesIn(section) {
  return publishedGuides.filter(g => g.section === section).map(g => g.id);
}
for (const guide of publishedGuides) {
  titles[guide.id] = guide.title;
  if (guide.card) grammarCards[guide.id] = [guide.card.question, guide.card.example];
}
for (const id of keys) titles[id] = entries[id].base;
titles.parts = "Части речи и члены предложения";
titles.basicOrder = "Базовый порядок слов";
const groups = [
  ["Главная", "M2 6l10-4 10 4-10 4zM2 12l10 4 10-4M2 18l10 4 10-4", { Платформа: ["home"] }],
  [
    "Грамматика",
    "M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15",
    {
      Обзор: ["topics"],
      Основы: ["parts", "basicOrder", ...guidesIn("Основы")],
      Местоимения: guidesIn("Местоимения"),
      Предложение: ["order", ...guidesIn("Предложение"), "voice"],
      Времена: ["tenses", ...Object.values(timesMenu).flat()],
    },
  ],
  [
    "Лексика",
    "M3 5h12v10H8l-5 4zM18 9h3v12l-4-3h-6",
    {
      "Глаголы и предлоги": ["phrase", ...guidesIn("Глаголы и предлоги")],
      Сочетаемость: guidesIn("Сочетаемость"),
      "Близкие глаголы": guidesIn("Близкие глаголы"),
    },
  ],
  [
    "Словарь",
    "M5 20V5q0-2 2-2h12v14H7a2 2 0 0 0 0 4h12M9 7h6M9 10h4",
    { "Поиск по слову": ["words", ...keys] },
  ],
  [
    "Инструменты",
    "M3 7h5m4 0h9M3 17h10m4 0h4M8 4h4v6H8zM13 14h4v6h-4z",
    { Конструкторы: ["builder"], Преобразования: ["transform"] },
  ],
  ["Практика", "M8 5H5v16h14V5h-3M8 3h8v4H8zM8 13l3 3 5-6", { "Порядок слов": ["practice"] }],
  ["Избранное", bookmark, { "Мои материалы": ["saved"] }],
];
