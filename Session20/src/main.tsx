import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import BT from './components/BT1/LengthChecker';
// import BT from './components/BT2/UserProfile';
// import BT from './components/BT3/Welcome';
// import BT from './components/BT4/PageTitle';
// import BT from './components/BT5/Timer';
// import BT from './components/BT6/ModalExample';
import BT from './components/BT7/Counter';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BT />
  </StrictMode>,
)
