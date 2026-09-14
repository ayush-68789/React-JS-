import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserContext from './context/User.context.jsx'
const user = {
  name : "ayush" ,
  roll : "241500400"
}

createRoot(document.getElementById('root')).render(
  <UserContext.Provider value={user}>
    <App />
  </UserContext.Provider>,
)
