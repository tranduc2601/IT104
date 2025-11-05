import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import BT from './components/BT1/EmailForm';
// import BT from './components/BT2/ColorForm';
// import BT from './components/BT3/DateForm';
// import BT from './components/BT4/RangeForm';
//BT5
// import App from './App';
// import BT from './components/BT6/ListPost';
import BT from './components/BT7/Clock';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BT />
  </StrictMode>,
)
