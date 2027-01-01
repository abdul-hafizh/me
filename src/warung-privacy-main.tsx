import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import WarungPrivacy from './pages/WarungPrivacy.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WarungPrivacy />
  </StrictMode>,
)
