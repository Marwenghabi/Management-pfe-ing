import React from "react";
import { Container, Row } from "shards-react";
import PageTitle from "../components/common/PageTitle";

const Notifications = () => (
  <Container fluid className="main-content-container px-4">
    <Row noGutters className="page-header py-4">
      <PageTitle sm="6" title="Notifications" subtitle="Inbox" className="text-sm-left" />
    </Row>
    <p className="text-muted">No notifications.</p>
  </Container>
);

export default Notifications;
