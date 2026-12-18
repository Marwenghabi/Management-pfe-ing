import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, CardBody, Badge } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import TemplateState from "../components/common/TemplateState";
import * as actions from "../actions/template";
import { formatDate, categoryLabel } from "../utils/templates";
import { t } from "../i18n";

const TableList = () => {
  const dispatch = useDispatch();
  const { list, loading, loaded, error } = useSelector(state => state.Template);

  useEffect(() => {
    dispatch(actions.fetchAll());
  }, [dispatch]);

  return (
    <Container fluid className="main-content-container px-4 pb-4">
      <Row noGutters className="page-header py-4">
        <PageTitle sm="6" title={t("table.title")} subtitle={t("table.subtitle")} className="text-sm-left" />
      </Row>

      <TemplateState
        loading={loading && !loaded}
        error={error}
        empty={list.length === 0}
        onRetry={() => dispatch(actions.fetchAll())}
      >
        <Row>
          <Col>
            <Card small className="mb-4">
              <CardBody className="p-0 pb-3">
                <div className="table-responsive-wrap">
                <table className="table mb-0 responsive-table">
                  <thead className="bg-light">
                    <tr>
                      <th className="border-0">#</th>
                      <th className="border-0">{t("table.colTitle")}</th>
                      <th className="border-0">{t("table.colCategory")}</th>
                      <th className="border-0">{t("table.colStatus")}</th>
                      <th className="border-0">{t("table.colCreated")}</th>
                      <th className="border-0" />
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((tpl, i) => (
                      <tr key={tpl._id}>
                        <td data-label="#">{i + 1}</td>
                        <td data-label="Title"><strong>{tpl.title}</strong></td>
                        <td data-label="Category">{categoryLabel(tpl.category || "General")}</td>
                        <td data-label="Status">
                          <Badge theme={tpl.published ? "success" : "warning"}>
                            {tpl.published ? t("common.published") : t("common.draft")}
                          </Badge>
                        </td>
                        <td data-label="Created">{formatDate(tpl.createdAt)}</td>
                        <td className="text-right">
                          <Link to={`/admin/CreateTemplate?id=${tpl._id}`}>{t("common.edit")}</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                </div>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </TemplateState>
    </Container>
  );
};

export default TableList;
