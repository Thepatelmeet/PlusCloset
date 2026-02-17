/**
 * Filename: OAuth2RedirectHandler.jsx
 * Purpose: Handle OAuth2 redirection and fetch user info.
 * 
 * Author: Qinghua
 * Date: 2025-11-30
 * Version: 1.0
 */

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthProvider";
import { getApiBase } from "../config/api"; 

function OAuth2RedirectHandler() {
  const navigate = useNavigate();
  const { setCurrentUser } = useAuth();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`${getApiBase()}/api/me`, {
          withCredentials: true,
        });

        const userData = response.data;
        setCurrentUser(userData);

        // setTimeout(() => {
        //   if (userData.roles.includes("ROLE_ADMIN")) {
        //     navigate("/admin");
        //   } else if (userData.roles.includes("ROLE_RESELLER")) {
        //     navigate("/");
        //   } else {
        //     navigate("/buyer");
        //   }
        // }, 1500);
        setTimeout(() => {
          navigate("/");
        }, 1500); 
      } catch (error) {
        console.error("OAuth2 redirect error:", error);
        navigate("/login");
      }
    };

    fetchUser();
  }, [navigate, setCurrentUser]);

  return (
    <div style={{ textAlign: "center", marginTop: "5rem" }}>
      <h2>Signing you in...</h2>
      <p>Please wait while we complete your login.</p>
    </div>
  );
}

export default OAuth2RedirectHandler;
