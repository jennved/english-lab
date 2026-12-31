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
  const subject = plural ? "Они" : "Она";
  const action = plural ? "работают" : "работает";
  const translation = `${subject} здесь ${form === 1 ? "не " : ""}${action}${form === 2 ? "?" : "."}`;
  return (
    "<section><h2>Попробуйте сами</h2>" +
    options(["She", "They"], plural, "changeWho") +
    options(["Утверждение", "Отрицание", "Вопрос"], form, "changeForm") +
    '<div class="phrase" aria-live="polite"><div class="line" lang="en">' +
    lines[form].replace(
      /<em>(.*?)<\/em>/,
      '<button onclick="showWord(&quot;work&quot;)"><em>$1</em></button>',
    ) +
    `</div><p class="translation">${translation}</p></div><p>` +
    (form
      ? (form === 2
          ? "В вопросе " + aux + " стоит перед подлежащим. "
          : "После " + aux + " ставим not. ") + "Глагол work остаётся в начальной форме."
      : plural
        ? "После they используем work без окончания."
        : "В Present Simple после she добавляем к work окончание -s.") +
    "</p></section>"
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
  else if (route === "order") {
    page.innerHTML = `<p class="lead">«Она здесь работает» и «Она здесь работает?» по-русски легко различить по интонации. В обычном английском вопросе меняются и первые слова фразы.</p>
      <div class="study">
        <section class="lessonRule">
          <h2>Куда исчезает окончание -s?</h2>
          <div class="phrase"><div class="line" lang="en">She <em>works</em> here. → <i>Does</i> she <em>work</em> here?</div>
            <p class="translation">Она здесь работает. → Она здесь работает?</p></div>
          <p>В утверждении окончание -s показывает, что мы говорим о ней в Present Simple. В вопросе эту работу берёт на себя does, поэтому у work окончание исчезает. С I, you, we и they вопрос начинается с do. С he, she и it выбираем does.</p>
        </section>
        ${guideVisual("order")}
        ${example()}
        ${lessonNote(["Когда можно обойтись без do и does?", "Если в предложении уже есть am, is, are или модальный глагол can, перед подлежащим ставим его. Первый вопрос ниже касается места, второй — возможности работать.", "Is she here? Can she work here?", "Она здесь? Она может здесь работать?"])}
        <a class="link" href="#practice">Соберите вопрос →</a>
      </div>
      <footer><a class="link" href="#voice">Активный и пассивный залог →</a>${sourceLink(cambridgeGrammar+"questions-yes-no-questions")}</footer>`;
    return;
  }
  else if (route === "voice") {
    const e=voiceExamples[voiceIndex];
    const agent=e.subject.replace(/^The /,"the ");
    const object=e.object[0].toUpperCase()+e.object.slice(1);
    page.innerHTML=`<p class="lead">Представьте, что в классе открыли окно. Если важно, кто открыл окно, начните с его имени. Если обсуждаете сквозняк, естественнее начать с окна. Залог помогает выбрать, о ком или о чём пойдёт речь.</p>
    <div class="study"><section class="lessonRule">
      <h2>Что меняется при переходе в пассив</h2>
      <div class="phrase"><div class="line" lang="en">Leo <em>opened</em> the window. → The window <i>was</i> <em>opened</em>.</div>
      <p class="translation">Лео открыл окно. → Окно открыли.</p></div>
      <p>В первой фразе подлежащее Leo называет того, кто открыл окно. Во второй подлежащим становится the window. С окном что-то сделали. Время теперь показывает глагол be, здесь это was. После него ставим третью форму глагола. У open она совпадает с прошедшим временем, а у write отличается — wrote и written.</p>
    </section><section><h2>Попробуйте сами</h2>
    ${options(voiceExamples.map(x=>x.label),voiceIndex,"chooseVoiceExample")}
    <p>${e.translation}</p>
    ${options(["Активный","Пассивный"],passive,"changeVoice")}
    <div aria-live="polite"><div class="line" lang="en">${passive
      ? `${object} <i>${e.passive}</i> <em>${e.participle}</em> by ${agent}.`
      : `${e.subject} <em>${e.verb}</em> ${e.object}.`}</div>
    <p>${passive
      ? `Теперь подлежащее — ${object}. Форма be — ${e.passive}, третья форма глагола — ${e.participle}. После by указан исполнитель.`
      : `Подлежащее ${e.subject} называет исполнителя. В пассиве на первое место перейдёт ${e.object}.`}</p></div></section>
    ${lessonNote(["Всегда ли нужен by?", "Можно добавить by Leo, если важно назвать исполнителя. Если его имя неизвестно или очевидно из ситуации, фраза будет полной и без него. Так, в сообщении об отмене рейса пассажирам достаточно узнать, что произошло.", "The flight was cancelled.", "Рейс отменили.",cambridgeGrammar+"passive-uses"])}
    </div>
    <footer><a class="link" href="#getPassive">Пассив с get →</a>${sourceLink(cambridgeGrammar+"passive-forms")}</footer>`;
    return;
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
