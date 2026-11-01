import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, CardBody, Badge } from "shards-react";
import PageTitle from "../components/common/PageTitle";
import TemplateState from "../components/common/TemplateState";
import * as actions from "../actions/template";
import { formatDate } from "../utils/templates";

const TableList = () => {
  const dispatch = useDispatch();
  const { list, loading, loaded, error } = useSelector(state => state.Template);

  useEffect(() => {
    dispatch(actions.fetchAll());
  }, [dispatch]);

  return (
    <Container fluid className="main-content-container px-4 pb-4">
      <Row noGutters className="page-header py-4">
        <PageTitle sm="6" title="Table List" subtitle="All templates" className="text-sm-left" />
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
                <table className="table mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="border-0">#</th>
                      <th className="border-0">Title</th>
                      <th className="border-0">Category</th>
                      <th className="border-0">Status</th>
                      <th className="border-0">Created</th>
                      <th className="border-0" />
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((t, i) => (
                      <tr key={t._id}>
                        <td>{i + 1}</td>
                        <td>{t.title}</td>
                        <td>{t.category || "General"}</td>
                        <td>
                          <Badge theme={t.published ? "success" : "warning"}>
                            {t.published ? "Published" : "Draft"}
                          </Badge>
                        </td>
                        <td>{formatDate(t.createdAt)}</td>
                        <td className="text-right">
                          <Link to={`/admin/CreateTemplate?id=${t._id}`}>Edit</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </TemplateState>
    </Container>
  );
};

export default TableList;
