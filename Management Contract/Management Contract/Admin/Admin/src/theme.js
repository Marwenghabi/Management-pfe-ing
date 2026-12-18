// Mode clair / sombre : attribut data-theme sur <html>, mémorisé dans localStorage.
// Par défaut : préférence du système.
const THEME_KEY = "mc_theme";

const detect = () => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch (e) {
    /* stockage indisponible */
  }
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

let theme = detect();
document.documentElement.setAttribute("data-theme", theme);

export const getTheme = () => theme;

export const setTheme = next => {
  theme = next === "dark" ? "dark" : "light";
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {
    /* ignore */
  }
  document.documentElement.setAttribute("data-theme", theme);
  return theme;
};

export const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
