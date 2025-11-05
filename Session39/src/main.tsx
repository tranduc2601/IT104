import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// đổi import theo từng bài tập
// import BT from "./components/BT1/AppBT1";
// import BT from "./components/BT2/AppBT2";
// import BT from "./components/BT3/AppBT3";
// import BT from "./components/BT4/AppBT4";
// import BT from "./components/BT5/AppBT5";
// import BT from "./components/BT6/AppBT6";
// import BT from "./components/BT7/AppBT7";
// import BT from "./components/BT8/AppBT8";
import BT from "./components/BT9/AppBT9";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <BT />
  </BrowserRouter>
);
