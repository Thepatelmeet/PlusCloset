#!/bin/bash

# 测试图片上传功能
echo "🧪 Testing Image Upload Functionality"
echo "======================================"
echo ""

# 1. 上传图片到服务器
echo "📤 Step 1: Uploading test image..."
UPLOAD_RESPONSE=$(curl -s -X POST \
  http://localhost:8080/api/upload/image \
  -F "file=@frontend/public/images/listings/boot1.jpg")

echo "Upload Response: $UPLOAD_RESPONSE"
IMAGE_PATH=$(echo $UPLOAD_RESPONSE | grep -o '"/images/listings/[^"]*"' | tr -d '"')
echo "Image Path: $IMAGE_PATH"
echo ""

# 2. 创建带图片的listing
echo "📝 Step 2: Creating listing with image..."
CREATE_RESPONSE=$(curl -s -X POST \
  http://localhost:8080/api/listings/with-images \
  -H "Content-Type: application/json" \
  -d "{
    \"title\": \"Test Boots\",
    \"brand\": \"Test Brand\",
    \"size\": \"2X, 18, 20\",
    \"category\": \"Shoes\",
    \"itemType\": \"Boots\",
    \"condition\": \"New with Tags (NWT)\",
    \"description\": \"This is a test listing created via script to demonstrate image upload functionality.\",
    \"price\": 99.99,
    \"status\": \"ACTIVE\",
    \"resellerId\": 1,
    \"imagePaths\": [\"$IMAGE_PATH\"]
  }")

echo "Create Response: $CREATE_RESPONSE"
LISTING_ID=$(echo $CREATE_RESPONSE | grep -o '"id":[0-9]*' | grep -o '[0-9]*')
echo ""

# 3. 验证
echo "✅ Step 3: Verification"
echo "----------------------"
echo "Listing ID: $LISTING_ID"
echo ""
echo "📂 Check uploaded image in filesystem:"
ls -lh frontend/public/images/listings/ | grep -v "boot[0-9]"
echo ""
echo "🌐 View listing in browser:"
echo "   - My Listings: http://localhost:5173/my-listings"
echo "   - Public Listings: http://localhost:5173/listings"
echo ""
echo "✅ Test completed!"
