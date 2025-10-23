import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import LoadingPage from '../src/Components/common/LoadingPage';
import { AuthContext } from '../services/AuthProvider';

const PrivateRoutes = ({ children }) => { // FIXED: Accept children prop
    const { user, loading } = useContext(AuthContext); // FIXED: Use context
    const location = useLocation();

    if (loading) {
        return <LoadingPage />;
    }

    if (!user) {
        return <Navigate to="/auth/login" state={location.pathname} replace></Navigate>;
    }

    return children; // FIXED: Return the children
};

export default PrivateRoutes;