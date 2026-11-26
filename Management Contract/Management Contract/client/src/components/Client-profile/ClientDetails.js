import React from "react";
import PropTypes from "prop-types";
import {
  Card,
  CardHeader,
  ListGroup,
  ListGroupItem,
  Progress
} from "shards-react";

const ClientDetails = ({ clientDetails }) => (
  <Card small className="mb-4 pt-3">
    <CardHeader className="border-bottom text-center">
      <div className="mb-3 mx-auto">
        <img
          className="rounded-circle"
          src={clientDetails.avatar}
          alt={ clientDetails.name}
          width="110"
        />
      </div>
      <h4 className="mb-0">{ clientDetails.name}</h4>
      <span className="text-muted d-block mb-2">{ clientDetails.jobTitle}</span>
      
    </CardHeader>
    <ListGroup flush>
      <ListGroupItem className="px-4">
        <div className="progress-wrapper">
          <strong className="text-muted d-block mb-2">
            { clientDetails.performanceReportTitle}
          </strong>
          <Progress
            className="progress-sm"
            value={ clientDetails.performanceReportValue}
          >
            <span className="progress-value">
              { clientDetails.performanceReportValue}%
            </span>
          </Progress>
        </div>
      </ListGroupItem>
      <ListGroupItem className="p-4">
        <strong className="text-muted d-block mb-2">
          { clientDetails.metaTitle}
        </strong>
        <span>{ clientDetails.metaValue}</span>
      </ListGroupItem>
    </ListGroup>
  </Card>
);

ClientDetails.propTypes = {
  
  clientDetails: PropTypes.object
};

ClientDetails.defaultProps = {
  clientDetails: {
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

export default ClientDetails;
