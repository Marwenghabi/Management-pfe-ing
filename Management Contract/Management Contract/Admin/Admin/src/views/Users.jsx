import React, { useEffect, useState } from "react";
import { Container, Row, Card, CardHeader, CardBody, Badge } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import api from "../actions/api";
import { formatDate } from "../utils/templates";

const THEMES = { admin: "dark", client: "primary", fournisseur: "success", legal: "info" };

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.users()
      .then(res => setUsers(res.data))
      .catch(err => setError((err.response && err.response.data && err.response.data.message) || "Cannot reach the server"))
      .then(() => setLoading(false));
  }, []);

  return (
    <Container fluid className="main-content-container px-4 pb-4">
      <Row noGutters className="page-header py-4">
        <PageTitle sm="12" title="Users" subtitle="Accounts by role" className="text-sm-left" />
      </Row>
      <Card small className="mb-4">
        <CardHeader className="border-bottom"><h6 className="m-0">Users ({users.length})</h6></CardHeader>
        <CardBody className="p-0 pb-3">
          {error && <div className="text-danger p-3" role="alert">{error}</div>}
          <div className="table-responsive-wrap">
            <table className="table mb-0 responsive-table">
              <thead className="bg-light">
                <tr><th>Username</th><th>Role</th><th>Email</th><th>Created</th></tr>
              </thead>
              <tbody>
                {loading && <tr><td colSpan="4" className="empty">Loading...</td></tr>}
                {users.map(u => (
                  <tr key={u._id}>
                    <td data-label="Username"><strong>{u.username}</strong></td>
                    <td data-label="Role"><Badge theme={THEMES[u.role]}>{u.role}</Badge></td>
                    <td data-label="Email">{u.email || "-"}</td>
                    <td data-label="Created">{formatDate(u.createdAt)}</td>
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
