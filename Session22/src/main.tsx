import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import BT from './components/BT1/Button';
// import BT from './components/BT2/Input';
// import BT from './components/BT3/Card';
// import BT from './components/BT4/DropDown';
// import BT from './components/BT5/Alert';
// import BT from './components/BT6/Spinner';
import BT from './components/BT7/Toast';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BT />
  </StrictMode>,
)
