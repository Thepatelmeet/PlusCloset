/**
 * Filename: PrivacyPolicy.jsx
 * Purpose: Privacy Policy page for Plus Closet reseller platform.
 * 
 * Author: Jeff
 * Date: 2025-10-01
 * Version: 1.0
 */

import React from 'react';

const PrivacyPolicy = () => {
    return (
        // container centers the content and adds responsive padding
        <div className="container my-5">
            <h1 className="display-4 mb-4 text-center">
                🔒 Plus Closet Privacy Policy
            </h1>
            <p className="lead text-muted text-center">
                Effective Date: October 6, 2025
            </p>

            <hr className="my-5" />

            {/* Introduction */}
            <section className="mb-5">
                <p>
                    This Privacy Policy describes how Plus Closet ("we," "us," or "our") collects, uses, and discloses your information when you use our reseller platform (the **"Platform"**).
                </p>
            </section>

            {/* 1. Information We Collect */}
            <section className="mb-5">
                <h2 className="mb-3">1. Information We Collect</h2>
                <p>
                    We collect information to provide and improve our Platform. The types of information we collect include:
                </p>

                {/* Table for Information Collected */}
                <div className="table-responsive">
                    <table className="table table-striped table-bordered">
                        <thead className="table-dark">
                            <tr>
                                <th>Category</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Account Data</strong></td>
                                <td>Name, email address, physical address, phone number, and password.</td>
                            </tr>
                            <tr>
                                <td><strong>Financial Data</strong></td>
                                <td>Payment information (credit card or payment processor details) necessary to process transactions, including commissions and payouts.</td>
                            </tr>
                            <tr>
                                <td><strong>Reseller Data</strong></td>
                                <td>Details regarding inventory, pricing, sales history, and performance metrics.</td>
                            </tr>
                            <tr>
                                <td><strong>Activity Data</strong></td>
                                <td>Information about how you use the Platform, such as search history, browsing behavior, and pages viewed.</td>
                            </tr>
                            <tr>
                                <td><strong>Technical Data</strong></td>
                                <td>IP address, browser type, operating system, and device information gathered through cookies and other tracking technologies.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            {/* 2. How We Use Your Information */}
            <section className="mb-5">
                <h2 className="mb-3">2. How We Use Your Information</h2>
                <p>We use the information we collect for the following purposes:</p>
                <ul className="list-group list-group-flush">
                    <li className="list-group-item"><strong>Service Provision:</strong> To operate, maintain, and improve the Platform, facilitate transactions, and process commissions and payouts.</li>
                    <li className="list-group-item"><strong>Communication:</strong> To send you service announcements, updates, security alerts, and support messages, as well as marketing and promotional communications.</li>
                    <li className="list-group-item"><strong>Personalization:</strong> To tailor the content and features we display to you, including showing relevant products and brands.</li>
                    <li className="list-group-item"><strong>Security & Fraud Prevention:</strong> To protect the Platform, our users, and our business, and to detect and prevent fraud, abuse, and other malicious activities.</li>
                    <li className="list-group-item"><strong>Legal Compliance:</strong> To comply with applicable laws, regulations, and legal processes.</li>
                </ul>
            </section>

            {/* 3. How We Share Your Information */}
            <section className="mb-5">
                <h2 className="mb-3">3. How We Share Your Information</h2>
                <p>We may share your information with the following third parties:</p>
                <ul className="list-group list-group-flush">
                    <li className="list-group-item"><strong>Other Users (Buyers/Sellers):</strong> We share necessary information (like shipping address) between the buyer and the reseller to fulfill an order.</li>
                    <li className="list-group-item"><strong>Service Providers:</strong> We share information with vendors, consultants, and other third parties who perform services for us (e.g., payment processing, hosting, analytics, and customer support).</li>
                    <li className="list-group-item"><strong>Legal/Regulatory Authorities:</strong> We may disclose your information if required to do so by law or in the good faith belief that such action is necessary to comply with legal obligations or protect our rights and property.</li>
                    <li className="list-group-item"><strong>Business Transfers:</strong> In connection with any merger, sale of company assets, financing, or acquisition of all or a portion of our business by another company.</li>
                </ul>
            </section>

            {/* Other Sections */}
            <section className="mb-5">
                <h2 className="mb-3">4. Data Security</h2>
                <p>
                    We implement appropriate technical and organizational measures designed to protect the security of any personal information we process. However, please remember that no method of transmission over the Internet or method of electronic storage is 100% secure.
                </p>

                <h2 className="mb-3 mt-4">5. Your Choices and Rights</h2>
                <p>
                    Depending on your location, you may have the right to **access**, **correct**, or **delete** your personal data, and the right to **opt-out of marketing** communications.
                </p>

                <h2 className="mb-3 mt-4">6. Children's Privacy</h2>
                <p>
                    Our Platform is not directed to individuals under the age of 18. We do not knowingly collect personal information from children under 18.
                </p>
            </section>

            <hr className="my-5" />

            {/* Custom Reseller Policy Section */}
            <section className="mb-5 alert alert-info">
                <h2 className="mb-3 text-primary">💰 Reseller Financial & Shipping Policy</h2>
                <p className="lead">
                    <strong>Plus Closet takes a 15% commission on all sales made by our resellers which is calculated and deducted at checkout.</strong>
                </p>
                <p className="lead mb-0">
                    <strong>The Reseller is responsible for shipping.</strong>
                </p>
            </section>

            {/* Contact Section */}
            <section className="mt-5">
                <h2 className="mb-3">8. Contact Us</h2>
                <p>
                    If you have questions about this Privacy Policy, please contact us at:
                    <br />
                    <strong>PlusClosetResale@gmail.com</strong>
                    <br />
                    <strong>Somewhere in the States ;)</strong>
                </p>
            </section>

        </div>
    );
};

export default PrivacyPolicy;