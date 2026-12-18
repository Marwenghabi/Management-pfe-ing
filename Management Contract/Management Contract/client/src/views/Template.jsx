import React from "react";
import { Container, Row, Col, Card, CardBody, CardFooter, Badge } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import { api } from "../api";
import { t } from "../i18n";

// Convertit le HTML de l'éditeur en texte brut (sans exécuter de HTML)
const toText = html => new DOMParser().parseFromString(html || "", "text/html").body.textContent.trim();

// Les catégories par défaut sont stockées en anglais : affichage traduit
const categoryLabel = name => {
  const key = "cat." + name;
  return t(key) === key ? name : t(key);
};

// Modèles de contrat publiés par l'administrateur (lecture seule)
class Template extends React.Component {
  state = { templates: [], loading: true, error: "" };

  async componentDidMount() {
    try {
      const all = await api("/Template");
      this.setState({ templates: all.filter(x => x.published), loading: false });
    } catch (e) {
      this.setState({ error: e.message, loading: false });
    }
  }

  render() {
    const { templates, loading, error } = this.state;
    return (
      <Container fluid className="main-content-container px-4">
        <Row noGutters className="page-header py-4">
          <PageTitle sm="12" title={t("tpl.title")} subtitle={t("tpl.subtitle")} className="text-sm-left" />
        </Row>
        {error && <div className="text-danger mb-3" role="alert">{error}</div>}
        {loading && <p className="text-muted">{t("tpl.loading")}</p>}
        {!loading && !error && templates.length === 0 && <p className="text-muted">{t("tpl.empty")}</p>}
        <Row>
          {templates.map(x => (
            <Col lg="4" md="6" key={x._id}>
              <Card small className="card-post mb-4">
                <CardBody>
                  <h5 className="card-title">{x.title}</h5>
                  <p className="card-text text-muted">{toText(x.Description) || t("tpl.noDescription")}</p>
                </CardBody>
                <CardFooter className="border-top">
                  <Badge theme="light">{categoryLabel(x.category || "General")}</Badge>
                </CardFooter>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    );
  }
}
export default Template;
