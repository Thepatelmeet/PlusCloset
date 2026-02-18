/**
 * WishlistPage.jsx – Rec 9
 * Saved/Wishlist items grid with remove and add-to-bag actions
 */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { DEFAULT_IMAGE } from "../utils/imageUtils";

const DEMO_SAVED = [
    { id: 3, title: "Velvet Blazer", brand: "ELOQUII", size: "1X", condition: "New With Tags", price: 45.00, image: DEFAULT_IMAGE },
    { id: 4, title: "Maxi Skirt", brand: "Torrid", size: "2X", condition: "Like New", price: 18.00, image: DEFAULT_IMAGE },
    { id: 5, title: "Linen Jumpsuit", brand: "Lane Bryant", size: "3X", condition: "Good", price: 32.00, image: DEFAULT_IMAGE },
];

export default function WishlistPage() {
    const navigate = useNavigate();
    const [saved, setSaved] = useState(DEMO_SAVED);

    const remove = (id) => setSaved(prev => prev.filter(i => i.id !== id));

    return (
        <div style={{ background: "var(--pc-bg-alt)", minHeight: "calc(100vh - 116px)", padding: "32px 0 80px" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
                    <h1 style={{ fontFamily: "var(--pc-font-heading)", fontSize: "1.8rem", fontWeight: 700, color: "var(--pc-dark)", margin: 0, display: "flex", alignItems: "center", gap: 10 }}>
                        <i className="bi bi-heart-fill" style={{ color: "var(--pc-primary)" }}></i>
                        Saved Items
                        <span style={{ fontSize: 14, fontWeight: 500, color: "var(--pc-text-muted)", background: "var(--pc-bg-section)", padding: "3px 10px", borderRadius: "var(--pc-radius-pill)", border: "1px solid var(--pc-border)" }}>
                            {saved.length} items
                        </span>
                    </h1>
                    <Link to="/listings" style={{ fontSize: 14, fontWeight: 600, color: "var(--pc-primary)", textDecoration: "none" }}>
                        <i className="bi bi-arrow-left me-1"></i>Browse More
                    </Link>
                </div>

                {saved.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "80px 24px" }}>
                        <div style={{ fontSize: "4rem", marginBottom: 16 }}>💕</div>
                        <h3 style={{ fontFamily: "var(--pc-font-heading)", color: "var(--pc-dark)", marginBottom: 8 }}>No saved items yet</h3>
                        <p style={{ color: "var(--pc-text-muted)", marginBottom: 24 }}>Tap the ❤️ on any listing to save it here.</p>
                        <Link to="/listings" className="btn btn-primary btn-lg">
                            <i className="bi bi-bag-heart me-2"></i>Discover Listings
                        </Link>
                    </div>
                ) : (
                    <div className="listings-grid">
                        {saved.map(item => (
                            <div key={item.id} className="listing-card" onClick={() => navigate(`/listing/${item.id}`)}>
                                <div className="listing-card-img-wrap">
                                    <img src={item.image} alt={item.title} className="listing-card-img" onError={e => (e.currentTarget.src = DEFAULT_IMAGE)} />
                                    <button
                                        className="listing-card-wish active"
                                        onClick={e => { e.stopPropagation(); remove(item.id); }}
                                        aria-label="Remove from wishlist"
                                    >
                                        <i className="bi bi-heart-fill"></i>
                                    </button>
                                </div>
                                <div className="listing-card-body">
                                    {item.brand && <div className="listing-card-brand">{item.brand}</div>}
                                    <div className="listing-card-title">{item.title}</div>
                                    <div className="listing-card-chips">
                                        <span className="listing-chip listing-chip-size">Size {item.size}</span>
                                        <span className="listing-chip listing-chip-cond">{item.condition}</span>
                                    </div>
                                    <div className="listing-card-price-row">
                                        <span className="listing-card-price">${item.price.toFixed(2)}</span>
                                    </div>
                                    <button className="listing-card-add-btn" onClick={e => e.stopPropagation()}>
                                        <i className="bi bi-bag-plus me-1"></i>Add to Bag
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
