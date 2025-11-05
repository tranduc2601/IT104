import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// import BT from './components/BT1/Exercise01';
// import BT from './components/BT2/Notification';
// import BT from './components/BT3/Company';
// import BT from './components/BT4/Lesson';
  // import BT from './components/BT5/ProductForm';
import BT from './components/BT6/GenderForm';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BT />
  </StrictMode>,
)
