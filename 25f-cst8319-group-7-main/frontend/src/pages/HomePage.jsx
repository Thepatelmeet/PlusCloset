/**
 * HomePage.jsx
 * Plus Closet – Full Homepage with 7 sections:
 *   A. Hero Banner
 *   B. Category Tiles
 *   C. Trending Now (horizontal scroll)
 *   D. New Arrivals (from real API)
 *   E. Social Proof / Testimonials
 *   F. Mission / Values
 *   G. Email Signup
 */

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../HomePage.css";
import { getApiBase } from "../config/api";
import { getListingImageUrl, DEFAULT_IMAGE } from "../utils/imageUtils";

// ── Category data ──────────────────────────────────────────
const CATEGORIES = [
  { name: "Dresses",     emoji: "👗", filter: "clothingCategory", value: "Dresses",    count: "Shop All" },
  { name: "Tops",        emoji: "👚", filter: "clothingCategory", value: "Tops",       count: "Shop All" },
  { name: "Bottoms",     emoji: "👖", filter: "clothingCategory", value: "Bottoms",    count: "Shop All" },
  { name: "Shoes",       emoji: "👠", filter: "footwearStyle",    value: "ALL",        count: "Shop All" },
  { name: "Bags",        emoji: "👜", filter: "bagStyle",         value: "ALL",        count: "Shop All" },
  { name: "Accessories", emoji: "💍", filter: "accessoryType",    value: "ALL",        count: "Shop All" },
];

// ── Trending data ───────────────────────────────────────────
const TRENDS = [
  { tag: "Trending",   title: "Date Night Looks",       emoji: "🌹", desc: "Romantic & chic" },
  { tag: "Hot Now",    title: "Cozy Knits",             emoji: "🧶", desc: "Warm & stylish" },
  { tag: "New",        title: "Work From Home Chic",    emoji: "💻", desc: "Comfort meets style" },
  { tag: "Seasonal",   title: "Festival Fits",          emoji: "🎪", desc: "Bold & expressive" },
  { tag: "Trending",   title: "Boho Vibes",             emoji: "🌸", desc: "Free-spirited fashion" },
  { tag: "Popular",    title: "Power Dressing",         emoji: "💼", desc: "Own the room" },
  { tag: "New",        title: "Casual Luxe",            emoji: "✨", desc: "Effortlessly elevated" },
];

// ── Testimonials data ───────────────────────────────────────
const TESTIMONIALS = [
  {
    stars: 5,
    quote: "I finally found a place where I can shop AND sell plus-size fashion without feeling like an afterthought. Plus Closet gets it!",
    name: "Jasmine R.",
    handle: "@jasmine_styles",
    emoji: "👩🏾",
  },
  {
    stars: 5,
    quote: "Sold 12 items in my first month! The process is so easy and I love that everything is actually my size. This community is everything.",
    name: "Mia T.",
    handle: "@mia_thrifts",
    emoji: "👩🏼",
  },
  {
    stars: 5,
    quote: "As a size 3X woman, finding cute pre-loved clothes used to be impossible. Plus Closet changed that completely for me.",
    name: "Destiny W.",
    handle: "@destinywearsit",
    emoji: "👩🏽",
  },
];

// ── Mission / Values data ───────────────────────────────────
const MISSION_CARDS = [
  {
    emoji: "♻️",
    title: "Recirculate",
    desc: "Give your clothes a second life. Every item sold keeps fashion out of landfills and in closets where it belongs.",
  },
  {
    emoji: "💖",
    title: "Celebrate",
    desc: "Every body is a plus-size body worth celebrating. We're here to make fashion inclusive, joyful, and empowering.",
  },
  {
    emoji: "💰",
    title: "Earn",
    desc: "Turn your closet into cash. List your items in minutes and start earning from the styles you've moved on from.",
  },
];

// ── Helper: listing image ───────────────────────────────────
function getListingImage(listing) {
  try {
    if (!listing.images || listing.images.length === 0) return DEFAULT_IMAGE;
    const first = listing.images[0];
    if (!first || !first.path) return DEFAULT_IMAGE;
    return getListingImageUrl(first.path);
  } catch {
    return DEFAULT_IMAGE;
  }
}

// ═══════════════════════════════════════════════════════════
export default function HomePage() {
  const navigate = useNavigate();
  const apiBase = getApiBase();

  const [newArrivals, setNewArrivals]   = useState([]);
  const [loadingArrivals, setLoadingArrivals] = useState(true);
  const [wishlisted, setWishlisted]     = useState({});
  const [emailInput, setEmailInput]     = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  // Fetch newest listings for "New Arrivals" section
  useEffect(() => {
    fetch(`${apiBase}/api/listings?sort=newest`)
      .then(res => res.ok ? res.json() : [])
      .then(data => {
        // Take first 4 listings sorted by newest
        const sorted = [...(Array.isArray(data) ? data : [])]
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 4);
        setNewArrivals(sorted);
      })
      .catch(() => setNewArrivals([]))
      .finally(() => setLoadingArrivals(false));
  }, [apiBase]);

  const toggleWishlist = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCategoryClick = (cat) => {
    navigate(`/?category=${encodeURIComponent(cat.name)}`);
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setEmailSubmitted(true);
      setEmailInput("");
    }
  };

  return (
    <div className="homepage">

      {/* ══════════════════════════════════════════════════
          A. HERO SECTION
      ══════════════════════════════════════════════════ */}
      <section className="hero-section">
        {/* Gradient background (no external image needed) */}
        <div className="hero-bg-overlay" />

        <div className="hero-content">
          <span className="hero-badge">✦ America's Plus-Size Resale Marketplace</span>

          <h1 className="hero-title">
            Your Style.<br />
            Your Size.<br />
            <em>Your Closet.</em>
          </h1>

          <p className="hero-subtitle">
            Shop pre-loved plus-size fashion from real women like you —
            sizes 1X to 5X, up to 75% off retail. Look amazing, spend less, feel confident.
          </p>

          <div className="hero-cta-group">
            <Link to="/listings" className="hero-cta-primary">
              <i className="bi bi-bag-heart-fill"></i>
              Shop Now
            </Link>
            <Link to="/create-listing" className="hero-cta-secondary">
              <i className="bi bi-tag-fill"></i>
              Start Selling
            </Link>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-number">10K+</div>
              <div className="hero-stat-label">Listings</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">5K+</div>
              <div className="hero-stat-label">Happy Shoppers</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">75%</div>
              <div className="hero-stat-label">Off Retail</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">1X–5X</div>
              <div className="hero-stat-label">All Sizes</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          B. CATEGORY TILES
      ══════════════════════════════════════════════════ */}
      <section className="categories-section home-section">
        <div className="home-section-inner">
          <div className="section-header">
            <h2 className="section-heading">Shop by Category</h2>
            <p className="section-subheading">Everything in your size, all in one place</p>
          </div>

          <div className="categories-grid">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                className="category-tile"
                onClick={() => handleCategoryClick(cat)}
                style={{ border: "none", background: "none", padding: 0, textAlign: "left" }}
                aria-label={`Shop ${cat.name}`}
              >
                {/* Gradient background per category */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: getCategoryGradient(cat.name),
                  }}
                />
                <div className="category-tile-overlay" />
                <div className="category-tile-emoji">{cat.emoji}</div>
                <div className="category-tile-label">
                  <span className="category-tile-name">{cat.name}</span>
                  <span className="category-tile-count">{cat.count}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          C. TRENDING NOW
      ══════════════════════════════════════════════════ */}
      <section className="trending-section home-section">
        <div className="home-section-inner">
          <div className="section-header">
            <div>
              <h2 className="section-heading">Trending Now</h2>
              <p className="section-subheading mb-0">We track the trends so you don't have to</p>
            </div>
            <Link to="/listings" className="section-view-all">
              View All <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

          <div className="trending-scroll-wrap">
            <div className="trending-track">
              {TRENDS.map((trend, i) => (
                <Link
                  key={i}
                  to="/listings"
                  className="trend-card"
                >
                  <div className="trend-card-img-wrap">
                    <div className="trend-card-emoji">{trend.emoji}</div>
                  </div>
                  <div className="trend-card-body">
                    <div className="trend-card-tag">{trend.tag}</div>
                    <div className="trend-card-title">{trend.title}</div>
                    <span className="trend-card-cta">
                      Shop Now <i className="bi bi-arrow-right"></i>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          D. NEW ARRIVALS
      ══════════════════════════════════════════════════ */}
      <section className="arrivals-section home-section">
        <div className="home-section-inner">
          <div className="section-header">
            <div>
              <h2 className="section-heading">New This Week</h2>
              <p className="section-subheading mb-0">Fresh finds just added by our sellers</p>
            </div>
            <Link to="/listings" className="section-view-all">
              View All <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

          {loadingArrivals ? (
            /* Skeleton loaders */
            <div className="arrivals-grid">
              {[1, 2, 3, 4].map(n => (
                <div key={n} className="arrival-card" style={{ cursor: "default" }}>
                  <div
                    className="arrival-card-img-wrap"
                    style={{ background: "var(--pc-bg-section)", animation: "pulse 1.5s infinite" }}
                  />
                  <div className="arrival-card-body">
                    <div style={{ height: 12, background: "var(--pc-border)", borderRadius: 4, marginBottom: 8, width: "60%" }} />
                    <div style={{ height: 14, background: "var(--pc-border)", borderRadius: 4, marginBottom: 8 }} />
                    <div style={{ height: 12, background: "var(--pc-border)", borderRadius: 4, width: "40%" }} />
                  </div>
                </div>
              ))}
            </div>
          ) : newArrivals.length === 0 ? (
            /* Empty state */
            <div className="text-center py-5">
              <div style={{ fontSize: "3rem", marginBottom: 16 }}>👗</div>
              <h4 style={{ fontFamily: "var(--pc-font-heading)", color: "var(--pc-dark)" }}>
                New listings coming soon!
              </h4>
              <p style={{ color: "var(--pc-text-muted)" }}>
                Be the first to list your plus-size fashion.
              </p>
              <Link to="/create-listing" className="btn btn-primary mt-2">
                Create a Listing
              </Link>
            </div>
          ) : (
            <div className="arrivals-grid">
              {newArrivals.map(listing => (
                <div
                  key={listing.id}
                  className="arrival-card"
                  onClick={() => navigate(`/listing/${listing.id}`)}
                >
                  <div className="arrival-card-img-wrap">
                    <img
                      src={getListingImage(listing)}
                      alt={listing.title}
                      className="arrival-card-img"
                      onError={e => {
                        if (e.currentTarget.src !== window.location.origin + DEFAULT_IMAGE) {
                          e.currentTarget.src = DEFAULT_IMAGE;
                        }
                      }}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="arrival-card-badge">New</span>
                    <button
                      className={`arrival-card-wish${wishlisted[listing.id] ? " active" : ""}`}
                      onClick={e => toggleWishlist(e, listing.id)}
                      aria-label="Save to wishlist"
                    >
                      <i className={`bi bi-heart${wishlisted[listing.id] ? "-fill" : ""}`}></i>
                    </button>
                  </div>
                  <div className="arrival-card-body">
                    {listing.brand && (
                      <div className="arrival-card-brand">{listing.brand}</div>
                    )}
                    <div className="arrival-card-title" title={listing.title}>
                      {listing.title}
                    </div>
                    <div className="arrival-card-meta">
                      {listing.clothingSize?.name && (
                        <span className="arrival-card-size">Size {listing.clothingSize.name}</span>
                      )}
                      {listing.condition && (
                        <span className="arrival-card-cond">{listing.condition}</span>
                      )}
                    </div>
                    <div>
                      <span className="arrival-card-price">
                        ${listing.price?.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          E. SOCIAL PROOF / COMMUNITY
      ══════════════════════════════════════════════════ */}
      <section className="social-proof-section home-section">
        <div className="home-section-inner">
          <div className="section-header">
            <h2 className="section-heading">Real Women, Real Style</h2>
            <p className="section-subheading">
              Join thousands of women who are shopping smarter and selling confidently
            </p>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial-card">
                <div className="testimonial-stars">
                  {"★".repeat(t.stars)}
                </div>
                <p className="testimonial-quote">"{t.quote}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar-emoji">{t.emoji}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-handle">{t.handle}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          F. MISSION / VALUES
      ══════════════════════════════════════════════════ */}
      <section className="mission-section home-section">
        <div className="home-section-inner">
          <div className="section-header">
            <h2 className="section-heading">Fashion, Meet Purpose</h2>
            <p className="section-subheading">
              Plus Closet is more than a marketplace — it's a movement
            </p>
          </div>

          <div className="mission-grid">
            {MISSION_CARDS.map((card, i) => (
              <div key={i} className="mission-card">
                <div className="mission-icon">{card.emoji}</div>
                <h3 className="mission-title">{card.title}</h3>
                <p className="mission-desc">{card.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link to="/about" className="btn btn-outline-primary btn-lg" style={{
              borderColor: "rgba(255,255,255,0.4)",
              color: "#fff",
              borderRadius: "var(--pc-radius-pill)",
              padding: "12px 32px",
              fontWeight: 600,
            }}>
              Our Story <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          G. EMAIL SIGNUP
      ══════════════════════════════════════════════════ */}
      <section className="email-signup-section">
        <div className="email-signup-inner">
          <span className="email-signup-badge">🎁 Exclusive Offer</span>

          <h2 className="email-signup-title">
            Get 10% Off Your First Order
          </h2>
          <p className="email-signup-subtitle">
            Join our community of plus-size fashion lovers. Get early access to new arrivals,
            exclusive deals, and style inspiration delivered to your inbox.
          </p>

          {emailSubmitted ? (
            <div style={{
              background: "rgba(255,255,255,0.2)",
              borderRadius: "var(--pc-radius-card)",
              padding: "20px 32px",
              color: "#fff",
              fontWeight: 600,
              fontSize: "1.1rem",
            }}>
              🎉 You're in! Check your inbox for your 10% off code.
            </div>
          ) : (
            <form className="email-signup-form" onSubmit={handleEmailSubmit}>
              <input
                type="email"
                className="email-signup-input"
                placeholder="Enter your email address..."
                value={emailInput}
                onChange={e => setEmailInput(e.target.value)}
                required
                aria-label="Email address"
              />
              <button type="submit" className="email-signup-btn">
                Get 10% Off
              </button>
            </form>
          )}

          <p className="email-signup-disclaimer">
            No spam, ever. Unsubscribe anytime. By signing up you agree to our{" "}
            <Link to="/privacy" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "underline" }}>
              Privacy Policy
            </Link>.
          </p>
        </div>
      </section>

    </div>
  );
}

// ── Helper: per-category gradient backgrounds ───────────────
function getCategoryGradient(name) {
  const gradients = {
    Dresses:     "linear-gradient(135deg, #E3F6F2 0%, #6DC6B4 100%)",
    Tops:        "linear-gradient(135deg, #E8EAF6 0%, #9FA8DA 100%)",
    Bottoms:     "linear-gradient(135deg, #E3F2FD 0%, #90CAF9 100%)",
    Shoes:       "linear-gradient(135deg, #FFF8E1 0%, #FFD54F 100%)",
    Bags:        "linear-gradient(135deg, #E0F2FE 0%, #7CB7D9 100%)",
    Accessories: "linear-gradient(135deg, #E8F5E9 0%, #A5D6A7 100%)",
  };
  return gradients[name] || "linear-gradient(135deg, var(--pc-primary-light), var(--pc-secondary))";
}
