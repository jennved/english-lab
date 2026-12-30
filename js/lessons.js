function lesson(n = 0) {
  const [, intro, variants, next] = lessons[route];

  const [prompt, choices, , , source] = checks[route];
  page.innerHTML = `<p class="lead">${intro}</p>
 <div class="study"><section><h2>Попробуйте сами</h2>
 ${options(
   variants.map((v) => v[0]),
   n,
   "selectVariant",
 )}
 <div aria-live="polite" id="sample"></div></section>
 <section><h2>Проверьте себя</h2><p class="question">${prompt}</p>
 ${options(choices, -1, "grade")}<p role="status" id="feedback">Выберите подходящий вариант.</p></section></div>
 <footer><a class="link" href="#${next}">${titles[next]} →</a>
 ${source ? '<a href="https://dictionary.cambridge.org/grammar/british-grammar/' + source + '" target="_blank" rel="noopener noreferrer">Правило в Cambridge Grammar</a>' : ""}</footer>`;
  selectVariant(n);
}
function selectVariant(n) {
  const [, line, reason, translation] = lessons[route][2][n];
  page
    .querySelectorAll(".study section:first-child button")
    .forEach((button, i) => button.setAttribute("aria-pressed", i === n));
  $("#sample").innerHTML =
    `<div class="line">${line}</div><p class="translation">${translation || translations[route][n]}</p><p>${reason}</p>`;
}
function grade(n) {
  const [prompt, choices, key, reason] = checks[route];
  page
    .querySelectorAll(".study section:last-child button")
    .forEach((button, i) => button.setAttribute("aria-pressed", i === n));
  $(".question").textContent = prompt.replace("___", choices[n]);
  $("#feedback").textContent = (n === key ? "Верно. " : "Попробуйте ещё раз. ") + reason;
}
function partsLesson() {
  const choices = [0, 0, 0, 0];
  let selected = 0;
  page.innerHTML = `<p class="lead">Часть речи показывает, к какой группе относится слово. Член предложения — какую роль оно играет в этой фразе.</p>
 <p class="m">Нажмите на слово, чтобы разобрать его и подобрать замену.</p>
 <div id="tokens" lang="en">${choices.map((_, i) => "<button></button>").join(" ")}.</div>
 <div id="meaning" aria-live="polite"></div>
 <div class="study"><section><h2 id="kind"></h2><p id="role"></p><div class="options" id="swap"></div><p id="why" aria-live="polite"></p></section>
 <section><h2>Проверьте себя</h2><p>Какой член предложения отвечает здесь на вопрос «что читают?»</p>
 <div class="options" id="trial"><button>Подлежащее</button><button>Сказуемое</button><button>Дополнение</button></div><p role="status" id="reply"></p></section></div>
 <footer><a href="#topics" class="link">Каталог грамматики</a><a href="#tense10">Present Simple →</a></footer>`;
  const tokens = [...page.querySelectorAll("#tokens button")];
  // Временное наречие оставляем в конце для обоих вариантов.
  function render() {
    choices[1] = choices[0];
    const [en, ru] = sentenceSets.map((set) => set.map((list, i) => list[choices[i]]));
    tokens.forEach((button, i) => {
      button.textContent = en[i];
      button.setAttribute("aria-pressed", selected === i);
      button.onclick = () => {
        selected = i;
        render();
      };
    });
    $("#meaning").textContent = [ru[0], ru[3], ru[1], ru[2]].join(" ") + ".";
    $("#kind").textContent = ["Местоимение", "Глагол", "Существительное", "Наречие"][selected];
    $("#role").textContent = [
      "Подлежащее. Кто читает?",
      "Сказуемое. Что делает подлежащее?",
      "Прямое дополнение. Что читают?",
      "Обстоятельство времени. Как часто читают?",
    ][selected];
    const index = selected === 1 ? 0 : selected;
    const agreement = choices[0]
      ? "С they используем read без окончания."
      : "С she в Present Simple добавляем -s к read.";
    $("#why").textContent = [
      agreement,
      "Смените подлежащее, чтобы изменить форму глагола. " + agreement,
      "Оба слова стоят во множественном числе. Замена дополнения не меняет форму глагола.",
      "Меняется частота действия. Подлежащее и глагол остаются прежними.",
    ][selected];
    const swap = $("#swap");
    swap.replaceChildren();
    sentenceSets[0][index].forEach((label, k) => {
      const button = document.createElement("button");
      button.textContent = label;
      button.setAttribute("aria-pressed", choices[index] === k);
      button.onclick = () => {
        choices[index] = k;
        render();
        swap.children[k].focus({ preventScroll: true });
      };
      swap.append(button);
    });
    $("#reply").textContent = "";
    page.querySelectorAll("#trial button").forEach((button, k) => {
      button.setAttribute("aria-pressed", false);
      button.onclick = () => {
        page
          .querySelectorAll("#trial button")
          .forEach((el) => el.setAttribute("aria-pressed", el === button));
        $("#reply").textContent = [
          "Подлежащее — " + en[0] + ". Оно отвечает на вопрос «кто?».",
          "Сказуемое " + en[1] + " обозначает действие. Найдите его объект.",
          "Верно! " + en[2] + " — то, что читают.",
        ][k];
      };
    });
  }
  render();
}
function grammarCatalog() {
  const sections = Object.entries(groups[1][2]).slice(1);
  page.innerHTML = `<p class="intro">Начните с <a href="#parts">разбора предложения</a> или выберите вопрос, который хотите разобрать.</p>
 <div class="catalog">${sections
   .map(
     ([title, ids]) => `<section><h2>${title}</h2>
 ${ids
   .filter((id) => grammarCards[id])
   .map(
     (id) =>
       `<a href="#${id}"><b>${titles[id]}</b><span>${grammarCards[id][0]}</span><small lang="en">${grammarCards[id][1]}</small></a>`,
   )
   .join("")}</section>`,
   )
   .join("")}</div>`;
}
