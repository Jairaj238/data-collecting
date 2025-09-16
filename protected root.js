import React from 'react';
import { Navigate } from 'react-router-dom';
import { isLoggedIn, getToken } from '../utils/auth';


// adminOnly prop will check token payload for admin flag if backend supports it
export default function ProtectedRoute({ children, adminOnly=false }){
    if (!isLoggedIn()) return <Navigate to="/login" replace />;
    // Optional: decode token to verify admin role (not implemented here)
    return children;
}