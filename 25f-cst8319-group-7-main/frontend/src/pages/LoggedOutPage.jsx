/**
 * Filename: LoggedOutPage.jsx
 * Purpose: Show this to user to inform them they have been logged out.
 * 
 * Author: Jeff
 * Date: 2025-10-01
 * Version: 1.0
 */

import React from 'react';
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from '../context/AuthProvider.jsx'


function LoggedOutPage() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        logout();
    }, [logout]);


    return (
        <div className="d-flex justify-content-center align-items-center min-vh-75 bg-white mb-0 p-0">
            <div className="col-md-8 col-lg-6">
                <div className="card text-center border-0 shadow-lg">
                    <div className="card-body p-5">
                        <i className="bi bi-box-arrow-right display-1 text-danger mb-3"></i>

                        <h2 className="card-title mb-4">You Have Been Logged Out</h2>
                        <p className="card-text lead text-muted">
                            For your security, your session has been ended.
                        </p>
                        <p className="card-text">
                            Please log in again to access your account.
                        </p>

                        <button
                            className="btn btn-primary btn-lg mt-3"
                            onClick={() => navigate("/")}
                        >
                            Go to Home Page
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoggedOutPage;
