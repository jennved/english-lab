// Подписи описывают один конкретный сценарий для каждой формы.
const timeScenes = [
  ["Работа закончена вчера", "Работа повторяется каждый день", "Работа запланирована на завтра"],
  ["Вчера в пять работа шла", "Работа идёт сейчас", "Завтра в пять работа будет идти"],
  ["Вчера к полудню весь список уже разобрали", "Весь список уже разобрали", "К пятнице разберут весь список"],
  ["К полудню вчера работа шла уже два часа", "Работа идёт уже два часа", "Завтра к полудню пройдёт два часа с начала работы"],
];

function timeFigure(aspect, period) {
  const ref = [68, 150, 232][period];
  const wave = aspect === 1 || aspect === 3;
  const start = ref - (aspect === 3 ? 56 : 28);
  const end = aspect === 3 ? ref : ref + 28;
  const dot = (x, open = false) =>
    `<circle class="event ${open ? 'open' : ''}" cx="${x}" cy="22" r="4.5"/>`;
  let shape;
  if (wave) {
    const path = Array.from({length: (end-start)/14}, () => "q3.5 -14 7 0 t7 0").join(" ");
    shape = `<path class="duration" pathLength="1" d="M${start} 22 ${path}"/>`;
  } else if (aspect === 2) {
    shape = `<path class="result" d="M${ref-46} 22 H${ref}"/>` + dot(ref-46);
  } else {
    shape = period === 1 ? [42,96,150,204,258].map(x => dot(x,true)).join("") : dot(ref,period===2);
  }
  return `<figure class="timeFigure">
    <svg viewBox="0 0 300 56" aria-hidden="true">
      <path class="axis" d="M4 22 H296 m-6 -4 l6 4 -6 4 M150 7 V36"/>
      ${aspect ? `<path class="reference" d="M${ref} 10 v24"/>` : ""}
      ${shape}
      <text x="4" y="51">прошлое</text><text x="150" y="51" text-anchor="middle">сейчас</text><text x="296" y="51" text-anchor="end">будущее</text>
    </svg>
    <figcaption>${timeScenes[aspect][period]}</figcaption>
  ${route === "tenses" ? "" : `<div class="sceneExample">${timeExample(aspect,period)}</div>`}</figure>`;
}

function timeExample(aspect, period) {
  const simple = aspect === 0 && period !== 2;
  const helper = simple ? "" : aux(p, aspect, period);
  const verb = simple ? (period === 0 ? "worked" : ["he","she","it"].includes(p) ? "works" : "work")
    : ["work","working","worked","working"][aspect];
  const endings = [
    ["yesterday", "every day", "tomorrow"],
    ["at 5 pm yesterday", "now", "at 5 pm tomorrow"],
    ["through the list by noon yesterday", "through the whole list", "through the list by Friday"],
    ["for two hours by noon yesterday", "for two hours", "for two hours by noon tomorrow"],
  ];
  return `${cap(p)} ${helper ? '<span class="helper">'+helper+'</span> ' : ''}<span class="action">${verb}</span> ${endings[aspect][period]}.`;
}

function tenseOverview() {
  page.innerHTML = `<div class="row" role="group" aria-label="Местоимение">
    ${["I","you","he","she","it","we","they"].map(s =>
      `<button data-p="${s}" aria-pressed="${s===p}">${s}</button>`).join("")}
    </div>
    <p class="timeKey">Точка — завершённое действие. Кружок — повторение или план. Волна — процесс. Цветная черта — момент, с которым сравниваем действие.</p>
    <div class="timeGrid">${aspects.map((name,i) => times.map((period,j) =>
      `<a class="timeTile" href="#tense${j}${i}"><strong>${period} ${name}</strong>
      ${timeFigure(i,j)}<div>${timeExample(i,j)}</div></a>`).join("")).join("")}</div>`;
  animateTimes();
}

const timeObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      timeObserver.unobserve(entry.target);
    }
  }
});
function animateTimes() {
  timeObserver.disconnect();
  page.querySelectorAll(".timeFigure").forEach(el => timeObserver.observe(el));
}
