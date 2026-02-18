/**
 * ListingDetailPage.jsx – Rec 6
 * Full product page: image gallery, product info panel,
 * description/measurements/shipping tabs, "You May Also Like" section
 */
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import "../ListingDetailPage.css";
import { getListingImageUrl, DEFAULT_IMAGE, imgOnError } from "../utils/imageUtils";
import { getApiBase } from "../config/api";

export default function ListingDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const apiBase = getApiBase();

    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedImage, setSelectedImage] = useState("");
    const [activeTab, setActiveTab] = useState("description");
    const [wishlisted, setWishlisted] = useState(false);
    const [addedToBag, setAddedToBag] = useState(false);
    const [relatedListings, setRelatedListings] = useState([]);

    useEffect(() => {
        setLoading(true);
        fetch(`${apiBase}/api/listings/${id}`)
            .then(res => { if (!res.ok) throw new Error("Listing not found"); return res.json(); })
            .then(data => {
                setListing(data);
                setSelectedImage(
                    data.images?.length > 0
                        ? getListingImageUrl(data.images[0].path)
                        : DEFAULT_IMAGE
                );
            })
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, [id, apiBase]);

    // Fetch related listings
    useEffect(() => {
        fetch(`${apiBase}/api/listings`)
            .then(r => r.ok ? r.json() : [])
            .then(data => {
                const others = (Array.isArray(data) ? data : [])
                    .filter(l => String(l.id) !== String(id))
                    .slice(0, 4);
                setRelatedListings(others);
            })
            .catch(() => {});
    }, [id, apiBase]);

    const handleAddToBag = () => {
        setAddedToBag(true);
        setTimeout(() => setAddedToBag(false), 2500);
    };

    const getImg = (listing) => {
        try {
            if (!listing?.images?.length) return DEFAULT_IMAGE;
            return getListingImageUrl(listing.images[0].path);
        } catch { return DEFAULT_IMAGE; }
    };

    if (loading) return (
        <div className="ldp-loading">
            <div className="ldp-spinner"></div>
            <p>Loading listing...</p>
        </div>
    );
    if (error) return (
        <div className="ldp-error">
            <i className="bi bi-exclamation-circle-fill"></i>
            <h4>{error}</h4>
            <button className="btn btn-primary mt-3" onClick={() => navigate("/listings")}>
                Back to Listings
            </button>
        </div>
    );
    if (!listing) return null;

    const images = listing.images?.length > 0
        ? listing.images.map(img => getListingImageUrl(img.path))
        : [DEFAULT_IMAGE];

    return (
        <div className="ldp-page">
            {/* Breadcrumb */}
            <nav className="ldp-breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <Link to="/listings">Listings</Link>
                <span>/</span>
                <span>{listing.title}</span>
            </nav>

            <div className="ldp-layout">
                {/* ── LEFT: Image Gallery ── */}
                <div className="ldp-gallery">
                    {/* Thumbnails */}
                    <div className="ldp-thumbs">
                        {images.slice(0, 6).map((url, i) => (
                            <button
                                key={i}
                                className={`ldp-thumb${selectedImage === url ? " active" : ""}`}
                                onClick={() => setSelectedImage(url)}
                            >
                                <img src={url} alt={`View ${i + 1}`} onError={imgOnError} loading="lazy" decoding="async" />
                            </button>
                        ))}
                    </div>

                    {/* Main image */}
                    <div className="ldp-main-img-wrap">
                        <img
                            src={selectedImage || DEFAULT_IMAGE}
                            alt={listing.title}
                            className="ldp-main-img"
                            onError={imgOnError}
                            decoding="async"
                        />
                        {/* Wishlist on image */}
                        <button
                            className={`ldp-img-wish${wishlisted ? " active" : ""}`}
                            onClick={() => setWishlisted(w => !w)}
                            aria-label="Save to wishlist"
                        >
                            <i className={`bi bi-heart${wishlisted ? "-fill" : ""}`}></i>
                        </button>
                    </div>
                </div>

                {/* ── RIGHT: Product Info ── */}
                <div className="ldp-info">
                    {/* Brand + title */}
                    {listing.brand && <div className="ldp-brand">{listing.brand}</div>}
                    <h1 className="ldp-title">{listing.title}</h1>

                    {/* Seller rating (placeholder) */}
                    <div className="ldp-rating">
                        <span className="ldp-stars">★★★★★</span>
                        <span className="ldp-rating-text">Seller: {listing.reseller?.username || "Anonymous"}</span>
                        <Link to="/listings" className="ldp-seller-link">View Profile →</Link>
                    </div>

                    {/* Price */}
                    <div className="ldp-price-block">
                        <span className="ldp-price">${listing.price?.toFixed(2)}</span>
                        {listing.originalPrice && listing.originalPrice > listing.price && (
                            <>
                                <span className="ldp-original">${listing.originalPrice.toFixed(2)}</span>
                                <span className="ldp-discount-badge">
                                    {Math.round((1 - listing.price / listing.originalPrice) * 100)}% off
                                </span>
                            </>
                        )}
                    </div>

                    {/* Details grid */}
                    <div className="ldp-details-grid">
                        {listing.clothingSize?.name && (
                            <div className="ldp-detail-item">
                                <span className="ldp-detail-label">Size</span>
                                <span className="ldp-detail-value ldp-size-badge">{listing.clothingSize.name}</span>
                            </div>
                        )}
                        {listing.condition && (
                            <div className="ldp-detail-item">
                                <span className="ldp-detail-label">Condition</span>
                                <span className={`ldp-detail-value ldp-cond-badge ldp-cond--${listing.condition.replace(/\s+/g, "-").toLowerCase()}`}>
                                    {listing.condition}
                                </span>
                            </div>
                        )}
                        {listing.clothingCategory?.name && (
                            <div className="ldp-detail-item">
                                <span className="ldp-detail-label">Category</span>
                                <span className="ldp-detail-value">{listing.clothingCategory.name}</span>
                            </div>
                        )}
                        {listing.footwearStyle?.name && (
                            <div className="ldp-detail-item">
                                <span className="ldp-detail-label">Style</span>
                                <span className="ldp-detail-value">{listing.footwearStyle.name}</span>
                            </div>
                        )}
                    </div>

                    {/* CTA buttons */}
                    <div className="ldp-cta-group">
                        <button
                            className={`ldp-btn-primary${addedToBag ? " added" : ""}`}
                            onClick={handleAddToBag}
                        >
                            {addedToBag
                                ? <><i className="bi bi-check-lg me-2"></i>Added to Bag!</>
                                : <><i className="bi bi-bag-plus me-2"></i>Add to Bag</>
                            }
                        </button>
                        <button
                            className={`ldp-btn-wish${wishlisted ? " active" : ""}`}
                            onClick={() => setWishlisted(w => !w)}
                        >
                            <i className={`bi bi-heart${wishlisted ? "-fill" : ""} me-2`}></i>
                            {wishlisted ? "Saved" : "Save"}
                        </button>
                        <button className="ldp-btn-share" onClick={() => navigator.share?.({ title: listing.title, url: window.location.href })}>
                            <i className="bi bi-share me-2"></i>Share
                        </button>
                    </div>

                    {/* Trust badges */}
                    <div className="ldp-trust-badges">
                        <div className="ldp-trust-item">
                            <i className="bi bi-arrow-return-left"></i>
                            <span>Free returns under $50</span>
                        </div>
                        <div className="ldp-trust-item">
                            <i className="bi bi-box-seam"></i>
                            <span>Ships in 2–3 days</span>
                        </div>
                        <div className="ldp-trust-item">
                            <i className="bi bi-shield-check"></i>
                            <span>Secure checkout</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── TABS: Description / Measurements / Shipping ── */}
            <div className="ldp-tabs-section">
                <div className="ldp-tabs">
                    {["description", "measurements", "shipping"].map(tab => (
                        <button
                            key={tab}
                            className={`ldp-tab${activeTab === tab ? " active" : ""}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>

                <div className="ldp-tab-content">
                    {activeTab === "description" && (
                        <div className="ldp-tab-panel">
                            <p>{listing.description || "No description provided."}</p>
                            {listing.brand && <p><strong>Brand:</strong> {listing.brand}</p>}
                        </div>
                    )}
                    {activeTab === "measurements" && (
                        <div className="ldp-tab-panel">
                            <p className="text-muted">Measurements not provided by seller.</p>
                            <p>For plus-size fit guidance, refer to our <Link to="/guide">Size Guide</Link>.</p>
                        </div>
                    )}
                    {activeTab === "shipping" && (
                        <div className="ldp-tab-panel">
                            <ul>
                                <li>📦 Standard shipping: 2–5 business days</li>
                                <li>⚡ Express shipping: 1–2 business days (additional fee)</li>
                                <li>↩️ Free returns on orders under $50</li>
                                <li>🔒 All payments secured via Stripe</li>
                            </ul>
                        </div>
                    )}
                </div>
            </div>

            {/* ── YOU MAY ALSO LIKE ── */}
            {relatedListings.length > 0 && (
                <div className="ldp-related">
                    <h2 className="ldp-related-title">You May Also Like</h2>
                    <div className="ldp-related-grid">
                        {relatedListings.map(rel => (
                            <div
                                key={rel.id}
                                className="ldp-related-card"
                                onClick={() => { navigate(`/listing/${rel.id}`); window.scrollTo(0, 0); }}
                            >
                                <div className="ldp-related-img-wrap">
                                    <img
                                        src={getImg(rel)}
                                        alt={rel.title}
                                        onError={imgOnError}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
                                <div className="ldp-related-body">
                                    {rel.brand && <div className="ldp-related-brand">{rel.brand}</div>}
                                    <div className="ldp-related-title-text">{rel.title}</div>
                                    <div className="ldp-related-price">${rel.price?.toFixed(2)}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
