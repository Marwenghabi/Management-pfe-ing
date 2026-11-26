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
 class Dashboard extends React.Component{
   render (){
     return (<div>
        <Container fluid className="main-content-container px-4">
       
       <Row noGutters className="page-header py-4">
         <PageTitle sm="4" title="Contract " subtitle="" className="text-sm-left" />
       </Row>
       
       </Container>
     </div>
     );
   }
 }



export default Dashboard;
