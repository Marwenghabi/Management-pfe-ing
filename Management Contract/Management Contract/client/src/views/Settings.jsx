import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, CardHeader, CardBody, Badge, Button } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import PreferenceToggles from "../components/PreferenceToggles";
import { getUser, logout } from "../api";
import { t } from "../i18n";

const Settings = () => {
  const user = getUser() || {};
  return (
    <Container fluid className="main-content-container px-4">
      <Row noGutters className="page-header py-4">
        <PageTitle title={t("settings.title")} subtitle={t("settings.subtitle")} sm="12" className="text-sm-left" />
      </Row>
      <Row>
        <Col lg="6" md="8">
          <Card small className="mb-4">
            <CardHeader className="border-bottom">
              <h6 className="m-0">{t("settings.account")}</h6>
            </CardHeader>
            <CardBody>
              <p className="mb-2"><strong>{t("settings.username")}</strong><br />{user.username}</p>
              <p className="mb-3">
                <strong>{t("settings.role")}</strong><br />
                <Badge theme="primary">{t("role." + user.role)}</Badge>
              </p>
              <p className="mb-3">
                <strong>{t("prefs.language")}</strong><br />
                <PreferenceToggles />
              </p>
              <Button theme="danger" outline tag={Link} to="/login" onClick={logout}>{t("settings.signOut")}</Button>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Settings;
