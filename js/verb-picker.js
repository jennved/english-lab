function verbPicker() {
  return `<div class="verbPicker">
    <button class="verbToggle" aria-expanded="false" aria-controls="verbMenu">Глагол · <b>${w}</b> — ${entries[w].ru} ⌄</button>
    <div id="verbMenu" hidden>
      <input type="search" autocomplete="off" aria-label="Поиск глагола" placeholder="Глагол, форма или перевод">
      <div id="verbHits"></div>
    </div></div>`;
}

function showVerbs() {
  const normalize = s => s.toLowerCase().replaceAll("ё","е").trim();
  const q = normalize($("#verbMenu input").value);
  const found = keys.filter(k => entries[k].forms &&
    [k,...entries[k].forms,...entries[k].ru.split(",")].some(x => normalize(x).startsWith(q)));
  $("#verbHits").innerHTML = found.map(k =>
    `<button data-choice="${k}" aria-pressed="${k===w}">${k}<span>${entries[k].ru}</span></button>`
  ).join("") || "<p>Глагол не найден</p>";
}
function closeVerbs() {
  $("#verbMenu").hidden = true;
  $(".verbToggle").setAttribute("aria-expanded","false");
}
document.addEventListener("click", e => {
  if (!$("#verbMenu")) return;
  const choice = e.target.closest("[data-choice]");
  if (choice) {
    w = choice.dataset.choice;
    verbs[w] = entries[w].forms;
    route === "tenses" ? tenseOverview() : draw();
    $(".verbToggle").focus({preventScroll:true});
  } else if (e.target.closest(".verbToggle") && $("#verbMenu").hidden) {
    $("#verbMenu").hidden = false;
    $(".verbToggle").setAttribute("aria-expanded","true");
    const field = $("#verbMenu input");
    field.value = "";
    field.oninput = showVerbs;
    showVerbs();
    field.focus();
  } else if (!e.target.closest("#verbMenu")) closeVerbs();
});
page.addEventListener("keydown", e => {
  if (!e.target.closest("#verbMenu")) return;
  const field = $("#verbMenu input");
  if (e.key === "Escape") {
    e.stopPropagation();
    closeVerbs();
    $(".verbToggle").focus();
  } else if (e.key === "Enter" && e.target === field) {
    $("#verbHits button")?.click();
  } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    const list = [field,...document.querySelectorAll("#verbHits button")];
    list[list.indexOf(e.target)+(e.key==="ArrowDown"?1:-1)]?.focus();
  }
});

function verbTail(aspect) {
  if (w === "work") return "";
  if (aspect === 3 && w === "say") return "the same line over and over";
  return verbPhrases[w]?.split("|")[0] ?? entries[w].tail;
}
function translateVerb(aspect, period, subject) {
  if (!verbPhrases[w]) return w + " — " + entries[w].ru;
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
