import React from 'react';
import ReactDOM from 'react-dom/client';
import { AuthProvider } from 'react-oidc-context';
import App from './App';
// import AuthCallback from './components/auth/AuthCallback';
import AuthCallback from './components/auth/AuthCallback';
import { oidcConfig } from './config/oidc';
import './index.css';

const isCallback = window.location.pathname === '/auth/callback';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider {...oidcConfig}>
      {isCallback ? <AuthCallback /> : <App />}
    </AuthProvider>
  </React.StrictMode>,
);