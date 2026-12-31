const tokens = ["here", "she", "work", "Does"];
function pick(n) {
  answer.push(n);
  exercise();
}
function undo(n) {
  answer.splice(n, 1);
  exercise();
}
function exercise() {
  const chip = (n, action, k) =>
    '<button onclick="' + action + "(" + k + ')">' + tokens[n] + "</button>";
  page.innerHTML =
    '<section><h2>Она здесь работает?</h2><p>Собери вопрос по словам. Нажми на выбранное слово, чтобы вернуть его.</p><div id="answer" class="options">' +
    answer.map((n, k) => chip(n, "undo", k)).join("") +
    ' ?</div><div class="options">' +
    tokens.map((_, n) => (answer.includes(n) ? "" : chip(n, "pick", n))).join("") +
    '</div><button class="cta" onclick="check()">Проверить</button> <button onclick="answer=[];exercise()">Сначала</button><p id="feedback" role="status"></p><a class="link" href="#order">К правилу →</a></section>';
}
function check() {
  $("#feedback").textContent =
    answer.length < 4
      ? "Используй все четыре слова."
      : answer.join("") === "3120"
        ? "Верно! Does she work here?"
        : answer[0] !== 3
          ? "Начни с вспомогательного глагола Does."
          : answer[1] !== 1
            ? "После Does поставь местоимение she."
            : "Сначала действие work, затем место here.";
}

// Результат относится только к текущему прохождению.
function startDrill(drill, tasks = drill.tasks) {
  let index = 0;
  const missed = [];
  function showTask() {
    const task = tasks[index];
    page.innerHTML = `<section class="drill">
      <p class="m">Задание ${index + 1} из ${tasks.length}</p>
      ${task.context ? `<p>${task.context}</p>` : ""}
      <h2 lang="en" tabindex="-1">${task.prompt}</h2>
      <div class="options">${task.choices.map(choice => `<button>${choice}</button>`).join("")}</div>
      <div role="status" id="result"></div>
      <button class="cta" hidden>${index + 1 === tasks.length ? "Итог" : "Дальше →"}</button>
    </section>`;
    const heading = $(".drill h2");
    if (index) heading.focus();
    const buttons = page.querySelectorAll(".drill .options button");
    const next = $(".drill .cta");
    buttons.forEach(button => {
      button.onclick = () => {
        const correct = button.textContent === task.answer;
        if (!correct) missed.push(task);
        buttons.forEach(option => {
          option.disabled = true;
          option.setAttribute("aria-pressed", option === button);
        });
        heading.textContent = completePrompt(task.prompt, task.answer);
        $("#result").innerHTML = `<p>${correct ? "Верно." : "Правильный вариант — " + task.answer + "."} ${task.explanation}</p>
          <a class="link" href="#${task.lesson}" target="_blank" rel="noopener">Открыть правило в новой вкладке ↗</a>`;
        next.hidden = false;
        next.focus({preventScroll:true});
      };
    });
    next.onclick = () => ++index < tasks.length ? showTask() : finish();
  }
  function finish() {
    const review = [...new Set(missed.map(t => t.lesson))];
    page.innerHTML = `<section class="drill">
      <h2 tabindex="-1">Верно ${tasks.length - missed.length} из ${tasks.length}</h2>
      ${review.length ? "<p>Темы для повторения</p>" +
        review.map(id => row(id, titles[id], "К правилу")).join("") +
        '<button class="cta" id="retry">Повторить ошибки</button>' : "<p>Все ответы верны.</p>"}
      <button class="cta" id="restart">Пройти заново</button>
      <a class="link" href="#topics">Каталог грамматики →</a>
    </section>`;
    $(".drill h2").focus();
    if (missed.length) $("#retry").onclick = () => startDrill(drill, missed);
    $("#restart").onclick = () => startDrill(drill);
  }
  showTask();
}
