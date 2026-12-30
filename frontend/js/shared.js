const $ = (s) => document.querySelector(s),
  page = $("#page"),
  input = $("input"),
  results = $("#results"),
  modal = $("dialog");
const row = (id, t, d) =>
  '<a class="row" href="#' + id + '"><b>' + t + "</b><small>" + d + " ↗</small></a>";
const list = (obj) =>
  Object.entries(obj)
    .map(([id, v]) => row(id, ...v))
    .join("");
const options = (labels, selected, fn) =>
  '<div class="options">' +
  labels
    .map(
      (label, n) =>
        '<button aria-pressed="' +
        (n === selected) +
        '" onclick="' +
        fn +
        "(" +
        n +
        ')">' +
        label +
        "</button>",
    )
    .join("") +
  "</div>";
let route,
  form = 0,
  plural = 0,
  passive = 0,
  subject = 0,
  answer = [];
const icon = (d) => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + d + '"/></svg>';
function readSetting(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem("lab." + key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function storeSetting(key, value) {
  try {
    localStorage.setItem("lab." + key, JSON.stringify(value));
  } catch {}
}
