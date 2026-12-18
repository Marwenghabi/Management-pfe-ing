import React, { useEffect, useState } from "react";
import { Container, Row, Card, CardHeader, CardBody, Badge } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import api from "../actions/api";
import { formatDate } from "../utils/templates";
import { t, tm } from "../i18n";

const THEMES = { admin: "dark", client: "primary", fournisseur: "success", legal: "info" };

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.users()
      .then(res => setUsers(res.data))
      .catch(err => setError((err.response && tm(err.response.data && err.response.data.message)) || t("err.network")))
      .then(() => setLoading(false));
  }, []);

  return (
    <Container fluid className="main-content-container px-4 pb-4">
      <Row noGutters className="page-header py-4">
        <PageTitle sm="12" title={t("users.title")} subtitle={t("users.subtitle")} className="text-sm-left" />
      </Row>
      <Card small className="mb-4">
        <CardHeader className="border-bottom"><h6 className="m-0">{t("users.card", { n: users.length })}</h6></CardHeader>
        <CardBody className="p-0 pb-3">
          {error && <div className="text-danger p-3" role="alert">{error}</div>}
          <div className="table-responsive-wrap">
            <table className="table mb-0 responsive-table">
              <thead className="bg-light">
                <tr><th>{t("users.colUsername")}</th><th>{t("users.colRole")}</th><th>{t("users.colEmail")}</th><th>{t("users.colCreated")}</th></tr>
              </thead>
              <tbody>
                {loading && <tr><td colSpan="4" className="empty">{t("common.loading")}</td></tr>}
                {users.map(u => (
                  <tr key={u._id}>
                    <td data-label={t("users.colUsername")}><strong>{u.username}</strong></td>
                    <td data-label={t("users.colRole")}><Badge theme={THEMES[u.role]}>{t("role." + u.role)}</Badge></td>
                    <td data-label={t("users.colEmail")}>{u.email || "-"}</td>
                    <td data-label={t("users.colCreated")}>{formatDate(u.createdAt)}</td>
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

export default Users;
