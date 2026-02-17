/*
 * Filename: AboutPage.jsx
 * Purpose: Just a simple 'about' page to describe the brand and mission.
 *          Created based on slides provided by the client.
 * 
 * Author: Jeff
 * Date: 2024-06-15
 * Version: 1.0
 */

export default function AboutPage() {
    return (
        <div className="container mt-5 ms-5 me-0">
            <h1 className="display-4 mb-4">Plus Closet</h1>
            <p>
                Plus Closet is America’s first plus-size resale platform designed exclusively
                for plus-size women to buy and sell their new and like-new items.
            </p>
            <p>
                We specialize in brand name, new and like-new plus-size clothing, shoes, bags,
                and accessories — all at commercial retail prices discounted 50% to 75% off.
            </p>
            <p>
                Our mission is to promote body confidence and size-inclusive change. As a
                female-founded and run company, we’re focused on empowering women through
                fashion, community, and body-positive role models.
            </p>
            <p>
                Join us and be part of the Body Positive Fashion Movement.
            </p>
            <blockquote className="blockquote mt-4">
                <p><strong>“We are the change we want to see.”</strong></p>
                <footer className="blockquote-footer">Founder Tara Provino</footer>
            </blockquote>
        </div>
    )
}