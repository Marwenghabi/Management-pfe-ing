import React, { useState } from "react";
import { getLang, setLang, LANGS, t } from "../i18n";
import { getTheme, toggleTheme } from "../theme";

const Sun = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const Moon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

// Sélecteur de langue (FR | EN) + bouton clair/sombre
const PreferenceToggles = ({ className = "" }) => {
  const [theme, setThemeState] = useState(getTheme());
  const lang = getLang();
  const dark = theme === "dark";

  return (
    <div className={"prefs " + className}>
      <div className="prefs__lang" role="group" aria-label={t("prefs.language")}>
        {LANGS.map(l => (
          <button
            key={l}
            type="button"
            className={"prefs__btn" + (l === lang ? " is-active" : "")}
            aria-pressed={l === lang}
            onClick={() => setLang(l)}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="prefs__btn prefs__theme"
        aria-label={dark ? t("prefs.lightMode") : t("prefs.darkMode")}
        title={dark ? t("prefs.lightMode") : t("prefs.darkMode")}
        onClick={() => setThemeState(toggleTheme())}
      >
        {dark ? <Sun /> : <Moon />}
      </button>
    </div>
  );
};

export default PreferenceToggles;
