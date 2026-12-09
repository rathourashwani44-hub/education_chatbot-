import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css'; // icon font used by the sign-in page and the chatbot
import App from './App';
import { AuthProvider } from './AuthContext';
import './styles/main.css'; // site theme + bundled Bootstrap
// New styles load after main.css so they take precedence where they overlap.
import './features/blog/blog.css';
import './components/layout/chat-launcher.css';
import './styles/responsive.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
