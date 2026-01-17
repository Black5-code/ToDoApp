import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/App.css';

// Create a new div in the body for our todo app
const todoAppDiv = document.createElement('div');
todoAppDiv.id = 'todo-app-root';
document.body.appendChild(todoAppDiv);

const root = ReactDOM.createRoot(todoAppDiv);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);