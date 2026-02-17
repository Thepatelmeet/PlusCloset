/**
 * Filename: CreateListingPage.jsx
 * Purpose: Page for creating a new listing.
 * 
 * Author: Han
 * Date: 2025-11-30
 * Version: 1.0
 */

import { useState } from "react";
import { getApiBase } from "../config/api";
import { useAuth } from "../context/AuthProvider";

function CreateListingPage() {
    const { currentUser } = useAuth();

    // Debug: Log current user
    console.log('Current User:', currentUser);

    // State for active category tab
    const [activeCategory, setActiveCategory] = useState("Clothing");

    // State for form data
    const [formData, setFormData] = useState({
        brand: "",
        size: "",
        itemType: "",
        description: "",
        condition: "",
        price: ""
    });

    // State for uploaded photos with labels
    const [photos, setPhotos] = useState({
        front: null,
        back: null,
        brandSize: null,
        specialFeature1: null,
        specialFeature2: null
    });

    // State for form errors
    const [errors, setErrors] = useState({});

    // Category-specific options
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
                { label: "12", id: 15 }],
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


    const clothingSizeId = activeCategory === "Clothing" ? formData.size?.id : null;
    const clothingCategoryId = activeCategory === "Clothing" ? formData.itemType?.id : null;
    const shoeSizeId = activeCategory === "Shoes" ? formData.size?.id : null;
    const footwearStyleId = activeCategory === "Shoes" ? formData.itemType?.id : null;
    const bagStyleId = activeCategory === "Bags" ? formData.itemType?.id : null;
    const accessoryTypeId = activeCategory === "Accessories" ? formData.itemType?.id : null;


    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }));
        }
    };

    // Handle category tab change
    const handleCategoryChange = (category) => {
        setActiveCategory(category);
        // Reset size and itemType when changing categories
        setFormData(prev => ({
            ...prev,
            size: null,
            itemType: null
        }));
    };

    // Handle photo upload with labels
    const handlePhotoUpload = (label, e) => {
        const file = e.target.files[0];
        if (file) {
            setPhotos(prev => ({
                ...prev,
                [label]: {
                    file: file,
                    preview: URL.createObjectURL(file)
                }
            }));
        }
    };

    // Remove a photo
    const handleRemovePhoto = (label) => {
        setPhotos(prev => ({
            ...prev,
            [label]: null
        }));
    };

    // Validate form
    const validateForm = () => {
        const newErrors = {};

        if (!formData.brand.trim()) {
            newErrors.brand = "Brand is required";
        }

        // Size is only required for Clothing and Shoes
        if ((activeCategory === "Clothing" || activeCategory === "Shoes") && !formData.size) {
            newErrors.size = "Size is required";
        }

        if (!formData.itemType) {
            newErrors.itemType = "Item type is required";
        }

        if (!formData.description.trim()) {
            newErrors.description = "Description is required";
        }

        if (!formData.condition) {
            newErrors.condition = "Condition is required";
        }

        if (!formData.price || formData.price <= 0) {
            newErrors.price = "Valid price is required";
        }

        if (!photos.front) {
            newErrors.photos = "At least front photo is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Upload image helper function
    const uploadImage = async (file) => {
        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch(`${getApiBase()}/api/upload/image`, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('Failed to upload image');
        }

        const data = await response.json();
        return data.path;
    };

    // Handle form submission (Create listing)
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Check if user is logged in - more detailed check
        console.log('Create Listing - Current User:', currentUser);

        if (!currentUser) {
            alert("Please log in to create a listing!");
            return;
        }

        const userId = currentUser.id;
        if (!userId) {
            console.error('User ID not found:', currentUser);
            alert("User ID not found. Please try logging in again.");
            return;
        }

        // Validate form
        if (!validateForm()) {
            alert("Please fill in all required fields!");
            return;
        }

        try {
            // Upload all images first
            const imagePaths = [];
            for (const [key, photo] of Object.entries(photos)) {
                if (photo && photo.file) {
                    try {
                        const path = await uploadImage(photo.file);
                        imagePaths.push(path);
                    } catch (error) {
                        console.error(`Failed to upload ${key}:`, error);
                        // Continue with other images even if one fails
                    }
                }
            }

            if (imagePaths.length === 0) {
                alert("Please upload at least one image!");
                return;
            }

            // Create listing with image paths
            // Check if user ID is available
            if (!currentUser?.id) {
                alert("User information not available. Please log out and log back in.");
                return;
            }

            const listingData = {
                title: formData.title || `${formData.brand} ${formData.itemType?.name || ""}`,
                brand: formData.brand,
                size: formData.size?.label || "N/A",
                category: activeCategory,
                itemType: formData.itemType?.name || null,
                condition: formData.condition,
                description: formData.description,
                price: parseFloat(formData.price),
                status: "ACTIVE",
                resellerId: currentUser.id,
                imagePaths: imagePaths,
                clothingSizeId,
                clothingCategoryId,
                shoeSizeId,
                footwearStyleId,
                bagStyleId,
                accessoryTypeId
            };

            const response = await fetch(`${getApiBase()}/api/listings/with-images`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(listingData)
            });

            if (response.ok) {
                alert("Listing created successfully!");
                // Reset form
                setFormData({ brand: "", size: "", itemType: "", description: "", condition: "", price: "" });
                setPhotos({
                    front: null,
                    back: null,
                    brandSize: null,
                    specialFeature1: null,
                    specialFeature2: null
                });
                setErrors({});
            } else {
                const errorData = await response.json();
                alert("Failed to create listing: " + (errorData.message || "Unknown error"));
            }
        } catch (error) {
            console.error("Error creating listing:", error);
            alert("Error creating listing: " + error.message);
        }
    };

    // Handle save as draft
    const handleSaveDraft = async () => {
        // Check if user is logged in - more detailed check
        console.log('Save Draft - Current User:', currentUser);

        if (!currentUser) {
            alert("Please log in to save a draft!");
            return;
        }

        const userId = currentUser.id;
        if (!userId) {
            console.error('User ID not found:', currentUser);
            alert("User ID not found. Please try logging in again.");
            return;
        }

        const hasData = formData.brand || formData.size || formData.itemType ||
            formData.description || formData.condition || formData.price ||
            Object.values(photos).some(p => p !== null);

        if (!hasData) {
            alert("Please fill in at least some information before saving as draft.");
            return;
        }

        try {
            // Upload images if any
            const imagePaths = [];
            for (const [key, photo] of Object.entries(photos)) {
                if (photo && photo.file) {
                    try {
                        const path = await uploadImage(photo.file);
                        imagePaths.push(path);
                    } catch (error) {
                        console.error(`Failed to upload ${key}:`, error);
                    }
                }
            }

            // Check if user ID is available
            if (!currentUser?.id) {
                alert("User information not available. Please log out and log back in.");
                return;
            }

            const draftData = {
                title: formData.brand || "Untitled Draft",
                brand: formData.brand || "",
                size: formData.size?.label || "N/A",
                category: activeCategory,
                itemType: formData.itemType?.name || null,
                condition: formData.condition || "",
                description: formData.description || "",
                price: formData.price ? parseFloat(formData.price) : 0,
                status: "DRAFT",
                resellerId: currentUser.id,
                imagePaths: imagePaths
            };

            const response = await fetch(`${getApiBase()}/api/listings/with-images`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(draftData)
            });

            if (response.ok) {
                alert("Draft saved successfully!");
                // Reset form
                setFormData({ brand: "", size: "", itemType: "", description: "", condition: "", price: "" });
                setPhotos({
                    front: null,
                    back: null,
                    brandSize: null,
                    specialFeature1: null,
                    specialFeature2: null
                });
                setErrors({});
            } else {
                alert("Failed to save draft");
            }
        } catch (error) {
            console.error("Error saving draft:", error);
            alert("Error saving draft: " + error.message);
        }
    };

    // Get photo upload boxes based on category
    const getPhotoBoxes = () => {
        if (activeCategory === "Shoes") {
            return ["front", "side", "back", "brandSize", "specialFeature1"];
        }
        return ["front", "back", "brandSize", "specialFeature1", "specialFeature2"];
    };

    const getPhotoLabel = (key) => {
        const labels = {
            front: "Front",
            side: "Side",
            back: "Back",
            brandSize: "Brand/Size",
            specialFeature1: "Special Feature",
            specialFeature2: "Special Feature"
        };
        return labels[key] || key;
    };

  return (
    <div className="container-fluid">
      <h2 className="mb-4">Create a Listing</h2>

      {/* Category Tabs */}
      <ul className="nav nav-tabs mb-4">
        {["Clothing", "Shoes", "Bags", "Accessories"].map(category => (
          <li key={category} className="nav-item">
            <button
              className={`nav-link ${activeCategory === category ? "active text-danger fw-bold" : ""}`}
              onClick={() => handleCategoryChange(category)}
              style={{
                color: activeCategory === category ? "#dc3545" : "#000",
                border: "none",
                background: "transparent"
              }}
            >
              {category}
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit}>
        <div className="row">
          {/* Left Column - Form Fields */}
          <div className="col-md-7">
            {/* Size Selection - Only for Clothing and Shoes */}
            {(activeCategory === "Clothing" || activeCategory === "Shoes") && (
              <div className="mb-3">
                <label className="form-label">
                  Select {activeCategory === "Shoes" ? "Shoe " : ""}Size Range: <span className="text-danger">*</span>
                </label>
                <div className="d-flex flex-wrap gap-2">
                  {categoryOptions[activeCategory].sizes.map(size => (
                    <button
                      key={size.id}
                      type="button"
                      className={`btn btn-sm ${formData.size?.label === size.label ? 'btn-danger' : 'btn-outline-secondary'}`}
                      onClick={() => setFormData(prev => ({ ...prev, size }))}
                    >
                      {size.label}
                    </button>
                  ))}
                </div>
                {errors.size && <div className="text-danger small mt-1">{errors.size}</div>}
              </div>
            )}

            {/* Item Type Selection */}
            <div className="mb-3">
              <label className="form-label">
                Select {activeCategory === "Clothing" ? "Clothing Type" :
                        activeCategory === "Shoes" ? "Shoe Type" :
                        activeCategory === "Bags" ? "Bag Type" : "Item Category"}: <span className="text-danger">*</span>
              </label>
              {activeCategory === "Clothing" ? (
                <select
                  name="itemType"
                  value={formData.itemType?.name || ""}
                  onChange={(e) => {
                    const selected = categoryOptions[activeCategory].types.find(
                      t => t.name === e.target.value
                    );
                    setFormData(prev => ({ ...prev, itemType: selected }));
                  }}
                  className={`form-select ${errors.itemType ? 'is-invalid' : ''}`}
                >
                  <option value="">Select type</option>
                  {categoryOptions[activeCategory].types.map(type => (
                    <option key={type.id} value={type.name}>{type.name}</option>
                  ))}
                </select>
              ) : (
                <div className="d-flex flex-wrap gap-2">
                  {categoryOptions[activeCategory].types.map(type => (
                    <button
                      key={type.name}
                      type="button"
                      className={`btn btn-sm ${formData.itemType?.name === type.name ? 'btn-danger' : 'btn-outline-secondary'}`}
                      onClick={() => setFormData(prev => ({ ...prev, itemType: type }))}
                    >
                      {type.name}
                    </button>
                  ))}
                </div>
              )}
              {errors.itemType && <div className="text-danger small mt-1">{errors.itemType}</div>}
            </div>

            {/* Brand */}
            <div className="mb-3">
              <label className="form-label">
                Brand: <span className="text-danger">*</span> <span className="small text-muted">Must be Brand Name</span>
              </label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                className={`form-control ${errors.brand ? 'is-invalid' : ''}`}
                placeholder="Enter brand name"
              />
              {errors.brand && <div className="invalid-feedback">{errors.brand}</div>}
            </div>

            {/* Item Description */}
            <div className="mb-3">
              <label className="form-label">
                Item Description: <span className="text-danger">*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                rows="4"
                placeholder="Describe your item (condition, measurements, etc.)"
              ></textarea>
              {errors.description && <div className="invalid-feedback">{errors.description}</div>}
            </div>

            {/* Select Item Condition */}
            <div className="mb-3">
              <label className="form-label">
                Select Item Condition: <span className="text-danger">*</span>
              </label>
              <div>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="condition"
                    id="conditionNWT"
                    value="New with Tags (NWT)"
                    checked={formData.condition === "New with Tags (NWT)"}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="conditionNWT">
                    New with Tags (NWT)
                  </label>
                </div>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="condition"
                    id="conditionNWOT"
                    value="New without Tags (NWOT)"
                    checked={formData.condition === "New without Tags (NWOT)"}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="conditionNWOT">
                    New without Tags (NWOT)
                  </label>
                </div>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="condition"
                    id="conditionEUC"
                    value="Excellent Used Condition (EUC)"
                    checked={formData.condition === "Excellent Used Condition (EUC)"}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="conditionEUC">
                    Excellent Used Condition (EUC)
                  </label>
                </div>
              </div>
              {errors.condition && <div className="text-danger small">{errors.condition}</div>}
            </div>

            {/* Price */}
            <div className="mb-3">
              <label className="form-label">
                Price: <span className="text-danger">*</span>
              </label>
              <div className="input-group" style={{ maxWidth: "200px" }}>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                />
                <span className="input-group-text">USD</span>
                {errors.price && <div className="invalid-feedback">{errors.price}</div>}
              </div>
            </div>

            {/* Pictures */}
            <div className="mb-4">
              <label className="form-label">
                Pictures: <span className="text-danger">*</span>
              </label>
              <div className="d-flex flex-wrap gap-2">
                {getPhotoBoxes().map((key, index) => (
                  <div key={key} className="text-center" style={{ width: "100px" }}>
                    <div
                      className="border rounded bg-light position-relative"
                      style={{
                        width: "100px",
                        height: "100px",
                        cursor: "pointer"
                      }}
                      onClick={() => document.getElementById(`photo-${key}`).click()}
                    >
                      {photos[key] ? (
                        <>
                          <img
                            src={photos[key].preview}
                            alt={getPhotoLabel(key)}
                            className="w-100 h-100"
                            style={{ objectFit: "cover", borderRadius: "4px" }}
                          />
                          <button
                            type="button"
                            className="btn btn-danger btn-sm position-absolute top-0 end-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemovePhoto(key);
                            }}
                            style={{ padding: "2px 6px", fontSize: "10px" }}
                          >
                            X
                          </button>
                        </>
                      ) : (
                        <div className="d-flex align-items-center justify-content-center h-100">
                          <i className="bi bi-plus-lg text-muted"></i>
                        </div>
                      )}
                      <input
                        type="file"
                        id={`photo-${key}`}
                        accept="image/*"
                        onChange={(e) => handlePhotoUpload(key, e)}
                        className="d-none"
                      />
                    </div>
                    <small className="d-block mt-1">{getPhotoLabel(key)}</small>
                  </div>
                ))}
              </div>
              {errors.photos && <div className="text-danger small mt-1">{errors.photos}</div>}
            </div>

            {/* Action Buttons */}
            <div className="d-flex gap-3 justify-content-end mb-4">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleSaveDraft}
                style={{ minWidth: "150px" }}
              >
                SAVE DRAFT
              </button>
              <button
                type="submit"
                className="btn btn-dark"
                style={{ minWidth: "150px" }}
              >
                UPLOAD
              </button>
            </div>
          </div>

          {/* Right Column - Preferred Brands List (Optional) */}
          <div className="col-md-5">
            <div className="card bg-light">
              <div className="card-header">
                <h6 className="mb-0 text-danger">Preferred Brands List</h6>
              </div>
              <div className="card-body">
                <div className="row small">
                  <div className="col-4">
                    <ul className="list-unstyled">
                      <li>Mango</li>
                      <li>Eloquii</li>
                      <li>Tahari</li>
                      <li>DKNY</li>
                      <li>Gap</li>
                      <li>Kiyonna</li>
                      <li>Ralph Lauren</li>
                      <li>Good American</li>
                      <li>Old Navy</li>
                      <li>Calvin Klein</li>
                      <li>Reformation</li>
                      <li>Girlfriend Collective</li>
                      <li>Good American</li>
                      <li>Banana Republic</li>
                      <li>Anthropologie</li>
                      <li>ASOS</li>
                      <li>Jessica London</li>
                      <li>Reformation</li>
                      <li>Liz & Co</li>
                      <li>Zac & Rachel</li>
                      <li>Theory</li>
                      <li>Karen Millen</li>
                      <li>Veronica Beard</li>
                    </ul>
                  </div>
                  <div className="col-4">
                    <ul className="list-unstyled">
                      <li>Rachel Zoe</li>
                      <li>Michael Kors</li>
                      <li>Jones New York</li>
                      <li>Ann Klein</li>
                      <li>Miaou</li>
                      <li>Fashion to Figure</li>
                      <li>Max Studio</li>
                      <li>Arie</li>
                      <li>Simply Vera</li>
                      <li>NY Collection</li>
                      <li>Sonoma</li>
                      <li>Nicole Miller</li>
                      <li>London Times</li>
                      <li>West Port</li>
                      <li>Kate Hill</li>
                      <li>TALBOTS</li>
                      <li>Liz Claiborne</li>
                      <li>PrettyLittleThing</li>
                      <li>Adreinne Vittadini</li>
                      <li>Dia & Co</li>
                      <li>Marine Rinaldi</li>
                      <li>Whay</li>
                      <li>Vince</li>
                    </ul>
                  </div>
                  <div className="col-4">
                    <ul className="list-unstyled">
                      <li>Christian Siriano</li>
                      <li>Salms</li>
                      <li>Lane Bryant</li>
                      <li>Torrid</li>
                      <li>Gianni</li>
                      <li>Rebodiis</li>
                      <li>Jones & Co</li>
                      <li>Cynthia Rowley</li>
                      <li>Evan-Picone</li>
                      <li>Madewell</li>
                      <li>J. Crew</li>
                      <li>Loft</li>
                      <li>Nordstrom</li>
                      <li>St Johns Bay</li>
                      <li>Gloria Vanderbilt</li>
                      <li>Eloquii</li>
                      <li>Versace</li>
                      <li>Anthropologie</li>
                      <li>Chaps</li>
                      <li>Universal Standard</li>
                      <li>La Ligne</li>
                      <li>Tanya Taylor</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CreateListingPage;
