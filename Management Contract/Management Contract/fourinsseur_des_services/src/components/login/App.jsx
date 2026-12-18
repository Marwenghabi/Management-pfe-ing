import React from "react";
import "./App.scss";

// Mise en page de la connexion : carte centrée (le formulaire arrive via children)
const LoginLayout = ({ children }) => (
  <div className="auth-page">
    <div className="auth-card">{children}</div>
  </div>
);

export default LoginLayout;
