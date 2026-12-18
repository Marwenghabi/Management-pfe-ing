import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, CardHeader, CardBody, Badge, Button } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import { getUser, getToken, logout } from "../auth";
import { t, getLang, setLang, LANGS } from "../i18n";
import { getTheme, setTheme } from "../theme";

// Heure d'expiration lue dans le jeton JWT (champ exp, en secondes)
const sessionExpiry = () => {
  try {
    const payload = JSON.parse(atob(getToken().split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return payload.exp ? new Date(payload.exp * 1000) : null;
  } catch (e) {
    return null;
  }
};

const Sun = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const Moon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

// Choix exclusif présenté comme un bouton segmenté
const Segmented = ({ options, value, onChange, label }) => (
  <div className="segmented" role="group" aria-label={label}>
    {options.map(o => (
      <button
        key={o.value}
        type="button"
        className={"segmented__btn" + (o.value === value ? " is-active" : "")}
        aria-pressed={o.value === value}
        onClick={() => onChange(o.value)}
      >
        {o.icon} {o.label}
      </button>
    ))}
  </div>
);

const Settings = () => {
  const user = getUser() || {};
  const [theme, setThemeState] = useState(getTheme());
  const lang = getLang();
  const expiry = sessionExpiry();
  const initial = (user.username || "?").charAt(0).toUpperCase();

  return (
    <Container fluid className="main-content-container px-4 pb-4">
      <Row noGutters className="page-header py-4">
        <PageTitle title={t("settings.title")} subtitle={t("settings.subtitle")} sm="12" className="text-sm-left" />
      </Row>

      <Row>
        <Col md="4" className="mb-4">
          <Card small className="profile-card h-100">
            <CardBody className="text-center">
              <div className="profile-card__avatar" aria-hidden="true">{initial}</div>
              <h4 className="profile-card__name">{user.username}</h4>
              <Badge theme="dark">{t("role." + user.role)}</Badge>
              <p className="text-muted profile-card__hint">{t("settings.sessionActive", { name: user.username })}</p>
            </CardBody>
          </Card>
        </Col>

        <Col md="8" className="mb-4">
          <Card small className="mb-4">
            <CardHeader className="border-bottom">
              <h6 className="m-0">{t("settings.preferences")}</h6>
              <small className="text-muted">{t("settings.preferencesHint")}</small>
            </CardHeader>
            <CardBody className="p-0">
              <div className="setting-row">
                <div>
                  <div className="setting-row__label">{t("settings.language")}</div>
                  <div className="setting-row__hint">{t("settings.languageHint")}</div>
                </div>
                <Segmented
                  label={t("settings.language")}
                  value={lang}
                  onChange={setLang}
                  options={LANGS.map(l => ({ value: l, label: l.toUpperCase() }))}
                />
              </div>
              <div className="setting-row">
                <div>
                  <div className="setting-row__label">{t("settings.theme")}</div>
                  <div className="setting-row__hint">{t("settings.themeHint")}</div>
                </div>
                <Segmented
                  label={t("settings.theme")}
                  value={theme}
                  onChange={v => {
                    setTheme(v);
                    setThemeState(v);
                  }}
                  options={[
                    { value: "light", label: t("settings.light"), icon: <Sun /> },
                    { value: "dark", label: t("settings.dark"), icon: <Moon /> }
                  ]}
                />
              </div>
            </CardBody>
          </Card>

          <Card small>
            <CardHeader className="border-bottom">
              <h6 className="m-0">{t("settings.session")}</h6>
            </CardHeader>
            <CardBody className="p-0">
              <div className="setting-row">
                <div>
                  <div className="setting-row__label">{t("settings.signOut")}</div>
                  <div className="setting-row__hint">
                    {t("settings.signOutHint")}
                    {expiry ? " " + t("settings.sessionExpires", { time: expiry.toLocaleTimeString(lang === "fr" ? "fr-FR" : "en-GB", { hour: "2-digit", minute: "2-digit" }) }) : ""}
                  </div>
                </div>
                <Button theme="danger" outline tag={Link} to="/login" onClick={logout}>
                  {t("settings.signOut")}
                </Button>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Settings;
