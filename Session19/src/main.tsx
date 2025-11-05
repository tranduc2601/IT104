import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import BT from './components/BT1/ShoppingCart';
// import App from './components/BT2/ThemeProvider';
// import BT from './components/BT3/RenderCount';
// import BT from './components/BT4/RegisterForm';
// import BT from './components/BT5/RandomQuote';
// import BT from './components/BT6/KeyTrack';
import BT from './components/BT7/ScrollToSection';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BT />
  </StrictMode>,
)
