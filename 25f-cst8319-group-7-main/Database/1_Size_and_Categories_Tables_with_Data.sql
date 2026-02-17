-- Developer's NOTE:
    -- This SQL script creates the tables for clothing sizes, footwear sizes, categories, footwear styles, bag styles, and accessory types.
        -- It also populates these tables with initial data to support the Plus Closet application.
        -- The tables are meant for drop down menu selections for creating and filtering listings.
        -- The idea is that these tables can be expanded in the future as needed.
    -- RUN these scripts in order in your SQL CLI or GUI tool like MySQL Workbench.

DROP DATABASE IF EXISTS plusclosetdb;
CREATE DATABASE IF NOT EXISTS plusclosetdb;

use plusclosetdb;

-- =========================
-- Sizes (plus-size clothing)
-- =========================

CREATE TABLE clothing_sizes (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    alpha_label VARCHAR(10) NOT NULL,     -- e.g. "1X"
    numeric_label VARCHAR(20) NOT NULL,   -- e.g. "16" or "18/20"
    display_name VARCHAR(50) NOT NULL,    -- e.g. "1X 16"
    version INT NOT NULL DEFAULT 0        -- for optimistic locking
);

-- =========================
-- Clothing Sizes Data
-- =========================

INSERT INTO clothing_sizes (alpha_label, numeric_label, display_name) VALUES
('1X', '16', '1X 16'),
('2X', '18/20', '2X 18/20'),
('3X', '22/24', '3X 22/24'),
('4X', '26/28', '4X 26/28'),
('5X', '30/32', '5X 30/32'),
('XXL', '18/20', 'XXL 18/20');

-- =========================
-- Clothing categories
-- =========================

CREATE TABLE clothing_categories (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,           -- e.g. "Dresses", "Tops"
    version INT NOT NULL DEFAULT 0
);

-- =========================
-- Clothing categories Data
-- =========================

INSERT INTO clothing_categories (name) VALUES
('Dresses'), ('Skirts'), ('Tops'), ('Blazers'),
('Pants'), ('Jeans'), ('Sweaters'), ('Cardigans'), ('Wraps'),
('Jumpsuits'), ('Rompers'), ('One Piece'), ('Outerwear'),
('Jackets'), ('Coats'), ('Activewear');

-- =========================
-- Footwear styles
-- =========================

CREATE TABLE footwear_styles (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,           -- e.g. "Heels", "Boots"
    version INT NOT NULL DEFAULT 0
);

INSERT INTO footwear_styles (name) VALUES
('Heels'), ('Wedges'), ('Flats'), ('Loafers'),
('Sandals'), ('Slingbacks'), ('Mules'),
('Booties'), ('Boots'), ('Sneakers');

-- =========================
-- Bag styles
-- =========================

CREATE TABLE bag_styles (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,           -- e.g. "Handbags", "Totes"
    version INT NOT NULL DEFAULT 0
);

INSERT INTO bag_styles (name) VALUES
('Handbags'), ('Clutches'), ('Satchels'),
('Totes'), ('Wallets'), ('Messenger');

-- =========================
-- Accessory types
-- =========================

CREATE TABLE accessory_types (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,           -- e.g. "Sunglasses", "Jewelry"
    version INT NOT NULL DEFAULT 0
);

-- =========================
-- Accessory types Data
-- =========================

INSERT INTO accessory_types (name) VALUES
('Sunglasses'), ('Glasses'), ('Belts'),
('Jewelry'), ('Watches');

-- =========================
-- US Women's Shoe Sizes
-- =========================

CREATE TABLE womens_shoe_sizes (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    us_size VARCHAR(10) NOT NULL,         -- e.g. "6", "6.5", "7", "7.5"
    foot_length_cm DECIMAL(4,1),          -- optional: approximate cm length
    display_name VARCHAR(20) NOT NULL,    -- e.g. "US 7.5"
    version INT NOT NULL DEFAULT 0
);

-- =========================
-- US Women's Shoe Sizes Data
-- =========================

INSERT INTO womens_shoe_sizes (us_size, foot_length_cm, display_name) VALUES
('5', 22.0, 'US 5'),
('5.5', 22.5, 'US 5.5'),
('6', 23.0, 'US 6'),
('6.5', 23.5, 'US 6.5'),
('7', 24.0, 'US 7'),
('7.5', 24.5, 'US 7.5'),
('8', 25.0, 'US 8'),
('8.5', 25.5, 'US 8.5'),
('9', 26.0, 'US 9'),
('9.5', 26.5, 'US 9.5'),
('10', 27.0, 'US 10'),
('11', 28.0, 'US 11'),
('12', 29.0, 'US 12');

