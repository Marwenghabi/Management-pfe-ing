import React from "react";
import { Container, Row, Col, Card, CardHeader, CardBody, Button, Badge } from "shards-react";
import PageTitle from "./common/PageTitle";
import { api, getUser } from "../api";

const LABELS = {
  draft: "Draft",
  pending_provider: "Waiting for provider",
  pending_legal: "Waiting for legal review",
  signed: "Signed",
  rejected: "Rejected",
  disputed: "In dispute"
};
const THEMES = { draft: "secondary", pending_provider: "warning", pending_legal: "info", signed: "success", rejected: "danger", disputed: "dark" };

// Actions disponibles selon le rôle et le statut (le backend revérifie tout)
function actionsFor(role, status) {
  const a = [];
  if (role === "client" && status === "draft") a.push(["submit", "Submit", "accent"], ["delete", "Delete", "danger"]);
  if (role === "fournisseur" && status === "pending_provider") a.push(["accept", "Accept", "success"], ["reject", "Reject", "danger"]);
  if (role === "legal" && status === "pending_legal") a.push(["accept", "Approve & sign", "success"], ["reject", "Reject", "danger"]);
  if ((role === "client" || role === "fournisseur") && status === "signed") a.push(["dispute", "Open dispute", "warning"]);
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
        if (!window.confirm("Delete this draft?")) return;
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
                <h6 className="m-0">Contracts</h6>
              </CardHeader>
              <CardBody className="p-0 pb-3">
                {error && <div className="text-danger p-3" role="alert">{error}</div>}
                <div className="table-responsive-wrap">
                <table className="table mb-0 contracts-table">
                  <thead className="bg-light">
                    <tr>
                      <th className="border-0">Title</th>
                      <th className="border-0">Client</th>
                      <th className="border-0">Provider</th>
                      <th className="border-0">Status</th>
                      <th className="border-0">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading && <tr><td colSpan="5" className="empty">Loading...</td></tr>}
                    {!loading && contracts.length === 0 && <tr><td colSpan="5" className="empty">No contract yet.</td></tr>}
                    {contracts.map(c => (
                      <tr key={c._id}>
                        <td data-label="Title"><strong>{c.title}</strong></td>
                        <td data-label="Client">{c.client && c.client.username}</td>
                        <td data-label="Provider">{c.provider ? c.provider.username : "-"}</td>
                        <td data-label="Status"><Badge theme={THEMES[c.status]}>{LABELS[c.status] || c.status}</Badge></td>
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
