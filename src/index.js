import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { VehiclesProvider } from './state/VehiclesContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <VehiclesProvider>
      <App />
    </VehiclesProvider>
  </BrowserRouter>
);
