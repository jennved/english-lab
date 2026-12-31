function guideVisual(id) {
  const table = guideTables[id];
  if (table) {
    const { title, columns, rows, compact, links } = table;
    const rowLabel = (label, index) => links?.[index]
      ? `<a href="#${links[index]}">${label}</a>` : label;
    return `<table class="guideTable${compact ? " compact" : ""}">
      <caption>${title}</caption>
      <thead><tr>${columns.map(label => `<th scope="col">${label}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(([label, ...cells], index) =>
        `<tr><th scope="row">${rowLabel(label, index)}</th>${cells.map((cell, i) =>
          `<td><span class="cellLabel" aria-hidden="true">${columns[i + 1]}</span><span>${cell}</span></td>`
        ).join("")}</tr>`
      ).join("")}</tbody>
    </table>`;
  }
  const pattern = guidePatterns[id];
  if (!pattern) return "";
  return `<figure class="guidePattern"><figcaption>${pattern.title}</figcaption>
    ${pattern.rows.map(([label, ...parts]) =>
      `<div class="patternRow"><span>${label}</span>
        <div lang="en">${parts.map(part => `<span>${part}</span>`).join(" ")}</div>
      </div>`
    ).join("")}
  </figure>`;
}

function sampleText({line, translation, explanation}) {
  return `<div class="sample"><div class="phrase"><div class="line" lang="en">${line}</div>
    <p class="translation">${translation}</p></div><p>${explanation}</p></div>`;
}

function readingExamples(examples, headings) {
  return examples.map(example => {
    const sample = sampleText(example);
    return `<div class="readingPair">${headings ? `<h2>${example.label}</h2>` : ""}
      ${example.before ? `<p>${example.before}</p>` : ""}
      ${example.contrast ? `<div class="comparison">${sample}${sampleText(example.contrast)}</div>` : sample}
    </div>`;
  }).join("");
}

function sourceLink(url) {
  const name = {
    "dictionary.cambridge.org": "Cambridge Grammar",
    "learnenglish.britishcouncil.org": "British Council",
    "www.perfect-english-grammar.com": "Perfect English Grammar"
  }[new URL(url).hostname];
  return `<a href="${url}" target="_blank" rel="noopener noreferrer" title="Открыть источник в новой вкладке">${name || "Источник"}</a>`;
}

function lessonNote(note) {
  if (!note) return "";
  const [title, text, en, ru, reference] = note;
  return `<div class="lessonNote"><h2>${title}</h2><p>${text}</p>
    <div class="phrase"><div lang="en">${en}</div><p class="translation">${ru}</p></div>
    ${reference ? sourceLink(reference) : ""}</div>`;
}

function lesson(n = 0) {
  const {intro, examples, next, source, quiz, reading, contexts, section, note, headings, rule} = lessons[route];
  const visualAfter = guideTables[route]?.afterExamples;
  const drillId = Object.keys(drills).find(id =>
    drills[id].section === section && drills[id].tasks.some(task => task.lesson === route)
  );
  const interactive = () => `<h2>Попробуйте сами</h2>${options(examples.map(example => example.label), n, "selectVariant")}
    ${contexts ? options(contexts, 0, "selectContext") : ""}
    <div aria-live="polite" id="sample"></div>`;

  page.innerHTML = `<p class="lead">${intro}</p>
    <div class="study"><section>
      ${rule ? `<div class="lessonRule"><h2>${rule.title}</h2><p>${rule.text}</p></div>` : ""}
      ${visualAfter ? "" : guideVisual(route)}
      ${reading && !headings ? "<h2>Сравните примеры</h2>" : ""}
      ${reading ? readingExamples(examples, headings) : interactive()}
      ${visualAfter ? guideVisual(route) : ""}
      ${lessonNote(note || guideNotes[route])}
    </section>
    <section class="selfCheck">
      <h2>Проверьте себя</h2><p class="question">${quiz.prompt}</p>
      ${options(quiz.choices, -1, "grade")}
      <p role="status" id="feedback">Выберите подходящий вариант.</p>
      ${drillId ? `<a class="link" href="#${drillId}">Практика · ${drills[drillId].tasks.length} заданий →</a>` : ""}
    </section></div>
    <footer><a class="link" href="#${next}">${titles[next]} →</a>
    ${source ? sourceLink(source) : ""}</footer>`;
  if (!reading) selectVariant(n);
}
function selectVariant(n) {
  const buttons = page.querySelectorAll(".study section:first-child h2 + .options button");
  buttons.forEach((button, i) => button.setAttribute("aria-pressed", i === n));
  const sample = $("#sample");
  sample.dataset.example = n;
  const example = lessons[route].examples[n];
  if (guideTables[route]?.links) {
    page.querySelectorAll(".guideTable tbody tr").forEach((row, index) => {
      row.classList.toggle("selectedForm", guideTables[route].links[index] === example.topic);
    });
  }
  sample.innerHTML = sampleText(sample.dataset.context === "1" ? example.contrast : example);
}
function selectContext(index) {
  page.querySelectorAll(".study section:first-child .options + .options button")
    .forEach((button, i) => button.setAttribute("aria-pressed", i === index));
  $("#sample").dataset.context = index;
  selectVariant(Number($("#sample").dataset.example));
}

function completePrompt(prompt, choice) {
  return prompt.replace("___", choice === "Без артикля" ? "" : choice).replace(/ +/g, " ");
}
function grade(n) {
  const {prompt, choices, answer, explanation: reason} = lessons[route].quiz;
  page
    .querySelectorAll(".study section:last-child button")
    .forEach((button, i) => button.setAttribute("aria-pressed", i === n));
  $(".question").textContent = choices[n] === answer ? completePrompt(prompt, answer) : prompt;
  $("#feedback").textContent = (choices[n] === answer ? "Верно. " : "Попробуйте ещё раз. ") + reason;
}
function partsLesson() {
  const choices = [0, 0, 0, 0];
  let selected = 0;
  page.innerHTML = `<p class="lead">Часть речи показывает, к какой группе относится слово. Член предложения — какую роль оно играет в этой фразе.</p>
 <p class="m">Нажмите на слово, чтобы разобрать его и подобрать замену.</p>
 <div id="tokens" lang="en">${choices.map((_, i) => "<button></button>").join(" ")}.</div>
 <div id="meaning" aria-live="polite"></div>
 <div class="study"><section><h2 id="kind"></h2><p id="role"></p><div class="options" id="swap"></div><p id="why" aria-live="polite"></p></section>
 <section class="selfCheck"><h2>Проверьте себя</h2><p>Какой член предложения отвечает здесь на вопрос «что читают?»</p>
 <div class="options" id="trial"><button>Подлежащее</button><button>Сказуемое</button><button>Дополнение</button></div><p role="status" id="reply"></p></section></div>
 <footer><a href="#topics" class="link">Каталог грамматики</a><a href="#basicOrder">Базовый порядок слов →</a></footer>`;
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

function basicOrderLesson() {
  page.innerHTML = `
    <p class="lead">В обычном утверждении с прямым дополнением сначала называем того, кто действует, затем действие и его объект.</p>
    <div class="study">
      <section>
        <h2>Кто кому помогает?</h2>
        <div id="roles" class="order-words" aria-live="polite"></div>
        <p id="translated"></p>
        <button class="cta" id="reverse">Поменять имена местами</button>
        <p id="explain"></p>
        <p>У некоторых глаголов дополнение не требуется. Например, в <span lang="en">Mia <em>smiles</em>.</span> есть только подлежащее и сказуемое. Мия улыбается.</p>
      </section>
      <section class="selfCheck">
        <h2>Соберите предложение</h2>
        <div id="orderTasks" class="options"></div>
        <p class="question" id="goal"></p>
        <p>Нажмите на два слова, чтобы поменять их местами. Начните с того, кто выполняет действие.</p>
        <div class="order-words" id="arrange" lang="en"></div>
        <button class="cta" id="verify">Проверить</button>
        <button class="link" id="restart">Сначала</button>
        <p role="status" id="orderHint"></p>
      </section>
    </div>
    <footer><a class="link" href="#order">Вопросы с do и does →</a>
    <a href="https://dictionary.cambridge.org/grammar/british-grammar/clauses" target="_blank" rel="noopener noreferrer">Cambridge Grammar · Clauses</a></footer>`;

  let reversed = false;
  function demonstrate() {
    const { words, translations } = orderExamples[0];
    const [who, verb, whom] = reversed ? [...words].reverse() : words;
    $("#roles").innerHTML = `<span><small>Кто?</small>${who}</span>
      <span><small>Что делает?</small><em>${verb}</em></span>
      <span><small>Кому?</small>${whom}.</span>`;
    $("#translated").textContent = translations[Number(reversed)];
    $("#explain").textContent = `${who} — подлежащее, ${whom} — дополнение. Оба имени стоят в единственном числе, поэтому форма helps сохраняется.`;
  }
  $("#reverse").onclick = () => { reversed = !reversed; demonstrate(); };
  demonstrate();

  const hint = $("#orderHint");
  let task, target, arrangement, selected;
  function start(index) {
    task = index;
    const item = orderExamples[index];
    target = index === 1 ? item.words : [...item.words].reverse();
    arrangement = [target[1], target[2], target[0]];
    selected = null;
    hint.textContent = "";
    $("#goal").textContent = item.translations[Number(index !== 1)];
    [...$("#orderTasks").children].forEach((b,i) => b.setAttribute("aria-pressed", i === index));
    refresh();
  }
  function refresh() {
    [...$("#arrange").children].forEach((b,i) => {
      b.textContent = arrangement[i];
      b.setAttribute("aria-pressed", selected === i);
    });
  }
  function swap(i) {
    hint.textContent = "";
    if (selected === null) selected = i;
    else {
      [arrangement[i], arrangement[selected]] = [arrangement[selected], arrangement[i]];
      selected = null;
    }
    refresh();
  }
  orderExamples.forEach((item,i) => {
    const tab = document.createElement("button");
    tab.textContent = "№ " + (i+1);
    tab.onclick = () => start(i);
    $("#orderTasks").append(tab);
  });

  orderExamples[0].words.forEach((_,i) => {
    const word = document.createElement("button");
    word.onclick = () => swap(i);
    $("#arrange").append(word);
  });
  $("#restart").onclick = () => start(task);
  $("#verify").onclick = () => {
    selected = null;
    refresh();
    if (arrangement[1] !== target[1]) {
      hint.textContent = "Поставьте глагол " + target[1] + " между именами.";
    } else if (arrangement[0] !== target[0]) {
      hint.textContent = "Так тоже можно сказать, но смысл изменился. Сейчас действие выполняет " + arrangement[0] + ". Сверьтесь с переводом.";
    } else {
      hint.textContent = "Верно! " + arrangement.join(" ") + ". " + $("#goal").textContent;
    }
  };
  start(0);
}
