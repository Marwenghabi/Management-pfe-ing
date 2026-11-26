import React from "react";
import {Link} from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Card,
  ListGroupItem,
  Button,
  CardBody,
  CardFooter} from "shards-react";
import PageTitle from "../components/common/PageTitle";
class Template extends React.Component{
  constructor(props) {
    super(props);
    this.state = {
      PostsListThree: [
        {
          author: "Ghabi Marwen",
          authorAvatar: require("../images/avatars/1.jpg"),
          title: "EVENT ORGANIZATION CONTRACT ",
          body:
            "This example is suitable for a building project or a small commercial premises. It contains classic elements and provisions as well as a clause specifying the amount of insurance payable by the builder for this project. It also includes financial clauses which protect the client in the event of delay in the execution of the project and the manufacturer in the event of delay in payment on the client side.",
          
        },
        {
          author: "Ghabi Marwen",
          authorAvatar: require("../images/avatars/1.jpg"),
          title: "PAINTING CONTRACT",
          body:
            "This example is suitable for a building project or a small commercial premises. It contains classic elements and provisions as well as a clause specifying the amount of insurance payable by the builder for this project. It also includes financial clauses which protect the client in the event of delay in the execution of the project and the manufacturer in the event of delay in payment on the client side.",
          
        },
        {
          author: "Ghabi Marwen",
          authorAvatar: require("../images/avatars/1.jpg"),
          title:
            "PROJECT MANAGEMENT CONTRACT",
          body:
            "This example is suitable for a building project or a small commercial premises. It contains classic elements and provisions as well as a clause specifying the amount of insurance payable by the builder for this project. It also includes financial clauses which protect the client in the event of delay in the execution of the project and the manufacturer in the event of delay in payment on the client side.",
         
        }
      ],
    };
  }
  render() {
    const {
      PostsListThree
    } = this.state;
    return (
      <Container fluid className="main-content-container px-4">
      
        <Row noGutters className="page-header py-4">
          <PageTitle sm="4" title="Template" className="text-sm-left" />
        </Row>
        
        <Row>
          {PostsListThree.map((post, idx) => (
            <Col lg="4" key={idx}>
              <Card small className="card-post mb-4">
                <CardBody>
                  <h5 className="card-title">{post.title}</h5>
                  <p className="card-text text-muted">{post.body}</p>
                </CardBody>
                <CardFooter className="border-top d-flex">
                  <div className="my-auto ml-auto">
                  <ListGroupItem className="p-3">
                      <Button tag={Link} to="/InitialiseContract" outline theme="accent" size="sm">
                        <i className="material-icons"></i>Initializes a contract
                     </Button>
                    </ListGroupItem>
                  </div>
                </CardFooter>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    );
  }
}
export default Template;
