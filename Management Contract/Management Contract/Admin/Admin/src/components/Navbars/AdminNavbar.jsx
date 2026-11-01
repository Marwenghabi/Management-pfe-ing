import React, { Component } from "react";
import { Navbar } from "react-bootstrap";

import AdminNavbarLinks from "./AdminNavbarLinks.jsx";

class Header extends Component {
  constructor(props) {
    super(props);
    this.mobileSidebarToggle = this.mobileSidebarToggle.bind(this);
  }

  mobileSidebarToggle(e) {
    e.preventDefault();
    const existing = document.getElementById("bodyClick");
    // second clic sur le bouton : on referme au lieu d'empiler un nouvel overlay
    if (existing) {
      existing.parentElement.removeChild(existing);
      document.documentElement.classList.remove("nav-open");
      return;
    }
    document.documentElement.classList.add("nav-open");
    const node = document.createElement("div");
    node.id = "bodyClick";
    node.onclick = function() {
      this.parentElement.removeChild(this);
      document.documentElement.classList.remove("nav-open");
    };
    document.body.appendChild(node);
  }

  render() {
    return (
      <Navbar fluid>
        <Navbar.Header>
          <Navbar.Brand>
            <span className="navbar-brand-text">{this.props.brandText}</span>
          </Navbar.Brand>
          <Navbar.Toggle onClick={this.mobileSidebarToggle} />
        </Navbar.Header>
        <Navbar.Collapse>
          <AdminNavbarLinks />
        </Navbar.Collapse>
      </Navbar>
    );
  }
}

export default Header;
