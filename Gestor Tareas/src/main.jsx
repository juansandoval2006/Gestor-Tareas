import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { registerSW } from "virtual:pwa-register";
import './styles/globals.css';
import './styles/Components.css';
import App from './App';

// Esto activa el service worker de la PWA para que funcione sin conexion
registerSW({ immediate: true });

// Punto de entrada de la app, aca se monta todo
const raiz = ReactDOM.createRoot(document.getElementById('root'));

raiz.render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
