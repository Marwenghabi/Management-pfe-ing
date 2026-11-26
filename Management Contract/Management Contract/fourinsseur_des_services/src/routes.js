import React from "react";
import { Redirect } from "react-router-dom";

// Layout Types
import { DefaultLayout } from "./layouts";

// Route Views
import Template from "./views/Template.jsx";
import Historie from "./views/Historie.jsx";
import login from "./components/login/Login.jsx";
import App from "./components/login/App.jsx";
import Errors from "./views/Errors.jsx";
import ManagerContract from "./views/ManagerContract.jsx";
import Settings from "./views/Settings.jsx";
import Notification from "./views/Notification.jsx";
import Dispute from "./views/Dispute.jsx";
import Edit from "./views/Edit.jsx";
import initialiseContract from "./views/initialiseContract";


export default [
  {
    path: "/",
    exact: true,
    layout: DefaultLayout,
    component: () => <Redirect to="/Template" />
  },
  
  {
    path: "/Template",
    layout: DefaultLayout,
    component: Template
  },
  {
    path :"/Edit",
    layout : DefaultLayout,
    component: Edit
  },
  {
    path: "/initialiseContract",
    layout: DefaultLayout,
    component: initialiseContract
  },
  {
    path: "/login",
    layout: App,
    component: login
  },
  {
    path: "/Dispute",
    layout: DefaultLayout,
    component: Dispute
  },
  {
    path: "/ManagerContract",
    layout: DefaultLayout,
    component: ManagerContract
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
  },
  {
    path: "/Historie",
    layout: DefaultLayout,
    component: Historie
  },
  
  {
    path: "/errors",
    layout: DefaultLayout,
    component: Errors
  }
];
