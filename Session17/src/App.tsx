// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
import React from "react";
import Button from "./components/BT3/ChangeColor";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <Button label="Primary" type="primary" />
      <Button label="Secondary" type="secondary" />
      <Button label="Success" type="success" />
      <Button label="Warning" type="warning" />
      <Button label="Danger" type="danger" />
      <Button label="Info" type="info" />
      <Button label="Light" type="light" />
      <Button label="Dark" type="dark" />
      <Button label="Link" type="link" />
    </div>
  );
}

export default App;

