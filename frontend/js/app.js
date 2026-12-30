function openPage() {
  const requested = location.hash.slice(1);
  const hash = oldRoutes.get(requested) || requested;
  route = Object.hasOwn(titles, hash) ? hash : "topics";
  current = route;
  updateSave();
  const contains = (g) => Object.values(g[2]).flat().includes(route);
  if (!contains(groups[group])) group = groups.findIndex(contains);
  renderNav();
  toggle(mobile.matches || group === dictionaryGroup);
  tree.querySelector(".active")?.scrollIntoView({ block: "nearest" });
  document.title = titles[route] + " · English Lab";
  $("h1").textContent = /^tense[0-2][0-3]$/.test(route) ? "" : titles[route];
  $("h1").hidden = !$("h1").textContent;
  if (/^tense[0-2][0-3]$/.test(route)) {
    c = +route[5];
    a = +route[6];
    draw();
  } else if (group === dictionaryGroup) dictionary(route === "words" ? null : route);
  else if (route === "parts") partsLesson();
  else if (route === "basicOrder") basicOrderLesson();
  else if (lessons[route]) lesson();
  else if (route === "saved")
    page.innerHTML =
      [...saved]
        .filter((id) => Object.hasOwn(titles,id))
        .map((id) => row(id, titles[id], id === "tenses" ? "12 форм" : "Открыть"))
        .join("") ||
      '<p>Здесь будут ваши материалы. Нажмите на закладку справа от заголовка любой темы.</p><a class="link" href="#topics">Выбрать тему →</a>';
  else if (route === "topics") grammarCatalog();
  else if (route === "tenses")
    page.innerHTML = Object.entries(timesMenu)
      .map(
        ([name, ids]) =>
          "<section><h2>" +
          name +
          "</h2>" +
          ids.map((id) => row(id, titles[id], "Открыть")).join("") +
          "</section>",
      )
      .join("");
  else if (route === "home")
    page.innerHTML = groups
      .slice(1)
      .map(([name, , set]) => row(Object.values(set)[0][0], name, Object.keys(set).join(" · ")))
      .join("");
  else {
    paint();
  }
  scrollTo(0, 0);
}
const hintBox = $("#hint");
function tooltip(e) {
  const el = e.target.closest?.("[data-tip]");
  hintBox.hidden = !el;
  if (!el) return;
  hintBox.textContent = el.dataset.tip;
  const r = el.getBoundingClientRect();
  hintBox.style.left = Math.max(6, Math.min(r.left, innerWidth - hintBox.offsetWidth - 8)) + "px";
  hintBox.style.top = (r.top > 90 ? r.top - hintBox.offsetHeight - 7 : r.bottom + 6) + "px";
}
document.onmouseover = document.onfocusin = document.onclick = tooltip;
window.onscroll = () => (hintBox.hidden = true);
document.onkeydown = (e) => {
  if (e.key === "Escape") {
    hintBox.hidden = true;
    if (!modal.open) toggle(true);
  }
};
mobile.onchange = () => toggle(mobile.matches);
window.onhashchange = openPage;
openPage();
function finishLoading() {
  $("main").setAttribute("aria-busy", "false");
  $(".loader").remove();
}
if (document.readyState === "complete") finishLoading();
else window.addEventListener("load", finishLoading, { once: true });
