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
class InitialiseContract extends React.Component {
    
    render() {
        return (<div>
            <Container fluid className="main-content-container px-4">
                <Row noGutters className="page-header py-4">
                    <PageTitle title=" Dispute" subtitle="Contract" md="12" className="ml-sm-auto mr-sm-auto" />
                </Row>
                <Card small className="mb-4">
                    <CardHeader className="border-bottom">
                        <h6 className="m-0">Dispute Contract </h6>
                    </CardHeader>
                    <ListGroup flush>
                        <ListGroupItem className="p-3">
                            <Row>
                                <Col>
                                    <Form>
                                        <FormGroup>
                                            <label htmlFor="dispute">Title of reason for dispute</label>
                                            <FormInput
                                                id="dispute" />
                                        </FormGroup>
                                        <Row form>
                                            <Col md="4" className="form-group">
                                                <label htmlFor="feInputState">Choose a contract</label>
                                                <FormSelect id="feInputState">
                                                    <option>Choose...</option>
                                                    <option>Contract1</option>
                                                    <option>Contract2</option>
                                                    <option>Contract3</option>
                                                    <option>Contract4</option>
                                                   
                                                </FormSelect>
                                            </Col>
                                            
                                        </Row>
                                        <Row form>
                                           
                                            <Col md="12" className="form-group">
                                                <label htmlFor="feDescription">Description</label>
                                                <FormTextarea id="feDescription" rows="5" />
                                            </Col>
                                        </Row>
                                        <Button theme="accent">Save Dispute</Button>
                                    </Form>
                                </Col>
                            </Row>
                        </ListGroupItem>
                    </ListGroup>
                </Card>
                </Container>
        </div>);
    }
}
export default InitialiseContract;

