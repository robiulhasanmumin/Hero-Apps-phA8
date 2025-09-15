import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import ErrorPage from "../component/ErrorPage/ErrorPage";
import Installation from "../component/Instalation/Installation";
import Home from "../component/Home/Home";
import AllApps from "../component/Apps/AllApps";

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
      {
        index:true,
        path:"/",
        Component:Home
      },
      {
        path:"/apps",
        Component:AllApps
      },
      {
        path:"/installation",
        Component:Installation
      }
    ]
  },
]);

