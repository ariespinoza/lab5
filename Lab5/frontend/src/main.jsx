import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.jsx'
import CRUD from './CRUD.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CRUD />
  </StrictMode>,
)
