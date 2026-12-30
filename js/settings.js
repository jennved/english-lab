function updateTheme() {
  const light = body.classList.contains("light");
  const name = light ? "Включить тёмную тему" : "Включить светлую тему";
  const button = $("#theme");
  button.title = name;
  button.setAttribute("aria-label", name);
  button.innerHTML = icon(
    light
      ? "M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"
      : "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  );
  button.onclick = () => {
    storeSetting("light", body.classList.toggle("light"));
    updateTheme();
  };
}
const bookmark = "M6 3h12v18l-6-4-6 4z";
const saved = new Set(readSetting("saved", []));
let current;
function updateSave() {
  const button = $("#save"),
    active = saved.has(current);
  button.hidden = ["home", "saved", "topics", "words"].includes(current);
  button.title = active ? "Убрать из избранного" : "Добавить в избранное";
  button.setAttribute("aria-label", button.title);
  button.setAttribute("aria-pressed", String(active));
  button.innerHTML = icon(bookmark);
  if (active) button.querySelector("svg").style.fill = "currentColor";
  button.onclick = () => {
    if (active) saved.delete(current);
    else saved.add(current);
    storeSetting("saved", [...saved]);
    updateSave();
  };
}
