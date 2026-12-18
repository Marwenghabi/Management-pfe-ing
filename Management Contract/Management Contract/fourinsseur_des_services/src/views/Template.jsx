import React from "react";
import { Container, Row, Col, Card, CardBody, CardFooter, Badge } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import { api } from "../api";

// Convertit le HTML de l'éditeur en texte brut (sans exécuter de HTML)
const toText = html => new DOMParser().parseFromString(html || "", "text/html").body.textContent.trim();

// Modèles de contrat publiés par l'administrateur (lecture seule)
class Template extends React.Component {
  state = { templates: [], loading: true, error: "" };

  async componentDidMount() {
    try {
      const all = await api("/Template");
      this.setState({ templates: all.filter(t => t.published), loading: false });
    } catch (e) {
      this.setState({ error: e.message, loading: false });
    }
  }

  render() {
    const { templates, loading, error } = this.state;
    return (
      <Container fluid className="main-content-container px-4">
        <Row noGutters className="page-header py-4">
          <PageTitle sm="12" title="Templates" subtitle="Published by the administrator" className="text-sm-left" />
        </Row>
        {error && <div className="text-danger mb-3" role="alert">{error}</div>}
        {loading && <p className="text-muted">Loading...</p>}
        {!loading && !error && templates.length === 0 && <p className="text-muted">No published template yet.</p>}
        <Row>
          {templates.map(t => (
            <Col lg="4" md="6" key={t._id}>
              <Card small className="card-post mb-4">
                <CardBody>
                  <h5 className="card-title">{t.title}</h5>
                  <p className="card-text text-muted">{toText(t.Description) || "No description."}</p>
                </CardBody>
                <CardFooter className="border-top">
                  <Badge theme="light">{t.category || "General"}</Badge>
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
