-- Add 5 Draft Listings for Testing Admin Portal
-- Run this script in MySQL Workbench

USE plusclosetdb;

-- Get the admin user ID (or any existing user)
SET @reseller_id = (SELECT id FROM users WHERE username = 'admin' LIMIT 1);

-- If admin doesn't exist, use the first available user
SET @reseller_id = IFNULL(@reseller_id, (SELECT id FROM users LIMIT 1));

-- Get some lookup IDs for variety
SET @clothing_size_id = (SELECT id FROM clothing_sizes LIMIT 1);
SET @clothing_category_id = (SELECT id FROM clothing_categories LIMIT 1);
SET @shoe_size_id = (SELECT id FROM womens_shoe_sizes LIMIT 1);
SET @footwear_style_id = (SELECT id FROM footwear_styles LIMIT 1);
SET @bag_style_id = (SELECT id FROM bag_styles LIMIT 1);
SET @accessory_type_id = (SELECT id FROM accessory_types LIMIT 1);

-- Insert 5 Draft Listings

-- Listing 1: Fashion Item
INSERT INTO listings (title, brand, size, category, item_type, item_condition, description, price, status, reseller_id, clothing_category_id, clothing_size_id, created_at, updated_at)
VALUES ('Elegant Summer Dress','Zara','M','Clothing','Dress','Excellent Used Condition (EUC)','Beautiful floral summer dress, perfect for warm weather. Worn only twice, in excellent condition.',45.00,'DRAFT',@reseller_id,@clothing_category_id,@clothing_size_id,NOW(),NOW());
    
-- Listing 2: Shoes
INSERT INTO listings (title, brand, size, category, item_type, item_condition, description, price, status, reseller_id, footwear_style_id, womens_shoe_size_id, created_at, updated_at)
VALUES ('Classic Black Heels','Steve Madden','8','Footwear','Heels','New Without Tags (NWT)','Brand new black heels, never worn. Perfect for formal occasions or office wear.',65.00,'DRAFT',@reseller_id,@footwear_style_id,@shoe_size_id,NOW(),NOW());

-- Listing 3: Designer Bag
INSERT INTO listings (title, brand, size, category, item_type, item_condition, description, price, status, reseller_id, bag_style_id, created_at, updated_at)
VALUES ('Leather Crossbody Bag','Michael Kors','One Size','Bags','Crossbody','Excellent Used Condition (EUC)','Genuine leather crossbody bag in excellent condition. Minor wear on corners, otherwise perfect.',120.00,'DRAFT',@reseller_id,@bag_style_id,NOW(),NOW());

-- Listing 4: Accessories
INSERT INTO listings (title, brand, size, category, item_type, item_condition, description, price, status, reseller_id, accessory_type_id, created_at, updated_at)
VALUES ('Gold Statement Necklace','Kate Spade','One Size','Accessories','Jewelry','New With Tags (NWT)','Stunning gold statement necklace, brand new with tags. Perfect for special occasions.',35.00,'DRAFT',@reseller_id,@accessory_type_id,NOW(),NOW());

-- Listing 5: Fashion Item (Jacket)
INSERT INTO listings (title, brand, size, category, item_type, item_condition, description, price, status, reseller_id, clothing_category_id, clothing_size_id, created_at, updated_at)
VALUES ('Denim Jacket - Vintage Style','Levi''s','L','Clothing','Jacket','Excellent Used Condition (EUC)','Classic Levi''s denim jacket with vintage wash. Timeless piece in great condition.',55.00,'DRAFT',@reseller_id,@clothing_category_id,@clothing_size_id,NOW(),NOW());

-- Verify the listings were created
SELECT 
    id,
    title,
    brand,
    price,
    status,
    created_at
FROM listings
WHERE status = 'DRAFT'
ORDER BY created_at DESC
LIMIT 5;

-- Show summary
SELECT 
    'Draft listings added successfully!' as message,
    COUNT(*) as total_draft_listings
FROM listings
WHERE status = 'DRAFT';
