import React from "react";
import PropTypes from "prop-types";
import {
  Card,
  CardHeader,
  CardBody,
  ListGroup,
  ListGroupItem,
  Button
} from "shards-react";

const SidebarActions = ({ title, published, busy, isEdit, onSave, onPublish }) => (
  <Card small className="mb-3">
    <CardHeader className="border-bottom">
      <h6 className="m-0">{title}</h6>
    </CardHeader>

    <CardBody className="p-0">
      <ListGroup flush>
        <ListGroupItem className="p-3">
          <span className="text-muted d-block mb-2">
            Status: <strong>{published ? "Published" : "Draft"}</strong>
            {isEdit ? " (editing)" : ""}
          </span>
          <Button outline theme="accent" size="sm" disabled={busy} onClick={onSave}>
            <i className="pe-7s-diskette" /> {busy ? "Saving…" : "Save Template"}
          </Button>
        </ListGroupItem>
        <ListGroupItem className="d-flex px-3 border-0">
          <Button theme="accent" size="sm" className="ml-auto" disabled={busy} onClick={onPublish}>
            <i className="pe-7s-upload" /> {published ? "Update & keep published" : "Publish"}
          </Button>
        </ListGroupItem>
      </ListGroup>
    </CardBody>
  </Card>
);

SidebarActions.propTypes = {
  title: PropTypes.string,
  published: PropTypes.bool,
  busy: PropTypes.bool,
  isEdit: PropTypes.bool,
  onSave: PropTypes.func,
  onPublish: PropTypes.func
};

SidebarActions.defaultProps = {
  title: "Actions",
  published: false,
  busy: false,
  isEdit: false,
  onSave: () => {},
  onPublish: () => {}
};

export default SidebarActions;
