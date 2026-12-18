import React from "react";
import ReactDOM from "react-dom";
import { Provider } from "react-redux";
import { BrowserRouter, Route, Switch, Redirect } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/css/animate.min.css";
import "./assets/sass/Management-contract.scss?v=1.3.0";
import "./assets/css/demo.css";
import "./assets/css/pe-icon-7-stroke.css";
import "./styles/shards-dashboards.1.1.0.min.css";
import "./assets/css/app.css";
import AdminLayout from "layouts/Admin.jsx";
import Login from "views/Login.jsx";
import { isAdmin } from "./auth";
import { store } from "./actions/store";

ReactDOM.render(
  <Provider store={store}>
    <BrowserRouter>
      <Switch>
        <Route path="/login" component={Login} />
        <Route path="/admin" render={props => (isAdmin() ? <AdminLayout {...props} /> : <Redirect to="/login" />)} />
        <Redirect to="/admin/dashboard" />
      </Switch>
    </BrowserRouter>
  </Provider>,
  document.getElementById("root")
);
