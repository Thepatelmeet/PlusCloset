/**
 * Filename: LoginPage.jsx
 * Purpose: Login page for users to authenticate.
 * 
 * Author: Qinghua
 * Date: 2025-11-30
 * Version: 1.0
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../LoginPage.css';
import {useAuth} from '../context/AuthProvider.jsx'
import axios from 'axios';
import { getApiBase } from '../config/api';

function LoginPage() {

    const { login } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ username: '', password: '' });
    const [message, setMessage] = useState('');
    const [showResend, setShowResend] = useState(false);
    const [serverError, setServerError] = useState('');

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleResend = async () => {
        if (!form.username) {
            setServerError('Please enter your username to resend verification.');
            return;
        }
        try {
            const res = await axios.post(`${getApiBase()}/api/resend-verification`, { username: form.username }, { withCredentials: true });
            setServerError(res.data?.message || 'Verification email resent.');
            setShowResend(false);
        } catch (err) {
            const msg = err.response?.data?.error || 'Failed to resend verification.';
            setServerError(msg);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        setServerError('');
        setShowResend(false);

        try {
            //await login(form.username, form.password);
            const userData = await login(form.username, form.password);

            if (userData.roles.includes("ROLE_ADMIN")) navigate("/admin");
            else if (userData.roles.includes("ROLE_RESELLER")) navigate("/");
            else navigate("/buyer");
        } catch (err) {
            console.error(err);
            const errorMessage = err.response?.data?.error || err.message || 'An error occurred during login.';
            // If the error indicates unverified email, display it in the modal and offer resend
            if (errorMessage.toLowerCase().includes('verify')) {
                setServerError(errorMessage);
                setShowResend(true);
            } else {
                setServerError(errorMessage);
            }
            // setMessage("Login failed. Please check your credentials.");
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <p className="auth-eyebrow">Welcome back</p>
                <h2 className="signin-title">Sign In</h2>
                <p className="auth-subtitle">Access your closet, saved items, and listings.</p>
                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="username-input" className="form-label">Username:</label>
                        <input
                            id="username-input"
                            name="username"
                            type="text"
                            value={form.username} // Bind value to state
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password-input" className="form-label">Password</label>
                        <input
                            id="password-input"
                            name="password"
                            type="password"
                            value={form.password} // Bind value to state
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                    </div>
                    <button type="submit" className="signin-button">Sign In</button>
                    <div className="google-sign-in-container mt-4">
                        <p className="or-divider"><span>OR</span></p>
                        {/* Spring Security's default Google login initiation URL */}
                        <a
                            href={`${getApiBase()}/oauth2/authorization/google`}
                            className="btn btn-link"
                        >
                            <i className="bi bi-google me-2"></i> Sign in with Google
                        </a>
                    </div>

                </form>
                {message && <p className="error-message">{message}</p>}
                {/* Resend verification section */}
                {serverError && <p className="error-message">{serverError}</p>}
                {showResend && (
                    <div className="resend-verification">
                        <a href="#" onClick={(e) => { e.preventDefault(); handleResend() }} className="resend-link">Resend Verification Email</a>
                    </div>
                )}
                <div className="auth-footer-text">
                    Don&apos;t have an account? <Link to="/register">Create one</Link>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;
