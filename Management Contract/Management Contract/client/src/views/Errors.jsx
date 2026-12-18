import React from "react";
import { Container, Button } from "shards-react";
import { t } from "../i18n";

const Errors = () => (
  <Container fluid className="main-content-container px-4 pb-4">
    <div className="error">
      <div className="error__content">
        <h2>500</h2>
        <h3>{t("error.title")}</h3>
        <p>{t("error.text")}</p>
        <Button pill onClick={() => window.history.back()}>&larr; {t("error.back")}</Button>
      </div>
    </div>
  </Container>
);

export default Errors;
