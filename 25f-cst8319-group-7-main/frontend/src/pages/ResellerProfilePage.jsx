/**
 * Filename: ResellerProfilePage.jsx
 * Purpose: Reseller profile page for viewing and editing profile information.
 * 
 * Author: Minh
 * Date: 2025-11-30
 * Version: 1.0
 */

import React, { useState, useEffect } from "react";
import axios from "axios";
import { getApiBase } from "../config/api";
import "../ResellerProfilePage.css";
import { ToastContainer, toast, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "../context/AuthProvider.jsx";


// Validation patterns (same as RegisterPage)
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const naPhoneRegex = /^(?:1\s*[-.]?)?\(?([0-9]{3})\)?[-.\s]*([0-9]{3})[-.\s]*([0-9]{4})$/;
const passwordRegex = /^(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6,}$/;

function ResellerProfilePage() {

    const { currentUser, setCurrentUser } = useAuth();

    const [profile, setProfile] = useState({
        user: { username: "", email: "", password: "", firstName: "", lastName: "", telephone: "" },
        state: "",
        aboutMe: "",
    });

    const [isEditing, setIsEditing] = useState(false); // track edit mode
    const [showEmailModal, setShowEmailModal] = useState(false); // modal for email update
    const [showPasswordModal, setShowPasswordModal] = useState(false); // modal for password update
    const [newEmail, setNewEmail] = useState(""); // temporary input for email modal
    const [passwordFields, setPasswordFields] = useState({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false); // toggle password visibility
    const [originalProfile, setOriginalProfile] = useState(null); // snapshot for cancel action
    const [usernameError, setUsernameError] = useState(""); // For inline username error
    const [fieldErrors, setFieldErrors] = useState({}); // inline field error tracking


    // --- Fetch user profile from backend on load ---
    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await axios.get(`${getApiBase()}/api/profile/me`, { withCredentials: true });
            const data = res.data;

            const loadedProfile = {
                user: {
                    username: data?.user?.username || "",
                    email: data?.user?.email || "",
                    password: "", // never expose password
                    firstName: data?.user?.firstName || "",
                    lastName: data?.user?.lastName || "",
                    telephone: data?.user?.telephone || "",
                },
                state: data?.state || "",
                aboutMe: data?.aboutMe || "",
            };

            setProfile(loadedProfile);
            setOriginalProfile(loadedProfile);
        } catch (err) {
            console.log("No profile yet");
            console.error(err);
            toast.error("Failed to load profile. Please try again later.", { position: "top-center" });
        }
    };



    // Handle top-level profile changes
    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    // Handle nested user fields
    const handleUserChange = (e) => {
        setProfile({
            ...profile,
            user: { ...profile.user, [e.target.name]: e.target.value },
        });
    };

    // --- Cancel edit and restore original data ---
    const handleCancelEdit = () => {
        setProfile(originalProfile);
        setUsernameError("");
        setIsEditing(false);
    };

    // --- Save full profile update (no password/email change here) ---
    const handleSaveProfile = async (e) => {
        e.preventDefault();
        setUsernameError(""); // reset previous error

        // ---- Client-side Validation ----
        const newFieldErrors = {};
        const errors = [];

        if (!profile.user.firstName.trim()) {
            newFieldErrors.firstName = "First name is required.";
            errors.push("First name is required.");
        }

        if (!profile.user.lastName.trim()) {
            newFieldErrors.lastName = "Last name is required.";
            errors.push("Last name is required.");
        }

        if (!profile.user.username.trim()) {
            newFieldErrors.username = "Username is required.";
            errors.push("Username is required.");

            // Also set usernameError for red border
            setUsernameError("Username is required.");
        } else {
            setUsernameError(""); // reset if valid
        }


        if (!profile.user.telephone.trim()) {
            newFieldErrors.telephone = "Telephone is required.";
            errors.push("Telephone is required.");
        }

        if (profile.user.telephone && !naPhoneRegex.test(profile.user.telephone.trim())) {
            newFieldErrors.telephone = "Invalid North American phone number.";
            errors.push("Please enter a valid North American phone number (e.g., 555-555-1234).");
        }

        // Update field errors state for inline display
        setFieldErrors(newFieldErrors);

        // If any errors, show them and stop
        if (errors.length > 0) {
            errors.forEach((msg) => toast.error(msg, { position: "top-center" }));
            return;
        }

        const payload = {
            ...profile,
            user: {
                username: profile.user.username,
                email: profile.user.email,
                firstName: profile.user.firstName,
                lastName: profile.user.lastName,
                telephone: profile.user.telephone,
            },
        };

        try {
            const res = await axios.put(
                `${getApiBase()}/api/profile/me`,
                payload,
                { withCredentials: true }
            );

            // If backend says username changed and session invalidated
            if (res.data.redirectToLogin) {
                toast.success("Username changed. Please log in again.", { position: "top-center" });

                // Clear auth context
                setCurrentUser(null);

                // Redirect to login
                setTimeout(() => {
                    window.location.href = "/login";
                }, 3000);
                return;
            }


            // Update global auth context so sidebar/welcome shows new username immediately
            setCurrentUser({
                username: profile.user.username,
                email: profile.user.email,
                firstName: profile.user.firstName,
                lastName: profile.user.lastName,
                telephone: profile.user.telephone,
            });

            // Update local profile state so the form shows new username immediately
            setProfile(prev => ({
                ...prev,
                user: { ...prev.user, username: profile.user.username }
            }));

            setOriginalProfile(prev => ({
                ...prev,
                user: { ...prev.user, username: profile.user.username }
            }));

            setIsEditing(false);
            toast.success("Profile updated successfully!", { position: "top-center" });
        } catch (err) {
            console.error(err);

            // If backend returns username duplicate error
            const message = err.response?.data?.message || "Update failed";
            if (message.toLowerCase().includes("username")) {
                setUsernameError(message); // display inline
            } else {
                toast.error(message, { position: "top-center" });
            }
        }
    };



    // --- Update only email (triggered via modal) ---
    const handleEmailUpdate = () => {
        if (!newEmail) {
            toast.error("Email cannot be empty", { position: "top-center" });
            return;
        }

        if (!emailRegex.test(newEmail)) {
            toast.error("Please enter a valid email address. Ex: abc@xyz.com", { position: "top-center" });
            return;
        }

        // --- Check if new email is the same as current email ---
        if (newEmail === profile.user.email) {
            toast.error("New email cannot be the same as the current email", { position: "top-center" });
            return;
        }

        const payload = {
            ...profile,
            user: { ...profile.user, email: newEmail },
        };

        axios
            .put(`${getApiBase()}/api/profile/me`, payload, { withCredentials: true })
            .then(() => {
                toast.success("Email updated successfully!", { position: "top-center" });
                setProfile({ ...profile, user: { ...profile.user, email: newEmail } });
                setShowEmailModal(false);
            })
            .catch((err) => {
                console.error(err);
                toast.error("Failed to update email. Please try again.", { position: "top-center" });
            });
    };

    // --- Update only password (triggered via modal) ---
    const handlePasswordUpdate = () => {
        const { oldPassword, newPassword, confirmPassword } = passwordFields;

        if (!oldPassword || !newPassword || !confirmPassword) {
            toast.error("Please fill all password fields", { position: "top-center" });
            return;
        }
        if (newPassword !== confirmPassword) {
            toast.error("New passwords do not match", { position: "top-center" });
            return;
        }

        if (!passwordRegex.test(newPassword)) {
            toast.error(
                "Password must be at least 6 characters and contain a special character.",
                { position: "top-center" }
            );
            return;
        }

        const payload = {
            ...profile,
            user: { ...profile.user, password: passwordFields.newPassword, oldPassword: passwordFields.oldPassword },
        };

        axios
            .put(`${getApiBase()}/api/profile/me`, payload, { withCredentials: true })
            .then(() => {
                toast.success("Password updated successfully!", { position: "top-center" });
                setPasswordFields({ oldPassword: "", newPassword: "", confirmPassword: "" });
                setShowPasswordModal(false);
                setProfile({ ...profile, user: { ...profile.user, password: newPassword } });
            })
            .catch((err) => {
                const message = err.response?.data?.message || "Password update failed";
                toast.error(message, { position: "top-center" });
                console.error(err);
            });
    };

    return (
        <div className="container my-4 reseller-profile-container shadow-sm p-4 rounded bg-white"
            style={{ maxWidth: "900px", width: "100%" }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>My Profile</h2>
                {!isEditing && (
                    <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                        Edit Profile
                    </button>
                )}
            </div>

            <form onSubmit={handleSaveProfile}>
                <div className="row g-3">
                    {/* Basic Info */}
                    <div className="col-md-6">
                        <label className="form-label">First Name <span className="text-danger">*</span> </label>
                        <input
                            className={`form-control ${fieldErrors.firstName ? "is-invalid" : ""}`}
                            name="firstName"
                            value={profile.user.firstName}
                            onChange={handleUserChange}
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">Last Name <span className="text-danger">*</span> </label>
                        <input
                            className={`form-control ${fieldErrors.lastName ? "is-invalid" : ""}`}
                            name="lastName"
                            value={profile.user.lastName}
                            onChange={handleUserChange}
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="col-md-6">
                        <label className="form-label">State</label>
                        <input
                            className="form-control"
                            name="state"
                            value={profile.state}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />
                    </div>

                    {/* Username */}
                    <div className="col-md-6">
                        <label className="form-label">Username <span className="text-danger">*</span> </label>
                        <input
                            className={`form-control ${usernameError ? "is-invalid" : ""}`}
                            name="username"
                            value={profile.user.username}
                            onChange={handleUserChange}
                            disabled={!isEditing}
                        />
                        {usernameError && <div className="invalid-feedback">{usernameError}</div>}
                    </div>

                    {/* Email */}
                    <div className="col-md-6">
                        <label className="form-label">Email <span className="text-danger">*</span> </label>
                        <div className="input-group mb-2">
                            <input className="form-control" value={profile.user.email} disabled />
                            <button
                                type="button"
                                className="btn btn-outline-primary ms-2"
                                onClick={() => {
                                    setNewEmail(profile.user.email);
                                    setShowEmailModal(true);
                                }}
                            >
                                Update
                            </button>
                        </div>
                    </div>

                    {/* Password */}
                    <div className="col-md-6">
                        <label className="form-label" >Password <span className="text-danger">*</span> </label>
                        <div className="input-group mb-2">
                            <input
                                type="password" className="form-control" value="********" disabled
                            />
                            <button
                                type="button"
                                className="btn btn-outline-secondary ms-2"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                            <button
                                type="button"
                                className="btn btn-outline-primary ms-2"
                                onClick={() => setShowPasswordModal(true)}
                            >
                                Update
                            </button>
                        </div>
                    </div>

                    {/* Phone Number */}
                    <div className="col-md-6">
                        <label className="form-label">Phone Number <span className="text-danger">*</span> </label>
                        <input
                            className={`form-control ${fieldErrors.telephone ? "is-invalid" : ""}`}
                            name="telephone"
                            value={profile.user.telephone}
                            onChange={handleUserChange}
                            disabled={!isEditing}
                        />
                    </div>
                </div>

                {/* About Me */}
                <div className="col-12 mt-3">
                    <label className="form-label">About Me</label>
                    <textarea
                        className="form-control"
                        name="aboutMe"
                        maxLength="65"
                        value={profile.aboutMe}
                        onChange={handleChange}
                        disabled={!isEditing}
                    />
                    <div className="text-end small text-muted">{profile.aboutMe.length}/65</div>
                </div>

                {/* Required Fields Note */}
                <p className="text-muted text-left mt-1 mb-0">
                    <span className="text-danger">*</span> Required fields
                </p>

                {isEditing && (
                    <div className="d-flex justify-content-center gap-3 mt-4">
                        <button type="submit" className="btn btn-success px-4">Save Changes</button>
                        <button type="button" className="btn btn-danger px-4" onClick={handleCancelEdit}>Cancel</button>
                    </div>
                )}


            </form>

            {/* Email Modal */}
            {showEmailModal && (
                <div className="modal fade show d-block" tabIndex="-1" style={{ background: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered modal-md">
                        <div className="modal-content p-3">
                            <div className="modal-header">
                                <h5 className="modal-title">Update Email</h5>
                                <button className="btn-close" onClick={() => setShowEmailModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <input
                                    type="email"
                                    className="form-control"
                                    value={newEmail}
                                    onChange={(e) => setNewEmail(e.target.value)}
                                />
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-primary" onClick={handleEmailUpdate}>Confirm</button>
                                <button className="btn btn-danger" onClick={() => setShowEmailModal(false)}>Cancel</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Password Modal */}
            {showPasswordModal && (
                <div className="modal fade show d-block" tabIndex="-1" style={{ background: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: "550px", width: "90%" }}>
                        <div className="modal-content p-3">
                            <div className="modal-header">
                                <h5 className="modal-title">Update Password</h5>
                                <button className="btn-close" onClick={() => setShowPasswordModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">Old Password <span className="text-danger">*</span></label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        value={passwordFields.oldPassword}
                                        onChange={(e) => setPasswordFields({ ...passwordFields, oldPassword: e.target.value })}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">New Password <span className="text-danger">*</span></label>
                                    <small className="text-muted d-block mb-1">
                                        Password must be at least 6 characters and contain a special character.
                                    </small>
                                    <input
                                        type="password"
                                        className="form-control"
                                        value={passwordFields.newPassword}
                                        onChange={(e) => setPasswordFields({ ...passwordFields, newPassword: e.target.value })}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Confirm Password <span className="text-danger">*</span></label>
                                    <small className="text-muted d-block mb-1">
                                        Password must be at least 6 characters and contain a special character.
                                    </small>
                                    <input
                                        type="password"
                                        className="form-control"
                                        value={passwordFields.confirmPassword}
                                        onChange={(e) => setPasswordFields({ ...passwordFields, confirmPassword: e.target.value })}
                                    />
                                </div>
                                <p className="text-muted text-left mt-4 mb-0">
                                    <span className="text-danger">*</span> Required fields
                                </p>
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-primary" onClick={handlePasswordUpdate}>Confirm</button>
                                <button className="btn btn-danger" onClick={() => setShowPasswordModal(false)}>Cancel</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}


            <ToastContainer
                position="top-center"
                autoClose={3000}
                closeOnClick
                draggable
                transition={Slide}
            />
        </div>
    );
}

export default ResellerProfilePage;
