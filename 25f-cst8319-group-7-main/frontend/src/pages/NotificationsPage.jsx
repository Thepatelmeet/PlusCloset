/**
 * Filename: NotificationsPage.jsx
 * Purpose: Page for users to manage their push notification settings.
 * 
 * Author: Jeff
 * Date: 2025-10-01
 * Version: 1.0
 */

import React from "react";

function NotificationsPage() {
  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <h2 className="mb-4">Push Notifications</h2>

          {/* Row 1 */}
          <div className="d-flex justify-content-between align-items-center border-bottom py-3">
            <span className="fw-bold">Notify when someone likes a listing</span>
            <div className="form-check form-switch m-0">
              <input
                className="form-check-input"
                type="checkbox"
                id="likesToggle"
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="d-flex justify-content-between align-items-center border-bottom py-3">
            <span className="fw-bold">Notify me when an item sells</span>
            <div className="form-check form-switch m-0">
              <input
                className="form-check-input"
                type="checkbox"
                id="salesToggle"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotificationsPage;