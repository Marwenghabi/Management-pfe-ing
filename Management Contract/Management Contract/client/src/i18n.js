// Traductions FR / EN (sans dépendance externe).
// t("clé", { variable }) renvoie le texte dans la langue courante ; tm(message) traduit les erreurs de l'API.
import { LOCALES } from "./locales";

const LANG_KEY = "mc_lang";
export const LANGS = ["fr", "en"];

const detect = () => {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch (e) {
    /* stockage indisponible */
  }
  return (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
};

let lang = detect();
const listeners = new Set();
document.documentElement.setAttribute("lang", lang);

export const getLang = () => lang;

export const setLang = next => {
  if (!LANGS.includes(next) || next === lang) return;
  lang = next;
  try {
    localStorage.setItem(LANG_KEY, next);
  } catch (e) {
    /* ignore */
  }
  document.documentElement.setAttribute("lang", next);
  listeners.forEach(fn => fn(next));
};

export const onLangChange = fn => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export const t = (key, vars) => {
  let text = (LOCALES[lang] && LOCALES[lang][key]) || LOCALES.en[key] || key;
  if (vars) Object.keys(vars).forEach(k => (text = text.split("{" + k + "}").join(vars[k])));
  return text;
};

// Messages d'erreur renvoyés par l'API (en anglais) -> texte traduit.
const PATTERNS = [
  [/^Forbidden for role (.+)$/, "err.forbidden"],
  [/^Action (.+) impossible from (.+)$/, "err.transition"]
];
export const tm = message => {
  if (!message) return message;
  const exact = "err." + message;
  if (LOCALES.en[exact]) return t(exact);
  for (const [re, key] of PATTERNS) {
    const m = message.match(re);
    if (m) return t(key, { a: m[1], b: m[2] });
  }
  return message;
};

// Date lisible dans la langue courante
export const formatDate = value => {
  if (!value) return "-";
  const d = new Date(value);
  return isNaN(d) ? "-" : d.toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { day: "2-digit", month: "short", year: "numeric" });
};
