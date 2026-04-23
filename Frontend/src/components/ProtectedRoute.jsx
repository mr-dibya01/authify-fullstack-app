import React from 'react'
import { AuthContext } from '../context/AuthContext'
import { useContext } from 'react'
import { Navigate } from 'react-router-dom';
import { toast } from "react-toastify"


function ProtectedRoute({ children }) {

    let { token } = useContext(AuthContext);
    console.log(token);
    if(!token) {
        toast.warn('You should be login first before you start!');
        return <Navigate to='/login' />
    }
    return children;
}

export default ProtectedRoute;
