import { useState, useEffect } from 'react'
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

const SHOP_ROW_LINKS = [
  { label: "New Arrivals", to: "/listings?sort=newest" },
  { label: "Women", to: "/listings" },
  { label: "Designer", to: "/listings?search=designer" },
  { label: "Premium", to: "/listings?search=premium" },
  { label: "Dresses", to: "/listings?category=Dresses" },
  { label: "Shoes", to: "/listings?category=Shoes" },
  { label: "Bags", to: "/listings?category=Bags" },
  { label: "Accessories", to: "/listings?category=Accessories" },
  { label: "Sale", to: "/listings?search=sale" },
  { label: "Brands", to: "/listings?search=brand" },
];

const SELL_ROW_LINKS = [
  { label: "Sell With Us", to: "/create-listing" },
  { label: "Selling Guide", to: "/guide" },
  { label: "My Listings", to: "/my-listings" },
  { label: "Draft Listings", to: "/my-drafts" },
  { label: "Pricing & Earnings", to: "/sharing-settings" },
  { label: "Cash Out", to: "/reseller-profile" },
  { label: "Notifications", to: "/notifications" },
];

function App() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navMode, setNavMode] = useState("shop");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  useEffect(() => {
    const sellPaths = [
      "/create-listing",
      "/my-listings",
      "/my-drafts",
      "/sharing-settings",
      "/notifications",
      "/reseller-profile",
    ];
    setNavMode(sellPaths.some(path => location.pathname.startsWith(path)) ? "sell" : "shop");
  }, [location.pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchQuery(searchInput.trim());
      navigate(`/listings?search=${encodeURIComponent(searchInput.trim())}`);
      setIsSearchOpen(false);
    }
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

            <div className="app-header-top-left d-none d-md-flex">
              <div className="app-mode-toggle" role="tablist" aria-label="Mode selector">
                <button
                  type="button"
                  className={`app-mode-btn${navMode === "shop" ? " active" : ""}`}
                  onClick={() => setNavMode("shop")}
                >
                  Shop
                </button>
                <button
                  type="button"
                  className={`app-mode-btn${navMode === "sell" ? " active" : ""}`}
                  onClick={() => setNavMode("sell")}
                >
                  Sell
                </button>
              </div>
            </div>

            {/* Logo */}
            <Link to="/" className="app-logo app-logo-center">
              <span>Plus</span> Closet
              <p className="app-tagline mb-0">Plus Size Resale Marketplace</p>
            </Link>

            {/* Search bar (desktop - right corner) */}
            <div className="app-search-right d-none d-md-flex align-items-center">
              <form onSubmit={handleSearch} className="w-100">
                <div className="input-group app-search-input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search"
                    value={searchInput}
                    onChange={e => setSearchInput(e.target.value)}
                    aria-label="Search"
                  />
                  <button type="submit" className="btn btn-outline-secondary">
                    <i className="bi bi-camera"></i>
                  </button>
                </div>
              </form>
            </div>

            {/* Mobile actions */}
            <div className="app-header-right d-md-none">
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

          <div className="app-secondary-nav d-none d-md-flex">
            <div className="app-secondary-inner">
              <div className="app-secondary-links">
                {(navMode === "shop" ? SHOP_ROW_LINKS : SELL_ROW_LINKS).map(link => (
                  <Link key={link.label} to={link.to} className="app-secondary-link">
                    {link.label}
                  </Link>
                ))}
                {currentUser?.roles?.includes("ROLE_ADMIN") && (
                  <Link to="/admin" className="app-secondary-link app-admin-link">Admin</Link>
                )}
                {!currentUser && navMode === "sell" && (
                  <Link to="/login" className="app-secondary-link">Log in</Link>
                )}
              </div>

              <div className="app-secondary-icons">
                <Link to="/wishlist" className="app-secondary-icon" aria-label="Wishlist">
                  <i className="bi bi-heart fs-5"></i>
                </Link>
                <Link
                  to={currentUser ? "/reseller-profile" : "/login"}
                  className="app-secondary-icon"
                  aria-label="Account"
                >
                  <i className="bi bi-person fs-4"></i>
                </Link>
                <Link to="/cart" className="app-secondary-icon app-cart-icon" aria-label="Cart">
                  <i className="bi bi-bag fs-4"></i>
                  {cartCount > 0 && (
                    <span className="app-cart-badge">{cartCount}</span>
                  )}
                </Link>
              </div>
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
