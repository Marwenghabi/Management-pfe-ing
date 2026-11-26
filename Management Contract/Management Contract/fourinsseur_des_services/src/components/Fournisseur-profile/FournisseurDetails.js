import React from "react";
import PropTypes from "prop-types";
import {
  Card,
  CardHeader,
  ListGroup,
  ListGroupItem,
  Progress
} from "shards-react";

const FournisseurDetails = ({ fournisseurDetails }) => (
  <Card small className="mb-4 pt-3">
    <CardHeader className="border-bottom text-center">
      <div className="mb-3 mx-auto">
        <img
          className="rounded-circle"
          src={fournisseurDetails.avatar}
          alt={ fournisseurDetails.name}
          width="110"
        />
      </div>
      <h4 className="mb-0">{ fournisseurDetails.name}</h4>
      <span className="text-muted d-block mb-2">{ fournisseurDetails.jobTitle}</span>
      
    </CardHeader>
    <ListGroup flush>
      <ListGroupItem className="px-4">
        <div className="progress-wrapper">
          <strong className="text-muted d-block mb-2">
            { fournisseurDetails.performanceReportTitle}
          </strong>
          <Progress
            className="progress-sm"
            value={ fournisseurDetails.performanceReportValue}
          >
            <span className="progress-value">
              { fournisseurDetails.performanceReportValue}%
            </span>
          </Progress>
        </div>
      </ListGroupItem>
      <ListGroupItem className="p-4">
        <strong className="text-muted d-block mb-2">
          { fournisseurDetails.metaTitle}
        </strong>
        <span>{ fournisseurDetails.metaValue}</span>
      </ListGroupItem>
    </ListGroup>
  </Card>
);

FournisseurDetails.propTypes = {
  
  fournisseurDetails: PropTypes.object
};

FournisseurDetails.defaultProps = {
  fournisseurDetails: {
    name: "Marwen Ghabi",
    avatar: require("./../../images/avatars/1.jpg"),
    jobTitle: "Project Manager",
    performanceReportTitle: "Workload",
    performanceReportValue: 74,
    metaTitle: "Description",
    metaValue:
      ""
  }
};

export default FournisseurDetails;
