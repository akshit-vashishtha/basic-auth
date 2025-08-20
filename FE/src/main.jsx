import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, useRoutes } from "react-router-dom";
import routes from "./routes";
import './index.css'
import App from './App.jsx'

function AppRoutes() {
  // `useRoutes` takes the array and builds the routing tree
  return useRoutes(routes);
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>,
)
