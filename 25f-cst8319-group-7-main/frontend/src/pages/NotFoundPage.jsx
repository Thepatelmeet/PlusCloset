/**
 * NotFoundPage.jsx – Rec 9
 * Custom 404 page with navigation back to home/listings
 */
import { Link, useNavigate } from "react-router-dom";

export default function NotFoundPage() {
    const navigate = useNavigate();
    return (
        <div style={{
            background: "var(--pc-bg-alt)",
            minHeight: "calc(100vh - 116px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 24px",
            textAlign: "center",
        }}>
            <div style={{ maxWidth: 520 }}>
                {/* Big 404 */}
                <div style={{
                    fontFamily: "var(--pc-font-heading)",
                    fontSize: "clamp(5rem, 15vw, 9rem)",
                    fontWeight: 900,
                    background: "linear-gradient(135deg, var(--pc-primary), var(--pc-accent))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    lineHeight: 1,
                    marginBottom: 8,
                }}>
                    404
                </div>

                <div style={{ fontSize: "3rem", marginBottom: 16 }}>👗</div>

                <h1 style={{
                    fontFamily: "var(--pc-font-heading)",
                    fontSize: "1.8rem",
                    fontWeight: 700,
                    color: "var(--pc-dark)",
                    marginBottom: 12,
                }}>
                    This page got lost in the closet!
                </h1>

                <p style={{ color: "var(--pc-text-muted)", fontSize: 15, lineHeight: 1.6, marginBottom: 32 }}>
                    The page you're looking for doesn't exist or has been moved.
                    Let's get you back to the good stuff.
                </p>

                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                    <Link to="/" className="btn btn-primary btn-lg">
                        <i className="bi bi-house-fill me-2"></i>Go Home
                    </Link>
                    <Link to="/listings" className="btn btn-outline-secondary btn-lg">
                        <i className="bi bi-bag-heart me-2"></i>Browse Listings
                    </Link>
                    <button
                        className="btn btn-link"
                        onClick={() => navigate(-1)}
                        style={{ color: "var(--pc-text-muted)", fontSize: 14 }}
                    >
                        <i className="bi bi-arrow-left me-1"></i>Go Back
                    </button>
                </div>

                {/* Quick links */}
                <div style={{
                    marginTop: 40,
                    padding: "20px 24px",
                    background: "var(--pc-bg)",
                    borderRadius: "var(--pc-radius-card)",
                    border: "1px solid var(--pc-border)",
                }}>
                    <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--pc-text-muted)", marginBottom: 14 }}>
                        Popular Pages
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                        {[
                            ["/listings", "Browse All"],
                            ["/create-listing", "Sell an Item"],
                            ["/size-guide", "Size Guide"],
                            ["/about", "About Us"],
                            ["/contact", "Contact"],
                        ].map(([to, label]) => (
                            <Link
                                key={to}
                                to={to}
                                style={{
                                    padding: "6px 14px",
                                    borderRadius: "var(--pc-radius-pill)",
                                    border: "1px solid var(--pc-border)",
                                    fontSize: 13,
                                    color: "var(--pc-text)",
                                    textDecoration: "none",
                                    background: "var(--pc-bg-alt)",
                                    transition: "all 0.15s",
                                }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--pc-primary)"; e.currentTarget.style.color = "var(--pc-primary)"; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--pc-border)"; e.currentTarget.style.color = "var(--pc-text)"; }}
                            >
                                {label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
