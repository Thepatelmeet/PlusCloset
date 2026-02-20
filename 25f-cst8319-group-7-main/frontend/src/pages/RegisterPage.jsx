/**
 * Filename: RegisterPage.jsx
 * Purpose: Registration page for new users to sign up.
 * 
 * Author: Qinghua
 * Date: 2025-11-30
 * Version: 1.0
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getApiBase } from '../config/api';
import '../LoginPage.css';

const validateForm = (form) => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // North American Phone Number Regex
    const naPhoneRegex = /^(?:1\s*[-.]?)?\(?([0-9]{3})\)?[-.\s]*([0-9]{3})[-.\s]*([0-9]{4})$/;
    const passwordRegex = /^(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6,}$/;

    // Required fields check
    if (!form.username) errors.username = "Username is required.";
    if (!form.email) errors.email = "Email is required.";
    if (!form.password) errors.password = "Password is required.";
    if (!form.passwordConfirm) errors.passwordConfirm = "Password confirmation is required.";
    
    // MANDATORY CHECK
    if (!form.firstName) errors.firstName = "First Name is required."; 
    if (!form.lastName) errors.lastName = "Last Name is required.";   
    if (!form.telephone) errors.telephone = "Telephone is required."; 
    // Email validation
    if (form.email && !emailRegex.test(form.email)) {
        errors.email = "Please enter a valid email address.";
    }

    // Password validation
    if (form.password && !passwordRegex.test(form.password)) {
        errors.password = "Must be at least six characters and include one special character.";
    }

    // Password match validation
    if (form.password && form.passwordConfirm && form.password !== form.passwordConfirm) {
        errors.passwordConfirm = "Passwords do not match.";
    }

    // Telephone validation (Only run if a value is present, non-NA format covered below)
    if (form.telephone && !naPhoneRegex.test(form.telephone.trim())) {
        errors.telephone = "Please enter a valid phone number (e.g., 555-555-1234).";
    }

    return errors;
};

function RegisterPage() {
    const [form, setForm] = useState({
        username: '',
        password: '',
        passwordConfirm: '',
        email: '',
        firstName: '',    
        lastName: '',    
        telephone: '',    
        userType: 'buyer'
    });
    const [message, setMessage] = useState('');
    const [fieldErrors, setFieldErrors] = useState({
        username: '',
        password: '',
        passwordConfirm: '',
        email: '',
        firstName: '',    
        lastName: '',     
        telephone: ''     
    });
    const navigate = useNavigate();

    // 1. Synchronous validation on change
    const handleChange = e => {
        const { name, value } = e.target;
        
        // Update form state
        const newForm = { ...form, [name]: value };
        setForm(newForm);

        // Perform synchronous validation on the current field's input
        const allErrors = validateForm(newForm);
        
        // Update only the errors for the current field and related fields (e.g., password/confirm)
        const newErrors = {};
        Object.keys(fieldErrors).forEach(key => {
            if (key === name || key === 'passwordConfirm' || name.includes('password')) {
                newErrors[key] = allErrors[key] || '';
            } else {
                // Keep other field errors until the user focuses on them or submits
                newErrors[key] = fieldErrors[key]; 
            }
        });

        if (name === 'firstName' || name === 'lastName' || name === 'telephone') {
            newErrors[name] = allErrors[name] || '';
        }

        setFieldErrors(newErrors);
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setMessage('');
        
        const errors = validateForm(form);
        
        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors); // Set all errors for missing fields on submit
            return; // Stop submission if there are validation errors
        }

        // --- Submission Logic ---
        try {
            // Note: Do NOT send passwordConfirm to the backend
            const { passwordConfirm, ...dataToSend } = form;
            
            await axios.post(`${getApiBase()}/api/register`, dataToSend, { withCredentials: true });
            
            setMessage('You have successfully signed up! Please verify your email before logging in.');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            console.error("Registration error:", err);
            const errorMessage = err.response?.data?.error || 'Registration failed. Please try again.';

            if (errorMessage.includes("Username already taken")) {
                setFieldErrors({ username: "User name already exists" });
            } else {
                // this returns errors from the backend including sql, might not want to show on the frontend
                setMessage(errorMessage); // Fallback for other errors
            }
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <p className="auth-eyebrow">Join Plus Closet</p>
                <h2 className="signin-title">Register</h2>
                <p className="auth-subtitle">Create your account to buy and sell in minutes.</p>
                <form onSubmit={handleSubmit} className="login-form">
                    
                    {/* First Name Field */}
                    <div className="form-group">
                        <label htmlFor="register-firstName-input" className="form-label">First Name:</label>
                        <input
                            id="register-firstName-input"
                            name="firstName"
                            type="text"
                            value={form.firstName}
                            onChange={handleChange}
                            className={`form-input ${fieldErrors.firstName ? 'is-invalid' : ''}`}
                            required
                        />
                        {fieldErrors.firstName && (
                            <p className="error-message" style={{ color: 'red', fontSize: '0.8rem' }}>
                                {fieldErrors.firstName}
                            </p>
                        )}
                    </div>

                    {/* Last Name Field */}
                    <div className="form-group">
                        <label htmlFor="register-lastName-input" className="form-label">Last Name:</label>
                        <input
                            id="register-lastName-input"
                            name="lastName"
                            type="text"
                            value={form.lastName}
                            onChange={handleChange}
                            className={`form-input ${fieldErrors.lastName ? 'is-invalid' : ''}`}
                            required
                        />
                        {fieldErrors.lastName && (
                            <p className="error-message" style={{ color: 'red', fontSize: '0.8rem' }}>
                                {fieldErrors.lastName}
                            </p>
                        )}
                    </div>

                    {/* Username Field */}
                    <div className="form-group">
                        <label htmlFor="register-username-input" className="form-label">Username:</label>
                        <input
                            id="register-username-input"
                            name="username"
                            type="text"
                            value={form.username}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                        {fieldErrors.username && (
                            <p className="error-message" style={{ color: 'red', fontSize: '0.8rem' }}>
                                {fieldErrors.username}
                            </p>
                        )}
                    </div>
                    
                    {/* Telephone Field */}
                    <div className="form-group">
                        <label htmlFor="register-telephone-input" className="form-label">Telephone:</label>
                        <input
                            id="register-telephone-input"
                            name="telephone"
                            type="tel"
                            value={form.telephone}
                            onChange={handleChange}
                            placeholder="e.g., 555-555-1234"
                            className={`form-input ${fieldErrors.telephone ? 'is-invalid' : ''}`}
                            required
                        />
                        {fieldErrors.telephone && (
                            <p className="error-message" style={{ color: 'red', fontSize: '0.8rem' }}>
                                {fieldErrors.telephone}
                            </p>
                        )}
                    </div>
                    

                    {/* Email Field */}
                    <div className="form-group">
                        <label htmlFor="register-email-input" className="form-label">Email:</label>
                        <input
                            id="register-email-input"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            className={`form-input ${fieldErrors.email ? 'is-invalid' : ''}`}
                            required
                        />
                        {fieldErrors.email && (
                            <p className="error-message" style={{ color: 'red', fontSize: '0.8rem' }}>
                                {fieldErrors.email}
                            </p>
                        )}
                    </div>
                    
                    {/* Password Field */}
                    <div className="form-group">
                        <label htmlFor="register-password-input" className="form-label">Password:</label>
                        <input
                            id="register-password-input"
                            name="password"
                            type="password"
                            value={form.password}
                            onChange={handleChange}
                            className={`form-input ${fieldErrors.password ? 'is-invalid' : ''}`}
                            required
                        />
                        {fieldErrors.password && (
                            <p className="error-message" style={{ color: 'red', fontSize: '0.8rem' }}>
                                {fieldErrors.password}
                            </p>
                        )}
                    </div>

                    {/* Confirm Password Field */}
                    <div className="form-group">
                        <label htmlFor="register-confirm-password-input" className="form-label">Confirm Password:</label>
                        <input
                            id="register-confirm-password-input"
                            name="passwordConfirm"
                            type="password"
                            value={form.passwordConfirm}
                            onChange={handleChange}
                            className={`form-input ${fieldErrors.passwordConfirm ? 'is-invalid' : ''}`}
                            required
                        />
                        {fieldErrors.passwordConfirm && (
                            <p className="error-message" style={{ color: 'red', fontSize: '0.8rem' }}>
                                {fieldErrors.passwordConfirm}
                            </p>
                        )}
                    </div>

                    {/* User Type Field */}
                    <div className="form-group">
                        <label className="form-label">Are you buying or selling?</label>
                        <select
                            name="userType"
                            value={form.userType}
                            onChange={handleChange}
                            className="form-input"
                        >
                            <option value="buyer">Buyer</option>
                            <option value="reseller">Reseller</option>
                        </select>
                    </div>

                    <button type="submit" className="signin-button">Sign Up</button>
                </form>
                {message && <p className="error-message">{message}</p>}
                <div className="auth-footer-text">
                    Already have an account? <Link to="/login">Sign in</Link>
                </div>
            </div>
        </div>
    );
}

export default RegisterPage;