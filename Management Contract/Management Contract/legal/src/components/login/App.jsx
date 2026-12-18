import React from "react";
import "./App.scss";
import PreferenceToggles from "../PreferenceToggles";

// Mise en page de la connexion : carte centrée (le formulaire arrive via children)
const LoginLayout = ({ children }) => (
  <div className="auth-page">
    <PreferenceToggles className="prefs--floating" />
    <div className="auth-card">{children}</div>
  </div>
);

export default LoginLayout;
