import React from "react";
import { Col, Card, CardBody, CardFooter, Badge } from "shards-react";
import { excerpt, formatDate, categoryLabel } from "../../utils/templates";
import { t } from "../../i18n";

const TemplateCard = ({ template, actions }) => (
  <Col lg="4" md="6" className="mb-4">
    <Card small className="card-post template-card h-100">
      <CardBody>
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Badge theme="light">{categoryLabel(template.category || "General")}</Badge>
          <Badge theme={template.published ? "success" : "warning"}>
            {template.published ? t("common.published") : t("common.draft")}
          </Badge>
        </div>
        <h5 className="card-title">{template.title}</h5>
        <p className="card-text text-muted">{excerpt(template.Description)}</p>
      </CardBody>
      <CardFooter className="border-top d-flex align-items-center">
        <small className="text-muted">{formatDate(template.createdAt)}</small>
        <div className="ml-auto template-card__actions">{actions}</div>
      </CardFooter>
    </Card>
  </Col>
);

export default TemplateCard;
