import React from "react";
import {
  Card,
  CardHeader,
  ListGroup,
  ListGroupItem,
  Row,
  Container,
  Col,
  Form,
  FormGroup,
  FormInput,
  FormSelect,
  FormTextarea,
  Button
} from "shards-react";
import PageTitle from "../components/common/PageTitle";
import { t } from "../i18n";

// Maquette : le formulaire de litige n'est pas encore relié à l'API
// (un litige s'ouvre aujourd'hui depuis la liste des contrats signés).
class Dispute extends React.Component {
  render() {
    return (
      <Container fluid className="main-content-container px-4">
        <Row noGutters className="page-header py-4">
          <PageTitle title={t("dispute.title")} subtitle={t("dispute.subtitle")} md="12" className="ml-sm-auto mr-sm-auto" />
        </Row>
        <Card small className="mb-4">
          <CardHeader className="border-bottom">
            <h6 className="m-0">{t("dispute.heading")}</h6>
          </CardHeader>
          <ListGroup flush>
            <ListGroupItem className="p-3">
              <Form onSubmit={e => e.preventDefault()}>
                <FormGroup>
                  <label htmlFor="dispute">{t("dispute.reason")}</label>
                  <FormInput id="dispute" />
                </FormGroup>
                <Row form>
                  <Col md="4" className="form-group">
                    <label htmlFor="disputeContract">{t("dispute.choose")}</label>
                    <FormSelect id="disputeContract">
                      <option>{t("new.choose")}</option>
                    </FormSelect>
                  </Col>
                </Row>
                <Row form>
                  <Col md="12" className="form-group">
                    <label htmlFor="disputeDescription">{t("new.description")}</label>
                    <FormTextarea id="disputeDescription" rows="5" />
                  </Col>
                </Row>
                <Button theme="accent" type="submit">{t("dispute.save")}</Button>
              </Form>
            </ListGroupItem>
          </ListGroup>
        </Card>
      </Container>
    );
  }
}
export default Dispute;
