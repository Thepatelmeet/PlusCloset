/**
 * BackToTop.jsx – Rec 10
 * Floating "back to top" button that appears after scrolling 400px
 */
import { useState, useEffect } from "react";

export default function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 400);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    if (!visible) return null;

    return (
        <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            style={{
                position: "fixed",
                bottom: "88px", // above mobile bottom nav
                right: "20px",
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "var(--pc-primary)",
                color: "#fff",
                border: "none",
                boxShadow: "0 4px 14px rgba(194,24,91,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                zIndex: 1030,
                fontSize: "18px",
                transition: "transform 0.2s, box-shadow 0.2s",
                animation: "fadeInUp 0.3s ease",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 6px 18px rgba(194,24,91,0.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 14px rgba(194,24,91,0.4)"; }}
        >
            <i className="bi bi-chevron-up"></i>
        </button>
    );
}
