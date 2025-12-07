//Login.jsx
//Matt Willerding
//HW5
//12/7/2025

//This file is the security gateway for the application,
// it presents a login screen authenticates user before granting access

import React, { useState } from  'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Snackbar from '@mui/material/Snackbar';

import axios from  'axios';



//accepts setAuth prop to update state on successful login
function Login({ setAuth } ) {
    const [user, setUser]  = useState({

        username: '',
        password: ''
    });
    const [open, setOpen] = useState(false ); // For the error message

    const handleChange = (event) => {
        setUser({...user, [event.target.name]:  event.target.value});
    }

    const handleLogin = () => {
        // Send credentials to backend
        //

        const apiUrl =  "http://localhost:8080";

        axios.post(apiUrl + "/login", user, {
            headers: { 'Content-Type': 'application/json' }
        })
            .then(res => {
                //token extraction
                // backends sends token in authorization header
                const jwtToken = res.headers.authorization;

                if (jwtToken !== null) {
                    // save the token to storage
                    sessionStorage.setItem("jwt", jwtToken);

                    // flip the switch & show student table
                    setAuth(true);
                }
            })

            .catch(err => {
                console.error("Login Failed", err );
                setOpen(true); // show error on auth fail
            });
    }

    return (
        <div style={{ padding: "20px" }}>
            <Stack spacing={2} alignItems="center" mt={2}>
                <TextField
                    name="username"
                    label="Username"
                    onChange={handleChange} />

                <TextField
                    type="password"
                    name="password"
                    label="Password"
                    onChange={handleChange}/>
                <Button
                    variant="outlined"
                    color="primary"
                    onClick={handleLogin }>
                    Login
                </Button>

                {/*error message on login failure*/}
                <Snackbar
                    open={open}
                    autoHideDuration={3000}
                    onClose={() => setOpen(false) }
                    message="Login Failure: Check your username and password"
                />

            </Stack>
        </div>
    );

}

export default Login;