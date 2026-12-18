import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, CardHeader, CardBody, Badge } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import api from "../actions/api";
import { formatDate } from "../utils/templates";

const LABELS = {
  draft: "Draft",
  pending_provider: "Waiting for provider",
  pending_legal: "Waiting for legal review",
  signed: "Signed",
  rejected: "Rejected",
  disputed: "In dispute"
};
const THEMES = { draft: "secondary", pending_provider: "warning", pending_legal: "info", signed: "success", rejected: "danger", disputed: "dark" };

const Contracts = () => {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.contracts()
      .then(res => setContracts(res.data))
      .catch(err => setError((err.response && err.response.data && err.response.data.message) || "Cannot reach the server"))
      .then(() => setLoading(false));
  }, []);

  const count = status => contracts.filter(c => c.status === status).length;

  return (
    <Container fluid className="main-content-container px-4 pb-4">
      <Row noGutters className="page-header py-4">
        <PageTitle sm="12" title="Contracts" subtitle="All roles" className="text-sm-left" />
      </Row>
      <Row>
        {["pending_provider", "pending_legal", "signed", "disputed"].map(s => (
          <Col md="3" xs="6" className="mb-4" key={s}>
            <Card small className="stats-card">
              <CardBody className="text-center py-3">
                <span className="text-uppercase text-muted d-block" style={{ fontSize: 12 }}>{LABELS[s]}</span>
                <h3 className="m-0">{count(s)}</h3>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
      <Card small className="mb-4">
        <CardHeader className="border-bottom"><h6 className="m-0">Contracts ({contracts.length})</h6></CardHeader>
        <CardBody className="p-0 pb-3">
          {error && <div className="text-danger p-3" role="alert">{error}</div>}
          <div className="table-responsive-wrap">
            <table className="table mb-0 responsive-table">
              <thead className="bg-light">
                <tr><th>Title</th><th>Client</th><th>Provider</th><th>Status</th><th>Created</th></tr>
              </thead>
              <tbody>
                {loading && <tr><td colSpan="5" className="empty">Loading...</td></tr>}
                {!loading && !error && contracts.length === 0 && <tr><td colSpan="5" className="empty">No contract yet.</td></tr>}
                {contracts.map(c => (
                  <tr key={c._id}>
                    <td data-label="Title"><strong>{c.title}</strong></td>
                    <td data-label="Client">{c.client && c.client.username}</td>
                    <td data-label="Provider">{c.provider ? c.provider.username : "-"}</td>
                    <td data-label="Status"><Badge theme={THEMES[c.status]}>{LABELS[c.status] || c.status}</Badge></td>
                    <td data-label="Created">{formatDate(c.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </Container>
  );
};

export default Contracts;
