// a — аспект, c — время, p — местоимение, w — глагол
let a = 0,
  c = 1,
  p = "he",
  w = "work";
const tip = (t, x, k = "") => `<span class="tip ${k}" tabindex="0" data-tip="${t}">${x}</span>`;
const hint = (k, x) =>
  k == "n"
    ? "not: делает предложение отрицательным"
    : k == "s"
      ? "Местоимение: кто действует"
      : k == "a"
        ? "Вспомогательный глагол: показывает время"
        : "Основной глагол «" +
          w +
          "»: " +
          (x.endsWith("ing")
            ? "форма с -ing"
            : a == 2
              ? "V3, причастие"
              : x == w
                ? "начальная форма (V1)"
                : a == 0 && c == 0
                  ? "прошедшая форма (V2)"
                  : "с окончанием -s для he, she, it");
const sp = (k, x) => (x ? tip(hint(k, x), x, k) : "");

const cap = (x) => x[0].toUpperCase() + x.slice(1);
function aux(s, aspect = a, period = c) {
  const a = aspect, c = period;
  const one = ["he", "she", "it"].includes(s),
    have = one ? "has" : "have";
  if (a == 0) return c == 2 ? "will" : c == 0 ? "did" : one ? "does" : "do";
  if (a == 1)
    return [s == "I" || one ? "was" : "were", s == "I" ? "am" : one ? "is" : "are", "will be"][c];
  if (a == 2) return ["had", have, "will have"][c];
  return ["had been", have + " been", "will have been"][c];
}
function say(s, t) {
  const [vs, v2, v3, ing] = verbs[w],
    [first, ...rest] = aux(s).split(" "),
    r = rest.join(" "),
    end = [verbTail(a),D[a][c][2]].filter(Boolean).join(" ");
  let verb = [w, ing, v3, ing][a],
    x;
  if (a == 0 && c < 2 && t == 0) {
    verb = c == 0 ? v2 : ["he", "she", "it"].includes(s) ? vs : w;
    x = [sp("s", cap(s))];
  } else
    x =
      t == 2
        ? [sp("a", cap(first)), sp("s", s), sp("a", r)]
        : [sp("s", cap(s)), sp("a", first), t == 1 ? sp("n", "not") : "", sp("a", r)];
  return [...x, sp("v", verb), end].filter(Boolean).join(" ") + (t == 2 ? "?" : ".");
}
function formulas() {
  const V = ["V1", "V-ing", "V3", "V-ing"][a];
  const full = [
    ["did", "do / does", "will"],
    ["was / were", "am / is / are", "will be"],
    ["had", "have / has", "will have"],
    ["had been", "have been / has been", "will have been"],
  ][a][c];
  let [first, ...rest] = full.split(" "),
    tail = "";
  if (full.includes("/")) {
    const q = full.split(" / ");
    first = q.map((x) => x.split(" ")[0]).join(" / ");
    rest = q[0].split(" ").slice(1);
  }
  tail = rest.join(" ");
  const pos = a == 0 && c < 2 ? (c == 0 ? "V2" : "V1 (he, she, it: V1 + s)") : full + " + " + V;
  return [
    pos,
    [first, "not", tail, "+", V].filter(Boolean).join(" "),
    [first, "+ кто +", tail, V].filter(Boolean).join(" ") + "?",
  ];
}
const shortNeg = () =>
  a == 0
    ? ["didn’t", "don’t, doesn’t", "won’t"][c]
    : c == 2
      ? "won’t"
      : c == 0
        ? a == 1
          ? "wasn’t, weren’t"
          : "hadn’t"
        : a == 1
          ? "isn’t, aren’t (после I: I’m not)"
          : "haven’t, hasn’t";
