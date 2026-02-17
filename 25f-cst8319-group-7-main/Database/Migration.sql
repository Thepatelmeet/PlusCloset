-- =========================
-- MIGRATION SCRIPT
-- Purpose: Add brand, size, category fields and DRAFT status to listings table
-- Date: 2025-11-02
-- Requirements: SWF5, SWF7, SWF9
-- =========================

USE plusclosetdb;

-- Step 1: Add new columns to listings table
-- (If columns already exist, these will fail - that's OK)

ALTER TABLE listings
ADD COLUMN brand VARCHAR(100) NOT NULL DEFAULT 'Unknown' AFTER title,
ADD COLUMN size VARCHAR(50) NOT NULL DEFAULT 'N/A' AFTER brand,
ADD COLUMN category VARCHAR(50) NOT NULL DEFAULT 'Other' AFTER size;

-- Step 2: Remove default values (force explicit values for new listings)
ALTER TABLE listings
ALTER COLUMN brand DROP DEFAULT,
ALTER COLUMN size DROP DEFAULT,
ALTER COLUMN category DROP DEFAULT;

-- Step 3: Update status ENUM to include DRAFT
ALTER TABLE listings
MODIFY COLUMN status ENUM('DRAFT','PENDING','APPROVED','REJECTED','ACTIVE','SOLD') DEFAULT 'DRAFT';

-- Step 4: Update existing listings without brand/size/category (if any)
-- This is optional - adjust as needed for your existing data

-- Example: Set existing PENDING listings to have placeholder values
-- UPDATE listings
-- SET brand = 'To Be Updated',
--     size = 'To Be Updated',
--     category = 'To Be Updated'
-- WHERE brand = 'Unknown' OR size = 'N/A' OR category = 'Other';

-- =========================
-- VERIFICATION QUERIES
-- =========================

-- Check the updated table structure
DESCRIBE listings;

-- Check existing listings
SELECT id, title, brand, size, category, status, created_at
FROM listings
ORDER BY created_at DESC
LIMIT 10;

-- =========================
-- NOTES
-- =========================

-- Status Flow:
-- DRAFT    -> reseller saves incomplete listing (SWF9)
-- PENDING  -> reseller submits for review (SWF5)
-- APPROVED -> admin approves listing (shows as ACTIVE in SWF5)
-- ACTIVE   -> listing is live and visible to buyers (SWF5)
-- REJECTED -> admin rejects listing
-- SOLD     -> buyer purchases item (SWF5)

-- Required fields for SWF7:
-- - brand (text field)
-- - size (dropdown)
-- - category (dropdown)
-- - description (text area)
-- - price (numeric)
-- - photos (1-5 images, stored in listing_images table)
