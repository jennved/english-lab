function scheme() {
  const A = [
    [["did"], ["do", "does"], ["will"]],
    [["was", "were"], ["am", "is", "are"], ["will"]],
    [["had"], ["have", "has"], ["will"]],
    [["had"], ["have", "has"], ["will"]],
  ][a][c];
  const N = [
    [["didn’t"], ["don’t", "doesn’t"], ["won’t"]],
    [["wasn’t", "weren’t"], ["am not", "isn’t", "aren’t"], ["won’t"]],
    [["hadn’t"], ["haven’t", "hasn’t"], ["won’t"]],
    [["hadn’t"], ["haven’t", "hasn’t"], ["won’t"]],
  ][a][c];
  const tail = [
    ["V", "V", "V"],
    ["Ving", "Ving", "be Ving"],
    ["V3", "V3", "have V3"],
    ["been Ving", "been Ving", "have been Ving"],
  ][a][c];
  const st = (list, k) =>
    `<span class="stack ${k}">${list.map((x) => `<span>${x}</span>`).join("")}</span>`;
  const main = (x) => `<span class="v">${x}</span>`;
  const pos =
    a == 0 && c == 0
      ? main("V2 / Ved")
      : a == 0 && c == 1
        ? st(["V", "V+s"], "v")
        : `${st(A, "a")} + ${main(tail)}`;
  const rows = [
    ["Утверждение", pos],
    ["Вопрос", `${st(A.map(cap), "a")} + кто + ${main(tail)}?`],
    ["Отрицание", `${st(N, "n")} + ${main(tail)}`],
  ];
  return `<div class="scheme">${rows
    .map(([l, f], i) => {
      const [en, ru] = D[a][c][3][[0, 2, 1][i]].split("|");
      return `<div><small>${l}</small><p>${f}</p><div class="eg">${en}<span>${ru}</span></div></div>`;
    })
    .join("")}</div>`;
}
function draw() {
  const [use, marks, , ex] = D[a][c],
    f = formulas();
  const btn = (k, list, cur) =>
    `<div class="row">${list.map((x) => `<button data-${k}="${x}" aria-pressed="${x == cur}">${x}</button>`).join("")}</div>`;
  const names = ["Утверждение", "Отрицание", "Вопрос"];
  const simple = a == 0 && c < 2;
  const neg = `Ставим not после ${a == 0 || (a == 1 && c < 2) || (a == 2 && c < 2) ? "вспомогательного" : "первого вспомогательного"} глагола. ${simple ? "Основной глагол возвращается в начальную форму: ни -s, ни V2." : ""} Сокращения: ${shortNeg()}.`;
  const q = `Первый вспомогательный глагол выносим перед местоимением. Вопросительное слово (where, why, how) ставится ещё раньше. В кратком ответе повторяем этот же глагол: Yes, I ${aux("I").split(" ")[0]}.`;
  page.innerHTML = `<div class="crumb"><a href="#topics">Грамматика</a> / <a href="#tenses">Времена</a></div>
<div class="periods">${["Прошедшее", "Настоящее", "Будущее"].map((name, j) => '<a href="#tense' + j + a + '" ' + (j === c ? 'aria-current="true"' : "") + ">" + name + "</a>").join("")}</div>
<div class="tabs" aria-label="Формы времени">${aspects.map((name, k) => '<a href="#tense' + c + k + '" ' + (k === a ? 'aria-current="page"' : "") + ">" + name + "</a>").join("")}</div>
<h2 class="lessonTitle">${times[c]} ${aspects[a]}</h2><p class="use">${use.replace(/\*(.+?)\*/g, "<mark>$1</mark>")}</p><p class="m">Слова-подсказки: ${marks
    .split(", ")
    .map((m) => tip(RU[m] || m, m))
    .join(" ")}</p>${timeFigure(a,c)}${scheme()}
<div class="cols"><section class="card"><h3>С какими местоимениями какая форма</h3><div class="scroll"><table><tr><th>Кто</th>${names.map((n) => `<th>${n}</th>`).join("")}</tr>${[
    ["I", "I"],
    ["he, she, it", "he"],
    ["you, we, they", "they"],
  ]
    .map(([l, s]) => `<tr><td>${l}</td>${[0, 1, 2].map((t) => `<td>${say(s, t)}</td>`).join("")}</tr>`)
    .join("")}</table></div></section>
<section class="card"><h3>Попробуйте сами</h3>${btn("p", ["I", "you", "he", "she", "it", "we", "they"], p)}${verbPicker()}${btn("w", ["work", "write", "go", "study"], w)}
${names.map((n, t) => `<div class="box"><p class="m">${n}: ${f[t]}</p><p class="ex">${say(p, t)}</p>${t ? `<p>${t == 1 ? neg : q}</p>` : ""}</div>`).join("")}</section></div>
`;
  animateTimes();
}
page.addEventListener("click", (e) => {
  const b = e.target.closest("[data-p],[data-w]");
  if (!b) return;
  if (b.dataset.p) p = b.dataset.p;
  else w = b.dataset.w;
  const attr = b.attributes[0].name;
  if (route === "tenses") tenseOverview();
  else draw();
  page.querySelector("[" + attr + '="' + b.getAttribute(attr) + '"]').focus({ preventScroll: true });
});
