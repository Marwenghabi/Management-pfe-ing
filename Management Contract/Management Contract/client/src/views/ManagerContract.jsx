import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  ListGroupItem,
  CardBody,
  CardFooter,
  Button} from "shards-react";
import PageTitle from "../components/common/PageTitle";
import {Link} from 'react-router-dom';
class ManagerContract extends React.Component{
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
          date: ""
        },
        {
          author: "Ghabi Marwen",
          authorAvatar: require("../images/avatars/1.jpg"),
          title: "PAINTING CONTRACT",
          body:
            "This example is suitable for a building project or a small commercial premises. It contains classic elements and provisions as well as a clause specifying the amount of insurance payable by the builder for this project. It also includes financial clauses which protect the client in the event of delay in the execution of the project and the manufacturer in the event of delay in payment on the client side.",
          date: ""
        },
        {
          author: "Ghabi Marwen",
          authorAvatar: require("../images/avatars/1.jpg"),
          title:
            "PROJECT MANAGEMENT CONTRACT",
          body:
            "This example is suitable for a building project or a small commercial premises. It contains classic elements and provisions as well as a clause specifying the amount of insurance payable by the builder for this project. It also includes financial clauses which protect the client in the event of delay in the execution of the project and the manufacturer in the event of delay in payment on the client side.",
          date: ""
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
          <PageTitle sm="4" title="Contract Manager" subtitle="Edit & Delete" className="text-sm-left" />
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
                  <div className="card-post__author d-flex">
                    <a
                      href="#"
                      className="card-post__author-avatar card-post__author-avatar--small"
                      style={{ backgroundImage: `url('${post.authorAvatar}')` }}
                    >
                    </a>
                    <div className="d-flex flex-column justify-content-center ml-3">
                      <span className="card-post__author-name">
                        {post.author}
                      </span>
                      <small className="text-muted">{post.date}</small>
                    </div>
                  </div>
                  <div className="my-auto ml-auto">
                    <ListGroupItem className="p-3">
                      <Button tag={Link} to="/Edit" outline theme="accent" size="sm">
                        <i className="material-icons" ></i>Edit 
                     </Button>
                     <Button outline theme="accent" size="sm">
                        <i className="material-icons"></i>Delete
                     </Button>
                    </ListGroupItem>
                  </div>
                </CardFooter>
              </Card>
            </Col>
          ))}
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
                  <div className="card-post__author d-flex">
                    <a
                      href="#"
                      className="card-post__author-avatar card-post__author-avatar--small"
                      style={{ backgroundImage: `url('${post.authorAvatar}')` }}
                    >
                    </a>
                    <div className="d-flex flex-column justify-content-center ml-3">
                      <span className="card-post__author-name">
                        {post.author}
                      </span>
                      <small className="text-muted">{post.date}</small>
                    </div>
                  </div>
                  <div className="my-auto ml-auto">
                    <ListGroupItem className="p-3">
                      <Button  tag={Link} to="/Edit" outline theme="accent" size="sm">
                        <i className="material-icons"></i>Edit 
                     </Button>
                     <Button outline theme="accent" size="sm">
                        <i className="material-icons"></i>Delete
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
export default ManagerContract;
