/**
 * ListingsPage.jsx – Rec 4 + 5
 * Upgraded listing cards (heart, badges, quick view, size chips)
 * Left sidebar filter panel with size chips, price range, condition radio
 * Active filter pills bar, expanded sort options
 */
import { useState, useEffect, useCallback } from "react";
import "../Listingpage.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getListingImageUrl, DEFAULT_IMAGE } from "../utils/imageUtils";
import { getApiBase } from "../config/api";

const CONDITION_OPTIONS = ["New With Tags", "Like New", "Good", "Fair"];
const SIZE_CHIPS = ["1X", "2X", "3X", "4X", "5X", "6X"];

export default function ListingsPage({ searchQuery: propSearchQuery }) {
    const [searchParams] = useSearchParams();
    const urlSearch = searchParams.get("search") || "";
    const urlCategory = searchParams.get("category") || "";
    const searchQuery = propSearchQuery || urlSearch;

    const [lookups, setLookups] = useState({
        clothingSizes: [], shoeSizes: [], clothingCategories: [],
        footwearStyles: [], bagStyles: [], accessoryTypes: [],
    });

    const [selectedFilters, setSelectedFilters] = useState({
        clothingSize: null, shoeSize: null, clothingCategory: null,
        footwearStyle: null, bagStyle: null, accessoryType: null, condition: null,
    });

    const [priceMin, setPriceMin] = useState("");
    const [priceMax, setPriceMax] = useState("");
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [sortBy, setSortBy] = useState("newest");
    const [wishlisted, setWishlisted] = useState({});
    const [quickViewId, setQuickViewId] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false); // mobile filter drawer

    const apiBase = getApiBase();
    const navigate = useNavigate();

    // Fetch lookups
    useEffect(() => {
        fetch(`${apiBase}/api/lookups/all`)
            .then(r => r.ok ? r.json() : {})
            .then(d => setLookups(d))
            .catch(() => {});
    }, [apiBase]);

    // Fetch listings
    useEffect(() => {
        setLoading(true);
        setError("");
        const params = new URLSearchParams();
        if (selectedFilters.clothingSize?.id && selectedFilters.clothingSize.id !== "ALL")
            params.append("clothingSize", selectedFilters.clothingSize.id);
        if (selectedFilters.clothingCategory?.id === "ALL") params.append("categoryGroup", "CLOTHING");
        else if (selectedFilters.clothingCategory?.id) params.append("clothingCategory", selectedFilters.clothingCategory.id);
        if (selectedFilters.shoeSize?.id && selectedFilters.shoeSize.id !== "ALL") params.append("shoeSize", selectedFilters.shoeSize.id);
        if (selectedFilters.footwearStyle?.id === "ALL") params.append("categoryGroup", "FOOTWEAR");
        else if (selectedFilters.footwearStyle?.id) params.append("footwearStyle", selectedFilters.footwearStyle.id);
        if (selectedFilters.bagStyle?.id === "ALL") params.append("categoryGroup", "BAGS");
        else if (selectedFilters.bagStyle?.id) params.append("bagStyle", selectedFilters.bagStyle.id);
        if (selectedFilters.accessoryType?.id === "ALL") params.append("categoryGroup", "ACCESSORIES");
        else if (selectedFilters.accessoryType?.id) params.append("accessoryType", selectedFilters.accessoryType.id);
        if (selectedFilters.condition?.id && selectedFilters.condition.id !== "ALL") params.append("condition", selectedFilters.condition.id);
        if (searchQuery?.trim()) params.append("search", searchQuery.trim());

        fetch(`${apiBase}/api/listings?${params}`)
            .then(r => r.ok ? r.json() : [])
            .then(d => setListings(Array.isArray(d) ? d : []))
            .catch(e => setError("Error fetching listings: " + e.message))
            .finally(() => setLoading(false));
    }, [selectedFilters, searchQuery, apiBase]);

    // Apply URL category on mount
    useEffect(() => {
        if (urlCategory) {
            setSelectedFilters(prev => ({
                ...prev,
                clothingCategory: { id: urlCategory, displayName: urlCategory }
            }));
        }
    }, [urlCategory]);

    const handleFilterSelect = (key, item) => {
        setSelectedFilters(prev => ({
            ...prev,
            [key]: item ? { id: item.id ?? item, displayName: item.displayName || item.name || item } : null,
        }));
    };

    const clearAllFilters = () => {
        setSelectedFilters({ clothingSize: null, shoeSize: null, clothingCategory: null, footwearStyle: null, bagStyle: null, accessoryType: null, condition: null });
        setPriceMin(""); setPriceMax("");
    };

    const toggleWishlist = (e, id) => {
        e.stopPropagation();
        setWishlisted(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const getListingImage = (listing) => {
        try {
            if (!listing.images?.length) return DEFAULT_IMAGE;
            const first = listing.images[0];
            return first?.path ? getListingImageUrl(first.path) : DEFAULT_IMAGE;
        } catch { return DEFAULT_IMAGE; }
    };

    // Filter + sort
    const filteredListings = listings.filter(listing => {
        if (priceMin !== "" && listing.price < parseFloat(priceMin)) return false;
        if (priceMax !== "" && listing.price > parseFloat(priceMax)) return false;
        if (searchQuery?.trim()) {
            const q = searchQuery.toLowerCase();
            const match = [listing.title, listing.description, listing.brand, listing.condition,
                listing.clothingCategory?.name, listing.footwearStyle?.name, listing.bagStyle?.name,
                listing.accessoryType?.name, listing.reseller?.username]
                .some(v => v?.toLowerCase().includes(q));
            if (!match) return false;
        }
        return true;
    });

    const sortedListings = [...filteredListings].sort((a, b) => {
        if (sortBy === "priceAsc") return a.price - b.price;
        if (sortBy === "priceDesc") return b.price - a.price;
        if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
        return 0;
    });

    const activeFilterCount = Object.values(selectedFilters).filter(Boolean).length
        + (priceMin ? 1 : 0) + (priceMax ? 1 : 0);

    const quickViewListing = quickViewId ? listings.find(l => l.id === quickViewId) : null;

    return (
        <div className="listings-page-layout">

            {/* ── FILTER SIDEBAR ── */}
            <aside className={`filter-sidebar${sidebarOpen ? " open" : ""}`}>
                <div className="filter-sidebar-header">
                    <span className="filter-sidebar-title">
                        <i className="bi bi-sliders me-2"></i>Filter By
                    </span>
                    {activeFilterCount > 0 && (
                        <button className="filter-clear-all" onClick={clearAllFilters}>
                            Clear All ({activeFilterCount})
                        </button>
                    )}
                    <button className="filter-sidebar-close d-md-none" onClick={() => setSidebarOpen(false)}>
                        <i className="bi bi-x-lg"></i>
                    </button>
                </div>

                {/* Size chips */}
                <div className="filter-group">
                    <div className="filter-group-label">📏 Size</div>
                    <div className="filter-size-chips">
                        {SIZE_CHIPS.map(sz => {
                            const match = lookups.clothingSizes?.find(s => s.name === sz || s.displayName === sz);
                            const isActive = selectedFilters.clothingSize?.displayName === sz || selectedFilters.clothingSize?.id === sz;
                            return (
                                <button
                                    key={sz}
                                    className={`filter-size-chip${isActive ? " active" : ""}`}
                                    onClick={() => handleFilterSelect("clothingSize", isActive ? null : (match || { id: sz, displayName: sz }))}
                                >
                                    {sz}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Price range */}
                <div className="filter-group">
                    <div className="filter-group-label">💰 Price Range</div>
                    <div className="filter-price-row">
                        <input
                            type="number" className="filter-price-input" placeholder="Min $"
                            value={priceMin} onChange={e => setPriceMin(e.target.value)} min="0"
                        />
                        <span className="filter-price-sep">–</span>
                        <input
                            type="number" className="filter-price-input" placeholder="Max $"
                            value={priceMax} onChange={e => setPriceMax(e.target.value)} min="0"
                        />
                    </div>
                    <div className="filter-price-presets">
                        {[["Under $25", "", "25"], ["$25–$50", "25", "50"], ["$50–$100", "50", "100"], ["$100+", "100", ""]].map(([label, mn, mx]) => (
                            <button key={label} className={`filter-preset-chip${priceMin === mn && priceMax === mx ? " active" : ""}`}
                                onClick={() => { setPriceMin(mn); setPriceMax(mx); }}>
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Category */}
                <div className="filter-group">
                    <div className="filter-group-label">🏷️ Category</div>
                    {[
                        { label: "All Clothing", key: "clothingCategory", id: "ALL" },
                        ...(lookups.clothingCategories || []).map(c => ({ label: c.displayName || c.name, key: "clothingCategory", id: c.id })),
                        { label: "All Footwear", key: "footwearStyle", id: "ALL" },
                        ...(lookups.footwearStyles || []).map(c => ({ label: c.displayName || c.name, key: "footwearStyle", id: c.id })),
                        { label: "All Bags", key: "bagStyle", id: "ALL" },
                        { label: "All Accessories", key: "accessoryType", id: "ALL" },
                    ].map(opt => {
                        const isActive = selectedFilters[opt.key]?.id === opt.id || selectedFilters[opt.key]?.displayName === opt.label;
                        return (
                            <label key={`${opt.key}-${opt.id}-${opt.label}`} className="filter-radio-label">
                                <input type="radio" name="category" checked={isActive} onChange={() => handleFilterSelect(opt.key, isActive ? null : { id: opt.id, displayName: opt.label })} />
                                {opt.label}
                            </label>
                        );
                    })}
                </div>

                {/* Condition */}
                <div className="filter-group">
                    <div className="filter-group-label">✨ Condition</div>
                    {CONDITION_OPTIONS.map(cond => {
                        const isActive = selectedFilters.condition?.id === cond;
                        return (
                            <label key={cond} className="filter-radio-label">
                                <input type="radio" name="condition" checked={isActive}
                                    onChange={() => handleFilterSelect("condition", isActive ? null : { id: cond, displayName: cond })} />
                                {cond}
                            </label>
                        );
                    })}
                </div>
            </aside>

            {/* Sidebar overlay (mobile) */}
            {sidebarOpen && <div className="filter-sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

            {/* ── MAIN CONTENT ── */}
            <div className="listings-main">

                {/* Toolbar */}
                <div className="listings-toolbar">
                    <div className="listings-toolbar-left">
                        <button className="btn btn-outline-secondary btn-sm filter-toggle-btn d-md-none" onClick={() => setSidebarOpen(true)}>
                            <i className="bi bi-sliders me-1"></i>Filters
                            {activeFilterCount > 0 && <span className="filter-count-badge">{activeFilterCount}</span>}
                        </button>
                        <h1 className="listings-title">
                            {searchQuery ? `"${searchQuery}"` : urlCategory || "Browse Listings"}
                        </h1>
                        <span className="listings-count">{sortedListings.length} items</span>
                    </div>

                    <div className="listings-toolbar-right">
                        {/* Active filter pills */}
                        <div className="active-filter-pills">
                            {Object.entries(selectedFilters).map(([key, f]) => f ? (
                                <span key={key} className="active-filter-pill">
                                    {f.displayName}
                                    <button onClick={() => handleFilterSelect(key, null)} aria-label="Remove filter">×</button>
                                </span>
                            ) : null)}
                            {priceMin && <span className="active-filter-pill">Min ${priceMin}<button onClick={() => setPriceMin("")}>×</button></span>}
                            {priceMax && <span className="active-filter-pill">Max ${priceMax}<button onClick={() => setPriceMax("")}>×</button></span>}
                            {activeFilterCount > 1 && (
                                <button className="active-filter-clear-all" onClick={clearAllFilters}>Clear All</button>
                            )}
                        </div>

                        {/* Sort */}
                        <div className="dropdown sort-dropdown">
                            <button className="btn btn-outline-secondary btn-sm dropdown-toggle" type="button" data-bs-toggle="dropdown">
                                <i className="bi bi-sort-down me-1"></i>
                                {sortBy === "priceAsc" ? "Price ↑" : sortBy === "priceDesc" ? "Price ↓" : sortBy === "newest" ? "Newest" : "Sort"}
                            </button>
                            <ul className="dropdown-menu dropdown-menu-end shadow-sm">
                                {[["newest", "Newest First"], ["priceAsc", "Price: Low to High"], ["priceDesc", "Price: High to Low"]].map(([val, label]) => (
                                    <li key={val}>
                                        <a href="#" className={`dropdown-item d-flex justify-content-between${sortBy === val ? " active" : ""}`}
                                            onClick={e => { e.preventDefault(); setSortBy(val); }}>
                                            {label}{sortBy === val && <i className="bi bi-check-lg ms-2"></i>}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Listings grid */}
                {loading ? (
                    <div className="listings-grid">
                        {[1,2,3,4,5,6,7,8].map(n => (
                            <div key={n} className="listing-card-skeleton">
                                <div className="skeleton-img" />
                                <div className="skeleton-body">
                                    <div className="skeleton-line w-60" />
                                    <div className="skeleton-line w-80" />
                                    <div className="skeleton-line w-40" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="listings-error"><i className="bi bi-exclamation-circle me-2"></i>{error}</div>
                ) : sortedListings.length === 0 ? (
                    <div className="listings-empty">
                        <div style={{ fontSize: "3rem" }}>🔍</div>
                        <h4>No listings found</h4>
                        <p>Try adjusting your filters or search terms.</p>
                        <button className="btn btn-primary" onClick={clearAllFilters}>Clear Filters</button>
                    </div>
                ) : (
                    <div className="listings-grid">
                        {sortedListings.map(listing => (
                            <div
                                key={listing.id}
                                className="listing-card"
                                onClick={() => navigate(`/listing/${listing.id}`)}
                            >
                                {/* Image area */}
                                <div className="listing-card-img-wrap">
                                    <img
                                        src={getListingImage(listing)}
                                        alt={listing.title}
                                        className="listing-card-img"
                                        onError={e => {
                                            if (e.currentTarget.src !== window.location.origin + DEFAULT_IMAGE) {
                                                e.currentTarget.src = DEFAULT_IMAGE;
                                            }
                                        }}
                                        loading="lazy"
                                        decoding="async"
                                    />

                                    {/* Badge */}
                                    <span className="listing-card-badge">New</span>

                                    {/* Wishlist heart */}
                                    <button
                                        className={`listing-card-wish${wishlisted[listing.id] ? " active" : ""}`}
                                        onClick={e => toggleWishlist(e, listing.id)}
                                        aria-label="Save to wishlist"
                                    >
                                        <i className={`bi bi-heart${wishlisted[listing.id] ? "-fill" : ""}`}></i>
                                    </button>

                                    {/* Quick View overlay */}
                                    <div className="listing-card-overlay">
                                        <button
                                            className="listing-card-quickview"
                                            onClick={e => { e.stopPropagation(); setQuickViewId(listing.id); }}
                                        >
                                            <i className="bi bi-eye me-1"></i>Quick View
                                        </button>
                                    </div>
                                </div>

                                {/* Card body */}
                                <div className="listing-card-body">
                                    {listing.brand && (
                                        <div className="listing-card-brand">{listing.brand}</div>
                                    )}
                                    <div className="listing-card-title" title={listing.title}>
                                        {listing.title}
                                    </div>

                                    {/* Size + Condition chips */}
                                    <div className="listing-card-chips">
                                        {listing.clothingSize?.name && (
                                            <span className="listing-chip listing-chip-size">
                                                Size {listing.clothingSize.name}
                                            </span>
                                        )}
                                        {listing.condition && (
                                            <span className={`listing-chip listing-chip-cond listing-chip-cond--${listing.condition.replace(/\s+/g, "-").toLowerCase()}`}>
                                                {listing.condition}
                                            </span>
                                        )}
                                    </div>

                                    {/* Price row */}
                                    <div className="listing-card-price-row">
                                        <span className="listing-card-price">${listing.price?.toFixed(2)}</span>
                                        {listing.originalPrice && listing.originalPrice > listing.price && (
                                            <>
                                                <span className="listing-card-original">${listing.originalPrice.toFixed(2)}</span>
                                                <span className="listing-card-discount">
                                                    {Math.round((1 - listing.price / listing.originalPrice) * 100)}% off
                                                </span>
                                            </>
                                        )}
                                    </div>

                                    <button
                                        className="listing-card-add-btn"
                                        onClick={e => { e.stopPropagation(); }}
                                    >
                                        <i className="bi bi-bag-plus me-1"></i>Add to Bag
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* ── QUICK VIEW MODAL ── */}
            {quickViewListing && (
                <div className="quick-view-backdrop" onClick={() => setQuickViewId(null)}>
                    <div className="quick-view-modal" onClick={e => e.stopPropagation()}>
                        <button className="quick-view-close" onClick={() => setQuickViewId(null)}>
                            <i className="bi bi-x-lg"></i>
                        </button>
                        <div className="quick-view-inner">
                            <div className="quick-view-img-wrap">
                                <img
                                    src={getListingImage(quickViewListing)}
                                    alt={quickViewListing.title}
                                    onError={e => (e.currentTarget.src = DEFAULT_IMAGE)}
                                />
                            </div>
                            <div className="quick-view-info">
                                {quickViewListing.brand && <div className="quick-view-brand">{quickViewListing.brand}</div>}
                                <h3 className="quick-view-title">{quickViewListing.title}</h3>
                                <div className="quick-view-price">${quickViewListing.price?.toFixed(2)}</div>
                                <div className="quick-view-chips">
                                    {quickViewListing.clothingSize?.name && <span className="listing-chip listing-chip-size">Size {quickViewListing.clothingSize.name}</span>}
                                    {quickViewListing.condition && <span className="listing-chip listing-chip-cond">{quickViewListing.condition}</span>}
                                </div>
                                {quickViewListing.description && <p className="quick-view-desc">{quickViewListing.description}</p>}
                                <div className="quick-view-actions">
                                    <button className="btn btn-primary flex-grow-1">
                                        <i className="bi bi-bag-plus me-1"></i>Add to Bag
                                    </button>
                                    <button
                                        className={`btn btn-outline-secondary${wishlisted[quickViewListing.id] ? " text-danger" : ""}`}
                                        onClick={e => toggleWishlist(e, quickViewListing.id)}
                                    >
                                        <i className={`bi bi-heart${wishlisted[quickViewListing.id] ? "-fill" : ""}`}></i>
                                    </button>
                                </div>
                                <button className="btn btn-link w-100 mt-2" onClick={() => { setQuickViewId(null); navigate(`/listing/${quickViewListing.id}`); }}>
                                    View Full Details →
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
