import Dashboard from "views/Dashboard.jsx";
import TableList from "views/TableList.jsx";
import CreateTemplate from "views/CreateTemplate";
import PublishTemplate from "views/PublishTemplate.jsx";
import Notifications from "views/Notifications.jsx";
import MangerTemplate from "views/ManagerTemplate.jsx";
import Settings from "views/Settings.jsx";
//import Icons from "views/Icons.jsx";
//import login from "components/login/Login.jsx";
//import App from "components/login/App";

const dashboardRoutes = [
  {
    path: "/dashboard",
    name: "Dashboard",
    icon: "pe-7s-graph",
    component: Dashboard,
    layout: "/admin"
  },
 
 
  {
    path: "/table",
    name: "Table List",
    icon: "pe-7s-note2",
    component: TableList,
    layout: "/admin"
  }, 
  

  {
    path: "/CreateTemplate",
    name: "Create Template",
    icon: "pe-7s-news-paper",
    component: CreateTemplate,
    layout: "/admin"
  },
  {
    path: "/ManagerTemplate",
    name: "Manager Template",
    icon: "pe-7s-news-paper",
    component: MangerTemplate,
    layout: "/admin" 
    
  },
 
  {
    path: "/notifications",
    name: "Notifications",
    icon: "pe-7s-bell",
    component: Notifications,
    layout: "/admin"
  },
  {
   
    path: "/Settings",
    name: "Settings",
    icon: "pe-7s-config",
    component: Settings,
    layout: "/admin"
  },






  





  {
    upgrade: true,
    path: "/PublishTemplate",
    name: "Publish Template",
    icon: "pe-7s-album",
    component: PublishTemplate,
    layout: "/admin"
  }
 
];

export default dashboardRoutes;
