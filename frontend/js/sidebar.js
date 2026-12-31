const mobile = matchMedia("(max-width:760px)"),
  tree = $("#tree"),
  body = document.body;
let group = 1;
body.classList.toggle("light", readSetting("light", false));
function toggle(closed) {
  body.classList.toggle("closed", closed);
  $("#expand").setAttribute("aria-expanded", String(!closed));
}
function renderNav() {
  $("nav").innerHTML =
    groups
      .map(
        ([name, path], i) =>
          '<a href="#' +
          Object.values(groups[i][2])[0][0] +
          '" title="' +
          name +
          '" aria-label="' +
          name +
          '" data-group="' +
          i +
          '" class="' +
          (i === group ? "on" : "") +
          '">' +
          icon(path) +
          "</a>",
      )
      .join("") +
    '<button id="expand" title="Меню" aria-label="Меню">' +
    icon("M3 5h18v14H3zM9 5v14") +
    "</button>";
  $("nav a").insertAdjacentHTML("afterend", '<button id="theme"></button>');
  updateTheme();
  $("#expand").hidden = group === dictionaryGroup;
  $("#expand").style.display = group === dictionaryGroup ? "none" : "grid";
  $("#expand").onclick = () => toggle(!body.classList.contains("closed"));
  $("header span").textContent = groups[group][0];
  input.value = "";
  renderTree();
}
function renderTree() {
  const query = input.value.trim().toLowerCase();
  if (group === dictionaryGroup && !query) {
    tree.innerHTML = "";
    return;
  }
  const link = (id) =>
    '<a href="#' +
    id +
    '" ' +
    (id === current ? 'class="active" aria-current="page"' : "") +
    ">" +
    titles[id] +
    "</a>";
  function block(name, ids) {
    if (!query && ids.length === 1) return link(ids[0]);
    if (!query && name === "Времена") {
      const open = location.hash && ids.includes(current);
      return (
        '<details id="timesBranch" ' +
        (open ? "open" : "") +
        '><summary>Времена</summary><div class="nested">' +
        link("tenses") +
        Object.entries(timesMenu)
          .map(
            ([period, items]) =>
              "<details " +
              (open && items.includes(current) ? "open" : "") +
              "><summary>" +
              period +
              "</summary>" +
              items.map(link).join("") +
              "</details>",
          )
          .join("") +
        "</div></details>"
      );
    }
    return (
      "<details " +
      (query || (location.hash && ids.includes(current)) ? "open" : "") +
      "><summary>" +
      name +
      "</summary>" +
      ids.map(link).join("") +
      "</details>"
    );
  }
  tree.innerHTML = query
    ? groups
        .map(([name, , set]) => {
          const ids =
            name === "Словарь"
              ? matches(query)
              : Object.entries(set).flatMap(([label, items]) =>
                  items.filter((id) =>
                    [
                      label,
                      titles[id],
                      ...(grammarCards[id] || []),
                      ...[guideTables[id], guidePatterns[id]].filter(Boolean).flatMap(visual =>
                        [visual.title, ...(visual.columns || []), ...visual.rows.flat().map(cell => cell.replace(/<[^>]+>/g, ""))]),
                      lessons[id]?.intro || "",
                      ...Object.values(lessons[id]?.rule || {}),
                      ...(lessons[id]?.note || guideNotes[id] || []).slice(0, 4),
                      ...(lessons[id]?.examples || []).flatMap(({contrast, topic, ...example}) =>
                        [...Object.values(example), ...Object.values(contrast || {})]
                          .map(text => text.replace(/<[^>]+>/g, ""))),
                      ...(words[id] || topics[id] || []),
                    ]
                      .join(" ")
                      .toLowerCase()
                      .includes(query),
                  ),
                );
          return ids.length ? block(name, ids) : "";
        })
        .join("") || "<p>Ничего не найдено</p>"
    : Object.entries(groups[group][2])
        .map(([name, ids]) => block(name, ids))
        .join("");
}
tree.addEventListener("click", (event) => {
  const summary = event.target.closest("summary");
  if (!summary || input.value.trim()) return;
  const branch = summary.parentElement;
  for (const sibling of branch.parentElement.querySelectorAll(":scope > details[open]")) {
    if (sibling !== branch) sibling.open = false;
    sibling.querySelectorAll("details[open]").forEach((item) => (item.open = false));
  }
});
input.oninput = renderTree;
input.onkeydown = (e) => {
  if (e.key === "Enter") tree.querySelector("a")?.click();
};
$("#collapse").innerHTML = icon("M15 5l-7 7 7 7");
$("#collapse").onclick = () => toggle(true);
$("label").insertAdjacentHTML("afterbegin", icon("M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6"));
$("nav").onclick = (e) => {
  const target = e.target.closest("a");
  if (!target) return;
  e.preventDefault();
  if (target.hash === "#words") {
    lastQuery = "";
    if (location.hash === "#words") openPage();
    else location.hash = "words";
    return;
  }
  group = +target.dataset.group;
  renderNav();
  toggle(false);
  if (!mobile.matches || !group) location.hash = target.hash;
  if ((!group || target.hash === "#saved") && mobile.matches) {
    location.hash = target.hash;
    toggle(true);
  }
};
tree.onclick = (e) => {
  const link = e.target.closest("a");
  if (!link) return;
  if (link.hash === location.hash) {
    openPage();
    return;
  }
  if (mobile.matches) toggle(true);
};
