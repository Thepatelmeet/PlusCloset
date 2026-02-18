/**
 * SizeGuidePage.jsx – Rec 9
 * Plus-size measurement guide with size chart tables
 */
import { Link } from "react-router-dom";

const CLOTHING_SIZES = [
    { size: "1X", bust: "42–44\"", waist: "34–36\"", hip: "44–46\"", us: "14–16" },
    { size: "2X", bust: "46–48\"", waist: "38–40\"", hip: "48–50\"", us: "18–20" },
    { size: "3X", bust: "50–52\"", waist: "42–44\"", hip: "52–54\"", us: "22–24" },
    { size: "4X", bust: "54–56\"", waist: "46–48\"", hip: "56–58\"", us: "26–28" },
    { size: "5X", bust: "58–60\"", waist: "50–52\"", hip: "60–62\"", us: "30–32" },
    { size: "6X", bust: "62–64\"", waist: "54–56\"", hip: "64–66\"", us: "34–36" },
];

const SHOE_SIZES = [
    { us: "7", uk: "5", eu: "38", cm: "24.1" },
    { us: "8", uk: "6", eu: "39", cm: "25.1" },
    { us: "9", uk: "7", eu: "40", cm: "25.7" },
    { us: "10", uk: "8", eu: "41", cm: "26.7" },
    { us: "11", uk: "9", eu: "42", cm: "27.3" },
    { us: "12", uk: "10", eu: "43", cm: "28.0" },
    { us: "13", uk: "11", eu: "44", cm: "28.6" },
];

export default function SizeGuidePage() {
    return (
        <div style={{ background: "var(--pc-bg-alt)", minHeight: "calc(100vh - 116px)", padding: "40px 0 80px" }}>
            <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>

                {/* Breadcrumb */}
                <nav style={{ fontSize: 13, color: "var(--pc-text-muted)", marginBottom: 24, display: "flex", gap: 8 }}>
                    <Link to="/" style={{ color: "var(--pc-text-muted)", textDecoration: "none" }}>Home</Link>
                    <span>/</span>
                    <span>Size Guide</span>
                </nav>

                <h1 style={{ fontFamily: "var(--pc-font-heading)", fontSize: "2rem", fontWeight: 700, color: "var(--pc-dark)", marginBottom: 8 }}>
                    📏 Plus Size Guide
                </h1>
                <p style={{ color: "var(--pc-text-muted)", fontSize: 15, marginBottom: 40, maxWidth: 600 }}>
                    Every body is different! Use these measurements as a guide. When in doubt, size up — you can always return items under $50 for free.
                </p>

                {/* How to measure */}
                <div style={{ background: "var(--pc-bg)", borderRadius: "var(--pc-radius-card)", border: "1px solid var(--pc-border)", padding: "28px 32px", marginBottom: 32, boxShadow: "var(--pc-shadow-card)" }}>
                    <h2 style={{ fontFamily: "var(--pc-font-heading)", fontSize: "1.3rem", fontWeight: 700, color: "var(--pc-dark)", marginBottom: 20 }}>
                        📐 How to Measure
                    </h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
                        {[
                            { icon: "🫁", label: "Bust", desc: "Measure around the fullest part of your chest, keeping the tape parallel to the floor." },
                            { icon: "⌛", label: "Waist", desc: "Measure around your natural waistline, the narrowest part of your torso." },
                            { icon: "🍑", label: "Hips", desc: "Measure around the fullest part of your hips and seat, about 7–9\" below your waist." },
                            { icon: "📏", label: "Inseam", desc: "Measure from the crotch seam to the bottom of the leg along the inner seam." },
                        ].map(m => (
                            <div key={m.label} style={{ background: "var(--pc-bg-section)", borderRadius: "var(--pc-radius)", padding: "16px", border: "1px solid var(--pc-border)" }}>
                                <div style={{ fontSize: "1.8rem", marginBottom: 8 }}>{m.icon}</div>
                                <div style={{ fontWeight: 700, color: "var(--pc-dark)", marginBottom: 6 }}>{m.label}</div>
                                <div style={{ fontSize: 13, color: "var(--pc-text-muted)", lineHeight: 1.5 }}>{m.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Clothing size chart */}
                <div style={{ background: "var(--pc-bg)", borderRadius: "var(--pc-radius-card)", border: "1px solid var(--pc-border)", padding: "28px 32px", marginBottom: 32, boxShadow: "var(--pc-shadow-card)" }}>
                    <h2 style={{ fontFamily: "var(--pc-font-heading)", fontSize: "1.3rem", fontWeight: 700, color: "var(--pc-dark)", marginBottom: 20 }}>
                        👗 Clothing Size Chart
                    </h2>
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                            <thead>
                                <tr style={{ background: "var(--pc-primary)", color: "#fff" }}>
                                    {["Plus Size", "Bust", "Waist", "Hip", "US Size"].map(h => (
                                        <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase" }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {CLOTHING_SIZES.map((row, i) => (
                                    <tr key={row.size} style={{ background: i % 2 === 0 ? "var(--pc-bg)" : "var(--pc-bg-section)" }}>
                                        <td style={{ padding: "12px 16px", fontWeight: 700, color: "var(--pc-primary)" }}>{row.size}</td>
                                        <td style={{ padding: "12px 16px", color: "var(--pc-text)" }}>{row.bust}</td>
                                        <td style={{ padding: "12px 16px", color: "var(--pc-text)" }}>{row.waist}</td>
                                        <td style={{ padding: "12px 16px", color: "var(--pc-text)" }}>{row.hip}</td>
                                        <td style={{ padding: "12px 16px", color: "var(--pc-text)" }}>{row.us}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Shoe size chart */}
                <div style={{ background: "var(--pc-bg)", borderRadius: "var(--pc-radius-card)", border: "1px solid var(--pc-border)", padding: "28px 32px", marginBottom: 32, boxShadow: "var(--pc-shadow-card)" }}>
                    <h2 style={{ fontFamily: "var(--pc-font-heading)", fontSize: "1.3rem", fontWeight: 700, color: "var(--pc-dark)", marginBottom: 20 }}>
                        👟 Women's Shoe Size Chart
                    </h2>
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                            <thead>
                                <tr style={{ background: "var(--pc-primary)", color: "#fff" }}>
                                    {["US", "UK", "EU", "CM"].map(h => (
                                        <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 700, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase" }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {SHOE_SIZES.map((row, i) => (
                                    <tr key={row.us} style={{ background: i % 2 === 0 ? "var(--pc-bg)" : "var(--pc-bg-section)" }}>
                                        <td style={{ padding: "12px 16px", fontWeight: 700, color: "var(--pc-primary)" }}>{row.us}</td>
                                        <td style={{ padding: "12px 16px" }}>{row.uk}</td>
                                        <td style={{ padding: "12px 16px" }}>{row.eu}</td>
                                        <td style={{ padding: "12px 16px" }}>{row.cm}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Tips */}
                <div style={{ background: "var(--pc-primary-light)", borderRadius: "var(--pc-radius-card)", border: "1px solid var(--pc-secondary)", padding: "24px 28px" }}>
                    <h3 style={{ fontFamily: "var(--pc-font-heading)", color: "var(--pc-primary)", marginBottom: 12 }}>💡 Fit Tips</h3>
                    <ul style={{ color: "var(--pc-text)", fontSize: 14, lineHeight: 1.8, paddingLeft: 20, margin: 0 }}>
                        <li>Always check the seller's listed measurements in the description tab.</li>
                        <li>Different brands run differently — Lane Bryant tends to run true to size, Torrid runs slightly small.</li>
                        <li>For stretchy fabrics, you can size down. For structured pieces, size up.</li>
                        <li>Free returns on orders under $50 — so don't be afraid to try!</li>
                    </ul>
                </div>

                <div style={{ textAlign: "center", marginTop: 40 }}>
                    <Link to="/listings" className="btn btn-primary btn-lg">
                        <i className="bi bi-bag-heart me-2"></i>Shop Now
                    </Link>
                </div>
            </div>
        </div>
    );
}
