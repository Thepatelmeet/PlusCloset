/**
 * ThredUp-style footer: columns, sign up, about, legal.
 */
import { Link } from 'react-router-dom';
import { useState } from 'react';
import './AppFooter.css';

export default function AppFooter() {
    const [email, setEmail] = useState('');

    const handleSignUp = (e) => {
        e.preventDefault();
        if (email.trim()) {
            alert('Thanks for signing up! We\'ll send deals to ' + email);
            setEmail('');
        }
    };

    return (
        <footer className="app-footer">
            <div className="app-footer-inner">
                {/* Top: multi-column links */}
                <div className="app-footer-grid">
                    <div className="app-footer-col">
                        <h4 className="app-footer-heading">The Company</h4>
                        <ul>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/guide">Your Guide</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                            <li><Link to="/privacy">Privacy Policy</Link></li>
                            <li><a href="#faq">FAQ</a></li>
                        </ul>
                    </div>
                    <div className="app-footer-col">
                        <h4 className="app-footer-heading">Shop</h4>
                        <ul>
                            <li><Link to="/">All Listings</Link></li>
                            <li><Link to="/">Plus Size</Link></li>
                            <li><Link to="/">Dresses</Link></li>
                            <li><Link to="/">Shoes</Link></li>
                            <li><Link to="/">Handbags</Link></li>
                            <li><Link to="/">Accessories</Link></li>
                        </ul>
                    </div>
                    <div className="app-footer-col">
                        <h4 className="app-footer-heading">Sell</h4>
                        <ul>
                            <li><Link to="/create-listing">Create a Listing</Link></li>
                            <li><Link to="/guide">Selling Guide</Link></li>
                        </ul>
                    </div>
                    <div className="app-footer-col app-footer-signup">
                        <h4 className="app-footer-heading">Sign up, save more</h4>
                        <p className="app-footer-signup-text">New here? Sign up for emails and get extra deals on your first order.</p>
                        <form onSubmit={handleSignUp} className="app-footer-form">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="app-footer-input"
                                aria-label="Email"
                            />
                            <button type="submit" className="app-footer-btn">Sign up</button>
                        </form>
                    </div>
                </div>

                {/* About paragraph */}
                <div className="app-footer-about">
                    <p>
                        Plus Closet is a plus size resale marketplace. Shop like-new and pre-loved women's clothing, shoes, and accessories at great prices. 
                        List your items and join our community. Happy thrifting!
                    </p>
                </div>

                {/* Bottom: legal + copyright */}
                <div className="app-footer-bottom">
                    <div className="app-footer-legal">
                        <Link to="/privacy">Privacy Policy</Link>
                        <span className="app-footer-dot">·</span>
                        <a href="#terms">Terms of Use</a>
                        <span className="app-footer-dot">·</span>
                        <a href="#accessibility">Accessibility</a>
                    </div>
                    <div className="app-footer-copy">
                        © Plus Closet. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
}
