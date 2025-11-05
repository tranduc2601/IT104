import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import BT from './components/BT1/Exercise01';
// import BT from './components/BT2/Exercises02';
// import BT from './components/BT3/Exercises03';
// import BT from './components/BT4/ParentComp';
// import BT from './components/BT5/ParentComp';
import BT from './components/BT6/ListPost';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BT />
  </StrictMode>,
)
