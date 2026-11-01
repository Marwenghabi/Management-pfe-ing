export const DEFAULT_CATEGORIES = ["General", "Construction", "Event", "Services", "Legal"];

// Le contenu est du HTML produit par l'éditeur : on en tire un extrait lisible.
export const excerpt = (html, max = 220) => {
  const text = (html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return "No content yet.";
  return text.length > max ? text.slice(0, max).trim() + "…" : text;
};

export const formatDate = value => {
  if (!value) return "";
  const d = new Date(value);
  return isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};
