/*
 * Filename: AboutPage.jsx
 * Purpose: Just a simple 'about' page to describe the brand and mission.
 *          Created based on slides provided by the client.
 * 
 * Author: Jeff
 * Date: 2024-06-15
 * Version: 1.0
 */

import './AboutGuide.css';

export default function AboutPage() {
    return (
        <div className="info-page-wrap">
            <section className="info-hero-card">
                <p className="info-eyebrow">About Plus Closet</p>
                <h1 className="info-title">Fashion that fits. Community that empowers.</h1>
                <p className="info-lead">
                    Plus Closet is America’s first plus-size resale marketplace created exclusively
                    for plus-size women to buy and sell new and like-new fashion.
                </p>
            </section>

            <section className="info-section-card">
                <h2 className="info-section-title h4">What we offer</h2>
                <p>
                    We specialize in brand name plus-size clothing, shoes, bags, and accessories
                    at prices typically <strong>50% to 75% below</strong> commercial retail.
                </p>
                <p className="mb-0">
                    Every listing is part of a more inclusive shopping experience where style,
                    affordability, and confidence belong together.
                </p>
            </section>

            <section className="info-section-card">
                <h2 className="info-section-title h4">Our mission</h2>
                <p>
                    As a female-founded and run company, our mission is to champion body confidence,
                    increase size-inclusive options, and support a positive fashion culture.
                </p>
                <p className="mb-0">
                    Join us and be part of the Body Positive Fashion Movement.
                </p>

                <blockquote className="info-quote mb-0">
                    <p className="mb-1"><strong>“We are the change we want to see.”</strong></p>
                    <footer className="blockquote-footer mb-0">Founder Tara Provino</footer>
                </blockquote>
            </section>
        </div>
    )
}