import React from 'react';
import ReactDom from 'react-dom/client';

import './index.css'


import  ModeProvider from './ModeProvider/Modeprovider.jsx';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';


ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  
    <ModeProvider />
    
   
  </React.StrictMode>,
)
