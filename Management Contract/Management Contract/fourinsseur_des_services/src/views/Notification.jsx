import React from "react";
import { Container, Row, Card, CardBody } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import { t } from "../i18n";

const Notification = () => (
  <Container fluid className="main-content-container px-4">
    <Row noGutters className="page-header py-4">
      <PageTitle sm="12" title={t("notif.title")} subtitle={t("notif.subtitle")} className="text-sm-left" />
    </Row>
    <Card small className="mb-4">
      <CardBody className="text-center text-muted py-5">{t("notif.empty")}</CardBody>
    </Card>
  </Container>
);

export default Notification;
