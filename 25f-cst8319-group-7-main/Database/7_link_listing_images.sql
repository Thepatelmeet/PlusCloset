-- ============================================================
-- 7_link_listing_images.sql
-- Links existing image files on disk to listings in the DB.
-- Images live in frontend/public/images/listings/
-- The path stored is /images/listings/<filename>
-- FileServeController serves them at /api/files/images/listings/<filename>
-- ============================================================

USE plusclosetdb;

-- Clear any existing entries first (safe re-run)
DELETE FROM listing_images;

-- ============================================================
-- ACTIVE LISTINGS (ids 1-5, 17-22)
-- ============================================================

-- 1: Blue Summer Dress (dresses)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/1b81de17-3c6e-483a-b163-0689e0178bab.jpg', 1),
('/images/listings/ce1ff79b-961d-4e78-b271-5d52f97d59a9.jpg', 1);

-- 2: Black Leather Jacket (outerwear)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/27b30903-c6ee-46e8-abf3-544a87c4b6ff.jpg', 2),
('/images/listings/c8c3bb27-d054-42d7-a75c-db950a3af6e2.jpg', 2);

-- 3: Red Evening Gown (dresses)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/8c19a66a-b707-4011-acb0-78bae69a04a7.jpg', 3),
('/images/listings/f2c030f1-6528-4802-aafc-e1012cf6fc37.jpg', 3);

-- 4: Floral Maxi Dress (dresses)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/1bc5b1d7-9981-47c5-8ac0-419da74d21c9.jpg', 4),
('/images/listings/856027f5-9d2c-4ac2-b2c2-e7376e682ace.jpg', 4);

-- 5: Denim Jeans (bottoms)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/17a14344-4717-48c3-859a-523095951adf.jpg', 5),
('/images/listings/4ce5e139-43a4-4a1c-b94c-1217f71efb47.jpg', 5);

-- 6: White T-Shirt (tops, PENDING)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/55765d4c-3c72-4811-85fe-77e3a2c93847.jpg', 6);

-- 7: Gray Hoodie (tops, PENDING)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/8ab87899-48a8-478f-a9f3-61aba51509d5.jpg', 7);

-- 8: Brown Boots (shoes, PENDING)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/8dc6c01d-1c04-4d5f-a89a-619f5af0aa25.jpg', 8);

-- 9: Pink Sweater (tops, SOLD)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/a67ad7a7-eeb3-4fd3-a99d-5a3d9ebb7954.jpg', 9);

-- 10: Green Pants (bottoms, SOLD)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/3ec86d7b-558f-46b1-aca7-53501912ab2e.jpg', 10);

-- 11: Striped Blouse (tops, SOLD)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/49affcf3-1a0f-4769-b6be-f670a29722a2.jpg', 11);

-- 12: Black Blazer (outerwear, DRAFT)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/acbd3a99-4f82-47dd-96d7-6dbbd5bdb455.jpg', 12);

-- 13: Floral Skirt (bottoms, DRAFT)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/bf57ee25-fd9f-42da-be22-26005dd88472.jpg', 13);

-- 14: Casual Sneakers (shoes, DRAFT)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/ce062297-5541-4d3a-afb4-5129aaa4b115.jpg', 14);

-- 15: Summer Hat (accessories, DRAFT)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/95f03a2f-6ffa-4da4-8df8-848e6d8d0c00.jpg', 15);

-- 16: Vintage Coat (outerwear, REJECTED)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/230c27c4-f20d-4704-a1fb-f7d443160930.jpg', 16);

-- 17: Red Heels (shoes, ACTIVE)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/1ed7a50b-7b79-4e7d-b628-86dee4b34042.jpg', 17),
('/images/listings/55604833-2b38-4a15-a6ec-2e376b85bb05.jpg', 17);

-- 18: Brown Boots (shoes, ACTIVE)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/fc1064cf-2cb4-42b5-9abd-3b20a01c1ce6.jpg', 18);

-- 19: Leather Handbag (bags, ACTIVE)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/1b52b298-de3b-4f4a-bee4-c042a00e9c5e.jpeg', 19),
('/images/listings/e4b95dc4-aae1-4a8e-bbe1-26d672ae5ec2.jpeg', 19);

-- 20: Canvas Tote (bags, ACTIVE)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/ce1ff79b-961d-4e78-b271-5d52f97d59a9.jpg', 20);

-- 21: Gold Watch (accessories, ACTIVE)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/8c19a66a-b707-4011-acb0-78bae69a04a7.jpg', 21);

-- 22: Nice Sunglasses (accessories, ACTIVE)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/95f03a2f-6ffa-4da4-8df8-848e6d8d0c00.jpg', 22);

-- 23-27: Draft listings (reuse some images)
INSERT INTO listing_images (path, listing_id) VALUES
('/images/listings/1b81de17-3c6e-483a-b163-0689e0178bab.jpg', 23),
('/images/listings/1ed7a50b-7b79-4e7d-b628-86dee4b34042.jpg', 24),
('/images/listings/1b52b298-de3b-4f4a-bee4-c042a00e9c5e.jpeg', 25),
('/images/listings/95f03a2f-6ffa-4da4-8df8-848e6d8d0c00.jpg', 26),
('/images/listings/27b30903-c6ee-46e8-abf3-544a87c4b6ff.jpg', 27);

-- ============================================================
-- Verify
-- ============================================================
SELECT li.listing_id, l.title, COUNT(li.id) AS image_count
FROM listing_images li
JOIN listings l ON l.id = li.listing_id
GROUP BY li.listing_id, l.title
ORDER BY li.listing_id;
