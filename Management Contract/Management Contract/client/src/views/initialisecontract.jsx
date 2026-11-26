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
import {Link} from 'react-router-dom';
class InitialiseContract extends React.Component {

    render() {
        return (<div>
            <Container fluid className="main-content-container px-4">
                <Row noGutters className="page-header py-4">
                    <PageTitle title="Contract" subtitle="Initializes" md="12" className="ml-sm-auto mr-sm-auto" />
                </Row>
                <Card small className="mb-4">
                    <CardHeader className="border-bottom">
                       <h3> Initializes a contract </h3>
                    </CardHeader>
                    <ListGroup flush>
                        <ListGroupItem className="p-3">
                            <Row>
                                <Col>
                                    <Form>
                                        <Row form>
                                            {/* First Name */}
                                            <Col md="6" className="form-group">
                                                <label htmlFor="feFirstName">First Name</label>
                                                <FormInput
                                                    id="feFirstName"
                                                    placeholder="First Name"
                                                   
                                                />
                                            </Col>
                                            {/* Last Name */}
                                            <Col md="6" className="form-group">
                                                <label htmlFor="feLastName">Last Name</label>
                                                <FormInput
                                                    id="feLastName"
                                                    placeholder="Last Name"
                                                   
                                                />
                                            </Col>
                                        </Row>
                                        <Row form>
                                            {/* Email */}
                                            <Col md="6" className="form-group">
                                                <label htmlFor="feEmail">Email</label>
                                                <FormInput
                                                    type="email"
                                                    id="feEmail"
                                                    placeholder="Email Address"
                                                   
                                                />
                                            </Col>
                                            <Col>
                                            <label htmlFor="feAddress">Address</label>
                                            <FormInput
                                                id="feAddress"
                                                placeholder="Address"
                                               
                                            />
                                            </Col>
                                          
                                        </Row>
                                       
                                        <Row form>
                                            {/* City */}
                                            <Col md="6" className="form-group">
                                                <label htmlFor="feCity">City</label>
                                                <FormInput
                                                    id="feCity"
                                                    placeholder="City"
                                                    
                                                />
                                            </Col>
                                            {/* State */}
                                            <Col md="4" className="form-group">
                                                <label htmlFor="feInputState">State</label>
                                                <FormSelect id="feInputState">
                                                    <option>Choose...</option>
                                                    <option>Single</option>
                                                    <option>Married</option>
                                                </FormSelect>
                                            </Col>
                                            {/* Zip Code */}
                                            <Col md="2" className="form-group">
                                                <label htmlFor="feZipCode">Zip</label>
                                                <FormInput
                                                    id="feZipCode"
                                                    placeholder="Zip"
                                                    
                                                />
                                            </Col>
                                        </Row>
                                        <Row form >
                                        <Col md="4" className="form-group">
                                                <label htmlFor="feInputState">Choose a service provider</label>
                                                <FormSelect id="feInputState">
                                                    <option>Choose...</option>
                                                    <option>service provider1</option>
                                                    <option>service provider2</option>
                                                    <option>service provider3</option>
                                                </FormSelect>
                                                </Col>
                                        </Row>
                                        <Row form>
                                            {/* Description */}
                                            <Col md="12" className="form-group">
                                                <label htmlFor="feDescription">Description</label>
                                                <FormTextarea id="feDescription" rows="5" />
                                            </Col>
                                        </Row>
                                        <Button  tag={Link} to="/Template" theme="cyan">Save</Button>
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

