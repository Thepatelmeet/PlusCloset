-- developer's note
-- some columns use ENUM for status/type fields to enforce data integrity
    -- ENUM is not database agnostic
    -- recommended using VARCHAR with CHECK constraints for production systems requiring database portability

-- DROP DATABASE IF EXISTS plusclosetdb;
CREATE DATABASE IF NOT EXISTS plusclosetdb;
USE plusclosetdb;
-- =========================
-- 1. USERS & ROLES (RBAC)
-- =========================

CREATE TABLE roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

-- =========================
-- 2. USERS TABLE
-- =========================

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,   
    last_name VARCHAR(100) NOT NULL,    
    telephone VARCHAR(20) NOT NULL,     
    -- columns (provider and provider_id) for google login
    provider VARCHAR(20) NOT NULL DEFAULT 'LOCAL',
    provider_id VARCHAR(255) UNIQUE,
    -- status column added for email verification and password reset
    status VARCHAR(20) NULL DEFAULT 'UNVERIFIED', -- UNVERIFIED, VERIFIED, SUSPENDED
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    -- constraint added for user status values
    CONSTRAINT chk_status CHECK (status IN ('UNVERIFIED','VERIFIED','SUSPENDED'))
);

-- ============================================
-- 2.1 This adds columns necessary for google login
-- ============================================

-- developer's note: these alterations are redundant (columns are inlcuded in the user table creation above), but keeping this for historical purposes

-- -- Add provider column
-- ALTER TABLE users
-- ADD COLUMN provider VARCHAR(20) NOT NULL DEFAULT 'LOCAL';
-- -- Add provider_id column (Google's sub)
-- ALTER TABLE users
-- ADD COLUMN provider_id VARCHAR(255) UNIQUE;

-- =========================
-- 3. USER_ROLES TABLE
-- =========================

-- Many-to-many: a user can have multiple roles
CREATE TABLE user_roles (
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
);

-- =========================
-- 4. LISTINGS & IMAGES
-- =========================

CREATE TABLE listings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    brand VARCHAR(100) NOT NULL,           -- SWF7: Brand field (required)
    size VARCHAR(50) NOT NULL,             -- SWF7: Size field (required)
    category VARCHAR(50) NOT NULL,         -- SWF7: Category field (required)
    item_type VARCHAR(100) NULL,
    item_condition VARCHAR(100) NULL,      -- SWF7: Condition field (required)
    description TEXT,                      -- SWF7: Description (required)
    price DECIMAL(10,2) NOT NULL,          -- SWF7: Price (required)
    status VARCHAR(20) DEFAULT 'DRAFT', -- SWF9: Added DRAFT status
    reseller_id BIGINT NOT NULL,
    approved_by BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    clothing_size_id BIGINT NULL,
    clothing_category_id BIGINT NULL,
    womens_shoe_size_id BIGINT NULL,
    footwear_style_id BIGINT NULL,
    bag_style_id BIGINT NULL,
    accessory_type_id BIGINT NULL,
    FOREIGN KEY (reseller_id) REFERENCES users(id),
    FOREIGN KEY (approved_by) REFERENCES users(id),
    CONSTRAINT chk_listing_status CHECK (status IN ('DRAFT','PENDING','ACTIVE','SOLD','REJECTED')),
    FOREIGN KEY (clothing_size_id) REFERENCES clothing_sizes(id),
    FOREIGN KEY (clothing_category_id) REFERENCES clothing_categories(id),
    FOREIGN KEY (womens_shoe_size_id) REFERENCES womens_shoe_sizes(id),
    FOREIGN KEY (footwear_style_id) REFERENCES footwear_styles(id),
    FOREIGN KEY (bag_style_id) REFERENCES bag_styles(id),
    FOREIGN KEY (accessory_type_id) REFERENCES accessory_types(id)
);

-- =========================
-- 5 LISTING FILES TABLE
-- =========================

-- one-to-many: a listing can have multiple files (images, thumbnails, etc.)
CREATE TABLE listing_files (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    listing_id BIGINT NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    file_type VARCHAR(50) NOT NULL, -- e.g. 'IMAGE', 'THUMBNAIL', 'OTHER'
    file_size BIGINT NOT NULL,
    is_main_image BOOLEAN NOT NULL DEFAULT FALSE,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (listing_id) REFERENCES listings(id) ON DELETE CASCADE,
    CONSTRAINT chk_file_type CHECK (file_type IN ('IMAGE','THUMBNAIL','OTHER'))
);

-- =========================
-- 6. Likes on a listing
-- =========================

CREATE TABLE likes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    listing_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_like (listing_id, user_id),
    FOREIGN KEY (listing_id) REFERENCES listings(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =========================
-- 7. Comments on a listing
-- =========================

CREATE TABLE comments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    listing_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (listing_id) REFERENCES listings(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =========================
-- 8. CART & CHECKOUT
-- =========================

CREATE TABLE carts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    status ENUM('ACTIVE','CHECKED_OUT') DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =========================
-- 9. CART ITEMS
-- =========================

CREATE TABLE cart_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cart_id BIGINT NOT NULL,
    listing_id BIGINT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
    FOREIGN KEY (listing_id) REFERENCES listings(id)
);

-- =========================
-- 10. PAYMENTS (SKELETON)
-- =========================

CREATE TABLE payments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cart_id BIGINT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    status ENUM('PENDING','SUCCESS','FAILED','TEST') DEFAULT 'PENDING',
    provider VARCHAR(100),
    transaction_ref VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE
);

-- =========================
-- 11. MESSAGING
-- =========================

CREATE TABLE messages (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    sender_id BIGINT NOT NULL,
    receiver_id BIGINT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP NULL,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =========================
-- 12. RESELLER PROFILE
-- =========================

CREATE TABLE reseller_profile (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,  -- references authenticated user
    state VARCHAR(50),
    about_me VARCHAR(255),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =========================
-- 13. EMAIL FOR USER RELATED NOTIFICATIONS
-- =========================

-- table will be used to employ a command pattern for sending out email notifications to users for various user-related events (e.g. verification, password reset)
CREATE TABLE email_user_notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    type VARCHAR(20) NOT NULL,   -- e.g. 'VERIFICATION', 'RESET_PASSWORD' 'MESSAGE'
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    reason TEXT NULL,            -- optional (e.g. strike reason, error message)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    sent_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =========================
-- 14. TABLE FOR VERIFICATION TOKENS
-- =========================

-- verification tokens can be deleted automatically with a scheduled job
CREATE TABLE user_verification_tokens (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    token VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =========================
-- 15. Table for Listing Related Notifications
-- =========================

CREATE TABLE email_listings_notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    listing_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    type VARCHAR(20) NOT NULL,   -- 'ACTIVE', 'SOLD', 'REJECTED'
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING', -- send status
    reason TEXT NULL,            -- optional (e.g. strike reason, error message)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    sent_at TIMESTAMP NULL,      -- will need a method to confirm email was sent successfully
    FOREIGN KEY (listing_id) REFERENCES listings(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create the user (local access only)
    -- will fail if user already exists
CREATE USER IF NOT EXISTS 'plusclosetadmin'@'localhost' IDENTIFIED BY 'password';

-- Grant full privileges on your schema
GRANT ALL PRIVILEGES ON plusclosetdb.* TO 'plusclosetadmin'@'localhost';

-- Apply changes
FLUSH PRIVILEGES;

-- Creates user that connect from any host
-- CREATE USER 'plusclosetadmin'@'%' IDENTIFIED BY 'password';
-- GRANT ALL PRIVILEGES ON plusclosetdb.* TO 'plusclosetadmin'@'%';


-- =========================
-- RESELLER PROFILE
-- =========================


