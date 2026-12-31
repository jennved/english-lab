const cambridgeGrammar = "https://dictionary.cambridge.org/grammar/british-grammar/";
const britishCouncil = "https://learnenglish.britishcouncil.org/grammar/";

// Пара примеров для сравнения. В режиме reading обе фразы видны сразу.
function pairedExample(label, first, second) {
  const sample = ([line, translation, explanation]) => ({line, translation, explanation});
  return {label, ...sample(first), contrast: sample(second)};
}
