import React from "react";
import { BrowserRouter as Router, Route, Redirect } from "react-router-dom";
import routes from "./routes";
import { getToken, getUser } from "./api";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/shards-dashboards.1.1.0.min.css";
import "./styles/theme.css";

const ROLE = "fournisseur";
document.documentElement.setAttribute("data-role", ROLE);
const isAuthenticated = () => !!getToken() && (getUser() || {}).role === ROLE;

export default () => (
  <Router>
    <div>
      {routes.map((route, index) => {
        const isPublic = route.path === "/login";
        return (
          <Route
            key={index}
            path={route.path}
            exact={route.exact}
            component={props =>
              !isPublic && !isAuthenticated() ? (
                <Redirect to="/login" />
              ) : (
                <route.layout {...props}>
                  <route.component {...props} />
                </route.layout>
              )
            }
          />
        );
      })}
    </div>
  </Router>
);
