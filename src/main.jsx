import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'   // ✅ الإضافة دي كانت ناقصة
import './index.css'
import App from './App.jsx'
import { AppSettings } from "./Context/SettingsProvider";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AppSettings>
      <App />
    </AppSettings>
  </BrowserRouter>
);

