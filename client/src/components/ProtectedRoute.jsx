import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/authContext'

function ProtectedRoute({ children }) {

    const {isAuthenticated, authLoaded} = useContext(AuthContext);

    if (!authLoaded) return null;

    if (!isAuthenticated) {
        return <Navigate to={"/signin"} />
    }

    return children
};



export default ProtectedRoute
