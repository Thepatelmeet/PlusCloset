/**
 * ThredUp-style cookie/privacy consent banner (bottom pop-up).
 * Shows when user hasn't accepted yet; stores preference in localStorage.
 */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './CookieConsent.css';

export default function CookieConsent() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const accepted = localStorage.getItem('pluscloset_cookie_consent');
        if (!accepted) setVisible(true);
    }, []);

    const accept = () => {
        localStorage.setItem('pluscloset_cookie_consent', 'accepted');
        setVisible(false);
    };

    if (!visible) return null;

    return (
        <div className="cookie-consent" role="dialog" aria-label="Cookie consent">
            <div className="cookie-consent-inner">
                <p className="cookie-consent-text">
                    We use cookies to improve your experience, show relevant content, and analyze traffic.
                    By continuing you agree to our <Link to="/privacy">Privacy Policy</Link> and use of cookies.
                </p>
                <div className="cookie-consent-actions">
                    <Link to="/privacy" className="cookie-consent-link">Privacy & Cookies</Link>
                    <button type="button" className="cookie-consent-btn cookie-consent-accept" onClick={accept}>
                        Accept
                    </button>
                </div>
            </div>
        </div>
    );
}
