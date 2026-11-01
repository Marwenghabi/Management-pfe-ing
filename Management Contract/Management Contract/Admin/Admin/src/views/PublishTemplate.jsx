import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Button } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import TemplateCard from "../components/common/TemplateCard";
import TemplateState from "../components/common/TemplateState";
import * as actions from "../actions/template";

const PublishTemplate = () => {
  const dispatch = useDispatch();
  const { list, loading, loaded, error } = useSelector(state => state.Template);

  useEffect(() => {
    dispatch(actions.fetchAll());
  }, [dispatch]);

  const toggle = template =>
    dispatch(actions.update(template._id, { published: !template.published })).catch(() => {});

  return (
    <Container fluid className="main-content-container px-4 pb-4">
      <Row noGutters className="page-header py-4">
        <PageTitle sm="6" title="Publish Template" subtitle="Visibility" className="text-sm-left" />
      </Row>

      <TemplateState
        loading={loading && !loaded}
        error={error}
        empty={list.length === 0}
        onRetry={() => dispatch(actions.fetchAll())}
        emptyText="No templates to publish yet."
      >
        <Row>
          {list.map(template => (
            <TemplateCard
              key={template._id}
              template={template}
              actions={
                <Button
                  size="sm"
                  theme={template.published ? "light" : "accent"}
                  disabled={loading}
                  onClick={() => toggle(template)}
                >
                  {template.published ? "Unpublish" : "Publish"}
                </Button>
              }
            />
          ))}
        </Row>
      </TemplateState>
    </Container>
  );
};

export default PublishTemplate;
