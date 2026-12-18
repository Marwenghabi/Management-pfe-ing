import React from "react";
import { Container, Row, Col, Card, CardHeader, CardBody, Button, Badge } from "shards-react";
import PageTitle from "./common/PageTitle";
import { api, getUser } from "../api";
import { t } from "../i18n";

const THEMES = { draft: "secondary", pending_provider: "warning", pending_legal: "info", signed: "success", rejected: "danger", disputed: "dark" };

// Actions disponibles selon le rôle et le statut (le backend revérifie tout)
function actionsFor(role, status) {
  const a = [];
  if (role === "client" && status === "draft") a.push(["submit", t("action.submit"), "accent"], ["delete", t("action.delete"), "danger"]);
  if (role === "fournisseur" && status === "pending_provider") a.push(["accept", t("action.accept"), "success"], ["reject", t("action.reject"), "danger"]);
  if (role === "legal" && status === "pending_legal") a.push(["accept", t("action.approve"), "success"], ["reject", t("action.reject"), "danger"]);
  if ((role === "client" || role === "fournisseur") && status === "signed") a.push(["dispute", t("action.dispute"), "warning"]);
  return a;
}

export default class ContractTable extends React.Component {
  state = { contracts: [], loading: true, error: "" };

  componentDidMount() {
    this.load();
  }

  load = async () => {
    try {
      this.setState({ contracts: await api("/Contract"), loading: false, error: "" });
    } catch (e) {
      this.setState({ error: e.message, loading: false });
    }
  };

  run = async (contract, action) => {
    try {
      if (action === "delete") {
        if (!window.confirm(t("contracts.confirmDelete"))) return;
        await api("/Contract/" + contract._id, { method: "DELETE" });
      } else {
        await api("/Contract/" + contract._id + "/" + action, { method: "POST", body: {} });
      }
      this.load();
    } catch (e) {
      this.setState({ error: e.message });
    }
  };

  render() {
    const { contracts, loading, error } = this.state;
    const role = (getUser() || {}).role;
    return (
      <Container fluid className="main-content-container px-4">
        <Row noGutters className="page-header py-4">
          <PageTitle sm="12" title={this.props.title} subtitle={this.props.subtitle} className="text-sm-left" />
        </Row>
        <Row>
          <Col>
            <Card small className="mb-4">
              <CardHeader className="border-bottom">
                <h6 className="m-0">{t("contracts.card")}</h6>
              </CardHeader>
              <CardBody className="p-0 pb-3">
                {error && <div className="text-danger p-3" role="alert">{error}</div>}
                <div className="table-responsive-wrap">
                <table className="table mb-0 contracts-table">
                  <thead className="bg-light">
                    <tr>
                      <th className="border-0">{t("contracts.colTitle")}</th>
                      <th className="border-0">{t("contracts.colClient")}</th>
                      <th className="border-0">{t("contracts.colProvider")}</th>
                      <th className="border-0">{t("contracts.colStatus")}</th>
                      <th className="border-0">{t("contracts.colActions")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading && <tr><td colSpan="5" className="empty">{t("contracts.loading")}</td></tr>}
                    {!loading && contracts.length === 0 && <tr><td colSpan="5" className="empty">{t("contracts.empty")}</td></tr>}
                    {contracts.map(c => (
                      <tr key={c._id}>
                        <td data-label={t("contracts.colTitle")}><strong>{c.title}</strong></td>
                        <td data-label={t("contracts.colClient")}>{c.client && c.client.username}</td>
                        <td data-label={t("contracts.colProvider")}>{c.provider ? c.provider.username : "-"}</td>
                        <td data-label={t("contracts.colStatus")}><Badge theme={THEMES[c.status]}>{t("status." + c.status)}</Badge></td>
                        <td className="actions">
                          {actionsFor(role, c.status).map(([action, label, theme]) => (
                            <Button key={action} size="sm" outline theme={theme} className="mr-1" onClick={() => this.run(c, action)}>
                              {label}
                            </Button>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }
}
