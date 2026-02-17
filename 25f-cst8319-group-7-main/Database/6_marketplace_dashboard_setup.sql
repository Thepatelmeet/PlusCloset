-- Marketplace Operator Dashboard - Database Setup
-- Run this script in MySQL Workbench to create the required tables

USE plusclosetdb;

-- Create sales table
CREATE TABLE IF NOT EXISTS sales (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    listing_id BIGINT NOT NULL,
    buyer_id BIGINT NOT NULL,
    reseller_id BIGINT NOT NULL,
    sale_price DOUBLE NOT NULL,
    marketplace_commission DOUBLE NOT NULL,
    reseller_commission DOUBLE NOT NULL,
    sale_date DATETIME NOT NULL,
    category VARCHAR(50),
    FOREIGN KEY (listing_id) REFERENCES listings(id) ON DELETE CASCADE,
    FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (reseller_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create visitor_stats table
CREATE TABLE IF NOT EXISTS visitor_stats (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    date DATE NOT NULL UNIQUE,
    visitor_count INT NOT NULL DEFAULT 0,
    buyer_count INT NOT NULL DEFAULT 0,
    new_reseller_count INT NOT NULL DEFAULT 0
);

-- Create indexes for better performance
CREATE INDEX idx_sales_date ON sales(sale_date);
CREATE INDEX idx_sales_category ON sales(category);
CREATE INDEX idx_sales_listing ON sales(listing_id);
CREATE INDEX idx_visitor_stats_date ON visitor_stats(date);

-- Insert sample data for testing (optional)
-- Uncomment the following lines to add test data

/*
-- Sample sales data
INSERT INTO sales (listing_id, buyer_id, reseller_id, sale_price, marketplace_commission, reseller_commission, sale_date, category)
SELECT 
    l.id,
    (SELECT id FROM users WHERE username != l.reseller_id LIMIT 1) as buyer_id,
    l.reseller_id,
    l.price,
    l.price * 0.20,
    l.price * 0.80,
    NOW(),
    CASE 
        WHEN l.clothing_category_id IS NOT NULL THEN 'Fashion'
        WHEN l.footwear_style_id IS NOT NULL THEN 'Shoes'
        WHEN l.bag_style_id IS NOT NULL THEN 'Bags'
        WHEN l.accessory_type_id IS NOT NULL THEN 'Accessories'
        ELSE 'Other'
    END as category
FROM listings l
WHERE l.status = 'SOLD'
LIMIT 10;

-- Sample visitor stats for today
INSERT INTO visitor_stats (date, visitor_count, buyer_count, new_reseller_count)
VALUES (CURDATE(), 150, 25, 3)
ON DUPLICATE KEY UPDATE 
    visitor_count = visitor_count + 1;
*/

-- Verify tables were created
SELECT 'Sales table created' as status, COUNT(*) as row_count FROM sales
UNION ALL
SELECT 'Visitor stats table created' as status, COUNT(*) as row_count FROM visitor_stats;

-- Show table structures
DESCRIBE sales;
DESCRIBE visitor_stats;
