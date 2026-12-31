// Дополнительный пример только для тренажёра времён.
const drivingExample = {forms:["drives","drove","driven","driving"],ru:"водить машину"};
function tenseEntry(key) {
  return entries[key] ?? (key === "drive" ? drivingExample : undefined);
}

function verbPicker() {
  return `<div class="verbPicker">
    ${route === "tenses" ? '<label for="verbInput">Введите или выберите глагол</label>' : ""}
    <input id="verbInput" type="search" role="combobox" aria-autocomplete="list"
      aria-expanded="false" aria-controls="verbHits" autocomplete="off" spellcheck="false"
      aria-label="Найти глагол" placeholder="Найти глагол: take или брать" value="${route === "tenses" ? w : ""}">
    <div id="verbMenu" hidden><div id="verbHits" role="listbox" aria-label="Глаголы"></div>
      <p role="status" hidden>Глагол не найден</p></div>
  </div>`;
}

function highlightVerb(field, index) {
  const options = [...$("#verbHits").children];
  field.removeAttribute("aria-activedescendant");
  options.forEach((option,i) => option.setAttribute("aria-selected", i === index));
  if (options[index]) {
    field.setAttribute("aria-activedescendant", options[index].id);
    options[index].scrollIntoView({block:"nearest"});
  }
}

function showVerbs(field, query) {
  const normalize = s => s.toLowerCase().replaceAll("ё","е").trim();
  const q = normalize(query);
  const found = [...new Set([...keys,"drive"])].filter(k => tenseEntry(k).forms &&
    [k,...tenseEntry(k).forms,...tenseEntry(k).ru.split(",")].some(x => normalize(x).startsWith(q)));
  $("#verbHits").innerHTML = found.map(k =>
    `<button type="button" role="option" tabindex="-1" id="choice-${k}" data-choice="${k}">${k}<span>${tenseEntry(k).ru}</span></button>`
  ).join("");
  $("#verbMenu p").hidden = found.length !== 0;
  $("#verbMenu").hidden = false;
  field.setAttribute("aria-expanded","true");
  highlightVerb(field, q ? 0 : found.indexOf(w));
}

function closeVerbs(field) {
  field.value = route === "tenses" ? w : "";
  field.setAttribute("aria-expanded","false");
  field.removeAttribute("aria-activedescendant");
  $("#verbMenu").hidden = true;
}

function chooseVerb(key) {
  w = key;
  route === "tenses" ? tenseOverview() : updateTenseExamples();
}

page.addEventListener("focusin", ({target}) => {
  if (target.id !== "verbInput") return;
  target.select();
  showVerbs(target, "");
});
page.addEventListener("input", ({target}) => {
  if (target.id === "verbInput") showVerbs(target, target.value);
});
page.addEventListener("mousedown", e => {
  if (e.target.closest("[data-choice]")) e.preventDefault();
});
page.addEventListener("focusout", e => {
  if (e.target.id === "verbInput" && e.target.isConnected && !e.relatedTarget?.closest("[data-choice]"))
    closeVerbs(e.target);
});
page.addEventListener("click", e => {
  const option = e.target.closest("[data-choice]");
  if (option) chooseVerb(option.dataset.choice);
  if (e.target.id === "verbInput" && e.target.value === w) {
    e.target.select();
    showVerbs(e.target, "");
  }
});
page.addEventListener("keydown", e => {
  const field = e.target;
  if (field.id !== "verbInput" || e.isComposing) return;
  const active = document.getElementById(field.getAttribute("aria-activedescendant"));
  if (e.key === "Escape") {
    e.preventDefault();
    e.stopPropagation();
    closeVerbs(field);
    field.select();
  } else if (e.key === "Enter" && active) {
    e.preventDefault();
    chooseVerb(active.dataset.choice);
  } else if (["ArrowDown","ArrowUp"].includes(e.key)) {
    e.preventDefault();
    if ($("#verbMenu").hidden) return showVerbs(field,"");
    const list = [...$("#verbHits").children];
    if (list.length) highlightVerb(field,(list.indexOf(active)+(e.key==="ArrowDown"?1:-1)+list.length)%list.length);
  }
});

function verbTail(aspect, word = w) {
  if (word === "work") return "";
  if (aspect === 3 && w === "say") return "the same line over and over";
  return verbPhrases[word]?.split("|")[0] ?? tenseEntry(word).tail;
}
function translateVerb(aspect, period, subject) {
  if (!verbPhrases[w]) return w + " — " + tenseEntry(w).ru;
  const [,object,forms] = verbPhrases[w].split("|");
  const f = forms.split(" ");
  const [who,i,end,will] = {
    I:["я",1,"(а)","буду"],you:["вы",3,"и","будете"],he:["он",2,"","будет"],
    she:["она",2,"а","будет"],it:["оно",2,"о","будет"],we:["мы",3,"и","будем"],they:["они",4,"и","будут"]
  }[subject];
  const past = x => subject === "I" && /(шёл|нёс)$/.test(x) ? x+"\/"+x.replace("шёл","шла").replace("нёс","несла") : end && subject !== "I" ? x.replace("шёл","шл").replace("нёс","несл")+end : x+end;
  let present = f[i], future = f[i+6], obj = object.trim();
  if (w === "go" && !aspect) present = ["","хожу","ходит","ходим","ходят"][i];
  if (w === "say" && aspect === 3) obj = "одну и ту же реплику";
  const process = [past(f[5]),present,will+" "+f[0]][period];
  const result = period === 2 ? future : past(f[6]);
  const when = [
    ["вчера","каждый день","завтра"],
    ["вчера в пять","сейчас","завтра в пять"],
    ["вчера к полудню","уже","к пятнице"],
    ["вчера к полудню","сейчас","завтра к полудню"]
  ][aspect][period];
  const sentence = [when,who,aspect===2?result:process,obj,aspect===3?"уже два часа":""].filter(Boolean);
  if (period===1) [sentence[0],sentence[1]]=[who,when];
  if (period===1 && aspect===3) sentence.splice(1,1);
  if (period===1 && aspect===0) sentence.push(sentence.splice(1,1)[0]);
  return cap(sentence.join(" "))+".";
}
