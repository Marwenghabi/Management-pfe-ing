import Dashboard from "views/Dashboard.jsx";
import TableList from "views/TableList.jsx";
import CreateTemplate from "views/CreateTemplate";
import PublishTemplate from "views/PublishTemplate.jsx";
import ManagerTemplate from "views/ManagerTemplate.jsx";
import Settings from "views/Settings.jsx";

const dashboardRoutes = [
  { path: "/dashboard", name: "Dashboard", icon: "pe-7s-graph", component: Dashboard, layout: "/admin" },
  { path: "/table", name: "Table List", icon: "pe-7s-note2", component: TableList, layout: "/admin" },
  { path: "/CreateTemplate", name: "Create Template", icon: "pe-7s-news-paper", component: CreateTemplate, layout: "/admin" },
  { path: "/ManagerTemplate", name: "Manager Template", icon: "pe-7s-albums", component: ManagerTemplate, layout: "/admin" },
  { path: "/PublishTemplate", name: "Publish Template", icon: "pe-7s-album", component: PublishTemplate, layout: "/admin" },
  { path: "/Settings", name: "Settings", icon: "pe-7s-config", component: Settings, layout: "/admin" }
];

export default dashboardRoutes;
