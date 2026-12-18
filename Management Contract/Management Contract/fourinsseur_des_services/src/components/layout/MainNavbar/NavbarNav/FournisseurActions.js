import React from "react";
import { Link } from "react-router-dom";
import { logout, getUser } from "../../../../api";
import { t } from "../../../../i18n";
import {
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Collapse,
  NavItem,
  NavLink
} from "shards-react";

export default class UserActions extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      visible: false
    };

    this.toggleUserActions = this.toggleUserActions.bind(this);
  }

  toggleUserActions() {
    this.setState({
      visible: !this.state.visible
    });
  }

  render() {
    return (
      <NavItem tag={Dropdown} caret toggle={this.toggleUserActions}>
        <DropdownToggle caret tag={NavLink} className="text-nowrap px-3">
          <img
            className="user-avatar rounded-circle mr-2"
            src={require("./../../../../images/avatars/1.jpg")}
            alt="User Avatar"
          />{" "}
          <span className="d-none d-md-inline-block">{(getUser() || {}).username}</span>
        </DropdownToggle>
        <Collapse tag={DropdownMenu} right small open={this.state.visible}>
          <DropdownItem tag={Link} to="/Settings">
            <i className="material-icons">&#xE7FD;</i> {t("nav.profile")}
          </DropdownItem>
          
          <DropdownItem divider />
          <DropdownItem tag={Link} to="/login" onClick={logout} className="text-danger">
            <i className="material-icons text-danger">&#xE879;</i> {t("nav.logout")}
          </DropdownItem>
        </Collapse>
      </NavItem>
    );
  }
}
