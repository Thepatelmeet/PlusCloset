import { useState } from 'react'
import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import ContactPage from './pages/ContactPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import GuidePage from './pages/GuidePage.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import LoggedOutPage from './pages/LoggedOutPage.jsx'
import ListingsPage from './pages/ListingsPage.jsx'
import HomePage from './pages/HomePage.jsx'
import CreateListingPage from './pages/CreateListingPage.jsx'
import SharingSettingsPage from './pages/SharingSettingsPage.jsx'
import NotificationsPage from './pages/NotificationsPage.jsx';
import ResellerProfilePage from './pages/ResellerProfilePage.jsx'
import MyListingsPage from './pages/MyListingsPage.jsx';
import MyDraftsPage from './pages/MyDraftsPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import BuyerPage from './pages/BuyerPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import { useAuth } from './context/AuthProvider.jsx'
import { AuthProvider } from "./context/AuthProvider.jsx";
import ProtectedRoute from './components/ProtectedRoute.jsx';

import ListingDetailPage from './pages/ListingDetailPage.jsx';
import VerifyEmail from './pages/VerifyEmail.jsx';
// Bootstrap Icons are loaded via index.html

import OAuth2RedirectHandler from "./pages/OAuth2RedirectHandler";
import CookieConsent from "./components/CookieConsent.jsx";
import AppFooter from "./components/AppFooter.jsx";

function App() {
    const { currentUser } = useAuth();
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <div className="container-fluid p-0 app-root" style={{ overflowX: "hidden" }}>
            <div className="app-header-wrapper">
                {/* Discount / promo header */}
                <div className="app-top-bar d-none d-md-block">
                        Extra 10% off your first order — use <strong>WELCOME10</strong>. <Link to="/listings">Shop now</Link>
                </div>
                {/* Main header: logo, search (with camera), Shop / Sell, Wishlist, Login, Cart */}
                <header className="app-header">
                    <div className="app-header-inner">
                        <Link to="/" className="app-logo">
                            <span style={{ color: 'var(--td-green)' }}>Plus</span> Closet
                            <p className="app-tagline mb-0">A Plus Size Resale Marketplace</p>
                        </Link>

                        <div className="app-search-wrap d-none d-lg-flex align-items-center">
                            {isSearchOpen ? (
                                <div className="input-group app-search-input-group">
                                    <span className="input-group-text bg-white border-end-0"><i className="bi bi-search text-muted"></i></span>
                                    <input type="text" className="form-control border-start-0" placeholder="Search brands, styles, sizes..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} aria-label="Search" />
                                    <span className="input-group-text bg-white border" title="Visual search"><i className="bi bi-camera text-muted"></i></span>
                                    <button type="button" className="btn btn-outline-secondary" onClick={() => { setIsSearchOpen(false); setSearchQuery(""); }}><i className="bi bi-x-lg"></i></button>
                                </div>
                            ) : (
                                <button className="app-search-trigger btn btn-outline-secondary w-100 text-start text-muted" onClick={() => setIsSearchOpen(true)}>
                                    <i className="bi bi-search me-2"></i>Search listings...
                                    <i className="bi bi-camera ms-2 opacity-75" title="Visual search"></i>
                                </button>
                            )}
                        </div>

                        <nav className="app-nav-links d-none d-md-flex align-items-center">
                            <Link to="/listings" className="app-nav-shop"><i className="bi bi-shop me-1"></i>Shop</Link>
                            <Link to="/create-listing" className="app-nav-sell"><i className="bi bi-tag me-1"></i>Sell</Link>
                            <Link to="/">Arrivals</Link>
                            <Link to="/">Dresses</Link>
                            <Link to="/">Shoes</Link>
                            <Link to="/">Accessories</Link>
                            <Link to="/">Brands</Link>
                            {!currentUser && (
                                <>
                                    <Link to="/login" className="btn btn-link p-0">Log in</Link>
                                    <Link to="/register" className="btn btn-primary">Sign up</Link>
                                </>
                            )}
                            {currentUser?.roles?.includes("ROLE_ADMIN") && (
                                <>
                                    <Link to="/admin" className="btn btn-warning btn-sm">Admin</Link>
                                    <Link to="/logout" className="btn btn-link p-0">Log out</Link>
                                </>
                            )}
                            {currentUser && !currentUser.roles?.includes("ROLE_ADMIN") && (
                                <Link to="/logout" className="btn btn-link p-0">Log out</Link>
                            )}
                        </nav>

                        <div className="app-header-right">
                            <button className="btn btn-link p-0 d-lg-none" onClick={() => setIsSearchOpen(!isSearchOpen)} aria-label="Search"><i className="bi bi-search fs-5"></i></button>
                            {!currentUser && (
                                <>
                                    <Link to="/login" className="d-lg-none">Log in</Link>
                                    <Link to="/register" className="d-lg-none btn btn-primary btn-sm">Sign up</Link>
                                </>
                            )}
                            <Link to="/wishlist" className="app-header-icon" aria-label="Wishlist"><i className="bi bi-heart fs-5"></i></Link>
                            <Link to="/reseller-profile" className="app-header-icon" aria-label="Account"><i className="bi bi-person-circle fs-4"></i></Link>
                            <Link to="/cart" className="app-header-icon" aria-label="Cart"><i className="bi bi-bag fs-4"></i></Link>
                        </div>
                    </div>
                </header>
            </div>

            <div className="app-body">
                {/* Sidebar – ThredUp-style light nav */}
                <aside className="app-sidebar d-none d-md-block">
                    <div className="welcome-msg">
                        {currentUser ? <>Welcome, {currentUser.username || currentUser.email}</> : <><Link to="/register">Sign up</Link> to sell & save</>}
                    </div>
                    <ul className="nav flex-column">
                        {currentUser ? (
                            <>
                                <li><a href="#" className="nav-link fw-bold text-dark text-decoration-none">My Dashboard</a></li>
                                <li><a href="#" className="nav-link fw-normal text-dark text-decoration-none">My Profile</a></li>
                                <li>
                                    <Link to="/create-listing" className="nav-link text-dark text-decoration-none">Create a Listing</Link>
                                </li>
                                <li><a href="#" className="nav-link text-dark text-decoration-none">My Drafts</a></li>
                                <li><a href="#" className="nav-link text-dark text-decoration-none">My Sales</a></li>
                                <li><a href="#" className="nav-link text-dark text-decoration-none">My Sizes</a></li>
                                <li className="mt-3"></li>
                                <li className="mt-3"></li>
                                <li><a href="#" className="nav-link fw-bold text-dark text-decoration-none">My Purchases</a></li>
                                <li><a href="#" className="nav-link text-dark text-decoration-none">My Payment Methods</a></li>
                                <li><a href="#" className="nav-link text-dark text-decoration-none">My Shipping Address</a></li>
                                <li className="mt-3"></li>
                                <li className="mt-3"></li>
                                <li><a href="#" className="nav-link fw-bold text-dark text-decoration-none">My Sales & Stats</a></li>
                                <li><a href="#" className="nav-link text-dark text-decoration-none">My Orders</a></li>
                                <li><a href="#" className="nav-link text-dark text-decoration-none">My Seller Tools</a></li>
                                <li><a href="#" className="nav-link text-dark text-decoration-none">My Buyers</a></li>
                                <li className="mt-3"></li>
                                <li className="mt-3"></li>
                                <li><Link to="/sharing-settings" className="nav-link fw-bold text-dark text-decoration-none">Sharing Settings</Link></li>
                                <li><Link to="/notifications" className="nav-link text-dark text-decoration-none">Notifications</Link></li>
                                <li className="mt-3"></li>
                                <li className="mt-3"></li>
                                <li><Link to="/listings" className="nav-link fw-bold text-dark text-decoration-none">All Listings</Link></li>
                                <li><Link to="/guide" className="nav-link text-dark text-decoration-none">Your Guide to Plus Closet</Link></li>
                                <li><Link to="/contact" className="nav-link text-dark text-decoration-none">Contact Plus Closet</Link></li>
                                <li><a href="#" className="nav-link text-dark text-decoration-none">Status</a></li>
                                <li><Link to="/about" className="nav-link text-dark text-decoration-none">About Plus Closet</Link></li>
                                <li><Link to="/privacy" className="nav-link text-dark text-decoration-none">Privacy Policy</Link></li>
                            </>
                        ) : (
                            <>
                                <li><Link to="/listings" className="nav-link fw-bold text-dark text-decoration-none">All Listings</Link></li>
                                <li><Link to="/guide" className="nav-link text-dark text-decoration-none">Your Guide to Plus Closet</Link></li>
                                <li><Link to="/contact" className="nav-link text-dark text-decoration-none">Contact Plus Closet</Link></li>
                                <li><a href="#" className="nav-link text-dark text-decoration-none">Status</a></li>
                                <li><Link to="/about" className="nav-link text-dark text-decoration-none">About Plus Closet</Link></li>
                                <li><Link to="/privacy" className="nav-link text-dark text-decoration-none">Privacy Policy</Link></li>
                            </>
                        )}
                    </ul>
                </aside>

                {/* Main Content */}
                <main className="app-main">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/listings" element={<ListingsPage searchQuery={searchQuery} />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/guide" element={<GuidePage />} />
                        <Route path="/privacy" element={<PrivacyPolicy />} />
                        <Route path="/logout" element={<LoggedOutPage />} />

                        {/* Protected routes - require login */}
                        <Route path="/create-listing" element={<ProtectedRoute><CreateListingPage /></ProtectedRoute>} />
                        <Route path="/sharing-settings" element={<ProtectedRoute><SharingSettingsPage /></ProtectedRoute>} />
                        <Route path="/my-listings" element={<ProtectedRoute><MyListingsPage /></ProtectedRoute>} />
                        <Route path="/my-drafts" element={<ProtectedRoute><MyDraftsPage /></ProtectedRoute>} />
                        <Route path="/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
                        <Route path="/reseller-profile" element={<ProtectedRoute><ResellerProfilePage /></ProtectedRoute>} />
                        <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />

                        {/* Public routes */}
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/buyer" element={<BuyerPage />} />
                        <Route path="/oauth2/redirect" element={<OAuth2RedirectHandler />} />
                        <Route path="/verify-email" element={<VerifyEmail />} />
                        <Route path="/listing/:id" element={<ListingDetailPage />} />
                        <Route path="/wishlist" element={<ListingsPage searchQuery={searchQuery} />} />
                        <Route path="/cart" element={<ListingsPage searchQuery={searchQuery} />} />
                        <Route path="/shop" element={<ListingsPage searchQuery={searchQuery} />} />
                    </Routes>
                </main>

            </div>

            <AppFooter />
            <CookieConsent />
        </div>
    )
}

export default App
