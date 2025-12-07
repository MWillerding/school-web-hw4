//App.js
//Matt Willerding
//HW5
//12/7/2025

//this file is the front end security controller that manages 'isAuthenticated'
//state and determines whether to show the login screen or the student table.
//Also contains logout logic


import {  useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import './App.css';

import StudentTable from  './components/StudentTable';
import Login from './components/Login';

function App() {
    //state variable to determine if user is logged in
    const [isAuthenticated,  setIsAuthenticated] = useState(false);

    //logout function passed down to children components. Removes the JWT from
    //session storage (security )and updates to state to 'false' (UI)

    const onLogout = () => {
        sessionStorage.removeItem("jwt"); // Kill the token
        setIsAuthenticated(false);        // Lock the gate
    };

    return (
        <div className="App">
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6">
                        School Database
                    </Typography>
                </Toolbar>

            </AppBar>

            {isAuthenticated ? (
                // gatekeeping rendering based on authentication.
                //If authenticated show data table (and pass logout function)
                //else - show login (and pass auth setter )
                <StudentTable onLogout={onLogout} />
            ) : (
                <Login setAuth={setIsAuthenticated} />
            )}
        </div>
    );
}

export default App;