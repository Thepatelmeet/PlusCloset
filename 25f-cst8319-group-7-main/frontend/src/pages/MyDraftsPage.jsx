/**
 * Filename: MyDraftsPage.jsx
 * Purpose: Page for resellers to view and manage their draft listings.
 *
 * Author: Han, Wenjuan
 * Date: 2025-11-30
 * Version: 1.0
 */

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../config/api";
import { useAuth } from "../context/AuthProvider";

export default function MyDraftsPage() {
    const { currentUser } = useAuth();
    // State for drafts data
    const [drafts, setDrafts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch drafts when component loads
    useEffect(() => {
        fetchDrafts();
    }, []);

    const fetchDrafts = async () => {
        setLoading(true);

        try {
            // Get resellerId from currentUser
            const resellerId = currentUser?.id;

            if (!resellerId) {
                console.error("User ID not available");
                setLoading(false);
                return;
            }

            const response = await fetch(
                `${API_BASE_URL}/api/listings/drafts?resellerId=${resellerId}`
            );
            const data = await response.json();
            setDrafts(
                data.map((item) => ({
                    ...item,
                    dateCreated: item.createdAt ? item.createdAt.split("T")[0] : "N/A",
                }))
            );
        } catch (error) {
            console.error("Error fetching drafts:", error);
            alert("Failed to load drafts. Make sure backend is running!");
        } finally {
            setLoading(false);
        }
    };

    // Submit draft as listing (auto-approved to ACTIVE status)
    const handleList = async (draft) => {
        try {
            const response = await fetch(
                `${API_BASE_URL}/api/listings/draft/${draft.id}/submit`,
                {
                    method: "POST",
                }
            );

            if (response.ok) {
                alert("Draft submitted successfully!");
                fetchDrafts(); // Refresh the list
            } else {
                alert("Failed to submit draft");
            }
        } catch (error) {
            console.error("Error submitting draft:", error);
            alert("Error submitting draft: " + error.message);
        }
    };

    // Delete a draft
    const handleDelete = async (draftId) => {
        if (!confirm("Are you sure you want to delete this draft?")) {
            return;
        }

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/listings/draft/${draftId}`,
                {
                    method: "DELETE",
                }
            );

            if (response.ok) {
                alert("Draft deleted successfully!");
                fetchDrafts(); // Refresh the list
            } else {
                alert("Failed to delete draft");
            }
        } catch (error) {
            console.error("Error deleting draft:", error);
            alert("Error deleting draft: " + error.message);
        }
    };

    // Render individual draft card
    const renderDraftCard = (draft) => {
        return (
            <div key={draft.id} className="col-md-4 mb-3">
                <div className="card">
                    <div className="card-body">
                        <h5 className="card-title mb-2">
                            {draft.brand || <em className="text-muted">No brand</em>}
                        </h5>

                        <p className="card-text">
                            <strong>Size:</strong>{" "}
                            {draft.size || <em className="text-muted">Not set</em>}
                            <br />
                            <strong>Category:</strong>{" "}
                            {draft.category || <em className="text-muted">Not set</em>}
                            <br />
                            <strong>Price:</strong>{" "}
                            {draft.price ? (
                                `$${draft.price.toFixed(2)}`
                            ) : (
                                <em className="text-muted">Not set</em>
                            )}
                            <br />
                            <strong>Saved:</strong> {draft.dateCreated}
                        </p>

                        <p className="card-text small text-muted">
                            {draft.description ? (
                                draft.description.substring(0, 80) +
                                (draft.description.length > 80 ? "..." : "")
                            ) : (
                                <em>No description</em>
                            )}
                        </p>

                        <div className="d-flex gap-2">
                            <button
                                className="btn btn-sm btn-success flex-fill"
                                onClick={() => handleList(draft)}
                            >
                                List
                            </button>
                            <button
                                className="btn btn-sm btn-danger"
                                onClick={() => handleDelete(draft.id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>My Drafts</h2>
                <Link to="/create-listing" className="btn btn-primary">
                    Create New Listing
                </Link>
            </div>

            <p className="text-muted">
                Here are your saved drafts. Continue editing them or publish when ready.
            </p>

            {/* Loading State */}
            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <>
                    {drafts.length > 0 ? (
                        <div className="row">
                            {drafts.map((draft) => renderDraftCard(draft))}
                        </div>
                    ) : (
                        <div className="text-center py-5">
                            <i className="bi bi-file-earmark-text fs-1 text-muted mb-3 d-block"></i>
                            <p className="text-muted">No drafts found.</p>
                            <Link to="/create-listing" className="btn btn-primary">
                                Create Your First Listing
                            </Link>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
