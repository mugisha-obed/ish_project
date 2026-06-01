// src/components/ProtectedRoute.jsx
import React from 'react';
import Login from '../pages/Login';

export default function ProtectedRoute({ isAuthenticated, onLoginSuccess, children }) {
    // If there is no active session token, intercept and render the Login component instead
    if (!isAuthenticated) {
        return <Login onLoginSuccess={onLoginSuccess} />;
    }

    // If a valid session exists, seamlessly render the requested page layout
    return <>{children}</>;
}