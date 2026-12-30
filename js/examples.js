function showWord(id) {
  const [title, meaning, example] = words[id];
  modal.innerHTML =
    "<h2>" +
    title +
    "</h2><em>" +
    meaning +
    "</em><p>" +
    example +
    '</p><button onclick="modal.close()">Закрыть</button>';
  modal.showModal();
}
function example() {
  const aux = plural ? "do" : "does",
    who = plural ? "they" : "she";
  const lines = [
    (plural ? "They" : "She") + " <em>work" + (plural ? "" : "s") + "</em> here.",
    (plural ? "They" : "She") + " <i>" + aux + "</i> <strong>not</strong> <em>work</em> here.",
    "<i>" + (plural ? "Do" : "Does") + "</i> " + who + " <em>work</em> here?",
  ];
  return (
    "<section><h2>Измени предложение</h2>" +
    options(["She", "They"], plural, "changeWho") +
    options(["Утверждение", "Отрицание", "Вопрос"], form, "changeForm") +
    '<div class="line" aria-live="polite">' +
    lines[form].replace(
      /<em>(.*?)<\/em>/,
      '<button onclick="showWord(&quot;work&quot;)"><em>$1</em></button>',
    ) +
    "</div><p>" +
    (form
      ? (form === 2
          ? "В вопросе " + aux + " стоит перед подлежащим. "
          : "После " + aux + " ставим not. ") + "Глагол work остаётся в начальной форме."
      : plural
        ? "После they используем work без окончания."
        : "В Present Simple после she добавляем к work окончание -s.") +
    '</p><a class="link" href="#' +
    (route === "home" ? "order" : "practice") +
    '">' +
    (route === "home" ? "Как устроен вопрос" : "Собрать вопрос") +
    " →</a></section>"
  );
}
function changeWho(n) {
  plural = n;
  paint();
}
function changeForm(n) {
  form = n;
  paint();
}
function changeVoice(n) {
  passive = n;
  paint();
}
function changeSubject(n) {
  subject = n;
  paint();
}
function paint() {
  if (route === "topics" || route === "words")
    page.innerHTML = list(route === "topics" ? topics : words);
  else if (route === "practice") exercise();
  else if (route === "order")
    page.innerHTML =
      "<p>В общем вопросе в Present Simple с глаголом work порядок такой</p><h2><i>Do / Does</i> + кто + <em>work</em> + где?</h2>" +
      example();
  else if (route === "voice") {
    const e=voiceExamples[voiceIndex];
    const agent=e.subject.replace(/^The /,"the ");
    const object=e.object[0].toUpperCase()+e.object.slice(1);
    page.innerHTML=`<p class="lead">Смените залог и проследите, что становится подлежащим. Время действия сохраняется.</p>
    ${options(voiceExamples.map(x=>x.label),voiceIndex,"chooseVoiceExample")}
    <p>${e.translation}</p>
    ${options(["Активный","Пассивный"],passive,"changeVoice")}
    <div aria-live="polite"><div class="line" lang="en">${passive
      ? `${object} <i>${e.passive}</i> <em>${e.participle}</em> by ${agent}.`
      : `${e.subject} <em>${e.verb}</em> ${e.object}.`}</div>
    <p>${passive
      ? `Теперь подлежащее — ${object}. Форма be — ${e.passive}, третья форма глагола — ${e.participle}. После by указан исполнитель.`
      : `Подлежащее ${e.subject} называет исполнителя. В пассиве на первое место перейдёт ${e.object}.`}</p></div>`;
  }
  else if (route === "phrase")
    page.innerHTML =
      "<section><h2>Кто присматривает за сестрой?</h2>" +
      options(["I", "She"], subject, "changeSubject") +
      '<div class="line">' +
      (subject ? "She" : "I") +
      ' <button onclick="showWord(&quot;look&quot;)"><em>look' +
      (subject ? "s" : "") +
      " after</em></button> my sister.</div><p>Нажми на выделенную фразу, чтобы узнать её значение.</p></section>";
  else {
    const [t, m, e] = words[route];
    page.innerHTML =
      "<section><h2>" +
      m +
      "</h2><p>" +
      e +
      '</p><a class="link" href="#' +
      { look: "phrase", work: "order", cook: "voice" }[route] +
      '">К теме →</a></section>';
  }
  if (route === "phrase") page.innerHTML += '<a class="link" href="#look">В словарь →</a>';
  else if (topics[route] || words[route])
    page.innerHTML +=
      '<a class="link" href="#' +
      (topics[route] ? "topics" : "words") +
      '">← ' +
      (topics[route] ? "Все темы" : "Словарь") +
      "</a>";
}

let voiceIndex = 0;
function chooseVoiceExample(index) {
  voiceIndex = index;
  paint();
}
