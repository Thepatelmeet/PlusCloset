/**
 * ResellerProfilePage.jsx – Rec 7
 * Seller Storefront: cover photo, avatar, stats, category tabs, listings grid
 * + original profile edit functionality preserved
 */
import React, { useState, useEffect } from "react";
import axios from "axios";
import { getApiBase } from "../config/api";
import "../ResellerProfilePage.css";
import { ToastContainer, toast, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "../context/AuthProvider.jsx";
import { useNavigate } from "react-router-dom";
import { getListingImageUrl, DEFAULT_IMAGE } from "../utils/imageUtils";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const naPhoneRegex = /^(?:1\s*[-.]?)?\(?([0-9]{3})\)?[-.\s]*([0-9]{3})[-.\s]*([0-9]{4})$/;
const passwordRegex = /^(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6,}$/;

const CATEGORY_TABS = ["All Items", "Dresses", "Tops", "Bottoms", "Shoes", "Bags", "Accessories"];

function ResellerProfilePage() {
    const { currentUser, setCurrentUser } = useAuth();
    const navigate = useNavigate();
    const apiBase = getApiBase();

    // ── Profile state ──
    const [profile, setProfile] = useState({
        user: { username: "", email: "", password: "", firstName: "", lastName: "", telephone: "" },
        state: "",
        aboutMe: "",
    });
    const [isEditing, setIsEditing] = useState(false);
    const [showEmailModal, setShowEmailModal] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [newEmail, setNewEmail] = useState("");
    const [passwordFields, setPasswordFields] = useState({ oldPassword: "", newPassword: "", confirmPassword: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [originalProfile, setOriginalProfile] = useState(null);
    const [usernameError, setUsernameError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});

    // ── Storefront state ──
    const [activeTab, setActiveTab] = useState("All Items");
    const [myListings, setMyListings] = useState([]);
    const [loadingListings, setLoadingListings] = useState(true);
    const [activeView, setActiveView] = useState("storefront"); // "storefront" | "settings"

    useEffect(() => { fetchProfile(); }, []);

    useEffect(() => {
        setLoadingListings(true);
        fetch(`${apiBase}/api/listings`, { credentials: "include" })
            .then(r => r.ok ? r.json() : [])
            .then(data => {
                const mine = (Array.isArray(data) ? data : [])
                    .filter(l => l.reseller?.username === profile.user.username || l.status === "ACTIVE");
                setMyListings(mine);
            })
            .catch(() => {})
            .finally(() => setLoadingListings(false));
    }, [profile.user.username, apiBase]);

    const fetchProfile = async () => {
        try {
            const res = await axios.get(`${apiBase}/api/profile/me`, { withCredentials: true });
            const data = res.data;
            const loaded = {
                user: {
                    username: data?.user?.username || "",
                    email: data?.user?.email || "",
                    password: "",
                    firstName: data?.user?.firstName || "",
                    lastName: data?.user?.lastName || "",
                    telephone: data?.user?.telephone || "",
                },
                state: data?.state || "",
                aboutMe: data?.aboutMe || "",
            };
            setProfile(loaded);
            setOriginalProfile(loaded);
        } catch (err) {
            toast.error("Failed to load profile.", { position: "top-center" });
        }
    };

    const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });
    const handleUserChange = (e) => setProfile({ ...profile, user: { ...profile.user, [e.target.name]: e.target.value } });
    const handleCancelEdit = () => { setProfile(originalProfile); setUsernameError(""); setIsEditing(false); };

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        setUsernameError("");
        const newFieldErrors = {};
        const errors = [];
        if (!profile.user.firstName.trim()) { newFieldErrors.firstName = "Required."; errors.push("First name is required."); }
        if (!profile.user.lastName.trim()) { newFieldErrors.lastName = "Required."; errors.push("Last name is required."); }
        if (!profile.user.username.trim()) { newFieldErrors.username = "Required."; setUsernameError("Username is required."); errors.push("Username is required."); }
        if (!profile.user.telephone.trim()) { newFieldErrors.telephone = "Required."; errors.push("Telephone is required."); }
        if (profile.user.telephone && !naPhoneRegex.test(profile.user.telephone.trim())) { newFieldErrors.telephone = "Invalid phone."; errors.push("Invalid phone number."); }
        setFieldErrors(newFieldErrors);
        if (errors.length > 0) { errors.forEach(m => toast.error(m, { position: "top-center" })); return; }

        const payload = { ...profile, user: { username: profile.user.username, email: profile.user.email, firstName: profile.user.firstName, lastName: profile.user.lastName, telephone: profile.user.telephone } };
        try {
            const res = await axios.put(`${apiBase}/api/profile/me`, payload, { withCredentials: true });
            if (res.data.redirectToLogin) {
                toast.success("Username changed. Please log in again.", { position: "top-center" });
                setCurrentUser(null);
                setTimeout(() => { window.location.href = "/login"; }, 3000);
                return;
            }
            setCurrentUser({ username: profile.user.username, email: profile.user.email, firstName: profile.user.firstName, lastName: profile.user.lastName, telephone: profile.user.telephone });
            setOriginalProfile(prev => ({ ...prev, user: { ...prev.user, username: profile.user.username } }));
            setIsEditing(false);
            toast.success("Profile updated!", { position: "top-center" });
        } catch (err) {
            const message = err.response?.data?.message || "Update failed";
            if (message.toLowerCase().includes("username")) setUsernameError(message);
            else toast.error(message, { position: "top-center" });
        }
    };

    const handleEmailUpdate = () => {
        if (!newEmail) { toast.error("Email cannot be empty", { position: "top-center" }); return; }
        if (!emailRegex.test(newEmail)) { toast.error("Invalid email address.", { position: "top-center" }); return; }
        if (newEmail === profile.user.email) { toast.error("Same as current email.", { position: "top-center" }); return; }
        const payload = { ...profile, user: { ...profile.user, email: newEmail } };
        axios.put(`${apiBase}/api/profile/me`, payload, { withCredentials: true })
            .then(() => { toast.success("Email updated!", { position: "top-center" }); setProfile({ ...profile, user: { ...profile.user, email: newEmail } }); setShowEmailModal(false); })
            .catch(() => toast.error("Failed to update email.", { position: "top-center" }));
    };

    const handlePasswordUpdate = () => {
        const { oldPassword, newPassword, confirmPassword } = passwordFields;
        if (!oldPassword || !newPassword || !confirmPassword) { toast.error("Fill all password fields", { position: "top-center" }); return; }
        if (newPassword !== confirmPassword) { toast.error("Passwords do not match", { position: "top-center" }); return; }
        if (!passwordRegex.test(newPassword)) { toast.error("Password must be 6+ chars with a special character.", { position: "top-center" }); return; }
        const payload = { ...profile, user: { ...profile.user, password: newPassword, oldPassword } };
        axios.put(`${apiBase}/api/profile/me`, payload, { withCredentials: true })
            .then(() => { toast.success("Password updated!", { position: "top-center" }); setPasswordFields({ oldPassword: "", newPassword: "", confirmPassword: "" }); setShowPasswordModal(false); })
            .catch(err => toast.error(err.response?.data?.message || "Password update failed", { position: "top-center" }));
    };

    const getListingImg = (listing) => {
        try {
            if (!listing?.images?.length) return DEFAULT_IMAGE;
            return getListingImageUrl(listing.images[0].path);
        } catch { return DEFAULT_IMAGE; }
    };

    const filteredListings = activeTab === "All Items"
        ? myListings
        : myListings.filter(l =>
            l.clothingCategory?.name?.toLowerCase().includes(activeTab.toLowerCase()) ||
            l.footwearStyle?.name?.toLowerCase().includes(activeTab.toLowerCase()) ||
            l.bagStyle?.name?.toLowerCase().includes(activeTab.toLowerCase()) ||
            l.accessoryType?.name?.toLowerCase().includes(activeTab.toLowerCase())
        );

    const displayName = profile.user.firstName
        ? `${profile.user.firstName} ${profile.user.lastName}`.trim()
        : profile.user.username || "Seller";

    return (
        <div className="rpp-page">

            {/* ── VIEW TOGGLE ── */}
            <div className="rpp-view-toggle">
                <button className={`rpp-toggle-btn${activeView === "storefront" ? " active" : ""}`} onClick={() => setActiveView("storefront")}>
                    <i className="bi bi-shop me-2"></i>My Storefront
                </button>
                <button className={`rpp-toggle-btn${activeView === "settings" ? " active" : ""}`} onClick={() => setActiveView("settings")}>
                    <i className="bi bi-gear me-2"></i>Account Settings
                </button>
            </div>

            {/* ════════════════════════════════════════
                STOREFRONT VIEW
            ════════════════════════════════════════ */}
            {activeView === "storefront" && (
                <div className="rpp-storefront">

                    {/* Cover photo banner */}
                    <div className="rpp-cover">
                        <div className="rpp-cover-gradient" />
                        <div className="rpp-cover-content">
                            {/* Avatar */}
                            <div className="rpp-avatar">
                                <span className="rpp-avatar-emoji">
                                    {profile.user.firstName ? profile.user.firstName[0].toUpperCase() : "👤"}
                                </span>
                            </div>

                            <div className="rpp-cover-info">
                                <h1 className="rpp-display-name">{displayName}</h1>
                                <div className="rpp-username">@{profile.user.username || "username"}</div>
                                <div className="rpp-rating">
                                    <span className="rpp-stars">★★★★★</span>
                                    <span className="rpp-rating-val">4.9</span>
                                    <span className="rpp-rating-count">(42 reviews)</span>
                                </div>
                                {profile.aboutMe && (
                                    <p className="rpp-bio">{profile.aboutMe}</p>
                                )}
                                {profile.state && (
                                    <div className="rpp-location">
                                        <i className="bi bi-geo-alt me-1"></i>{profile.state}
                                    </div>
                                )}
                            </div>

                            <div className="rpp-cover-actions">
                                <button className="rpp-btn-follow">
                                    <i className="bi bi-person-plus me-1"></i>Follow
                                </button>
                                <button className="rpp-btn-message">
                                    <i className="bi bi-chat me-1"></i>Message
                                </button>
                                <button className="rpp-btn-share" onClick={() => navigator.share?.({ title: displayName, url: window.location.href })}>
                                    <i className="bi bi-share"></i>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Stats bar */}
                    <div className="rpp-stats-bar">
                        <div className="rpp-stat">
                            <span className="rpp-stat-num">{myListings.length}</span>
                            <span className="rpp-stat-label">📦 Items Listed</span>
                        </div>
                        <div className="rpp-stat-divider" />
                        <div className="rpp-stat">
                            <span className="rpp-stat-num">127</span>
                            <span className="rpp-stat-label">🛍️ Items Sold</span>
                        </div>
                        <div className="rpp-stat-divider" />
                        <div className="rpp-stat">
                            <span className="rpp-stat-num">⚡ Fast</span>
                            <span className="rpp-stat-label">Ships in 1–2 days</span>
                        </div>
                        <div className="rpp-stat-divider" />
                        <div className="rpp-stat">
                            <span className="rpp-stat-num">💚</span>
                            <span className="rpp-stat-label">Verified Seller</span>
                        </div>
                    </div>

                    {/* Category tabs */}
                    <div className="rpp-tabs-wrap">
                        <div className="rpp-tabs">
                            {CATEGORY_TABS.map(tab => (
                                <button
                                    key={tab}
                                    className={`rpp-tab${activeTab === tab ? " active" : ""}`}
                                    onClick={() => setActiveTab(tab)}
                                >
                                    {tab}
                                    {tab === "All Items" && myListings.length > 0 && (
                                        <span className="rpp-tab-count">{myListings.length}</span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Listings grid */}
                    <div className="rpp-listings-section">
                        {loadingListings ? (
                            <div className="rpp-listings-grid">
                                {[1,2,3,4,5,6].map(n => (
                                    <div key={n} className="listing-card-skeleton">
                                        <div className="skeleton-img" />
                                        <div className="skeleton-body">
                                            <div className="skeleton-line w-60" />
                                            <div className="skeleton-line w-80" />
                                            <div className="skeleton-line w-40" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : filteredListings.length === 0 ? (
                            <div className="rpp-empty">
                                <div style={{ fontSize: "3rem" }}>👗</div>
                                <h4>No listings yet</h4>
                                <p>Start selling your plus-size fashion!</p>
                                <button className="btn btn-primary" onClick={() => navigate("/create-listing")}>
                                    <i className="bi bi-plus-lg me-2"></i>Create Listing
                                </button>
                            </div>
                        ) : (
                            <div className="rpp-listings-grid">
                                {filteredListings.map(listing => (
                                    <div
                                        key={listing.id}
                                        className="listing-card"
                                        onClick={() => navigate(`/listing/${listing.id}`)}
                                    >
                                        <div className="listing-card-img-wrap">
                                            <img
                                                src={getListingImg(listing)}
                                                alt={listing.title}
                                                className="listing-card-img"
                                                onError={e => (e.currentTarget.src = DEFAULT_IMAGE)}
                                                loading="lazy"
                                            />
                                            <span className="listing-card-badge">Active</span>
                                        </div>
                                        <div className="listing-card-body">
                                            {listing.brand && <div className="listing-card-brand">{listing.brand}</div>}
                                            <div className="listing-card-title">{listing.title}</div>
                                            <div className="listing-card-chips">
                                                {listing.clothingSize?.name && <span className="listing-chip listing-chip-size">Size {listing.clothingSize.name}</span>}
                                                {listing.condition && <span className="listing-chip listing-chip-cond">{listing.condition}</span>}
                                            </div>
                                            <div className="listing-card-price-row">
                                                <span className="listing-card-price">${listing.price?.toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* ════════════════════════════════════════
                ACCOUNT SETTINGS VIEW
            ════════════════════════════════════════ */}
            {activeView === "settings" && (
                <div className="rpp-settings">
                    <div className="rpp-settings-card">
                        <div className="rpp-settings-header">
                            <h2>Account Settings</h2>
                            {!isEditing && (
                                <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                                    <i className="bi bi-pencil me-2"></i>Edit Profile
                                </button>
                            )}
                        </div>

                        <form onSubmit={handleSaveProfile}>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">First Name <span className="text-danger">*</span></label>
                                    <input className={`form-control ${fieldErrors.firstName ? "is-invalid" : ""}`} name="firstName" value={profile.user.firstName} onChange={handleUserChange} disabled={!isEditing} />
                                    {fieldErrors.firstName && <div className="invalid-feedback">{fieldErrors.firstName}</div>}
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Last Name <span className="text-danger">*</span></label>
                                    <input className={`form-control ${fieldErrors.lastName ? "is-invalid" : ""}`} name="lastName" value={profile.user.lastName} onChange={handleUserChange} disabled={!isEditing} />
                                    {fieldErrors.lastName && <div className="invalid-feedback">{fieldErrors.lastName}</div>}
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Username <span className="text-danger">*</span></label>
                                    <input className={`form-control ${usernameError ? "is-invalid" : ""}`} name="username" value={profile.user.username} onChange={handleUserChange} disabled={!isEditing} />
                                    {usernameError && <div className="invalid-feedback">{usernameError}</div>}
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">State / Province</label>
                                    <input className="form-control" name="state" value={profile.state} onChange={handleChange} disabled={!isEditing} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Email <span className="text-danger">*</span></label>
                                    <div className="input-group">
                                        <input className="form-control" value={profile.user.email} disabled />
                                        <button type="button" className="btn btn-outline-primary" onClick={() => { setNewEmail(profile.user.email); setShowEmailModal(true); }}>Update</button>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Password <span className="text-danger">*</span></label>
                                    <div className="input-group">
                                        <input type="password" className="form-control" value="********" disabled />
                                        <button type="button" className="btn btn-outline-secondary" onClick={() => setShowPasswordModal(true)}>Update</button>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Phone Number <span className="text-danger">*</span></label>
                                    <input className={`form-control ${fieldErrors.telephone ? "is-invalid" : ""}`} name="telephone" value={profile.user.telephone} onChange={handleUserChange} disabled={!isEditing} />
                                    {fieldErrors.telephone && <div className="invalid-feedback">{fieldErrors.telephone}</div>}
                                </div>
                                <div className="col-12">
                                    <label className="form-label">About Me <span className="text-muted">(shown on your storefront)</span></label>
                                    <textarea className="form-control" name="aboutMe" maxLength="65" value={profile.aboutMe} onChange={handleChange} disabled={!isEditing} rows={2} />
                                    <div className="text-end small text-muted">{profile.aboutMe.length}/65</div>
                                </div>
                            </div>
                            <p className="text-muted small mt-2"><span className="text-danger">*</span> Required fields</p>
                            {isEditing && (
                                <div className="d-flex gap-3 mt-3">
                                    <button type="submit" className="btn btn-success px-4">Save Changes</button>
                                    <button type="button" className="btn btn-outline-secondary px-4" onClick={handleCancelEdit}>Cancel</button>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            )}

            {/* Email Modal */}
            {showEmailModal && (
                <div className="modal fade show d-block" tabIndex="-1" style={{ background: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content p-3">
                            <div className="modal-header"><h5 className="modal-title">Update Email</h5><button className="btn-close" onClick={() => setShowEmailModal(false)}></button></div>
                            <div className="modal-body"><input type="email" className="form-control" value={newEmail} onChange={e => setNewEmail(e.target.value)} /></div>
                            <div className="modal-footer"><button className="btn btn-primary" onClick={handleEmailUpdate}>Confirm</button><button className="btn btn-outline-secondary" onClick={() => setShowEmailModal(false)}>Cancel</button></div>
                        </div>
                    </div>
                </div>
            )}

            {/* Password Modal */}
            {showPasswordModal && (
                <div className="modal fade show d-block" tabIndex="-1" style={{ background: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content p-3">
                            <div className="modal-header"><h5 className="modal-title">Update Password</h5><button className="btn-close" onClick={() => setShowPasswordModal(false)}></button></div>
                            <div className="modal-body">
                                {[["Old Password", "oldPassword"], ["New Password", "newPassword"], ["Confirm Password", "confirmPassword"]].map(([label, key]) => (
                                    <div className="mb-3" key={key}>
                                        <label className="form-label">{label} <span className="text-danger">*</span></label>
                                        <input type="password" className="form-control" value={passwordFields[key]} onChange={e => setPasswordFields({ ...passwordFields, [key]: e.target.value })} />
                                    </div>
                                ))}
                                <small className="text-muted">6+ characters with a special character.</small>
                            </div>
                            <div className="modal-footer"><button className="btn btn-primary" onClick={handlePasswordUpdate}>Confirm</button><button className="btn btn-outline-secondary" onClick={() => setShowPasswordModal(false)}>Cancel</button></div>
                        </div>
                    </div>
                </div>
            )}

            <ToastContainer position="top-center" autoClose={3000} closeOnClick draggable transition={Slide} />
        </div>
    );
}

export default ResellerProfilePage;
