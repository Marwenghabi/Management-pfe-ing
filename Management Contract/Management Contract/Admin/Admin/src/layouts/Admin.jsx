import React, { Component, createRef } from "react";
import { Route, Switch, Redirect } from "react-router-dom";
import NotificationSystem from "react-notification-system";

import AdminNavbar from "components/Navbars/AdminNavbar";
import Footer from "components/Footer/Footer";
import Sidebar from "components/Sidebar/Sidebar";
import { style } from "variables/Variables.jsx";
import routes from "routes.js";
import image from "assets/img/vert-.jpg";
import { t } from "../i18n";

class Admin extends Component {
  constructor(props) {
    super(props);
    this.state = {
      image: image,
      color: "#F5FFFA",
      hasImage: true
    };
    this.notificationSystem = createRef();
    this.mainPanel = createRef();
  }

  handleNotificationClick = position => {
    if (!this.notificationSystem.current) return;
    this.notificationSystem.current.addNotification({
      title: <span data-notify="icon" className="pe-7s-gift" />,
      message: (
        <div>
          {t("welcome.pre")} <b>Management Contract</b> {t("welcome.post")}
        </div>
      ),
      level: "success",
      position: position,
      autoDismiss: 15
    });
  };

  getRoutes = routes => {
    return routes.map((prop, key) => {
      if (prop.layout === "/admin") {
        return (
          <Route
            path={prop.layout + prop.path}
            render={props => (
              <prop.component
                {...props}
                handleClick={this.handleNotificationClick}
              />
            )}
            key={key}
          />
        );
      }
      return null;
    });
  };

  getBrandText = () => {
    const pathname = this.props.location.pathname.toLowerCase();
    const current = routes.find(
      route => pathname.indexOf((route.layout + route.path).toLowerCase()) !== -1
    );
    return current ? (current.nameKey ? t(current.nameKey) : current.name) : "Management Contract";
  };

  componentDidMount() {
    this.handleNotificationClick("tr");
  }

  componentDidUpdate(prevProps) {
    if (prevProps.location.pathname === this.props.location.pathname) return;
    const overlay = document.getElementById("bodyClick");
    if (
      window.innerWidth < 993 &&
      document.documentElement.classList.contains("nav-open")
    ) {
      document.documentElement.classList.remove("nav-open");
      if (overlay && overlay.parentElement) overlay.parentElement.removeChild(overlay);
    }
    if (this.props.history.action === "PUSH") {
      document.documentElement.scrollTop = 0;
      if (document.scrollingElement) document.scrollingElement.scrollTop = 0;
      if (this.mainPanel.current) this.mainPanel.current.scrollTop = 0;
    }
  }

  render() {
    return (
      <div className="wrapper">
        <NotificationSystem ref={this.notificationSystem} style={style} />
        <Sidebar
          {...this.props}
          routes={routes}
          image={this.state.image}
          color={this.state.color}
          hasImage={this.state.hasImage}
        />
        <div id="main-panel" className="main-panel" ref={this.mainPanel}>
          <AdminNavbar {...this.props} brandText={this.getBrandText()} />
          <Switch>
            {this.getRoutes(routes)}
            <Redirect to="/admin/dashboard" />
          </Switch>
          <Footer />
        </div>
      </div>
    );
  }
}

export default Admin;
