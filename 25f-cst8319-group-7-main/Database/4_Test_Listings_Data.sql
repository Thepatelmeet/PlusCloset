-- Test Listings Data for Plus Closet
-- This file adds sample listings for testing the frontend features
-- Requirements: SWF5, SWF7, SWF9

USE plusclosetdb;

-- First, let's check if we have users (we need reseller_id)
-- Assuming user with id=1 exists as a reseller

-- ========================================
-- ACTIVE LISTINGS (SWF5: Active Listings)
-- ========================================

INSERT INTO listings (title, brand, size, category, description, price, status, reseller_id, created_at, updated_at)
VALUES
('Blue Summer Dress', 'Lane Bryant', '2X', 'dresses', 'Beautiful blue summer dress, worn only twice. Perfect condition!', 45.00, 'ACTIVE', 1, '2025-01-15 10:30:00', '2025-01-15 10:30:00'),
('Black Leather Jacket', 'Torrid', '3X', 'outerwear', 'Genuine leather jacket in excellent condition. Very stylish!', 120.00, 'ACTIVE', 1, '2025-01-10 14:20:00', '2025-01-10 14:20:00'),
('Red Evening Gown', 'David\'s Bridal', '1X', 'dresses', 'Elegant red evening gown, perfect for special occasions.', 85.00, 'ACTIVE', 1, '2025-01-08 09:15:00', '2025-01-08 09:15:00'),
('Floral Maxi Dress', 'Old Navy', '2X', 'dresses', 'Comfortable floral maxi dress for summer.', 35.00, 'ACTIVE', 1, '2025-01-12 16:45:00', '2025-01-12 16:45:00'),
('Denim Jeans', 'Levi\'s', '3X', 'bottoms', 'Classic denim jeans, like new condition.', 55.00, 'ACTIVE', 1, '2025-01-14 11:20:00', '2025-01-14 11:20:00');

-- ========================================
-- Update reseller id from 1 (admin) to 3 (reseller id)
-- ========================================

UPDATE listings SET reseller_id = 3 WHERE reseller_id = 1;

-- ========================================
-- PENDING LISTINGS (SWF5: Pending Listings)
-- ========================================

INSERT INTO listings (title, brand, size, category, description, price, status, reseller_id, created_at, updated_at)
VALUES
('White T-Shirt', 'Gap', '2X', 'tops', 'Basic white t-shirt, excellent quality cotton.', 25.00, 'PENDING', 1, '2025-01-20 08:30:00', '2025-01-20 08:30:00'),
('Gray Hoodie', 'Nike', '4X', 'tops', 'Comfortable gray hoodie with front pocket.', 55.00, 'PENDING', 1, '2025-01-19 13:10:00', '2025-01-19 13:10:00'),
('Brown Boots', 'Naturalizer', '10W', 'shoes', 'Brown leather boots, gently used.', 75.00, 'PENDING', 1, '2025-01-21 10:00:00', '2025-01-21 10:00:00');

-- ========================================
-- SOLD ITEMS (SWF5: Sold Items)
-- ========================================

INSERT INTO listings (title, brand, size, category, description, price, status, reseller_id, created_at, updated_at)
VALUES
('Pink Sweater', 'J.Crew', '2X', 'tops', 'Soft pink sweater, perfect for fall.', 40.00, 'SOLD', 1, '2025-01-05 09:30:00', '2025-01-12 15:20:00'),
('Green Pants', 'Chico\'s', '3X', 'bottoms', 'Comfortable green dress pants.', 35.00, 'SOLD', 1, '2024-12-28 14:15:00', '2025-01-05 11:30:00'),
('Striped Blouse', 'Ann Taylor', '1X', 'tops', 'Professional striped blouse for work.', 30.00, 'SOLD', 1, '2024-12-20 10:00:00', '2025-01-02 16:45:00');

-- ========================================
-- DRAFT LISTINGS (SWF9: Draft Listings)
-- ========================================

INSERT INTO listings (title, brand, size, category, description, price, status, reseller_id, created_at, updated_at)
VALUES
('Black Blazer', 'Calvin Klein', '2X', 'outerwear', 'Professional black blazer for office wear.', 65.00, 'DRAFT', 1, '2025-01-18 12:00:00', '2025-01-18 12:00:00'),
('Floral Skirt', 'Zara', '3X', 'bottoms', '', 0.00, 'DRAFT', 1, '2025-01-17 15:30:00', '2025-01-17 15:30:00'),
('Casual Sneakers', 'Adidas', '9W', 'shoes', 'White casual sneakers, like new.', 45.00, 'DRAFT', 1, '2025-01-16 09:45:00', '2025-01-16 09:45:00'),
('Summer Hat', '', '2X', 'accessories', 'Beach hat for summer', 20.00, 'DRAFT', 1, '2025-01-15 14:20:00', '2025-01-15 14:20:00');

-- ========================================
-- REJECTED LISTINGS (for completeness)
-- ========================================

INSERT INTO listings (title, brand, size, category, description, price, status, reseller_id, created_at, updated_at)
VALUES
('Vintage Coat', 'Unknown', '2X', 'outerwear', 'Old vintage coat', 100.00, 'REJECTED', 1, '2025-01-10 10:00:00', '2025-01-11 09:00:00');

-- ========================================
-- Summary
-- ========================================
-- Total listings created:
--   - 5 ACTIVE (visible to buyers)
--   - 3 PENDING (waiting for approval)
--   - 3 SOLD (purchase history)
--   - 4 DRAFT (incomplete/saved drafts)
--   - 1 REJECTED
-- Total: 16 listings

-- ===========================================================
-- Update listings to match correct lookup IDs
-- ===========================================================



-- ===========================================================
-- Ensure lookup tables have the needed values
-- ===========================================================

-- -- Clothing Sizes
-- INSERT IGNORE INTO clothing_sizes (alpha_label, numeric_label, display_name)
-- VALUES
-- ('1X', '16', '1X 16'),
-- ('2X', '18/20', '2X 18/20'),
-- ('3X', '22/24', '3X 22/24');

-- -- Clothing Categories
-- INSERT IGNORE INTO clothing_categories (name) VALUES
-- ('dresses'), ('outerwear'), ('bottoms');


-- -- Update clothing sizes
-- UPDATE listings
-- SET clothing_size_id = (
--     SELECT id
--     FROM clothing_sizes
--     WHERE alpha_label = listings.size
-- )
-- WHERE size IN ('1X', '2X', '3X');

-- -- Update clothing categories
-- UPDATE listings
-- SET clothing_category_id = (
--     SELECT id
--     FROM clothing_categories
--     WHERE name = listings.category
-- )
-- WHERE category IN ('dresses', 'outerwear', 'bottoms');

-- ===========================================================
-- Verify updates
-- ===========================================================

-- SELECT id, title, size, category, clothing_size_id, clothing_category_id
-- FROM listings
-- ORDER BY id;

-- ===========================================================
-- Add more listing items to test footwear, bag, accessory
-- ===========================================================


-- ===========================================================
-- Footwear Listings
-- ===========================================================

INSERT INTO listings 
(title, brand, size, category, description, price, status, reseller_id, clothing_size_id, womens_shoe_size_id, footwear_style_id, created_at, updated_at)
VALUES
('Red Heels', 'Nine West', '7', 'shoes', 'Elegant red heels, perfect for evening.', 75.00, 'ACTIVE', 3,
NULL, 
(SELECT id FROM womens_shoe_sizes WHERE us_size='7'),
(SELECT id FROM footwear_styles WHERE name='Heels'),
NOW(), NOW()
),
('Brown Boots', 'Timberland', '8', 'shoes', 'Durable brown boots, great for winter.', 120.00, 'ACTIVE', 3,
NULL,
(SELECT id FROM womens_shoe_sizes WHERE us_size='8'),
(SELECT id FROM footwear_styles WHERE name='Boots'),
NOW(), NOW()
);


-- ===========================================================
-- Bag Listings
-- ===========================================================

INSERT INTO listings 
(title, brand, size, category, description, price, status, reseller_id, bag_style_id, created_at, updated_at)
VALUES
('Leather Handbag', 'Coach', 'M', 'bags', 'Stylish leather handbag.', 150.00, 'ACTIVE', 3,
(SELECT id FROM bag_styles WHERE name='Handbags'),
NOW(), NOW()
),
('Canvas', 'L.L.Bean', 'L', 'bags', 'Durable canvas tote for everyday use.', 40.00, 'ACTIVE', 3,
(SELECT id FROM bag_styles WHERE name='Totes'),
NOW(), NOW()
);

-- ===========================================================
-- Accessory Listings
-- ===========================================================

INSERT INTO listings 
(title, brand, size, category, description, price, status, reseller_id, accessory_type_id, created_at, updated_at)
VALUES
('Gold Watch', 'Fossil', 'One Size', 'accessories', 'Elegant gold watch, like new.', 120.00, 'ACTIVE', 3,
(SELECT id FROM accessory_types WHERE name='Watches'),
NOW(), NOW()
),
('Nice Sunglasses', 'Ray-Ban', 'One Size', 'accessories', 'Classic aviator sunglasses.', 90.00, 'ACTIVE', 3,
(SELECT id FROM accessory_types WHERE name='Sunglasses'),
NOW(), NOW()
);

