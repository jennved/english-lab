function matches(query) {
  const q = query.trim().toLowerCase().replaceAll("ё", "е").replace(/\s+/g, " ");
  if (!q) return [];
  const terms = (id) => {
    const e = entries[id];
    return [e.base, ...(e.forms || e.aliases), ...e.ru.split(", "), nouns[id] || ""].map((x) =>
      x.replaceAll("ё", "е"),
    );
  };
  const exact = keys.filter((id) => terms(id).includes(q));
  return exact.length ? exact : keys.filter((id) => terms(id).some((term) => term.startsWith(q)));
}
let lastQuery = "";
function dictionary(id) {
  $("h1").textContent = "Словарь";
  page.innerHTML = `<div class="dictionary"><label>${icon("M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6")}<input id="lookup" type="search" autocomplete="off" aria-label="Поиск в словаре" placeholder="Слово, форма или перевод"></label><div id="hits" aria-live="polite"></div></div>`;
  const field = $("#lookup");
  field.value = id ? entries[id].base : lastQuery;
  function searchWords() {
    lastQuery = field.value;
    const found = matches(lastQuery);
    $("#save").hidden = true;
    $("#hits").innerHTML = !lastQuery.trim()
      ? ""
      : !found.length
        ? "<p>В учебном словаре пока нет такого слова. Проверьте написание или попробуйте начальную форму.</p>"
        : found.length > 1
          ? found.map((key) => row(key, entries[key].base, entries[key].ru)).join("")
          : "";
    if (found.length === 1) displayEntry(found[0]);
  }
  field.oninput = searchWords;
  field.onkeydown = (e) => {
    if (e.key === "Enter") $("#hits a.row")?.click();
  };
  searchWords();
}
function displayEntry(id) {
  const e = entries[id];
  current = id;
  updateSave();
  const labels = ["he / she / it", "Past Simple", "Причастие V3", "Форма -ing"];
  $("#hits").innerHTML =
    `<h2>${e.base}</h2><small>${e.type || "Глагол"}</small><div class="meaning">${e.ru}</div>
 ${nouns[id] ? "<p><small>Существительное</small><br>" + nouns[id] + "</p>" : ""}
 ${e.forms ? '<div class="forms">' + e.forms.map((v, i) => "<span><small>" + labels[i] + "</small><em>" + v + "</em></span>").join("") + "</div>" + options(["Прошедшее", "Настоящее", "Будущее"], 1, "shiftTime") : ""}
 <div id="sentence"></div>${titles[e.topic] ? `<a class="link" href="#${e.topic}">${titles[e.topic]} →</a>` : ""}`;
  if (e.forms) shiftTime(1);
  else
    $("#sentence").innerHTML =
      '<div class="line">' + e.en + "</div><small>" + e.translation + "</small>";
}
function shiftTime(n) {
  const e = entries[current];
  if (e.topic === "tense10") {
    const topic = "tense" + n + "0";
    $("#hits .link").href = "#" + topic;
    $("#hits .link").textContent = titles[topic] + " →";
  }
  const form = [e.forms[1], e.forms[0], e.base][n];
  $("#sentence").innerHTML =
    `<div class="line">She ${n === 2 ? "<i>will</i> " : ""}<em>${form}</em> ${e.tail}.</div><small>Она ${e.examples[[1, 0, 2][n]]}.</small>`;
  document.querySelectorAll("#hits button").forEach((b, i) => b.setAttribute("aria-pressed", n === i));
}
