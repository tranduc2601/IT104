import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.min.css";
import './index.css'

// import BT from './components/BT1/Title';
// import BT from './components/BT2/Square';
// import BT from './components/BT3/Circle';
// import BT from './components/BT4/SubmitButton';
// import BT from './components/BT5/PositionElement';
// import BT from './components/BT6/ScrollBar';
// import BT from './components/BT7/Layout';
// import BT from './components/BT8/ResponsiveLayout';
import BT from './components/BTTH/AdminInterface';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BT />
  </StrictMode>,
)
