import React from "react";
import { Container, Row, Col, Card, Button, CardHeader, CardBody } from "shards-react";
import PageTitle from "../components/common/PageTitle";
class notification extends React.Component {
    render() {
        return (<div>

            <Container fluid className="main-content-container px-4">
                {/* Page Header */}
                <Row noGutters className="page-header py-4">
                    <PageTitle sm="4" title="Notification" subtitle="Notification" className="text-sm-left" />
                </Row>

                {/* Default Light Table */}
                <Row>
                    <Col>
                        <Card small className="mb-4">
                            <CardHeader className="border-bottom">
                                <h6 className="m-0">Template</h6>
                            </CardHeader>
                            <CardBody className="p-0 pb-3">
                                <table className="table mb-0">
                                    <thead className="bg-light">
                                        <tr>
                                            <th scope="col" className="border-0">

                                            </th>
                                            <th scope="col" className="border-0">
                                                Title
                                             </th>
                                            <th></th>
                                            <th scope="col" className="border-0">
                                                Reply
                                             </th>


                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>1</td>
                                            <td>EVENT ORGANIZATION CONTRACT</td>
                                            <td></td>
                                            <td> <Button theme="white" type="submit">
                                                Accepte
                                                 </Button>
                                                <Button theme="white" type="submit">
                                                    Rejete
                                                </Button>
                                            </td>


                                        </tr>
                                        <tr>
                                            <td>2</td>
                                            <td>PAINTING CONTRACT</td>
                                            <td></td>
                                            <td> <Button theme="white" type="submit">
                                                Accepte
                                                 </Button>
                                                <Button theme="white" type="submit">
                                                    Rejete
                                              </Button>
                                            </td>


                                        </tr>
                                        <tr>
                                            <td>3</td>
                                            <td>PROJECT MANAGEMENT CONTRACT</td>
                                            <td></td>
                                            <td> <Button theme="white" type="submit">
                                                Accepte
                                                 </Button>
                                                <Button theme="white" type="submit">
                                                    Rejete
                                                </Button>
                                            </td>


                                        </tr>

                                    </tbody>
                                </table>
                            </CardBody>
                        </Card>
                    </Col>
                </Row>

                {/* Default Dark Table */}
                <Row>
                    <Col>
                        <Card small className="mb-4 overflow-hidden">
                            <CardHeader className="bg-dark">
                                <h6 className="m-0 text-white">Contract</h6>
                            </CardHeader>
                            <CardBody className="bg-dark p-0 pb-3">
                                <table className="table table-dark mb-0">
                                    <thead className="thead-dark">
                                        <tr>
                                            <th scope="col" className="border-0">

                                            </th>
                                            <th scope="col" className="border-0">
                                                Title
                                              </th>
                                            <th scope="col" className="border-0">
                                                Customer
                                               </th>
                                            <th scope="col" className="border-0">
                                                Service provider
                                              </th>
                                            <th scope="col" className="border-0">
                                                Reply
                                                 </th>

                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>1</td>
                                            <td>PROJECT MANAGEMENT CONTRACT</td>
                                            <td>Ahmed</td>
                                            <td>ali</td>
                                            <td>
                                                <Button theme="white" type="submit">
                                                    Accepte
                                                </Button>
                                                <Button theme="white" type="submit">
                                                    Rejete
                                                </Button>
                                            </td>

                                        </tr>
                                        <tr>
                                            <td>2</td>
                                            <td>PROJECT MANAGEMENT CONTRACT</td>
                                            <td>ali</td>
                                            <td>sami</td>
                                            <td>
                                                <Button theme="white" type="submit">
                                                    Accepte
                                                 </Button>
                                                <Button theme="white" type="submit">
                                                    Rejete
                                                    </Button>
                                            </td>

                                        </tr>
                                        <tr>
                                            <td>3</td>
                                            <td>PROJECT MANAGEMENT CONTRACT</td>
                                            <td>marwen</td>
                                            <td>ahmed</td>
                                            <td><Button theme="white" type="submit">
                                                Accepte
                                 </Button>
                                                <Button theme="white" type="submit">
                                                    Rejete
                                 </Button></td>

                                        </tr>
                                        <tr>
                                            <td>4</td>
                                            <td>PROJECT MANAGEMENT CONTRACT</td>
                                            <td>Mohamed</td>
                                            <td>ali</td>
                                            <td><Button theme="white" type="submit">
                                                Accepte
                                                 </Button>
                                                <Button theme="white" type="submit">
                                                    Rejete
                                             </Button>
                                            </td>

                                        </tr>
                                    </tbody>
                                </table>
                            </CardBody>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>);
    }
}
export default notification;

