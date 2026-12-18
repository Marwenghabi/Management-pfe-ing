import React, { Component } from "react";
import { Nav, NavDropdown, MenuItem, NavItem } from "react-bootstrap";
import { getUser, logout } from "../../auth";
import { t } from "../../i18n";
import PreferenceToggles from "../PreferenceToggles";

// <Nav> injecte des props (activeKey...) à ses enfants : on les ignore ici pour éviter un avertissement React
const PrefsItem = () => (
  <li className="prefs-item">
    <PreferenceToggles />
  </li>
);

class AdminNavbarLinks extends Component {
  render() {
    const user = getUser();
    const notification = (
      <div>
        <i className="fa fa-globe" />
        <b className="caret" />
        <p className="hidden-lg hidden-md">{t("nav.notifications")}</p>
      </div>
    );
    return (
      <div>
        <Nav pullRight>
          <PrefsItem />
          <NavDropdown eventKey={2} title={notification} noCaret id="basic-nav-dropdown">
            <MenuItem eventKey={2.1} disabled>
              {t("nav.noNotifications")}
            </MenuItem>
          </NavDropdown>
          <NavItem eventKey={3} href="/login" onClick={logout}>
            <i className="fa fa-sign-out" /> {t("nav.logout")}
            {user ? " (" + user.username + ")" : ""}
          </NavItem>
        </Nav>
      </div>
    );
  }
}

export default AdminNavbarLinks;
