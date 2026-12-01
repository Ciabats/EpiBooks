import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// il CSS di Bootstrap si importa una volta sola, qui
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
