import React from "react";
import { RouterProvider } from "react-router-dom";
import routerConfig from "./router";
import "antd/dist/reset.css";

function App() {
  return <RouterProvider router={routerConfig} />;
}

export default App;

//src/pages 目录--页面
//src/components 目录--组件
