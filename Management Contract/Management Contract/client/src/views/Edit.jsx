import React from "react";
import {
  Card,
  CardHeader,
  ListGroup,
  ListGroupItem,
  Row,
  Col,
  Form,
  FormInput,
  FormSelect,
  Container,
  FormTextarea,
  Button
} from "shards-react";
import PageTitle from "../components/common/PageTitle";
import { t } from "../i18n";

// Maquette : l'édition d'un contrat n'est pas encore reliée à l'API
class Edit extends React.Component {
  render() {
    return (
      <Container fluid className="main-content-container px-4">
        <Row noGutters className="page-header py-4">
          <PageTitle title={t("edit.title")} subtitle={t("edit.subtitle")} md="12" className="ml-sm-auto mr-sm-auto" />
        </Row>
        <Card small className="mb-4">
          <CardHeader className="border-bottom">
            <h3>{t("edit.heading")}</h3>
          </CardHeader>
          <ListGroup flush>
            <ListGroupItem className="p-3">
              <Form onSubmit={e => e.preventDefault()}>
                <Row form>
                  <Col md="6" className="form-group">
                    <label htmlFor="feFirstName">{t("edit.firstName")}</label>
                    <FormInput id="feFirstName" placeholder={t("edit.firstName")} />
                  </Col>
                  <Col md="6" className="form-group">
                    <label htmlFor="feLastName">{t("edit.lastName")}</label>
                    <FormInput id="feLastName" placeholder={t("edit.lastName")} />
                  </Col>
                </Row>
                <Row form>
                  <Col md="6" className="form-group">
                    <label htmlFor="feEmail">{t("edit.email")}</label>
                    <FormInput type="email" id="feEmail" placeholder={t("edit.email")} />
                  </Col>
                  <Col md="6" className="form-group">
                    <label htmlFor="feAddress">{t("edit.address")}</label>
                    <FormInput id="feAddress" placeholder={t("edit.address")} />
                  </Col>
                </Row>
                <Row form>
                  <Col md="6" className="form-group">
                    <label htmlFor="feCity">{t("edit.city")}</label>
                    <FormInput id="feCity" placeholder={t("edit.city")} />
                  </Col>
                  <Col md="4" className="form-group">
                    <label htmlFor="feZipCode">{t("edit.zip")}</label>
                    <FormInput id="feZipCode" placeholder={t("edit.zip")} />
                  </Col>
                </Row>
                <Row form>
                  <Col md="4" className="form-group">
                    <label htmlFor="feProvider">{t("new.provider")}</label>
                    <FormSelect id="feProvider">
                      <option>{t("new.choose")}</option>
                    </FormSelect>
                  </Col>
                </Row>
                <Row form>
                  <Col md="12" className="form-group">
                    <label htmlFor="feDescription">{t("new.description")}</label>
                    <FormTextarea id="feDescription" rows="5" />
                  </Col>
                </Row>
                <Button type="submit" theme="cyan">{t("edit.submit")}</Button>
              </Form>
            </ListGroupItem>
          </ListGroup>
        </Card>
      </Container>
    );
  }
}
export default Edit;
