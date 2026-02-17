/**
 * Filename: GuidePage.jsx
 * Purpose: A page meant to guide users on currently accepted sizes, categories,
 *          brands, and item conditions for submissions on the platform.
 *          Created based off of slide provided by the client.
 * 
 * Author: Jeff
 * Date: 2025-10-01
 */

import React from 'react';

const guideData = {
    "sizingGuide": {
        "title": "Plus Size Women's Clothing Conversions",
        "notes": "Numeric sizes (16, 18, 20, etc.) may be labeled with a 'W' (Women's) by the brand.",
        "sizes": [
            { "alpha": "1X", "numeric": "16" },
            { "alpha": "2X", "numeric": "18/20" },
            { "alpha": "3X", "numeric": "22/24" },
            { "alpha": "4X", "numeric": "26/28" },
            { "alpha": "5X", "numeric": "30/32" },
            { "alpha": "XXL", "numeric": "18/20" }
        ]
    },
    "clothingCategories": {
        "title": "Clothing Categories Accepted",
        "mainCategories": [
            "Dresses", "Skirts", "Tops", "Blazers", "Pants", "Jeans",
            "Sweaters/Cardigans/Wraps", "Jumpsuits/Rompers/One Piece"
        ]
    },
    "preferredBrands": {
        "title": "Preferred Brands",
        "brands": [
            "Adrienne Vittadini", "Alfani", "Ana", "Ann Klein", "Anthropologie", "Arianna Papell",
            "ASOS", "Calvin Klein", "Chaps", "Christian Siriano", "Cynthia Rowley", "Dia & Co",
            "DKNY", "Eileen Fisher", "Eloquii", "Evan-Picone", "Fashion to Figure", "Ganni",
            "Gap", "Girlfriend Collective", "Gloria Vanderbilt", "Good American", "J. Crew",
            "Jessica London", "Jones & Co", "Jones New York", "Karen Millen", "Kate Hill",
            "Kiyonna", "La Ligne", "Lane Bryant", "Liz Claiborne", "Liz & Co", "Loft",
            "London Times", "Madewell", "Mango", "Marina Rinaldi", "Max Studio", "Miaou",
            "Michael Kors", "Nicole Miller", "Nordstrom", "NY Collection", "Rachel Zoe",
            "Ralph Lauren", "Rebdolls", "Reformation", "Sag Harbor", "Simply Vera", "Skims",
            "Sonoma", "St Johns Bay", "Tahari", "Tanya Taylor", "Theory", "Torrid",
            "Universal Standard", "Veronica Beard", "Versace", "Vince", "Vince Camuto",
            "West Port", "Wray", "Zac & Rachel"
        ]
    },
    "footwearStyles": {
        "title": "Shoe Styles Accepted",
        "styles": [
            "Heels", "Wedges", "Flats", "Loafers", "Sandals", "Slingbacks",
            "Mules", "Booties", "Boots", "Sneakers"
        ]
    },
    "bagStyles": {
        "title": "Bag Styles Accepted",
        "styles": [
            "Handbags", "Clutches", "Satchels", "Totes", "Wallets", "Messenger"
        ]
    },
    "accessoryTypes": {
        "title": "Accessory Types Accepted",
        "types": [
            "Sunglasses", "Glasses", "Belts", "Jewelry", "Watches"
        ]
    },
    "conditionTiers": {
        "title": "Accepted Item Conditions",
        "tiers": [
            { "code": "NWT", "description": "New with Tags" },
            { "code": "NWOT", "description": "New without Tags" },
            { "code": "EUC", "description": "Excellent used Condition" }
        ]
    }
};

// Component for visual tags/pills
const Tag = ({ children }) => (
    <span className="badge bg-primary text-light m-1 p-2 rounded-pill fs-5">
        {children}
    </span>
);

// Component to handle the brand list formatting using Bootstrap grid system
const BrandList = ({ brands }) => {
    const colSize = Math.ceil(brands.length / 3);
    const col1 = brands.slice(0, colSize);
    const col2 = brands.slice(colSize, colSize * 2);
    const col3 = brands.slice(colSize * 2);

    return (
        <div className="row">
            <div className="col-lg-4 col-md-6">
                <ul className="list-unstyled">
                    {col1.map(brand => <li key={brand}>{brand}</li>)}
                </ul>
            </div>
            <div className="col-lg-4 col-md-6">
                <ul className="list-unstyled">
                    {col2.map(brand => <li key={brand}>{brand}</li>)}
                </ul>
            </div>
            <div className="col-lg-4 col-md-12">
                <ul className="list-unstyled">
                    {col3.map(brand => <li key={brand}>{brand}</li>)}
                </ul>
            </div>
        </div>
    );
};

const GuidePage = () => {
    return (
        // 'container' class provides responsive centering and padding
        <div className="container my-5">
            <h1 className="mb-4">Platform Submission Guide</h1>
            <p className="lead">This guide details the sizes, categories, and brands we accept, as well as the required condition for all items.</p>

            <hr className="my-4" />

            {/* Sizing Guide Section */}
            <section className="mb-5">
                <h2>{guideData.sizingGuide.title}</h2>
                {/* 'table' classes for styling and striped rows */}
                <table className="table table-striped table-bordered">
                    <thead className="table-dark">
                        <tr>
                            <th>Alpha Size</th>
                            <th>Equivalent Numeric Size (US)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {guideData.sizingGuide.sizes.map((size, index) => (
                            <tr key={index}>
                                <td><strong>{size.alpha}</strong></td>
                                <td>{size.numeric}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <p className="text-muted"><small>* {guideData.sizingGuide.notes}</small></p>
            </section>

            <hr className="my-4" />

            {/* Clothing Categories Section */}
            <section className="mb-5">
                <h2>{guideData.clothingCategories.title}</h2>
                <div className="d-flex flex-wrap">
                    {guideData.clothingCategories.mainCategories.map(cat => <Tag key={cat}>{cat}</Tag>)}
                </div>
            </section>

            <hr className="my-4" />

            {/* Item Conditions Section */}
            <section className="mb-5">
                <h2>{guideData.conditionTiers.title}</h2>
                <ul className="list-group list-group-flush">
                    {guideData.conditionTiers.tiers.map(tier => (
                        <li key={tier.code} className="list-group-item">
                            <span className="badge bg-primary me-2">{tier.code}</span>
                            {tier.description}
                        </li>
                    ))}
                </ul>
            </section>

            <hr className="my-4" />

            {/* Footwear, Bags, and Accessories Section */}
            <section className="mb-5">
                <h2>Accepted Styles and Accessories</h2>

                <h3 className="mt-3">{guideData.footwearStyles.title}</h3>
                <div className="d-flex flex-wrap mb-4">
                    {guideData.footwearStyles.styles.map(style => <Tag key={style}>{style}</Tag>)}
                </div>

                <h3 className="mt-3">{guideData.bagStyles.title}</h3>
                <div className="d-flex flex-wrap mb-4">
                    {guideData.bagStyles.styles.map(style => <Tag key={style}>{style}</Tag>)}
                </div>

                <h3 className="mt-3">{guideData.accessoryTypes.title}</h3>
                <div className="d-flex flex-wrap mb-4">
                    {guideData.accessoryTypes.types.map(type => <Tag key={type}>{type}</Tag>)}
                </div>
            </section>

            <hr className="my-4" />

            {/* Brands Section */}
            <section className="mb-5">
                <h2>{guideData.preferredBrands.title}</h2>
                <p>Items from these brands are highly sought after:</p>
                <BrandList brands={guideData.preferredBrands.brands} />
            </section>

        </div>
    );
};

export default GuidePage;