import { useState, useEffect } from "react";
import "../Listingpage.css";
import { useNavigate } from "react-router-dom";
import { getListingImageUrl, DEFAULT_IMAGE } from "../utils/imageUtils";
import { getApiBase } from "../config/api";

export default function ListingsPage({ searchQuery }) {
    const [lookups, setLookups] = useState({
        clothingSizes: [],
        shoeSizes: [],
        clothingCategories: [],
        footwearStyles: [],
        bagStyles: [],
        accessoryTypes: [],
        condition: [],
        reseller: null
    });

    // Always store { id, displayName } or null
    const [selectedFilters, setSelectedFilters] = useState({
        clothingSize: null,
        shoeSize: null,
        clothingCategory: null,
        footwearStyle: null,
        bagStyle: null,
        accessoryType: null,
        condition: null
    });


    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [sortBy, setSortBy] = useState("");

    const apiBase = getApiBase();

    // Fetch lookup data for filters
    useEffect(() => {
        fetch(`${apiBase}/api/lookups/all`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch lookup data");
                return res.json();
            })
            .then((data) => setLookups(data))
            .catch((err) => setError("Error fetching lookups: " + err.message));
    }, [apiBase]);


    // Fetch listings when filters or search change
    useEffect(() => {
        setLoading(true);
        setError("");

        const url = new URL(`${apiBase}/api/listings`);
        const params = new URLSearchParams();


        if (selectedFilters.clothingSize && selectedFilters.clothingSize.id !== "ALL") {
            params.append("clothingSize", selectedFilters.clothingSize.id);
        }

        if (selectedFilters.clothingCategory) {
            if (selectedFilters.clothingCategory.id === "ALL") {
                params.append("categoryGroup", "CLOTHING");
            } else {
                params.append("clothingCategory", selectedFilters.clothingCategory.id);
            }
        }

        if (selectedFilters.shoeSize && selectedFilters.shoeSize.id !== "ALL") {
            params.append("shoeSize", selectedFilters.shoeSize.id);
        }

        if (selectedFilters.footwearStyle) {
            if (selectedFilters.footwearStyle.id === "ALL") {
                params.append("categoryGroup", "FOOTWEAR");
            } else {
                params.append("footwearStyle", selectedFilters.footwearStyle.id);
            }
        }

        if (selectedFilters.bagStyle) {
            if (selectedFilters.bagStyle.id === "ALL") {
                params.append("categoryGroup", "BAGS");
            } else {
                params.append("bagStyle", selectedFilters.bagStyle.id);
            }
        }

        if (selectedFilters.accessoryType) {
            if (selectedFilters.accessoryType.id === "ALL") {
                params.append("categoryGroup", "ACCESSORIES");
            } else {
                params.append("accessoryType", selectedFilters.accessoryType.id);
            }
        }

        if (selectedFilters.condition && selectedFilters.condition.id !== "ALL") {
            params.append("condition", selectedFilters.condition.id);
        }



        if (searchQuery && searchQuery.trim() !== "") {
            params.append("search", searchQuery.trim());
        }

        fetch(`${url}?${params.toString()}`)
            .then(res => {
                if (!res.ok) throw new Error(`Failed to fetch listings (HTTP ${res.status})`);
                return res.json();
            })
            .then(setListings)
            .catch(err => setError("Error fetching listings: " + err.message))
            .finally(() => setLoading(false));
    }, [selectedFilters, searchQuery, apiBase]);


    // Handle filter selection
    const handleFilterSelect = (filterKey, item) => {
        setSelectedFilters((prev) => ({
            ...prev,
            [filterKey]: item ? { id: item.id, displayName: item.displayName || item.name } : null,
        }));
    };

    // Helper: Dropdown button label
    const getButtonText = (filterKey, defaultText) => {
        return selectedFilters[filterKey]?.displayName || defaultText;
    };

    // Render reusable dropdown filter
    const renderDropdown = (filterKey, label, defaultText, items, idField, showShopAll = true) => (
        <div className="col-md-2 dropdown" key={filterKey}>
            {label && <label className="form-label d-block">{label}</label>}
            <button
                className="btn btn-outline-secondary dropdown-toggle w-100 text-truncate"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                title={getButtonText(filterKey, defaultText)}
            >
                {getButtonText(filterKey, defaultText)}
            </button>

            <ul className="dropdown-menu" aria-labelledby={`${filterKey}-dropdown`}>
                {/* Shop All (only if enabled) */}
                {showShopAll && (
                    <>
                        <li>
                            <a
                                className={`dropdown-item ${selectedFilters[filterKey]?.id === "ALL" ? "active" : ""
                                    }`}
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleFilterSelect(filterKey, {
                                        id: "ALL",
                                        displayName: "Shop All",
                                    });
                                }}
                            >
                                Shop All
                            </a>
                        </li>
                        <li><hr className="dropdown-divider" /></li>
                    </>
                )}


                {/* Clear option */}
                <li>
                    <a
                        className={`dropdown-item ${!selectedFilters[filterKey] ? "active" : ""}`}
                        href="#"
                        onClick={e => {
                            e.preventDefault();
                            handleFilterSelect(filterKey, null);
                        }}
                    >
                        Clear
                    </a>
                </li>
                <li><hr className="dropdown-divider" /></li>

                {/* Items */}
                {(items || []).map(item => {
                    // Always prefer displayName if present, else fall back to name
                    const label = item.displayName || item.name;
                    return (
                        <li key={item[idField]}>
                            <a
                                className={`dropdown-item ${selectedFilters[filterKey]?.id === item[idField] ? "active" : ""}`}
                                href="#"
                                onClick={e => {
                                    e.preventDefault();
                                    handleFilterSelect(filterKey, item);
                                }}
                            >
                                {label}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </div>
    );

    const handleAddToCart = (item) => {
        console.log("Add to cart:", item);
        // Future enhancement: Add to cart API
    };

    const navigate = useNavigate();

    const handleCardClick = (id) => {
        navigate(`/listing/${id}`);
    };

    // Handle images (backend serves at /api/files/images/listings/{filename})
    const getListingImage = (listing) => {
        try {
            if (!listing.images || listing.images.length === 0) {
                return DEFAULT_IMAGE;
            }
            const firstImage = listing.images[0];
            if (!firstImage || !firstImage.path) {
                return DEFAULT_IMAGE;
            }
            return getListingImageUrl(firstImage.path);
        } catch (err) {
            console.error("Error getting listing image:", err, listing);
            return DEFAULT_IMAGE;
        }
    };

    const filterFieldMap = {
        clothingCategory: "clothingCategory",
        footwearStyle: "footwearStyle",
        bagStyle: "bagStyle",
        accessoryType: "accessoryType",
        clothingSize: "clothingSize",
        shoeSize: "shoeSize",
        condition: "condition"
    };


    // Filter listings based on searchQuery
    const filteredListings = listings.filter(listing => {
        if (searchQuery && searchQuery.trim() !== "") {
            const query = searchQuery.toLowerCase();

            const matchesSearch =
                (listing.title?.toLowerCase().includes(query) ?? false) ||
                (listing.description?.toLowerCase().includes(query) ?? false) ||
                (listing.brand?.toLowerCase().includes(query) ?? false) ||
                (listing.reseller?.username?.toLowerCase().includes(query) ?? false) ||
                (listing.condition?.toLowerCase().includes(query) ?? false) ||
                (listing.category?.toLowerCase().includes(query) ?? false) ||
                (listing.clothingCategory?.name?.toLowerCase().includes(query) ?? false) ||
                (listing.footwearStyle?.name?.toLowerCase().includes(query) ?? false) ||
                (listing.bagStyle?.name?.toLowerCase().includes(query) ?? false) ||
                (listing.accessoryType?.name?.toLowerCase().includes(query) ?? false);

            if (!matchesSearch) return false;
        }

        // Selected filters
        for (const [filterKey, selected] of Object.entries(selectedFilters)) {
            if (!selected || selected.id === "ALL") continue;

            const field = filterFieldMap[filterKey];
            const listingValue = listing[field];

            if (!listingValue) continue;

            // Special case: condition is a plain string
            if (filterKey === "condition") {
                if (listingValue !== selected.id) return false;
                continue;
            }

            if (filterKey === "clothingSize" && selected.id) {
                if (!listing.clothingSize || Number(listing.clothingSize.id) !== Number(selected.id)) return false;
            }


            if (filterKey === "shoeSize" && selected.id) {
                if (!listing.shoeSize || Number(listing.shoeSize.id) !== Number(selected.id)) return false;
            }



            if (!listingValue || listingValue.id !== selected.id) return false;

            // Normal lookup-based logic
            const hasMatch = Array.isArray(listingValue)
                ? listingValue.some(val => val.id === selected.id || val === selected.id)
                : (listingValue?.id === selected.id || listingValue === selected.id || listingValue === selected.displayName);

            if (!hasMatch) return false;
        }

        return true;
    });


    // Sort listings
    const sortedListings = [...filteredListings].sort((a, b) => {
        switch (sortBy) {
            case "priceAsc":
                return a.price - b.price;
            case "priceDesc":
                return b.price - a.price;
            case "newest":
                return new Date(b.createdAt) - new Date(a.createdAt);
            default:
                return 0;
        }
    });

    return (
        <div className="listings-page container mt-0">
            {/* Header and sort */}
            <div className="toolbar">
                <h1 className="page-title mb-0">
                    {searchQuery ? `Search: "${searchQuery}"` : "Browse Listings"}
                </h1>

                <div className="d-flex align-items-center flex-wrap gap-2">
                    {/* Active Filters */}
                    {Object.entries(selectedFilters).map(([key, filter]) => {
                        if (!filter) return null;
                        return (
                            <span key={key} className="filter-pill">
                                {filter.displayName}
                                <button
                                    type="button"
                                    className="btn-close btn-close-sm"
                                    aria-label="Remove"
                                    onClick={() => handleFilterSelect(key, null)}
                               ></button>
                            </span>
                        );
                    })}

                    {/* Sort Dropdown */}
                    <div className="dropdown sort-dropdown">
                        <button
                            className="btn btn-outline-secondary dropdown-toggle text-truncate"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            title={
                                sortBy === "priceAsc"
                                    ? "Price: Low to High"
                                    : sortBy === "priceDesc"
                                        ? "Price: High to Low"
                                        : sortBy === "newest"
                                            ? "Newest"
                                            : "Sort by"
                            }
                            style={{ minWidth: "170px" }}
                        >
                            {sortBy === "priceAsc"
                                ? "Price: Low to High"
                                : sortBy === "priceDesc"
                                    ? "Price: High to Low"
                                    : sortBy === "newest"
                                        ? "Newest"
                                        : "Sort by"}
                        </button>

                        <ul className="dropdown-menu shadow-sm">
                            <li>
                                <a
                                    href="#"
                                    className={`dropdown-item d-flex justify-content-between align-items-center ${sortBy === "priceAsc" ? "active text-primary fw-semibold" : ""
                                        }`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setSortBy("priceAsc");
                                    }}
                                >
                                    Price: Low to High
                                    {sortBy === "priceAsc" && <i className="bi bi-check-lg ms-2"></i>}
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className={`dropdown-item d-flex justify-content-between align-items-center ${sortBy === "priceDesc" ? "active text-primary fw-semibold" : ""
                                        }`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setSortBy("priceDesc");
                                    }}
                                >
                                    Price: High to Low
                                    {sortBy === "priceDesc" && <i className="bi bi-check-lg ms-2"></i>}
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className={`dropdown-item d-flex justify-content-between align-items-center ${sortBy === "newest" ? "active text-primary fw-semibold" : ""
                                        }`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setSortBy("newest");
                                    }}
                                >
                                    Newest
                                    {sortBy === "newest" && <i className="bi bi-check-lg ms-2"></i>}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>


            {/* Filter Dropdowns */}
            <div className="filter-row">
                {renderDropdown("clothingSize", "", "Clothing Size", lookups.clothingSizes, "id", false)}
                {renderDropdown("shoeSize", "", "Shoe Size", lookups.shoeSizes, "id", false)}
                {renderDropdown("clothingCategory", "", "Clothing Category", lookups.clothingCategories, "id", true)}
                {renderDropdown("footwearStyle", "", "Footwear Style", lookups.footwearStyles, "id", true)}
                {renderDropdown("bagStyle", "", "Bag Style", lookups.bagStyles, "id", true)}
                {renderDropdown("accessoryType", "", "Accessories", lookups.accessoryTypes, "id", true)}
            </div>

            {/* Listings Display */}
            {loading ? (
                <p className="loading-msg">Loading listings...</p>
            ) : error ? (
                <div className="error-msg">{error}</div>
            ) : filteredListings.length === 0 ? (
                <p className="loading-msg">No listings found.</p>
            ) : (
                <div className="listings-grid">
                    {sortedListings.map(listing => (
                        <div
                            key={listing.id}
                            className="card listing-card"
                            onClick={() => handleCardClick(listing.id)}
                            style={{ cursor: "pointer" }}
                        >
                            <img
                                src={getListingImage(listing)}
                                onError={(e) => (e.currentTarget.src = DEFAULT_IMAGE)}
                                className="card-img-top"
                                alt={listing.title}
                            />
                            <div className="card-body d-flex flex-column">
                                <h6 className="card-title" title={listing.title}>
                                    {listing.title}
                                </h6>
                                <ul className="list-unstyled mb-2 flex-grow-1">
                                    {listing.brand && <li>{listing.brand}</li>}
                                    {listing.condition && <li>{listing.condition}</li>}
                                    {listing.reseller?.username && <li className="text-muted small">By {listing.reseller.username}</li>}
                                </ul>
                                <div className="card-price">${listing.price?.toFixed(2)}</div>
                                <button
                                    className="btn btn-primary btn-sm w-100 mt-2"
                                    onClick={(e) => { e.stopPropagation(); handleAddToCart(listing); }}
                                >
                                    Add to Bag
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}