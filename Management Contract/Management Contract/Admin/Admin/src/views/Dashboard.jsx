import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, CardBody, CardHeader, Badge, Button } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import TemplateState from "../components/common/TemplateState";
import * as actions from "../actions/template";
import { formatDate } from "../utils/templates";
import { t } from "../i18n";

const Stat = ({ label, value, theme }) => (
  <Col md="4" sm="6" className="mb-4">
    <Card small className="stats-card">
      <CardBody className="text-center py-4">
        <span className="text-uppercase text-muted d-block mb-1" style={{ fontSize: 12 }}>
          {label}
        </span>
        <h2 className={`m-0 text-${theme}`}>{value}</h2>
      </CardBody>
    </Card>
  </Col>
);

const Dashboard = () => {
  const dispatch = useDispatch();
  const { list, loading, loaded, error } = useSelector(state => state.Template);

  useEffect(() => {
    dispatch(actions.fetchAll());
  }, [dispatch]);

  const published = list.filter(x => x.published).length;
  const recent = list.slice(0, 5);

  return (
    <Container fluid className="main-content-container px-4 pb-4">
      <Row noGutters className="page-header py-4">
        <PageTitle sm="6" title={t("nav.dashboard")} subtitle={t("dash.subtitle")} className="text-sm-left" />
        <div className="ml-auto d-flex align-items-center">
          <Button theme="accent" tag={Link} to="/admin/CreateTemplate">
            {t("common.newTemplate")}
          </Button>
        </div>
      </Row>

      <Row>
        <Stat label={t("dash.templates")} value={list.length} theme="primary" />
        <Stat label={t("dash.published")} value={published} theme="success" />
        <Stat label={t("dash.drafts")} value={list.length - published} theme="warning" />
      </Row>

      <Card small className="mb-4">
        <CardHeader className="border-bottom">
          <h6 className="m-0">{t("dash.recent")}</h6>
        </CardHeader>
        <CardBody>
          <TemplateState
            loading={loading && !loaded}
            error={error}
            empty={recent.length === 0}
            onRetry={() => dispatch(actions.fetchAll())}
            emptyText={t("common.noTemplates")}
          >
            <ul className="list-unstyled m-0">
              {recent.map(tpl => (
                <li key={tpl._id} className="d-flex align-items-center py-2 border-bottom">
                  <Link to={`/admin/CreateTemplate?id=${tpl._id}`}>{tpl.title}</Link>
                  <Badge theme={tpl.published ? "success" : "warning"} className="ml-3">
                    {tpl.published ? t("common.published") : t("common.draft")}
                  </Badge>
                  <small className="text-muted ml-auto">{formatDate(tpl.createdAt)}</small>
                </li>
              ))}
            </ul>
          </TemplateState>
        </CardBody>
      </Card>
    </Container>
  );
};

export default Dashboard;
