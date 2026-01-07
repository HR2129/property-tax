import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from "./Context/AuthContext.jsx";
import { MenuAccessProvider } from './context/MenuAccessContext.jsx';

createRoot(document.getElementById('root')).render(
 
    <AuthProvider>
      <MenuAccessProvider>
      <App />
      </MenuAccessProvider>
    </AuthProvider>
,
)
