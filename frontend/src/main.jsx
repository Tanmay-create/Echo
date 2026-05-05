import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { SpreadProvider } from './context/context.jsx'
export const serverUrl="http://localhost:8000"
import {Provider} from 'react-redux'
import { store } from './redux/store.js'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
     <SpreadProvider><Provider store={store}><App/></Provider></SpreadProvider>
  </BrowserRouter>
    
)
