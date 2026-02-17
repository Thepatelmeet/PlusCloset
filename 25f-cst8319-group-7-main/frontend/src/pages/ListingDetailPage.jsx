/**
 * Filename: ListingDetailPage.jsx
 * Purpose: Page to display detailed information about a specific listing.
 * 
 * Author: Minh
 * Date: 2025-11-30
 * Version: 1.0
 */

import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import "../ListingDetailPage.css";
import { getListingImageUrl, DEFAULT_IMAGE } from "../utils/imageUtils";
import { getApiBase } from "../config/api";

export default function ListingDetailPage() {
    const { id } = useParams();
    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedImage, setSelectedImage] = useState("");

    useEffect(() => {
        fetch(`${getApiBase()}/api/listings/${id}`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch listing");
                return res.json();
            })
            .then((data) => {
                setListing(data);

                // Set first uploaded image as main image (backend serves at /api/files/...)
                if (data.images && data.images.length > 0) {
                    setSelectedImage(getListingImageUrl(data.images[0].path));
                } else {
                    setSelectedImage(DEFAULT_IMAGE);
                }
            })
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    // Handle loading / error
    if (loading) return <p className="text-center mt-4">Loading...</p>;
    if (error) return <p className="text-center text-danger mt-4">Error: {error}</p>;
    if (!listing) return <p className="text-center mt-4">Listing not found.</p>;

    return (
        <div className="listing-detail-page">
            <div className="container py-4">
                <div className="row g-5 align-items-start">
                {/* Left: Image gallery */}
                <div className="col-lg-1 d-flex flex-column align-items-center">
                    {listing.images && listing.images.length > 0 ? (
                        listing.images.slice(0, 5).map((img, index) => {
                            const url = getListingImageUrl(img.path);
                            return (
                                <img
                                    key={index}
                                    src={url}
                                    alt={`Thumbnail ${index + 1}`}
                                    className={`thumb-img mb-2 rounded shadow-sm ${selectedImage === url ? "selected-thumb" : ""}`}
                                    onClick={() => setSelectedImage(url)}
                                    onError={(e) => (e.currentTarget.src = DEFAULT_IMAGE)}
                                />
                            );
                        })
                    ) : (
                        <p className="text-muted small">No images uploaded</p>
                    )}
                </div>

                {/*Right: Main image */}
                <div className="col-lg-5 d-flex justify-content-center align-items-center">
                    <img
                        src={selectedImage || DEFAULT_IMAGE}
                        alt={listing.title}
                        className="main-listing-img img-fluid rounded shadow"
                        onError={(e) => (e.currentTarget.src = DEFAULT_IMAGE)}
                    />
                </div>

                {/* Right: Listing details */}
                <div className="col-lg-6">
                    <div className="card border-0 shadow-sm p-4 detail-card">
                        <h2 className="fw-bold mb-2">{listing.title}</h2>
                        <h4 className="text-primary fw-bold mb-3">
                            ${listing.price?.toFixed(2)}
                        </h4>

                        <p className="text-muted mb-3">{listing.description}</p>

                        <ul className="list-unstyled mb-4">
                            <li><strong>Seller:</strong> {listing.reseller?.username}</li>
                            <li><strong>Brand:</strong> {listing.brand}</li>
                            {/* Only show Size if available */}
                            {listing.size && listing.size !== "N/A" && (
                                <li><strong>Size:</strong> {listing.size}</li>
                            )}
                            <li><strong>Category:</strong> {listing.category}</li>
                            <li><strong></strong> {listing.condition}</li>
                        </ul>

                        <button className="btn btn-primary w-100 mb-3 py-2">
                            Buy Now
                        </button>
                        <button className="btn btn-success w-100 py-2">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>

            {/* --- MOCK PAYMENT SECTION --- */}
            <div className="card-payment mt-5 p-4 shadow-sm rounded">
                <h4 className="mb-4 text-center text-uppercase fw-bold text-secondary">Payment (Coming Soon)</h4>
                <form>
                    {/* Name Fields */}
                    {["First Name", "Middle Name", "Last Name"].map((label, i) => (
                        <div className="row mb-3" key={i}>
                            <div className="col-md-4 text-end">
                                <label className="form-label">{label}:</label>
                            </div>
                            <div className="col-md-8">
                                <input type="text" className="form-control" />
                            </div>
                        </div>
                    ))}

                    {/* Payment Type */}
                    <div className="row mb-3">
                        <div className="col-md-4 text-end">
                            <label className="form-label">Payment Type:</label>
                        </div>
                        <div className="col-md-8">
                            <select className="form-select">
                                <option value="">Select Payment Type</option>
                                <option value="credit">Credit Card</option>
                                <option value="debit">Debit Card</option>
                                <option value="paypal">PayPal</option>
                            </select>
                        </div>
                    </div>

                    {/* Credit Details */}
                    {[
                        ["Credit Card Number", "text"],
                        ["Expiry Date", "text"],
                        ["CSC", "text"],
                    ].map(([label, type], i) => (
                        <div className="row mb-3" key={i}>
                            <div className="col-md-4 text-end">
                                <label className="form-label">{label}:</label>
                            </div>
                            <div className="col-md-8">
                                <input type={type} className="form-control" placeholder={label === "Expiry Date" ? "MM/YY" : ""} />
                            </div>
                        </div>
                    ))}

                    {/* Address Fields */}
                    {[
                        "Address Line 1",
                        "Address Line 2",
                        "Suburb",
                        "State/Territory",
                        "Postcode",
                        "Telephone",
                        "Email"
                    ].map((label, i) => (
                        <div className="row mb-3" key={i}>
                            <div className="col-md-4 text-end">
                                <label className="form-label">{label}:</label>
                            </div>
                            <div className="col-md-8">
                                <input
                                    type={label === "Email" ? "email" : "text"}
                                    className="form-control"
                                />
                            </div>
                        </div>
                    ))}

                    <div className="text-center">
                        <button type="button" className="btn btn-warning w-50" disabled>
                            Pay (Mock)
                        </button>
                    </div>
                </form>
            </div>

            </div>
        </div>
    );
}
