import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import BT from './components/BT1/SubjectList';

// import BT from './components/BT2/LoginStatus';

//BT3
// import React from "react";
// import ReactDOM from "react-dom/client";
// import Button from "./components/BT3/Button";
// ReactDOM.createRoot(document.getElementById("root")!).render(
//   <React.StrictMode>
//     <div style={{ padding: "20px", background: "#333" }}>
//       <Button label="Primary" type="primary" />
//       <Button label="Secondary" type="secondary" />
//       <Button label="Success" type="success" />
//       <Button label="Warning" type="warning" />
//       <Button label="Danger" type="danger" />
//       <Button label="Info" type="info" />
//       <Button label="Light" type="light" />
//       <Button label="Dark" type="dark" />
//       <Button label="Link" type="link" />
//     </div>
//   </React.StrictMode>
// );

// import BT from './components/BT4/ClickCounter';

// import BT from './components/BT5/UserForm';

import BT from './components/BT6/ThemeSwitcher';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BT />
  </StrictMode>,
)
