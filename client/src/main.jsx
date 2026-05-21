import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
import App from './app.jsx'
import UserContext from './context/UserContext.jsx';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import { SocketProvider } from './context/SocketProvider.jsx';


createRoot(document.getElementById('root')).render(
  
  <StrictMode>
    <BrowserRouter>
      <SocketProvider>
        <UserContext>
          <App />
        </UserContext>
      </SocketProvider>
    </BrowserRouter>
  </StrictMode>
)