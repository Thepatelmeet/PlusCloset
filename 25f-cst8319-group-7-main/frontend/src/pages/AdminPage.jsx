/* 
 * Filename: AdminPage.jsx
 * Purpose: Admin dashboard for marketplace operators to monitor sales, manage
 *          listings, and track platform performance.
 * 
 * Author: Wenjuan
 */

import { useState, useEffect } from 'react';
import axios from 'axios';
import { getApiBase } from '../config/api';
import { toast } from 'react-toastify';
import '../AdminPage.css';

export default function AdminPage() {
    const [listings, setListings] = useState([]);
    const [stats, setStats] = useState({});
    const [overview, setOverview] = useState({});
    const [salesToday, setSalesToday] = useState({});
    const [visitorsToday, setVisitorsToday] = useState({});
    const [resellerStats, setResellerStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [totalItems, setTotalItems] = useState(0);
    const [sortBy, setSortBy] = useState('id');
    const [sortDir, setSortDir] = useState('desc');
    const [selectedListings, setSelectedListings] = useState([]);
    const [bulkAction, setBulkAction] = useState('');
    const [statusFilter, setStatusFilter] = useState(null);
    const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'listings', 'sales', 'visitors'
    const [showReasonModal, setShowReasonModal] = useState(false);
    const [reasonText, setReasonText] = useState('');
    const [pendingAction, setPendingAction] = useState(null); // {type: 'delete'|'deactivate', listingId: number}

    useEffect(() => {
        fetchDashboardData();
        fetchStats();
        fetchListings();
    }, [currentPage, sortBy, sortDir, searchTerm, statusFilter]);

    const fetchDashboardData = async () => {
        try {
            const [overviewRes, salesRes, visitorsRes, resellersRes] = await Promise.all([
                axios.get(`${getApiBase()}/api/admin/dashboard/overview`, { withCredentials: true }),
                axios.get(`${getApiBase()}/api/admin/dashboard/sales-today`, { withCredentials: true }),
                axios.get(`${getApiBase()}/api/admin/dashboard/visitors-today`, { withCredentials: true }),
                axios.get(`${getApiBase()}/api/admin/dashboard/reseller-stats`, { withCredentials: true })
            ]);

            setOverview(overviewRes.data);
            setSalesToday(salesRes.data);
            setVisitorsToday(visitorsRes.data);
            setResellerStats(resellersRes.data);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            toast.error('Failed to load dashboard data');
        }
    };

    const fetchStats = async () => {
        try {
            const response = await axios.get(`${getApiBase()}/api/admin/stats`, {
                withCredentials: true
            });
            setStats(response.data);
        } catch (error) {
            console.error('Error fetching stats:', error);
            toast.error('Failed to load statistics');
        }
    };

    const fetchListings = async () => {
        setLoading(true);
        try {
            const params = {
                page: currentPage,
                size: 10,
                sortBy,
                sortDir
            };

            // Only add search if it has a value
            if (searchTerm && searchTerm.trim()) {
                params.search = searchTerm;
            }

            // Only add status filter if it's not null
            if (statusFilter !== null && statusFilter !== undefined) {
                params.status = statusFilter;
            }

            console.log('Fetching with params:', params); // Debug log

            const response = await axios.get(`${getApiBase()}/api/admin/listings`, {
                params,
                withCredentials: true
            });

            console.log('Fetched listings response:', response.data); // Debug log

            setListings(response.data.listings || []);
            setTotalPages(response.data.totalPages || 0);
            setTotalItems(response.data.totalItems || 0);
        } catch (error) {
            console.error('Error fetching listings:', error);
            console.error('Error response:', error.response);
            console.error('Error status:', error.response?.status);
            console.error('Error data:', error.response?.data);
            console.error('Request URL:', error.config?.url);
            console.error('Request params:', error.config?.params);

            const errorMsg = error.response?.status === 401
                ? 'Not authenticated. Please log in again.'
                : error.response?.status === 403
                    ? 'Access denied. Admin privileges required.'
                    : 'Failed to load listings: ' + (error.response?.data?.message || error.message);

            toast.error(errorMsg);
            setListings([]);
            setTotalPages(0);
            setTotalItems(0);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        setCurrentPage(0);
        fetchListings();
    };

    const handleStatusUpdate = async (listingId, newStatus) => {
        try {
            await axios.put(`${getApiBase()}/api/admin/listings/${listingId}/status`, {
                status: newStatus
            }, {
                withCredentials: true
            });

            // Update the listing in the local state immediately (no page refresh needed)
            setListings(listings.map(listing =>
                listing.id === listingId
                    ? { ...listing, status: newStatus }
                    : listing
            ));

            toast.success(`Listing ${newStatus.toLowerCase()} successfully`);

            // Refresh stats and dashboard data in background
            fetchStats();
            fetchDashboardData();
        } catch (error) {
            console.error('Error updating status:', error);
            toast.error('Failed to update listing status');
        }
    };

    const handleDelete = async (listingId) => {
        setPendingAction({ type: 'delete', listingId });
        setReasonText('');
        setShowReasonModal(true);
    };

    // Confirm action (delete or deactivate) with reason (text)
    // note: This function is not performant, need to investigate.
    const confirmActionWithReason = async () => {
        if (!reasonText.trim()) {
            toast.warning('Please provide a reason');
            return;
        }

        try {
            if (pendingAction.type === 'delete') {
                await axios.delete(`${getApiBase()}/api/admin/listings/${pendingAction.listingId}`, {
                    params: { reason: reasonText },
                    withCredentials: true
                });

                // Remove the listing from the local state immediately
                setListings(listings.filter(listing => listing.id !== pendingAction.listingId));
                toast.success('Listing deleted successfully');
            } else if (pendingAction.type === 'deactivate') {
                await axios.put(`${getApiBase()}/api/admin/listings/${pendingAction.listingId}/status`, {
                    status: 'DRAFT',
                    reason: reasonText
                }, {
                    withCredentials: true
                });

                // Update the listing in the local state
                setListings(listings.map(listing =>
                    listing.id === pendingAction.listingId
                        ? { ...listing, status: 'DRAFT' }
                        : listing
                ));
                toast.success('Listing deactivated successfully');
            }

            // Refresh stats and dashboard data in background
            fetchStats();
            fetchDashboardData();

            // Close modal and reset
            setShowReasonModal(false);
            setReasonText('');
            setPendingAction(null);
        } catch (error) {
            console.error('Error performing action:', error);
            toast.error(`Failed to ${pendingAction.type} listing`);
        }
    };

    const handleBulkAction = async () => {
        if (!bulkAction || selectedListings.length === 0) {
            toast.warning('Please select listings and an action');
            return;
        }

        try {
            await axios.put(`${getApiBase()}/api/admin/listings/bulk-status`, {
                listingIds: selectedListings,
                status: bulkAction
            }, {
                withCredentials: true
            });

            // Update all selected listings in the local state immediately (no page refresh needed)
            setListings(listings.map(listing =>
                selectedListings.includes(listing.id)
                    ? { ...listing, status: bulkAction }
                    : listing
            ));

            toast.success(`Bulk action completed successfully`);
            setSelectedListings([]);
            setBulkAction('');

            // Refresh stats and dashboard data in background
            fetchStats();
            fetchDashboardData();
        } catch (error) {
            console.error('Error performing bulk action:', error);
            toast.error('Failed to perform bulk action');
        }
    };

    const toggleSelectListing = (listingId) => {
        setSelectedListings(prev =>
            prev.includes(listingId)
                ? prev.filter(id => id !== listingId)
                : [...prev, listingId]
        );
    };

    const selectAllListings = () => {
        if (selectedListings.length === listings.length) {
            setSelectedListings([]);
        } else {
            setSelectedListings(listings.map(listing => listing.id));
        }
    };

    const handleStatusFilterClick = (status) => {
        console.log('=== Status Filter Clicked ===');
        console.log('New status filter:', status);
        console.log('Previous status filter:', statusFilter);
        setStatusFilter(status);
        setCurrentPage(0);
        setSearchTerm('');
    };

    const getStatusBadgeClass = (status) => {
        const statusClasses = {
            ACTIVE: 'bg-success',
            DRAFT: 'bg-secondary',
            SOLD: 'bg-dark'
        };
        return `badge ${statusClasses[status] || 'bg-secondary'}`;
    };

    return (
        <div className="container-fluid admin-dashboard">
            <div className="row">
                <div className="col-12">
                    <div className="admin-header text-center">
                        <h1>Marketplace Operator Dashboard</h1>
                        <p className="mb-0">Monitor sales, manage listings, and track platform performance</p>
                    </div>

                    {/* Navigation Tabs */}
                    <ul className="nav nav-tabs mb-4">
                        <li className="nav-item">
                            <button
                                className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
                                onClick={() => setActiveTab('overview')}
                            >
                                <i className="bi bi-speedometer2 me-2"></i>Overview
                            </button>
                        </li>
                        <li className="nav-item">
                            <button
                                className={`nav-link ${activeTab === 'sales' ? 'active' : ''}`}
                                onClick={() => setActiveTab('sales')}
                            >
                                <i className="bi bi-cash-coin me-2"></i>Sales Analytics
                            </button>
                        </li>
                        <li className="nav-item">
                            <button
                                className={`nav-link ${activeTab === 'visitors' ? 'active' : ''}`}
                                onClick={() => setActiveTab('visitors')}
                            >
                                <i className="bi bi-people me-2"></i>Visitors & Resellers
                            </button>
                        </li>
                        <li className="nav-item">
                            <button
                                className={`nav-link ${activeTab === 'listings' ? 'active' : ''}`}
                                onClick={() => setActiveTab('listings')}
                            >
                                <i className="bi bi-list-ul me-2"></i>Listing Management
                            </button>
                        </li>
                    </ul>

                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                        <div className="overview-section">
                            <h2 className="mb-4">Dashboard Overview</h2>

                            {/* Quick Stats Row */}
                            <div className="row mb-4">
                                <div className="col-md-3">
                                    <div className="card text-center stats-card bg-primary text-white">
                                        <div className="card-body">
                                            <h5 className="card-title">Today's Sales</h5>
                                            <h2>${(overview.salesToday || 0).toFixed(2)}</h2>
                                            <small>{overview.transactionsToday || 0} transactions</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-center stats-card bg-success text-white">
                                        <div className="card-body">
                                            <h5 className="card-title">Marketplace Commission</h5>
                                            <h2>${(overview.marketplaceCommissionToday || 0).toFixed(2)}</h2>
                                            <small>20% of sales</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-center stats-card bg-info text-white">
                                        <div className="card-body">
                                            <h5 className="card-title">Visitors Today</h5>
                                            <h2>{overview.visitorsToday || 0}</h2>
                                            <small>{overview.buyersToday || 0} buyers</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-center stats-card bg-warning text-white">
                                        <div className="card-body">
                                            <h5 className="card-title">Total Resellers</h5>
                                            <h2>{overview.totalResellers || 0}</h2>
                                            <small>+{overview.newResellersToday || 0} today</small>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Listing Stats Row */}
                            <div className="row mb-4">
                                <div className="col-md-3">
                                    <div className="card text-center stats-card">
                                        <div className="card-body">
                                            <h5 className="card-title">Total Listings</h5>
                                            <h3 className="text-primary">{overview.totalListings || 0}</h3>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-center stats-card">
                                        <div className="card-body">
                                            <h5 className="card-title">Active Listings</h5>
                                            <h3 className="text-success">{overview.activeListings || 0}</h3>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-center stats-card">
                                        <div className="card-body">
                                            <h5 className="card-title">Draft Listings</h5>
                                            <h3 className="text-secondary">{overview.draftListings || 0}</h3>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-center stats-card">
                                        <div className="card-body">
                                            <h5 className="card-title">Sold Items</h5>
                                            <h3 className="text-dark">{overview.soldListings || 0}</h3>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Sales Analytics Tab */}
                    {activeTab === 'sales' && (
                        <div className="sales-section">
                            <h2 className="mb-4">Sales Analytics - Today</h2>

                            {/* Sales Summary */}
                            <div className="row mb-4">
                                <div className="col-md-3">
                                    <div className="card text-center stats-card">
                                        <div className="card-body">
                                            <h5 className="card-title">Total Sales</h5>
                                            <h2 className="text-primary">${(salesToday.totalSales || 0).toFixed(2)}</h2>
                                            <small className="text-muted">{salesToday.totalTransactions || 0} transactions</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-center stats-card">
                                        <div className="card-body">
                                            <h5 className="card-title">Marketplace Commission</h5>
                                            <h2 className="text-success">${(salesToday.marketplaceCommission || 0).toFixed(2)}</h2>
                                            <small className="text-muted">20% of sales</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-center stats-card">
                                        <div className="card-body">
                                            <h5 className="card-title">Reseller Commission</h5>
                                            <h2 className="text-info">${(salesToday.resellerCommission || 0).toFixed(2)}</h2>
                                            <small className="text-muted">80% of sales</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-center stats-card">
                                        <div className="card-body">
                                            <h5 className="card-title">Average Sale</h5>
                                            <h2 className="text-warning">
                                                ${salesToday.totalTransactions > 0
                                                    ? ((salesToday.totalSales || 0) / salesToday.totalTransactions).toFixed(2)
                                                    : '0.00'}
                                            </h2>
                                            <small className="text-muted">per transaction</small>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Category Breakdown */}
                            <div className="card mb-4">
                                <div className="card-header">
                                    <h5 className="mb-0">Sales by Category</h5>
                                </div>
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-md-3">
                                            <div className="category-card text-center p-3 border rounded">
                                                <i className="bi bi-bag-heart fs-1 text-primary"></i>
                                                <h4 className="mt-2">Clothing</h4>
                                                <h3 className="text-primary">${(salesToday.categoryBreakdown?.Clothing || 0).toFixed(2)}</h3>
                                            </div>
                                        </div>
                                        <div className="col-md-3">
                                            <div className="category-card text-center p-3 border rounded">
                                                <i className="bi bi-bootstrap-fill fs-1 text-success"></i>
                                                <h4 className="mt-2">Shoes</h4>
                                                <h3 className="text-success">${(salesToday.categoryBreakdown?.Shoes || 0).toFixed(2)}</h3>
                                            </div>
                                        </div>
                                        <div className="col-md-3">
                                            <div className="category-card text-center p-3 border rounded">
                                                <i className="bi bi-bag fs-1 text-info"></i>
                                                <h4 className="mt-2">Bags</h4>
                                                <h3 className="text-info">${(salesToday.categoryBreakdown?.Bags || 0).toFixed(2)}</h3>
                                            </div>
                                        </div>
                                        <div className="col-md-3">
                                            <div className="category-card text-center p-3 border rounded">
                                                <i className="bi bi-gem fs-1 text-warning"></i>
                                                <h4 className="mt-2">Accessories</h4>
                                                <h3 className="text-warning">${(salesToday.categoryBreakdown?.Accessories || 0).toFixed(2)}</h3>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Sales */}
                            <div className="card">
                                <div className="card-header">
                                    <h5 className="mb-0">Recent Sales</h5>
                                </div>
                                <div className="card-body">
                                    {salesToday.recentSales && salesToday.recentSales.length > 0 ? (
                                        <div className="table-responsive">
                                            <table className="table table-hover">
                                                <thead>
                                                    <tr>
                                                        <th>Item</th>
                                                        <th>Category</th>
                                                        <th>Sale Price</th>
                                                        <th>Marketplace (20%)</th>
                                                        <th>Reseller (80%)</th>
                                                        <th>Reseller</th>
                                                        <th>Date</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {salesToday.recentSales.map((sale) => (
                                                        <tr key={sale.id}>
                                                            <td>{sale.listingTitle}</td>
                                                            <td><span className="badge bg-secondary">{sale.category}</span></td>
                                                            <td>${sale.salePrice.toFixed(2)}</td>
                                                            <td className="text-success">${sale.marketplaceCommission.toFixed(2)}</td>
                                                            <td className="text-info">${sale.resellerCommission.toFixed(2)}</td>
                                                            <td>{sale.resellerName}</td>
                                                            <td>{new Date(sale.saleDate).toLocaleString()}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <p className="text-center text-muted">No sales today yet</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Visitors & Resellers Tab */}
                    {activeTab === 'visitors' && (
                        <div className="visitors-section">
                            <h2 className="mb-4">Visitor & Reseller Statistics</h2>

                            {/* Visitor Stats */}
                            <div className="row mb-4">
                                <div className="col-md-4">
                                    <div className="card text-center stats-card">
                                        <div className="card-body">
                                            <i className="bi bi-people fs-1 text-primary"></i>
                                            <h5 className="card-title mt-2">Total Visitors Today</h5>
                                            <h2 className="text-primary">{visitorsToday.visitorCount || 0}</h2>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="card text-center stats-card">
                                        <div className="card-body">
                                            <i className="bi bi-cart-check fs-1 text-success"></i>
                                            <h5 className="card-title mt-2">Buyers Today</h5>
                                            <h2 className="text-success">{visitorsToday.buyerCount || 0}</h2>
                                            <small className="text-muted">
                                                {visitorsToday.visitorCount > 0
                                                    ? ((visitorsToday.buyerCount / visitorsToday.visitorCount) * 100).toFixed(1)
                                                    : 0}% conversion rate
                                            </small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="card text-center stats-card">
                                        <div className="card-body">
                                            <i className="bi bi-person-plus fs-1 text-info"></i>
                                            <h5 className="card-title mt-2">New Resellers Today</h5>
                                            <h2 className="text-info">{visitorsToday.newResellerCount || 0}</h2>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Reseller Stats */}
                            <div className="card">
                                <div className="card-header">
                                    <h5 className="mb-0">Reseller Onboarding Statistics</h5>
                                </div>
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-md-4">
                                            <div className="text-center p-3">
                                                <h6 className="text-muted">Total Resellers</h6>
                                                <h2 className="text-primary">{resellerStats.totalResellers || 0}</h2>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="text-center p-3">
                                                <h6 className="text-muted">New This Week</h6>
                                                <h2 className="text-success">{resellerStats.newResellersThisWeek || 0}</h2>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="text-center p-3">
                                                <h6 className="text-muted">New Today</h6>
                                                <h2 className="text-info">{resellerStats.newResellersToday || 0}</h2>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Listings Management Tab */}
                    {activeTab === 'listings' && (
                        <div className="listings-section">

                            <h2 className="mb-4">Listing Management</h2>

                            {/* Statistics Cards */}
                            <div className="row mb-4">
                                <div className="col-md-3">
                                    <div
                                        className={`card text-center stats-card ${statusFilter === null ? 'border-primary border-3' : ''}`}
                                        onClick={() => handleStatusFilterClick(null)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <div className="card-body">
                                            <h5 className="card-title">Total Listings</h5>
                                            <h3 className="text-primary">{stats.totalListings || 0}</h3>
                                            <small className="text-muted">Click to view all</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div
                                        className={`card text-center stats-card ${statusFilter === 'ACTIVE' ? 'border-success border-3' : ''}`}
                                        onClick={() => handleStatusFilterClick('ACTIVE')}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <div className="card-body">
                                            <h5 className="card-title">Active Listings</h5>
                                            <h3 className="text-success">{stats.activeListings || 0}</h3>
                                            <small className="text-muted">Click to filter</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div
                                        className={`card text-center stats-card ${statusFilter === 'DRAFT' ? 'border-secondary border-3' : ''}`}
                                        onClick={() => handleStatusFilterClick('DRAFT')}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <div className="card-body">
                                            <h5 className="card-title">Draft Listings</h5>
                                            <h3 className="text-secondary">{stats.draftListings || 0}</h3>
                                            <small className="text-muted">Click to filter</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div
                                        className={`card text-center stats-card ${statusFilter === 'SOLD' ? 'border-dark border-3' : ''}`}
                                        onClick={() => handleStatusFilterClick('SOLD')}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <div className="card-body">
                                            <h5 className="card-title">Sold Items</h5>
                                            <h3 className="text-dark">{stats.soldListings || 0}</h3>
                                            <small className="text-muted">Click to filter</small>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Search and Controls */}
                            <div className="search-controls">
                                <div className="row align-items-center">
                                    <div className="col-md-6">
                                        <form onSubmit={handleSearch} className="d-flex">
                                            <input
                                                type="text"
                                                className="form-control me-2"
                                                placeholder="Search by title, brand, or description..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                            />
                                            <button type="submit" className="btn btn-primary">
                                                <i className="bi bi-search"></i>
                                            </button>
                                        </form>
                                    </div>
                                    <div className="col-md-3">
                                        <select
                                            className="form-select"
                                            value={`${sortBy}-${sortDir}`}
                                            onChange={(e) => {
                                                const [field, direction] = e.target.value.split('-');
                                                setSortBy(field);
                                                setSortDir(direction);
                                            }}
                                        >
                                            <option value="createdAt-desc">Newest First</option>
                                            <option value="createdAt-asc">Oldest First</option>
                                            <option value="title-asc">Title A-Z</option>
                                            <option value="title-desc">Title Z-A</option>
                                            <option value="price-desc">Price High-Low</option>
                                            <option value="price-asc">Price Low-High</option>
                                        </select>
                                    </div>
                                    <div className="col-md-3">
                                        <div className="d-flex">
                                            <select
                                                className="form-select me-2"
                                                value={bulkAction}
                                                onChange={(e) => setBulkAction(e.target.value)}
                                            >
                                                <option value="">Bulk Actions</option>
                                                <option value="ACTIVE">Activate</option>
                                                <option value="SOLD">Mark as Sold</option>
                                            </select>
                                            <button
                                                className="btn btn-secondary"
                                                onClick={handleBulkAction}
                                                disabled={selectedListings.length === 0 || !bulkAction}
                                            >
                                                Apply
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Listings Table */}
                            <div className="card admin-table">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h5 className="mb-0">
                                        {statusFilter ? `${statusFilter} Listings` : 'All Listings Management'}
                                        {statusFilter && (
                                            <button
                                                className="btn btn-sm btn-outline-secondary ms-2"
                                                onClick={() => handleStatusFilterClick(null)}
                                            >
                                                Clear Filter
                                            </button>
                                        )}
                                    </h5>
                                    <small className="text-muted">
                                        Showing {listings.length} of {totalItems} {statusFilter ? statusFilter.toLowerCase() : 'total'} listings
                                    </small>
                                </div>
                                <div className="card-body p-0">
                                    {loading ? (
                                        <div className="text-center p-4">
                                            <div className="spinner-border" role="status">
                                                <span className="visually-hidden">Loading...</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="table-responsive">
                                            <table className="table table-hover mb-0">
                                                <thead className="table-light">
                                                    <tr>
                                                        <th>
                                                            <input
                                                                type="checkbox"
                                                                checked={selectedListings.length === listings.length && listings.length > 0}
                                                                onChange={selectAllListings}
                                                            />
                                                        </th>
                                                        <th>ID</th>
                                                        <th>Title</th>
                                                        <th>Brand</th>
                                                        <th>Category</th>
                                                        <th>Price</th>
                                                        <th>Status</th>
                                                        <th>Reseller</th>
                                                        <th>Created</th>
                                                        <th>Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {listings.map((listing) => (
                                                        <tr key={listing.id}>
                                                            <td>
                                                                <input
                                                                    type="checkbox"
                                                                    checked={selectedListings.includes(listing.id)}
                                                                    onChange={() => toggleSelectListing(listing.id)}
                                                                />
                                                            </td>
                                                            <td>{listing.id}</td>
                                                            <td>
                                                                <div className="fw-bold">{listing.title}</div>
                                                                <small className="text-muted">
                                                                    {listing.description?.substring(0, 50)}...
                                                                </small>
                                                            </td>
                                                            <td>{listing.brand}</td>
                                                            <td>{listing.category}</td>
                                                            <td>${listing.price}</td>
                                                            <td>
                                                                <span className={`${getStatusBadgeClass(listing.status)} status-badge`}>
                                                                    {listing.status}
                                                                </span>
                                                            </td>
                                                            <td>{listing.reseller?.username || 'N/A'}</td>
                                                            <td>
                                                                {new Date(listing.createdAt).toLocaleDateString()}
                                                            </td>
                                                            <td>
                                                                <div className="btn-group btn-group-sm admin-btn-group">
                                                                    {listing.status === 'DRAFT' && (
                                                                        <button
                                                                            className="btn btn-success"
                                                                            onClick={() => handleStatusUpdate(listing.id, 'ACTIVE')}
                                                                            title="Activate Listing"
                                                                        >
                                                                            <i className="bi bi-play-circle"></i>
                                                                        </button>
                                                                    )}
                                                                    {listing.status === 'ACTIVE' && (
                                                                        <>
                                                                            <button
                                                                                className="btn btn-warning"
                                                                                onClick={() => handleStatusUpdate(listing.id, 'SOLD')}
                                                                                title="Mark as Sold"
                                                                            >
                                                                                <i className="bi bi-check-circle"></i>
                                                                            </button>
                                                                            <button
                                                                                className="btn btn-secondary"
                                                                                onClick={() => {
                                                                                    setPendingAction({ type: 'deactivate', listingId: listing.id });
                                                                                    setReasonText('');
                                                                                    setShowReasonModal(true);
                                                                                }}
                                                                                title="Deactivate Listing"
                                                                            >
                                                                                <i className="bi bi-pause-circle"></i>
                                                                            </button>
                                                                        </>
                                                                    )}
                                                                    <button
                                                                        className="btn btn-outline-danger"
                                                                        onClick={() => handleDelete(listing.id)}
                                                                        title="Delete Listing"
                                                                    >
                                                                        <i className="bi bi-trash"></i>
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <nav className="mt-4">
                                    <ul className="pagination justify-content-center">
                                        <li className={`page-item ${currentPage === 0 ? 'disabled' : ''}`}>
                                            <button
                                                className="page-link"
                                                onClick={() => setCurrentPage(currentPage - 1)}
                                                disabled={currentPage === 0}
                                            >
                                                Previous
                                            </button>
                                        </li>
                                        {[...Array(totalPages)].map((_, index) => (
                                            <li key={index} className={`page-item ${currentPage === index ? 'active' : ''}`}>
                                                <button
                                                    className="page-link"
                                                    onClick={() => setCurrentPage(index)}
                                                >
                                                    {index + 1}
                                                </button>
                                            </li>
                                        ))}
                                        <li className={`page-item ${currentPage === totalPages - 1 ? 'disabled' : ''}`}>
                                            <button
                                                className="page-link"
                                                onClick={() => setCurrentPage(currentPage + 1)}
                                                disabled={currentPage === totalPages - 1}
                                            >
                                                Next
                                            </button>
                                        </li>
                                    </ul>
                                </nav>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Reason Modal */}
            {showReasonModal && (
                <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {pendingAction?.type === 'delete' ? 'Delete Listing' : 'Deactivate Listing'}
                                </h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => {
                                        setShowReasonModal(false);
                                        setReasonText('');
                                        setPendingAction(null);
                                    }}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <p className="mb-3">
                                    Please provide a reason for {pendingAction?.type === 'delete' ? 'deleting' : 'deactivating'} this listing.
                                    This will be sent to the reseller via email notification.
                                </p>
                                <div className="form-group">
                                    <label htmlFor="reasonText" className="form-label">Reason:</label>
                                    <textarea
                                        id="reasonText"
                                        className="form-control"
                                        rows="4"
                                        value={reasonText}
                                        onChange={(e) => setReasonText(e.target.value)}
                                        placeholder="e.g., Violates marketplace policy, inappropriate content, etc."
                                        required
                                    />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        setShowReasonModal(false);
                                        setReasonText('');
                                        setPendingAction(null);
                                    }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={confirmActionWithReason}
                                    disabled={!reasonText.trim()}
                                >
                                    Confirm {pendingAction?.type === 'delete' ? 'Delete' : 'Deactivate'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}