import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import BT from './components/BT1/NameState';

// import BT from './components/BT2/ProductState';

// import BT from "./components/BT3/ChangeColor";

// import BT from './components/BT4/Toggle';

// import BT from './components/BT5/Form';

import BT from './components/BT6/CounText';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BT />
  </StrictMode>,
)
