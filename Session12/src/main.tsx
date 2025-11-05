import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import BT from './components/BT1/ListCourse';
// import BT from './components/BT2/Calculation';
// import BT from './components/BT3/UserInfo';
// import BT from './components/BT4/ColorBox';
// import BT from './components/BT5/FormatName';
// import BT from './components/BT6/Admin';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BT />
  </StrictMode>,
)
