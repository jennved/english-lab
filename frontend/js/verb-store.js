// Небольшой учебный набор. Локальные статьи служат резервом.
async function loadVerbCatalog({ url, publishableKey }) {
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) ||
      !publishableKey.startsWith("sb_publishable_")) return;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const columns = "base,third_person,past,participle,gerund,ru,tail,present_ru,past_ru,future_ru";
    const response = await fetch(url + "/rest/v1/lab_verbs?select=" + columns +
      "&published=eq.true&order=base.asc&limit=500", {
      headers: { apikey: publishableKey }, signal: controller.signal
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const rows = await response.json();
    if (!Array.isArray(rows)) throw new Error("Некорректный ответ");
    for (const item of rows) {
      // Текущие шаблоны используют innerHTML. Принимаем только простой текст.
      if (!columns.split(",").every(k => typeof item?.[k] === "string" &&
          /^[a-zа-яё ,.'’–-]{1,160}$/iu.test(item[k]) && item[k].trim())) continue;
      const {base, third_person, past, participle, gerund, ru, tail} = item;
      if (!/^[a-z]+$/.test(base) || (base in titles && !entries[base]?.forms) ||
          base in Object.prototype) continue;
      const forms = [third_person, past, participle, gerund];
      if (!entries[base]) {
        keys.push(base);
        titles[base] = base;
        groups[dictionaryGroup][2]["Поиск по слову"].push(base);
      }
      entries[base] = {base, forms, ru, tail, topic: entries[base]?.topic || "tense10",
        examples: [item.present_ru, item.past_ru, item.future_ru]};
      verbs[base] = forms;
    }
  } catch {
    console.warn("Supabase недоступен. Используется встроенный словарь.");
  } finally {
    clearTimeout(timer);
  }
}
