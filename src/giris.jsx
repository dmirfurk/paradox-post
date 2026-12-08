import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './stiller.css'
import Uygulama from './Uygulama.jsx'

// uygulama index.html'deki #kok ogesine yerlestirilir
createRoot(document.getElementById('kok')).render(
  <StrictMode>
    <Uygulama />
  </StrictMode>,
)
