import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter as Router } from 'react-router-dom';
// Global styles first, so component styles can override them
import './styles/variables.css'
import './styles/base.css'
import App from './App.jsx'

// HashRouter keeps page links working on any host (GitHub Pages, cPanel, a plain folder...)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>
)
