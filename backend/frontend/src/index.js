import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import Footer from './components/footer';
import Registare from './registare';


const root = ReactDOM.createRoot(document.getElementById('root'));
const token = localStorage.getItem('accessToken');

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Registare /> 
    
    </BrowserRouter>
  </React.StrictMode>
);



