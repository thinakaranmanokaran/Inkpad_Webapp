import React from 'react';
import Routes from './ROutes'; // assuming this is UserRoute.js
import "./index.css"
import { AuthProvider } from './context/authContext';

const App = () => {
    return (
       <AuthProvider>
            <Routes />
       </AuthProvider>
    );
};

export default App;
