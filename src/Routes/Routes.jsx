import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import ErrorPage from "../component/ErrorPage/ErrorPage";
import Installation from "../component/Instalation/Installation";
import Home from "../component/Home/Home";
import AllApps from "../component/Apps/AllApps";
import AppDetails from "../component/AppDetails/AppDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
      {
        index:true,
        path:"/",
        loader:()=>fetch("/AppData.json"),
        Component:Home
      },
      {
        path:"/apps",
        loader:()=>fetch("/AppData.json"),
        Component:AllApps
      },
      {
        path:"/installation",
        loader:()=>fetch("/AppData.json"),
        Component:Installation
      },
      {
        path:"/appDetails/:id",
        loader:()=>fetch("/AppData.json"),
        Component:AppDetails
      }
    ]
  },
]);

