//index.js
//Matt Willerding
//HW5
//12/7/2025

//entry point for the REACT app

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App'; // to make sure it imports App, not StudentTable
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));

//Render <App /> instead of specific components like StudentTable so that the logic in
//App runs 1st to check authenitication status before determining what to display

root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);

reportWebVitals();












