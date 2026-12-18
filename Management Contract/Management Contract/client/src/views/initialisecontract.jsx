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
import { api } from "../api";
import { t } from "../i18n";

class InitialiseContract extends React.Component {
  state = { title: "", description: "", provider: "", providers: [], error: "", saving: false };

  async componentDidMount() {
    try {
      this.setState({ providers: await api("/Contract/providers") });
    } catch (e) {
      this.setState({ error: e.message });
    }
  }

  onChange = e => this.setState({ [e.target.name]: e.target.value, error: "" });

  save = async e => {
    e.preventDefault();
    const { title, description, provider } = this.state;
    if (!title.trim()) return this.setState({ error: t("new.titleRequired") });
    this.setState({ saving: true });
    try {
      await api("/Contract", { method: "POST", body: { title, description, provider: provider || undefined } });
      this.props.history.push("/ManagerContract");
    } catch (err) {
      this.setState({ error: err.message, saving: false });
    }
  };

  render() {
    const { title, description, provider, providers, error, saving } = this.state;
    return (
      <Container fluid className="main-content-container px-4">
        <Row noGutters className="page-header py-4">
          <PageTitle title={t("new.pageTitle")} subtitle={t("new.pageSubtitle")} md="12" className="ml-sm-auto mr-sm-auto" />
        </Row>
        <Card small className="mb-4">
          <CardHeader className="border-bottom">
            <h3>{t("new.heading")}</h3>
          </CardHeader>
          <ListGroup flush>
            <ListGroupItem className="p-3">
              <Form onSubmit={this.save}>
                <Row form>
                  <Col md="8" className="form-group">
                    <label htmlFor="title">{t("new.title")}</label>
                    <FormInput id="title" name="title" value={title} onChange={this.onChange} placeholder={t("new.titlePh")} />
                  </Col>
                  <Col md="4" className="form-group">
                    <label htmlFor="provider">{t("new.provider")}</label>
                    <FormSelect id="provider" name="provider" value={provider} onChange={this.onChange}>
                      <option value="">{t("new.choose")}</option>
                      {providers.map(p => (
                        <option key={p._id} value={p._id}>{p.username}</option>
                      ))}
                    </FormSelect>
                  </Col>
                </Row>
                <Row form>
                  <Col md="12" className="form-group">
                    <label htmlFor="description">{t("new.description")}</label>
                    <FormTextarea id="description" name="description" rows="5" value={description} onChange={this.onChange} />
                  </Col>
                </Row>
                {error && <div className="text-danger mb-2" role="alert">{error}</div>}
                <Button type="submit" theme="cyan" disabled={saving}>{t("new.save")}</Button>
              </Form>
            </ListGroupItem>
          </ListGroup>
        </Card>
      </Container>
    );
  }
}
export default InitialiseContract;
