import React from "react";
import { Link } from "react-router-dom";
import { t } from "../../../../i18n";
import { NavItem, NavLink, Collapse, DropdownItem } from "shards-react";

export default class Notifications extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      visible: false
    };

    this.toggleNotifications = this.toggleNotifications.bind(this);
  }

  toggleNotifications() {
    this.setState({
      visible: !this.state.visible
    });
  }

  render() {
    return (
      <NavItem className="border-right dropdown notifications">
        <NavLink
          className="nav-link-icon text-center"
          onClick={this.toggleNotifications}
        >
          <div className="nav-link-icon__wrapper">
            <i className="material-icons">&#xE7F4;</i>
          </div>
        </NavLink>
        <Collapse
          open={this.state.visible}
          className="dropdown-menu dropdown-menu-small"
        >
          <DropdownItem className="text-center text-muted">
            {t("nav.noNotifications")}
          </DropdownItem>
          <DropdownItem tag={Link} to="/Notification" className="notification__all text-center">
            {t("nav.viewAllNotifications")}
          </DropdownItem>
        </Collapse>
      </NavItem>
    );
  }
}
