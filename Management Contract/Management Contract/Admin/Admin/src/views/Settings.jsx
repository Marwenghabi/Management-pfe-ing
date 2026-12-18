import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, CardHeader, CardBody, Badge, Button } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import { getUser, logout } from "../auth";

const Settings = () => {
  const user = getUser() || {};
  return (
    <Container fluid className="main-content-container px-4">
      <Row noGutters className="page-header py-4">
        <PageTitle title="Admin Profile" subtitle="Settings" sm="12" className="text-sm-left" />
      </Row>
      <Row>
        <Col md="6">
          <Card small className="mb-4">
            <CardHeader className="border-bottom"><h6 className="m-0">Account</h6></CardHeader>
            <CardBody>
              <p className="mb-2"><strong>Username</strong><br />{user.username}</p>
              <p className="mb-3"><strong>Role</strong><br /><Badge theme="dark">{user.role}</Badge></p>
              <Button theme="danger" outline tag={Link} to="/login" onClick={logout}>Sign out</Button>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Settings;
