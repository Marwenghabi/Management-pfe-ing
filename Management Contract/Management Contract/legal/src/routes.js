import React from "react";
import { Redirect } from "react-router-dom";

// Layout Types
import { DefaultLayout } from "./layouts";

// Route Views
import Dashboard from "./views/Dashboard";
import Notification from "./views/Notification";
import Settings from "./views/Settings";
import login from "./components/login/Login.jsx";
import App from "./components/login/App.jsx";


export default [
  {
    path: "/",
    exact: true,
    layout: DefaultLayout,
    component: () => <Redirect to="/Dashboard" />
  },
  {
    path: "/Dashboard",
    layout: DefaultLayout,
    component: Dashboard
  },
  {
    path: "/login",
    layout: App,
    component: login
  },
  {
    path: "/Notification",
    layout: DefaultLayout,
    component: Notification
  },
  {
    path: "/Settings",
    layout: DefaultLayout,
    component: Settings
  }
];
