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
import { t } from "../../i18n";

const SidebarActions = ({ title, published, busy, isEdit, onSave, onPublish }) => (
  <Card small className="mb-3">
    <CardHeader className="border-bottom">
      <h6 className="m-0">{title || t("create.actions")}</h6>
    </CardHeader>

    <CardBody className="p-0">
      <ListGroup flush>
        <ListGroupItem className="p-3">
          <span className="text-muted d-block mb-2">
            {t("create.status")} <strong>{published ? t("common.published") : t("common.draft")}</strong>
            {isEdit ? " " + t("create.editing") : ""}
          </span>
          <Button outline theme="accent" size="sm" disabled={busy} onClick={onSave}>
            <i className="pe-7s-diskette" /> {busy ? t("create.saving") : t("create.save")}
          </Button>
        </ListGroupItem>
        <ListGroupItem className="d-flex px-3 border-0">
          <Button theme="accent" size="sm" className="ml-auto" disabled={busy} onClick={onPublish}>
            <i className="pe-7s-upload" /> {published ? t("create.updateKeep") : t("create.publish")}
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
  title: "",
  published: false,
  busy: false,
  isEdit: false,
  onSave: () => {},
  onPublish: () => {}
};

export default SidebarActions;
