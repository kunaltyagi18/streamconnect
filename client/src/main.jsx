import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx'; // fixed: was './app.jsx' (case mismatch — breaks on Linux)
import { BrowserRouter } from 'react-router-dom';
import { SocketProvider } from './context/SocketProvider.jsx';

// removed: UserContext and reportWebVitals — UserContext was never exported as a provider,
// and reportWebVitals doesn't exist in this project

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SocketProvider>
        <App />
      </SocketProvider>
    </BrowserRouter>
  </StrictMode>
);