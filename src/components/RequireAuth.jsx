import React from "react";
import { Navigate } from "react-router-dom";

const RequireAuth = ({ children }) => {
    const token = localStorage.getItem("token"); // check if user is logged in

    if (!token) {
        // if not logged in, redirect to login page
        return <Navigate to="/login" replace />;
    }

    // if logged in, render the protected page
    return children;
};  