/**
 * Filename: SharingSettingsPage.jsx
 * Purpose: Page for users to manage their sharing settings.
 * 
 * Author: Jeff
 * Date: 2025-10-01
 * Version: 1.0
 */

import React from "react";

function SharingSettingsPage() {
  return (
    <div className="container mt-4">
        <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6">

            <h2 className="mb-4">Sharing Settings</h2>

            {/* Facebook */}
            <div className="d-flex justify-content-between align-items-center border-bottom py-3">
                <div className="d-flex align-items-center">
                <i className="bi bi-facebook fs-3 text-primary me-3"></i>
                <span className="fw-bold">Facebook</span>
                </div>
                <a href="#" className="btn btn-outline-primary btn-sm">
                Connect
                </a>
            </div>

            {/* Instagram */}
            <div className="d-flex justify-content-between align-items-center border-bottom py-3">
                <div className="d-flex align-items-center">
                <i className="bi bi-instagram fs-3 text-danger me-3"></i>
                <span className="fw-bold">Instagram</span>
                </div>
                <a href="#" className="btn btn-outline-danger btn-sm">
                Connect
                </a>
            </div>

            {/* Twitter/X */}
            <div className="d-flex justify-content-between align-items-center border-bottom py-3">
                <div className="d-flex align-items-center">
                <i className="bi bi-twitter-x fs-3 text-dark me-3"></i>
                <span className="fw-bold">Twitter</span>
                </div>
                <a href="#" className="btn btn-outline-dark btn-sm">
                Connect
                </a>
            </div>

            {/* Google */}
            <div className="d-flex justify-content-between align-items-center border-bottom py-3">
                <div className="d-flex align-items-center">
                <i className="bi bi-google fs-3 text-danger me-3"></i>
                <span className="fw-bold">Google</span>
                </div>
                <a href="#" className="btn btn-outline-danger btn-sm">
                Connect
                </a>
            </div>
            </div>
        </div>
    </div>
  );
}

export default SharingSettingsPage;