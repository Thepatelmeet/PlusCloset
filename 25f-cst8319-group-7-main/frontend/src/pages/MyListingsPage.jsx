/**
 * Filename: MyListingsPage.jsx
 * Purpose: Page for resellers to view and manage their listings.
 * 
 * Author: Han
 * Date: 2025-11-30
 * Version: 1.0
 */

import { useState, useEffect } from "react";
import { getApiBase } from "../config/api";
import { getListingImageUrl, DEFAULT_IMAGE } from "../utils/imageUtils";
import { useAuth } from "../context/AuthProvider";

export default function MyListingsPage() {
    const { currentUser } = useAuth();
    // State to track which tab is active
    const [activeTab, setActiveTab] = useState("active");

    // State to store listings data
    const [activeListings, setActiveListings] = useState([]);
    const [soldItems, setSoldItems] = useState([]);

    // Loading state
    const [loading, setLoading] = useState(true);

    // Edit modal state
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingListing, setEditingListing] = useState(null);
    const [editFormData, setEditFormData] = useState({
        brand: "",
        size: "",
        category: "",
        itemType: "",
        condition: "",
        description: "",
        price: ""
    });

    // Category-specific options (same as CreateListingPage)
    const categoryOptions = {
        Clothing: {
            sizes: [
                { label: "1X, 14, 16", id: 1 },
                { label: "2X, 18, 20", id: 2 },
                { label: "3X, 22, 24", id: 3 },
                { label: "4X, 26, 28", id: 4 },
                { label: "5X, 30, 32", id: 5 },
                { label: "6X & Up", id: 6 }
            ],
            types: [
                { name: "Dresses", id: 1 },
                { name: "Dresses (Formal)", id: 2 },
                { name: "Skirts", id: 3 },
                { name: "Short Sleeve Tops", id: 4 },
                { name: "Long Sleeve Tops", id: 5 },
                { name: "Blazers/Suits", id: 6 },
                { name: "Hoodies/Sweatshirts/Sweatpants", id: 7 },
                { name: "Shorts", id: 8 },
                { name: "Tanks/Camis", id: 9 },
                { name: "Trench Coats/Coats", id: 10 },
                { name: "Jackets", id: 11 },
                { name: "Jumpsuits/Rompers", id: 12 },
                { name: "Pants", id: 13 },
                { name: "Leggings", id: 14 },
                { name: "Jeans", id: 15 },
                { name: "Sweaters/Cardigans", id: 16 },
                { name: "Duster's/Wraps/Kimonos", id: 17 },
                { name: "Swim-Suits/Cover Ups", id: 18 },
                { name: "Shapewear", id: 19 }
            ]
        },
        Shoes: {
            sizes: [
                { label: "5", id: 1 },
                { label: "5.5", id: 2 },
                { label: "6", id: 3 },
                { label: "6.5", id: 4 },
                { label: "7", id: 5 },
                { label: "7.5", id: 6 },
                { label: "8", id: 7 },
                { label: "8.5", id: 8 },
                { label: "9", id: 9 },
                { label: "9.5", id: 10 },
                { label: "10", id: 11 },
                { label: "10.5", id: 12 },
                { label: "11", id: 13 },
                { label: "11.5", id: 14 },
                { label: "12", id: 15 }
            ],
            types: [
                { name: "Heels", id: 1 },
                { name: "Wedges", id: 2 },
                { name: "Flats", id: 3 },
                { name: "Loafers", id: 4 },
                { name: "Sandals", id: 5 },
                { name: "Slingbacks", id: 6 },
                { name: "Mules", id: 7 },
                { name: "Booties", id: 8 },
                { name: "Boots", id: 9 },
                { name: "Sneakers", id: 10 }
            ]
        },
        Bags: {
            sizes: [],
            types: [
                { name: "Handbags", id: 1 },
                { name: "Clutches", id: 2 },
                { name: "Satchels", id: 3 },
                { name: "Totes", id: 4 },
                { name: "Wallets", id: 5 },
                { name: "Messenger", id: 6 }
            ]
        },
        Accessories: {
            sizes: [],
            types: [
                { name: "Sunglasses", id: 1 },
                { name: "Glasses", id: 2 },
                { name: "Belts", id: 3 },
                { name: "Jewelry", id: 4 },
                { name: "Watches", id: 5 }
            ]
        }
    };

    // Fetch listings data when component loads
    useEffect(() => {
        fetchListings();
    }, []);

    const fetchListings = async () => {
        setLoading(true);

    try {
      // Get resellerId from currentUser - user must be logged in
      if (!currentUser?.id) {
        console.error("No user logged in");
        setLoading(false);
        return;
      }
      // Get resellerId from currentUser
      const resellerId = currentUser?.id;
      
      if (!resellerId) {
        console.error('User ID not available');
        setLoading(false);
        return;
      }

            // Fetch active listings
            const activeResponse = await fetch(`${getApiBase()}/api/listings/active?resellerId=${resellerId}`);
            const activeData = await activeResponse.json();
            setActiveListings(activeData.map(item => ({
                ...item,
                datePosted: item.createdAt ? item.createdAt.split('T')[0] : 'N/A'
            })));

            // Fetch sold items
            const soldResponse = await fetch(`${getApiBase()}/api/listings/sold?resellerId=${resellerId}`);
            const soldData = await soldResponse.json();
            setSoldItems(soldData.map(item => ({
                ...item,
                dateSold: item.updatedAt ? item.updatedAt.split('T')[0] : 'N/A',
                buyer: "Unknown" // TODO: Add buyer info from backend
            })));

        } catch (error) {
            console.error("Error fetching listings:", error);
            alert("Failed to load listings. Make sure backend is running!");
        } finally {
            setLoading(false);
        }
    };

    // Delete an active listing
    const handleDelete = async (listingId) => {
        if (!confirm("Are you sure you want to delete this listing?")) {
            return;
        }

        try {
            const response = await fetch(`${getApiBase()}/api/listings/${listingId}`, {
                method: "DELETE"
            });

            if (response.ok) {
                alert("Listing deleted successfully!");
                fetchListings(); // Refresh the list
            } else {
                alert("Failed to delete listing");
            }

        } catch (error) {
            console.error("Error deleting listing:", error);
            alert("Error deleting listing: " + error.message);
        }
    };

    // Open edit modal and populate form
    const handleEdit = (listing) => {
        setEditingListing(listing);

        // Find matching size and itemType objects based on category
        const category = listing.category;
        let sizeObj = null;
        let itemTypeObj = null;

        if (category && categoryOptions[category]) {
            // Find size object
            if (categoryOptions[category].sizes.length > 0) {
                sizeObj = categoryOptions[category].sizes.find(s => s.label === listing.size);
            }

            // Find item type object
            itemTypeObj = categoryOptions[category].types.find(t => t.name === listing.itemType);
        }

        setEditFormData({
            brand: listing.brand || "",
            size: sizeObj || listing.size || "",
            category: listing.category || "",
            itemType: itemTypeObj || listing.itemType || "",
            condition: listing.condition || "",
            description: listing.description || "",
            price: listing.price || ""
        });
        setShowEditModal(true);
    };

    // Handle edit form changes
    const handleEditChange = (e) => {
        const { name, value } = e.target;

        // For size and itemType, convert back to objects
        if (name === "size") {
            const category = editFormData.category;
            if (category && categoryOptions[category] && categoryOptions[category].sizes.length > 0) {
                const sizeObj = categoryOptions[category].sizes.find(s => s.label === value);
                setEditFormData(prev => ({ ...prev, size: sizeObj || value }));
                return;
            }
        }

        if (name === "itemType") {
            const category = editFormData.category;
            if (category && categoryOptions[category]) {
                const typeObj = categoryOptions[category].types.find(t => t.name === value);
                setEditFormData(prev => ({ ...prev, itemType: typeObj || value }));
                return;
            }
        }

        setEditFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Submit edited listing
    const handleEditSubmit = async (e) => {
        e.preventDefault();

        try {
            // Extract label/name from objects if they exist
            const sizeValue = typeof editFormData.size === 'object' ? editFormData.size.label : editFormData.size;
            const itemTypeValue = typeof editFormData.itemType === 'object' ? editFormData.itemType.name : editFormData.itemType;

            const updatedListing = {
                ...editingListing,
                brand: editFormData.brand,
                size: sizeValue,
                category: editFormData.category,
                itemType: itemTypeValue,
                condition: editFormData.condition,
                description: editFormData.description,
                price: parseFloat(editFormData.price)
            };

            const response = await fetch(`${getApiBase()}/api/listings/${editingListing.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedListing)
            });

            if (response.ok) {
                alert("Listing updated successfully!");
                setShowEditModal(false);
                fetchListings(); // Refresh the list
            } else {
                alert("Failed to update listing");
            }

        } catch (error) {
            console.error("Error updating listing:", error);
            alert("Error updating listing: " + error.message);
        }
    };

    // Render individual listing card
    const renderListingCard = (item, type) => {
        // Determine what to display based on category
        const shouldShowSize = item.category === "Clothing" || item.category === "Shoes";

        return (
            <div key={item.id} className="col-md-4 mb-3">
                <div className="card">
                    {/* Display first image if available (backend serves at /api/files/...) */}
                    {item.images && item.images.length > 0 ? (
                        <img
                            src={getListingImageUrl(item.images[0].path)}
                            className="card-img-top"
                            alt={item.title}
                            style={{ height: "200px", objectFit: "cover" }}
                            onError={(e) => (e.currentTarget.src = DEFAULT_IMAGE)}
                        />
                    ) : (
                        <img
                            src={DEFAULT_IMAGE}
                            className="card-img-top"
                            alt={item.title}
                            style={{ height: "200px", objectFit: "cover" }}
                        />
                    )}
                    <div className="card-body">
                        <h5 className="card-title">{item.title}</h5>
                        <p className="card-text">
                            <strong>Brand:</strong> {item.brand}<br />
                            <strong>Category:</strong> {item.category}<br />
                            {/* Show size only for Clothing and Shoes */}
                            {shouldShowSize && item.size && (
                                <><strong>Size:</strong> {item.size}<br /></>
                            )}
                            {/* Show item type */}
                            {item.itemType && <><strong>Type:</strong> {item.itemType}<br /></>}
                            {/* Show condition */}
                            {item.condition && <><strong>Condition:</strong> {item.condition}<br /></>}
                            <strong>Price:</strong> ${item.price ? item.price.toFixed(2) : '0.00'}<br />
                            {type === "sold" ? (
                                <>
                                    <strong>Date Sold:</strong> {item.dateSold}<br />
                                    <strong>Buyer:</strong> {item.buyer}
                                </>
                            ) : (
                                <>
                                    <strong>Date Posted:</strong> {item.datePosted}
                                </>
                            )}
                        </p>
                        {type !== "sold" && (
                            <button
                                className="btn btn-sm btn-primary me-2"
                                onClick={() => handleEdit(item)}
                            >
                                Edit
                            </button>
                        )}
                        {type === "active" && (
                            <button
                                className="btn btn-sm btn-danger"
                                onClick={() => handleDelete(item.id)}
                            >
                                Remove
                            </button>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div>
            <h2>My Listings</h2>
            <p>Manage your active and sold items here.</p>

            {/* Tabs Navigation */}
            <ul className="nav nav-tabs mb-4">
                <li className="nav-item">
                    <button
                        className={`nav-link ${activeTab === "active" ? "active" : ""}`}
                        onClick={() => setActiveTab("active")}
                    >
                        Active Listings ({activeListings.length})
                    </button>
                </li>
                <li className="nav-item">
                    <button
                        className={`nav-link ${activeTab === "sold" ? "active" : ""}`}
                        onClick={() => setActiveTab("sold")}
                    >
                        Sold Items ({soldItems.length})
                    </button>
                </li>
            </ul>

            {/* Loading State */}
            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <>
                    {/* Active Listings Tab */}
                    {activeTab === "active" && (
                        <div>
                            <h4>Active Listings</h4>
                            <div className="row">
                                {activeListings.length > 0 ? (
                                    activeListings.map(item => renderListingCard(item, "active"))
                                ) : (
                                    <p className="text-muted">No active listings found.</p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Sold Items Tab */}
                    {activeTab === "sold" && (
                        <div>
                            <h4>Sold Items</h4>
                            <p className="text-muted small">Congratulations on your sales!</p>
                            <div className="row">
                                {soldItems.length > 0 ? (
                                    soldItems.map(item => renderListingCard(item, "sold"))
                                ) : (
                                    <p className="text-muted">No sold items yet.</p>
                                )}
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* Edit Modal */}
            {showEditModal && (
                <div className="modal show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Edit Listing</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowEditModal(false)}
                                ></button>
                            </div>
                            <form onSubmit={handleEditSubmit}>
                                <div className="modal-body">
                                    {/* Brand */}
                                    <div className="mb-3">
                                        <label className="form-label">Brand</label>
                                        <input
                                            type="text"
                                            name="brand"
                                            value={editFormData.brand}
                                            onChange={handleEditChange}
                                            className="form-control"
                                            required
                                        />
                                    </div>

                                    {/* Category (read-only) */}
                                    <div className="mb-3">
                                        <label className="form-label">Category</label>
                                        <input
                                            type="text"
                                            value={editFormData.category}
                                            className="form-control"
                                            readOnly
                                            disabled
                                        />
                                        <small className="text-muted">Category cannot be changed</small>
                                    </div>

                                    {/* Size - only for Clothing and Shoes */}
                                    {editFormData.category && categoryOptions[editFormData.category]?.sizes.length > 0 && (
                                        <div className="mb-3">
                                            <label className="form-label">Size</label>
                                            <select
                                                name="size"
                                                value={typeof editFormData.size === 'object' ? editFormData.size.label : editFormData.size}
                                                onChange={handleEditChange}
                                                className="form-select"
                                                required
                                            >
                                                <option value="">Select size</option>
                                                {categoryOptions[editFormData.category].sizes.map((size) => (
                                                    <option key={size.id} value={size.label}>
                                                        {size.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    )}

                                    {/* Item Type - dynamic based on category */}
                                    {editFormData.category && categoryOptions[editFormData.category] && (
                                        <div className="mb-3">
                                            <label className="form-label">Item Type</label>
                                            <select
                                                name="itemType"
                                                value={typeof editFormData.itemType === 'object' ? editFormData.itemType.name : editFormData.itemType}
                                                onChange={handleEditChange}
                                                className="form-select"
                                                required
                                            >
                                                <option value="">Select type</option>
                                                {categoryOptions[editFormData.category].types.map((type) => (
                                                    <option key={type.id} value={type.name}>
                                                        {type.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    )}

                                    {/* Condition */}
                                    <div className="mb-3">
                                        <label className="form-label">Condition</label>
                                        <select
                                            name="condition"
                                            value={editFormData.condition}
                                            onChange={handleEditChange}
                                            className="form-select"
                                        >
                                            <option value="">Select condition</option>
                                            <option value="New with Tags (NWT)">New with Tags (NWT)</option>
                                            <option value="New without Tags (NWT)">New without Tags (NWT)</option>
                                            <option value="Excellent Used Condition (EUC)">Excellent Used Condition (EUC)</option>
                                        </select>
                                    </div>

                                    {/* Description */}
                                    <div className="mb-3">
                                        <label className="form-label">Description</label>
                                        <textarea
                                            name="description"
                                            value={editFormData.description}
                                            onChange={handleEditChange}
                                            className="form-control"
                                            rows="3"
                                            required
                                        ></textarea>
                                    </div>

                                    {/* Price */}
                                    <div className="mb-3">
                                        <label className="form-label">Price</label>
                                        <div className="input-group">
                                            <span className="input-group-text">$</span>
                                            <input
                                                type="number"
                                                name="price"
                                                value={editFormData.price}
                                                onChange={handleEditChange}
                                                className="form-control"
                                                step="0.01"
                                                min="0"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => setShowEditModal(false)}
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
