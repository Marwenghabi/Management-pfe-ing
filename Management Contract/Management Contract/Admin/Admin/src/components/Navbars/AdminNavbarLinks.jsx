import React, { Component } from "react";
import { Nav, NavDropdown, MenuItem, NavItem } from "react-bootstrap";
import { getUser, logout } from "../../auth";

class AdminNavbarLinks extends Component {
  render() {
    const user = getUser();
    const notification = (
      <div>
        <i className="fa fa-globe" />
        <b className="caret" />
        <p className="hidden-lg hidden-md">Notification</p>
      </div>
    );
    return (
      <div>
        <Nav pullRight>
          <NavDropdown
            eventKey={2}
            title={notification}
            noCaret
            id="basic-nav-dropdown"
          >
            <MenuItem eventKey={2.1} disabled>
              No new notifications
            </MenuItem>
          </NavDropdown>
        </Nav>
        <Nav pullRight>
          <NavItem eventKey={3} href="/login" onClick={logout}>
            <i className="fa fa-sign-out" /> Logout{user ? " (" + user.username + ")" : ""}
          </NavItem>
        </Nav>
      </div>
    );
  }
}

export default AdminNavbarLinks;
