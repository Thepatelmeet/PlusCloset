import { useState, useEffect, useRef } from 'react'
import './App.css'
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import ContactPage from './pages/ContactPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import GuidePage from './pages/GuidePage.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import LoggedOutPage from './pages/LoggedOutPage.jsx'
import ListingsPage from './pages/ListingsPage.jsx'
import HomePage from './pages/HomePage.jsx'
import CreateListingPage from './pages/CreateListingPage.jsx'
import SharingSettingsPage from './pages/SharingSettingsPage.jsx'
import NotificationsPage from './pages/NotificationsPage.jsx'
import ResellerProfilePage from './pages/ResellerProfilePage.jsx'
import MyListingsPage from './pages/MyListingsPage.jsx'
import MyDraftsPage from './pages/MyDraftsPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import BuyerPage from './pages/BuyerPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import { useAuth } from './context/AuthProvider.jsx'
import { AuthProvider } from "./context/AuthProvider.jsx"
import ProtectedRoute from './components/ProtectedRoute.jsx'
import ListingDetailPage from './pages/ListingDetailPage.jsx'
import VerifyEmail from './pages/VerifyEmail.jsx'
import OAuth2RedirectHandler from "./pages/OAuth2RedirectHandler"
import CookieConsent from "./components/CookieConsent.jsx"
import AppFooter from "./components/AppFooter.jsx"
import BackToTop from "./components/BackToTop.jsx"
import CartPage from "./pages/CartPage.jsx"
import WishlistPage from "./pages/WishlistPage.jsx"
import SizeGuidePage from "./pages/SizeGuidePage.jsx"
import NotFoundPage from "./pages/NotFoundPage.jsx"

// ── Mega-menu category data ──────────────────────────────────
const MEGA_MENU = {
  Clothing: {
    icon: "bi-bag",
    items: ["Dresses", "Tops", "Bottoms", "Outerwear", "Activewear", "Swimwear"],
    shopAll: "Shop All Clothing",
  },
  Shoes: {
    icon: "bi-stars",
    items: ["Heels", "Sneakers", "Boots", "Sandals", "Flats", "Wedges"],
    shopAll: "Shop All Shoes",
  },
  Accessories: {
    icon: "bi-gem",
    items: ["Bags", "Jewelry", "Scarves", "Belts", "Hats", "Sunglasses"],
    shopAll: "Shop All Accessories",
  },
};

function App() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const megaMenuRef = useRef(null);
  const megaTimerRef = useRef(null);

  // Sticky header shrink on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchQuery(searchInput.trim());
      navigate(`/listings?search=${encodeURIComponent(searchInput.trim())}`);
      setIsSearchOpen(false);
    }
  };

  const handleMegaEnter = () => {
    clearTimeout(megaTimerRef.current);
    setMegaMenuOpen(true);
  };

  const handleMegaLeave = () => {
    megaTimerRef.current = setTimeout(() => setMegaMenuOpen(false), 180);
  };

  const cartCount = 0; // placeholder — wire to cart state later

  return (
    <div className="container-fluid p-0 app-root" style={{ overflowX: "hidden" }}>

      {/* ══════════════════════════════════════════════
          HEADER WRAPPER (fixed)
      ══════════════════════════════════════════════ */}
      <div className={`app-header-wrapper${scrolled ? " scrolled" : ""}`}>

        {/* Promo bar */}
        <div className="app-top-bar d-none d-md-block">
          🎉 Extra 10% off your first order — use <strong>WELCOME10</strong>.{" "}
          <Link to="/listings">Shop now →</Link>
        </div>

        {/* Main header */}
        <header className="app-header">
          <div className="app-header-inner">

            {/* Logo */}
            <Link to="/" className="app-logo">
              <span>Plus</span> Closet
              <p className="app-tagline mb-0">Plus Size Resale Marketplace</p>
            </Link>

            {/* Search bar (desktop) */}
            <div className="app-search-wrap d-none d-lg-flex align-items-center">
              <form onSubmit={handleSearch} className="w-100">
                {isSearchOpen ? (
                  <div className="input-group app-search-input-group">
                    <span className="input-group-text bg-white border-end-0">
                      <i className="bi bi-search text-muted"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control border-start-0"
                      placeholder="Search brands, styles, sizes..."
                      value={searchInput}
                      onChange={e => setSearchInput(e.target.value)}
                      autoFocus
                      aria-label="Search"
                    />
                    <button type="submit" className="btn btn-primary px-3">
                      Search
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => { setIsSearchOpen(false); setSearchInput(""); }}
                    >
                      <i className="bi bi-x-lg"></i>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="app-search-trigger btn w-100 text-start text-muted"
                    onClick={() => setIsSearchOpen(true)}
                  >
                    <i className="bi bi-search me-2"></i>Search brands, styles, sizes...
                    <i className="bi bi-camera ms-2 opacity-50" title="Visual search"></i>
                  </button>
                )}
              </form>
            </div>

            {/* Desktop nav */}
            <nav className="app-nav-links d-none d-md-flex align-items-center">

              {/* Shop mega-menu trigger */}
              <div
                className="app-mega-trigger"
                onMouseEnter={handleMegaEnter}
                onMouseLeave={handleMegaLeave}
                ref={megaMenuRef}
              >
                <button className={`app-nav-btn${megaMenuOpen ? " active" : ""}`}>
                  <i className="bi bi-shop me-1"></i>Shop
                  <i className={`bi bi-chevron-${megaMenuOpen ? "up" : "down"} ms-1 small`}></i>
                </button>

                {/* Mega-menu dropdown */}
                {megaMenuOpen && (
                  <div
                    className="app-mega-menu"
                    onMouseEnter={handleMegaEnter}
                    onMouseLeave={handleMegaLeave}
                  >
                    <div className="app-mega-inner">
                      {Object.entries(MEGA_MENU).map(([col, data]) => (
                        <div key={col} className="app-mega-col">
                          <div className="app-mega-col-title">
                            <i className={`bi ${data.icon} me-2`}></i>{col}
                          </div>
                          <ul className="app-mega-list">
                            {data.items.map(item => (
                              <li key={item}>
                                <Link
                                  to={`/listings?category=${encodeURIComponent(item)}`}
                                  onClick={() => setMegaMenuOpen(false)}
                                >
                                  {item}
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <Link
                            to={`/listings?category=${encodeURIComponent(col)}`}
                            className="app-mega-shop-all"
                            onClick={() => setMegaMenuOpen(false)}
                          >
                            {data.shopAll} →
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link to="/create-listing" className="app-nav-sell">
                <i className="bi bi-tag me-1"></i>Sell
              </Link>
              <Link to="/about" className="app-nav-link">About</Link>
              <Link to="/guide" className="app-nav-link">Guide</Link>

              {!currentUser ? (
                <>
                  <Link to="/login" className="btn btn-link app-nav-link p-0">Log in</Link>
                  <Link to="/register" className="btn btn-primary app-nav-cta">Sign up</Link>
                </>
              ) : (
                <>
                  {currentUser?.roles?.includes("ROLE_ADMIN") && (
                    <Link to="/admin" className="btn btn-warning btn-sm">Admin</Link>
                  )}
                  <Link to="/logout" className="btn btn-link app-nav-link p-0">Log out</Link>
                </>
              )}
            </nav>

            {/* Header right icons */}
            <div className="app-header-right">
              {/* Mobile search */}
              <button
                className="btn btn-link p-0 d-lg-none app-header-icon"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                aria-label="Search"
              >
                <i className="bi bi-search fs-5"></i>
              </button>

              {/* Wishlist */}
              <Link to="/wishlist" className="app-header-icon" aria-label="Wishlist">
                <i className="bi bi-heart fs-5"></i>
              </Link>

              {/* Account */}
              <Link
                to={currentUser ? "/reseller-profile" : "/login"}
                className="app-header-icon"
                aria-label="Account"
              >
                <i className="bi bi-person-circle fs-4"></i>
              </Link>

              {/* Cart with badge */}
              <Link to="/cart" className="app-header-icon app-cart-icon" aria-label="Cart">
                <i className="bi bi-bag fs-4"></i>
                {cartCount > 0 && (
                  <span className="app-cart-badge">{cartCount}</span>
                )}
              </Link>

              {/* Mobile hamburger */}
              <button
                className="btn btn-link p-0 d-md-none app-header-icon ms-1"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Menu"
              >
                <i className={`bi bi-${mobileMenuOpen ? "x-lg" : "list"} fs-4`}></i>
              </button>
            </div>
          </div>

          {/* Mobile search bar (slides down) */}
          {isSearchOpen && (
            <div className="app-mobile-search d-lg-none">
              <form onSubmit={handleSearch} className="d-flex gap-2 px-3 pb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search brands, styles, sizes..."
                  value={searchInput}
                  onChange={e => setSearchInput(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="btn btn-primary px-3">
                  <i className="bi bi-search"></i>
                </button>
              </form>
            </div>
          )}

          {/* Mobile slide-down menu */}
          {mobileMenuOpen && (
            <div className="app-mobile-menu d-md-none">
              <div className="app-mobile-menu-inner">
                <div className="app-mobile-menu-section">
                  <div className="app-mobile-menu-label">Shop</div>
                  {Object.entries(MEGA_MENU).map(([col, data]) => (
                    <div key={col}>
                      <div className="app-mobile-menu-category">{col}</div>
                      {data.items.map(item => (
                        <Link
                          key={item}
                          to={`/listings?category=${encodeURIComponent(item)}`}
                          className="app-mobile-menu-item"
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
                <div className="app-mobile-menu-section">
                  <Link to="/create-listing" className="app-mobile-menu-item fw-bold" style={{ color: "var(--pc-primary)" }}>
                    <i className="bi bi-tag me-2"></i>Sell an Item
                  </Link>
                  <Link to="/about" className="app-mobile-menu-item">About</Link>
                  <Link to="/guide" className="app-mobile-menu-item">Guide</Link>
                  <Link to="/contact" className="app-mobile-menu-item">Contact</Link>
                  {!currentUser ? (
                    <>
                      <Link to="/login" className="app-mobile-menu-item">Log in</Link>
                      <Link to="/register" className="app-mobile-menu-item fw-bold" style={{ color: "var(--pc-primary)" }}>Sign up free</Link>
                    </>
                  ) : (
                    <Link to="/logout" className="app-mobile-menu-item">Log out</Link>
                  )}
                </div>
              </div>
            </div>
          )}
        </header>
      </div>

      {/* ══════════════════════════════════════════════
          MAIN BODY (no sidebar)
      ══════════════════════════════════════════════ */}
      <div className="app-body">
        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/listings" element={<ListingsPage searchQuery={searchQuery} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/guide" element={<GuidePage />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/logout" element={<LoggedOutPage />} />

            {/* Protected routes */}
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
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/shop" element={<ListingsPage searchQuery={searchQuery} />} />
            <Route path="/size-guide" element={<SizeGuidePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>

      <AppFooter />
      <BackToTop />
      <CookieConsent />

      {/* ══════════════════════════════════════════════
          MOBILE BOTTOM NAV BAR
      ══════════════════════════════════════════════ */}
      <nav className="app-bottom-nav d-md-none">
        <Link to="/" className={`app-bottom-nav-item${location.pathname === "/" ? " active" : ""}`}>
          <i className="bi bi-house-fill"></i>
          <span>Home</span>
        </Link>
        <button
          className="app-bottom-nav-item"
          onClick={() => setIsSearchOpen(true)}
          style={{ background: "none", border: "none" }}
        >
          <i className="bi bi-search"></i>
          <span>Search</span>
        </button>
        <Link to="/create-listing" className="app-bottom-nav-item app-bottom-nav-sell">
          <div className="app-bottom-nav-sell-btn">
            <i className="bi bi-plus-lg fs-5"></i>
          </div>
          <span>Sell</span>
        </Link>
        <Link to="/wishlist" className={`app-bottom-nav-item${location.pathname === "/wishlist" ? " active" : ""}`}>
          <i className="bi bi-heart"></i>
          <span>Saved</span>
        </Link>
        <Link
          to={currentUser ? "/reseller-profile" : "/login"}
          className={`app-bottom-nav-item${location.pathname === "/reseller-profile" ? " active" : ""}`}
        >
          <i className="bi bi-person-circle"></i>
          <span>Profile</span>
        </Link>
      </nav>

    </div>
  );
}

export default App
