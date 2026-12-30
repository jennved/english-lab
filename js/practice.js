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
