import { t, getLang } from "../i18n";

export const DEFAULT_CATEGORIES = ["General", "Construction", "Event", "Services", "Legal"];

// Le contenu est du HTML produit par l'éditeur : on en tire un extrait lisible.
export const excerpt = (html, max = 220) => {
  const text = (html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return t("common.noContent");
  return text.length > max ? text.slice(0, max).trim() + "…" : text;
};

export const formatDate = value => {
  if (!value) return "";
  const d = new Date(value);
  return isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString(getLang() === "fr" ? "fr-FR" : "en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

// Les catégories par défaut sont stockées en anglais : on les affiche traduites.
export const categoryLabel = name => (DEFAULT_CATEGORIES.includes(name) ? t("cat." + name) : name);
