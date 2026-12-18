import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Container, Row, Button } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import TemplateCard from "../components/common/TemplateCard";
import TemplateState from "../components/common/TemplateState";
import * as actions from "../actions/template";
import { t } from "../i18n";

const ManagerTemplate = ({ history }) => {
  const dispatch = useDispatch();
  const { list, loading, loaded, error } = useSelector(state => state.Template);

  useEffect(() => {
    dispatch(actions.fetchAll());
  }, [dispatch]);

  const remove = template => {
    if (!window.confirm(t("manager.confirmDelete", { title: template.title }))) return;
    dispatch(actions.Delete(template._id)).catch(() => {});
  };

  return (
    <Container fluid className="main-content-container px-4 pb-4">
      <Row noGutters className="page-header py-4">
        <PageTitle sm="6" title={t("manager.title")} subtitle={t("manager.subtitle")} className="text-sm-left" />
        <div className="ml-auto d-flex align-items-center">
          <Button theme="accent" tag={Link} to="/admin/CreateTemplate">
            {t("common.newTemplate")}
          </Button>
        </div>
      </Row>

      <TemplateState
        loading={loading && !loaded}
        error={error}
        empty={list.length === 0}
        onRetry={() => dispatch(actions.fetchAll())}
        emptyText={t("manager.empty")}
      >
        <Row>
          {list.map(template => (
            <TemplateCard
              key={template._id}
              template={template}
              actions={
                <>
                  <Button
                    outline
                    theme="accent"
                    size="sm"
                    className="mr-2"
                    onClick={() => history.push(`/admin/CreateTemplate?id=${template._id}`)}
                  >
                    {t("common.edit")}
                  </Button>
                  <Button outline theme="danger" size="sm" onClick={() => remove(template)}>
                    {t("common.delete")}
                  </Button>
                </>
              }
            />
          ))}
        </Row>
      </TemplateState>
    </Container>
  );
};

export default ManagerTemplate;
