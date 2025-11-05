import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import BT from './components/BT1/Increase';
// import BT from './components/BT2/UserList';
// import BT from './components/BT3/LoginForm';
// import BT from './components/BT4/ColorPicker';
// import BT from './components/BT5/UserReducer';
// import BT from './components/BT6/InputRadio';
import BT from './components/BT7/TaskApp';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BT />
  </StrictMode>,
)
