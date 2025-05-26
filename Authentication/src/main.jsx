import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Auth0Provider } from '@auth0/auth0-react';
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <Auth0Provider
    domain="dev-sfb3l165gj14wvux.us.auth0.com"
    clientId="CF2vEcqZJgEVDmjtyLSVie5gPSQFiUM6"
    authorizationParams={{
      redirect_uri: window.location.origin
    }}
  >
    <App />
  </Auth0Provider>,
)
