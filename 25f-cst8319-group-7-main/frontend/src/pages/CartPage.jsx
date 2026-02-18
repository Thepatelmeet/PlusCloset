/**
 * CartPage.jsx – Rec 9
 * Shopping cart with item list, quantity, order summary, checkout CTA
 */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../pages/CartPage.css";
import { DEFAULT_IMAGE } from "../utils/imageUtils";

// Demo cart items — replace with real cart state/context later
const DEMO_ITEMS = [
    { id: 1, title: "Floral Wrap Dress", brand: "Lane Bryant", size: "2X", condition: "Like New", price: 28.00, originalPrice: 65.00, image: DEFAULT_IMAGE },
    { id: 2, title: "High-Rise Skinny Jeans", brand: "Torrid", size: "3X", condition: "Good", price: 22.00, originalPrice: 55.00, image: DEFAULT_IMAGE },
];

export default function CartPage() {
    const navigate = useNavigate();
    const [items, setItems] = useState(DEMO_ITEMS);
    const [promoCode, setPromoCode] = useState("");
    const [promoApplied, setPromoApplied] = useState(false);

    const removeItem = (id) => setItems(prev => prev.filter(i => i.id !== id));

    const subtotal = items.reduce((sum, i) => sum + i.price, 0);
    const discount = promoApplied ? subtotal * 0.1 : 0;
    const shipping = subtotal > 50 ? 0 : 5.99;
    const total = subtotal - discount + shipping;

    const applyPromo = () => {
        if (promoCode.toUpperCase() === "WELCOME10") {
            setPromoApplied(true);
        }
    };

    return (
        <div className="cart-page">
            <div className="cart-inner">
                {/* Header */}
                <div className="cart-header">
                    <h1 className="cart-title">
                        <i className="bi bi-bag me-2"></i>Your Bag
                        <span className="cart-count">{items.length} {items.length === 1 ? "item" : "items"}</span>
                    </h1>
                    <Link to="/listings" className="cart-continue-link">
                        <i className="bi bi-arrow-left me-1"></i>Continue Shopping
                    </Link>
                </div>

                {items.length === 0 ? (
                    <div className="cart-empty">
                        <div className="cart-empty-icon">🛍️</div>
                        <h3>Your bag is empty</h3>
                        <p>Discover amazing plus-size fashion from our sellers.</p>
                        <Link to="/listings" className="btn btn-primary btn-lg">
                            <i className="bi bi-bag-heart me-2"></i>Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="cart-layout">
                        {/* Items list */}
                        <div className="cart-items">
                            {items.map(item => (
                                <div key={item.id} className="cart-item">
                                    <div className="cart-item-img-wrap">
                                        <img src={item.image} alt={item.title} onError={e => (e.currentTarget.src = DEFAULT_IMAGE)} />
                                    </div>
                                    <div className="cart-item-info">
                                        {item.brand && <div className="cart-item-brand">{item.brand}</div>}
                                        <div className="cart-item-title">{item.title}</div>
                                        <div className="cart-item-chips">
                                            <span className="listing-chip listing-chip-size">Size {item.size}</span>
                                            <span className="listing-chip listing-chip-cond">{item.condition}</span>
                                        </div>
                                        <div className="cart-item-price-row">
                                            <span className="cart-item-price">${item.price.toFixed(2)}</span>
                                            {item.originalPrice > item.price && (
                                                <span className="cart-item-original">${item.originalPrice.toFixed(2)}</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="cart-item-actions">
                                        <button className="cart-item-wish" aria-label="Save for later">
                                            <i className="bi bi-heart"></i>
                                        </button>
                                        <button className="cart-item-remove" onClick={() => removeItem(item.id)} aria-label="Remove">
                                            <i className="bi bi-trash3"></i>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order summary */}
                        <div className="cart-summary">
                            <h3 className="cart-summary-title">Order Summary</h3>

                            <div className="cart-summary-row">
                                <span>Subtotal ({items.length} items)</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            {promoApplied && (
                                <div className="cart-summary-row cart-summary-discount">
                                    <span>Promo (WELCOME10)</span>
                                    <span>−${discount.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="cart-summary-row">
                                <span>Shipping</span>
                                <span>{shipping === 0 ? <span className="text-success fw-bold">FREE</span> : `$${shipping.toFixed(2)}`}</span>
                            </div>
                            {shipping > 0 && (
                                <div className="cart-free-shipping-note">
                                    Add ${(50 - subtotal).toFixed(2)} more for free shipping!
                                </div>
                            )}

                            <div className="cart-summary-divider" />

                            <div className="cart-summary-row cart-summary-total">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>

                            {/* Promo code */}
                            {!promoApplied && (
                                <div className="cart-promo">
                                    <input
                                        type="text"
                                        className="cart-promo-input"
                                        placeholder="Promo code (try WELCOME10)"
                                        value={promoCode}
                                        onChange={e => setPromoCode(e.target.value)}
                                    />
                                    <button className="cart-promo-btn" onClick={applyPromo}>Apply</button>
                                </div>
                            )}
                            {promoApplied && (
                                <div className="cart-promo-success">
                                    <i className="bi bi-check-circle-fill me-2"></i>WELCOME10 applied — 10% off!
                                </div>
                            )}

                            <button className="cart-checkout-btn" onClick={() => navigate("/checkout")}>
                                <i className="bi bi-lock-fill me-2"></i>Secure Checkout
                            </button>

                            <div className="cart-trust">
                                <span><i className="bi bi-shield-check me-1"></i>Secure</span>
                                <span><i className="bi bi-arrow-return-left me-1"></i>Free Returns</span>
                                <span><i className="bi bi-box-seam me-1"></i>Fast Ship</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
