import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { getApiBase } from '../config/api';
// import { useNavigate } from 'react-router-dom'; // 👈 IMPORT NAVIGATE HERE

const AuthContext = createContext({});
axios.defaults.withCredentials = true;

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    //const navigate = useNavigate(); // 👈 INITIALIZE useNavigate

    // 🔹 1. Fetch current user on page load (Handles OAuth2 redirect success)
    useEffect(() => {
        fetch(`${getApiBase()}/api/me`, {
            method: "GET",
            credentials: "include", // send JSESSIONID cookie
        })
            .then((res) => {
                if (!res.ok) throw new Error("Not authenticated");
                return res.json();
            })
            .then((data) => setCurrentUser(data))
            .catch(() => setCurrentUser(null))
            .finally(() => setIsLoading(false));
    }, []);



    // 🔹 3. Define the login function (Standard login)
    const login = async (username, password) => {
        // ... (Your existing login logic remains the same) ...
        await axios.post(
            `${getApiBase()}/api/login`,
            { username, password },
            { withCredentials: true }
        );

        // fetch the current user's details after login
        const userResponse = await axios.get(`${getApiBase()}/api/me`, {
            withCredentials: true,
        });

        const user = userResponse.data;

        // Check the user's account status (status column in users table)
        // only allow user to stay logged in if their status is 'VERIFIED'
        // the options could be: 'VERIFIED', 'UNVERIFIED', or 'SUSPENDED'
        if (user.status && user.status.toUpperCase() !== "VERIFIED") {
            try {
                await axios.post(`${getApiBase()}/api/logout`, {}, { withCredentials: true });
            } catch (errorLogout) {
                console.debug(
                    "Error during automatic logout of unverified/suspended user:",
                    errorLogout?.message || errorLogout
                );
            }
            throw new Error(`Account status is '${user.status}'. Please verify your account or contact support.`);
        }

        // setCurrentUser will trigger the new useEffect above for navigation
        setCurrentUser(user);
        return user;
    };

    // 🔹 4. Define the logout function
    const logout = async () => {
        await axios.post(`${getApiBase()}/api/logout`, {}, { withCredentials: true });
        setCurrentUser(null);
    };

    // 🔹 5. Provide everything to the context
    return (
        <AuthContext.Provider
            value={{ currentUser, setCurrentUser, isLoading, login, logout }}
        >
            {!isLoading && children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);