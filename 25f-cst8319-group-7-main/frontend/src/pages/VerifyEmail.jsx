/**
 * Filename: VerifyEmail.jsx
 * Purpose: Page to handle email verification via token.
 *          Verification link brings user to this page before calling the backend
 *          with their token, otherwise the API simply returns a json to their browser.
 * 
 *          Should have the backend perform the redirect instead...
 * 
 * Author: Jeff
 * Date: 2025-12-01
 * Version: 1.0
 */

import React, { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { getApiBase } from "../config/api";

const VerifyEmail = () => {
    const location = useLocation();
    const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
    const [message, setMessage] = useState("");
    const hasVerified = useRef(false); // Prevent double-call in React StrictMode

    // We'll read query params inside the effect to keep dependencies simple

    useEffect(() => {
        const verifyToken = async () => {
            // Prevent double API call in React StrictMode (development)
            if (hasVerified.current) return;
            hasVerified.current = true;

            // Read query params inside the effect
            const params = new URLSearchParams(location.search);
            const statusParam = params.get("status");
            const messageParam = params.get("message");
            const token = params.get("token");            // If the page was reached via a redirect from the backend, it may contain
            // ?status=success or ?status=error. Prefer handling that without re-calling the API.
            if (statusParam) {
                if (statusParam === "success") {
                    setStatus("success");
                    setMessage(messageParam || "Email verified successfully!");
                } else {
                    setStatus("error");
                    setMessage(messageParam || "An unexpected error occurred during verification.");
                }
                return;
            }

            if (!token) {
                setStatus("error");
                setMessage("No verification token provided.");
                return;
            }

            try {
                const res = await axios.get(
                    `${getApiBase()}/api/verify-email?token=${token}`,
                    { withCredentials: true }
                );

                setStatus("success");
                setMessage(res.data.message || "Email verified successfully!");
            } catch (err) {
                setStatus("error");
                if (err.response?.data?.error) {
                    setMessage(err.response.data.error);
                } else {
                    setMessage("An unexpected error occurred during verification.");
                }
            }
        };

        verifyToken();
    }, [location.search]);

    return (
        <div style={{ padding: "2rem", textAlign: "center" }}>
            {status === "loading" && <p>Verifying your email...</p>}
            {status === "success" && (
                <>
                    <h2>✅ Success</h2>
                    <p>{message}</p>
                    <a href="/">Go to Homepage</a>
                </>
            )}
            {status === "error" && (
                <>
                    <h2>❌ Verification Failed</h2>
                    <p>{message}</p>
                    <a href="/resend-verification">Resend Verification Email</a>
                </>
            )}
        </div>
    );
};

export default VerifyEmail;