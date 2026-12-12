import { isLang, type Lang } from "./i18n";

const UI_KEY = "m3e:ui";

function readUi(): Record<string, unknown> {
  try {
    const ui: unknown = JSON.parse(localStorage.getItem(UI_KEY) ?? "null");
    if (ui && typeof ui === "object" && !Array.isArray(ui)) return ui as Record<string, unknown>;
  } catch {}
  return {};
}

/** the language the last visit chose, else the closest one to the browser's */
export function preferredLang(): Lang {
  const { lang } = readUi();
  if (isLang(lang)) return lang;
  const language = (navigator.language ?? "").toLowerCase();
  return language.startsWith("zh") ? "zh" : language.startsWith("ko") ? "ko" : language.startsWith("ja") ? "ja" : "en";
}

/** keeps a language chosen outside the editor, leaving the rest of the stored interface state alone */
export function rememberLang(lang: Lang) {
  try {
    localStorage.setItem(UI_KEY, JSON.stringify({ ...readUi(), lang }));
  } catch {}
}
