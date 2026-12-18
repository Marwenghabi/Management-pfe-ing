import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, CardHeader, CardBody, Badge } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import api from "../actions/api";
import { formatDate } from "../utils/templates";
import { t, tm } from "../i18n";

const THEMES = { draft: "secondary", pending_provider: "warning", pending_legal: "info", signed: "success", rejected: "danger", disputed: "dark" };

const Contracts = () => {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.contracts()
      .then(res => setContracts(res.data))
      .catch(err => setError((err.response && tm(err.response.data && err.response.data.message)) || t("err.network")))
      .then(() => setLoading(false));
  }, []);

  const count = status => contracts.filter(c => c.status === status).length;

  return (
    <Container fluid className="main-content-container px-4 pb-4">
      <Row noGutters className="page-header py-4">
        <PageTitle sm="12" title={t("contracts.title")} subtitle={t("contracts.subtitle")} className="text-sm-left" />
      </Row>
      <Row className="stat-row">
        {["pending_provider", "pending_legal", "signed", "disputed"].map(s => (
          <Col md="3" sm="6" className="mb-4 stat-col col-xs-6" key={s}>
            <Card small className="stats-card">
              <CardBody className="text-center py-3">
                <span className="text-uppercase text-muted d-block" style={{ fontSize: 12 }}>{t("status." + s)}</span>
                <h3 className="m-0">{count(s)}</h3>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
      <Card small className="mb-4">
        <CardHeader className="border-bottom"><h6 className="m-0">{t("contracts.card", { n: contracts.length })}</h6></CardHeader>
        <CardBody className="p-0 pb-3">
          {error && <div className="text-danger p-3" role="alert">{error}</div>}
          <div className="table-responsive-wrap">
            <table className="table mb-0 responsive-table">
              <thead className="bg-light">
                <tr><th>{t("contracts.colTitle")}</th><th>{t("contracts.colClient")}</th><th>{t("contracts.colProvider")}</th><th>{t("contracts.colStatus")}</th><th>{t("contracts.colCreated")}</th></tr>
              </thead>
              <tbody>
                {loading && <tr><td colSpan="5" className="empty">{t("common.loading")}</td></tr>}
                {!loading && !error && contracts.length === 0 && <tr><td colSpan="5" className="empty">{t("contracts.empty")}</td></tr>}
                {contracts.map(c => (
                  <tr key={c._id}>
                    <td data-label={t("contracts.colTitle")}><strong>{c.title}</strong></td>
                    <td data-label={t("contracts.colClient")}>{c.client && c.client.username}</td>
                    <td data-label={t("contracts.colProvider")}>{c.provider ? c.provider.username : "-"}</td>
                    <td data-label={t("contracts.colStatus")}><Badge theme={THEMES[c.status]}>{t("status." + c.status)}</Badge></td>
                    <td data-label={t("contracts.colCreated")}>{formatDate(c.createdAt)}</td>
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
