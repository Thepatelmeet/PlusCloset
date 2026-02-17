# Sale Tracking - How It Works

## Overview

When you mark a listing as "SOLD" in the Marketplace Operator Dashboard, the system automatically:
1. Updates the listing status to SOLD
2. Creates a Sale record in the database
3. Calculates the 20/80 commission split
4. Updates the sales analytics dashboard

## Automatic Sale Creation

### When Does It Happen?

A Sale record is automatically created when:
- An admin marks a listing as SOLD (single or bulk action)
- The listing was NOT already marked as SOLD (prevents duplicates)

### What Information Is Captured?

Each Sale record includes:
- **Listing**: The item that was sold
- **Reseller**: The person who listed the item
- **Buyer**: Currently set to reseller (placeholder for admin-marked sales)
- **Sale Price**: The listing price
- **Category**: Automatically determined from listing type
  - ClothingCategory → "Fashion"
  - FootwearStyle → "Shoes"
  - BagStyle → "Bags"
  - AccessoryType → "Accessories"
- **Marketplace Commission**: 20% of sale price (auto-calculated)
- **Reseller Commission**: 80% of sale price (auto-calculated)
- **Sale Date**: Current date/time

## How to Test

### Test Single Sale

1. Go to Marketplace Operator Dashboard
2. Click "Listing Management" tab
3. Find an ACTIVE listing
4. Click the "Mark as Sold" button (warning icon)
5. Go to "Sales Analytics" tab
6. You should see:
   - Total sales increased
   - Category breakdown updated
   - New entry in "Recent Sales" table

### Test Bulk Sales

1. Go to "Listing Management" tab
2. Select multiple ACTIVE listings (checkboxes)
3. Choose "Mark as Sold" from bulk actions dropdown
4. Click "Apply"
5. Go to "Sales Analytics" tab
6. All selected items should appear in sales data

### Verify in Database

```sql
-- Check sales records
SELECT 
    s.id,
    l.title as listing_title,
    s.sale_price,
    s.category,
    s.marketplace_commission,
    s.reseller_commission,
    s.sale_date
FROM sales s
JOIN listings l ON s.listing_id = l.id
ORDER BY s.sale_date DESC
LIMIT 10;

-- Check today's sales total
SELECT 
    COUNT(*) as total_sales,
    SUM(sale_price) as total_revenue,
    SUM(marketplace_commission) as marketplace_total,
    SUM(reseller_commission) as reseller_total
FROM sales
WHERE DATE(sale_date) = CURDATE();

-- Check sales by category
SELECT 
    category,
    COUNT(*) as count,
    SUM(sale_price) as total
FROM sales
WHERE DATE(sale_date) = CURDATE()
GROUP BY category;
```

## Commission Calculation

### Automatic Split (20/80)

The commission split is calculated automatically in the `Sale` model:

```java
@PrePersist
protected void onCreate() {
    saleDate = LocalDateTime.now();
    marketplaceCommission = salePrice * 0.20;  // 20%
    resellerCommission = salePrice * 0.80;     // 80%
}
```

### Example

```
Listing Price: $100.00
├── Marketplace Commission: $20.00 (20%)
└── Reseller Commission: $80.00 (80%)
```

## Category Determination

Categories are automatically determined from the listing's fields:

| Listing Field | Category |
|--------------|----------|
| `clothingCategory != null` | Fashion |
| `footwearStyle != null` | Shoes |
| `bagStyle != null` | Bags |
| `accessoryType != null` | Accessories |
| None of the above | Other |

## Important Notes

### Buyer Field

Currently, when an admin marks a listing as SOLD, the buyer is set to the reseller (placeholder). This is because:
- Admin-marked sales don't have an actual buyer
- It's a manual process, not a real purchase

**For Real Purchases:**
When you implement actual checkout/purchase functionality, you should create the Sale record with the real buyer:

```java
Sale sale = new Sale();
sale.setListing(listing);
sale.setBuyer(actualBuyer);  // The user who purchased
sale.setReseller(listing.getReseller());
sale.setSalePrice(listing.getPrice());
sale.setCategory(determineCategoryFromListing(listing));
saleRepository.save(sale);
```

### Duplicate Prevention

The system prevents duplicate sale records:
- Checks if listing is already SOLD before creating a sale
- Only creates a sale when status changes FROM something TO SOLD

### Error Handling

If sale creation fails:
- The listing status is still updated to SOLD
- An error is logged to the console
- The operation doesn't fail (graceful degradation)

## Troubleshooting

### Sales Not Showing in Dashboard

**Check:**
1. Listing was marked as SOLD (not just ACTIVE)
2. Sale record was created in database
3. Backend logs for errors
4. Dashboard is showing today's date

**Verify:**
```sql
-- Check if sale was created
SELECT * FROM sales 
WHERE listing_id = YOUR_LISTING_ID;

-- Check today's sales
SELECT * FROM sales 
WHERE DATE(sale_date) = CURDATE();
```

### Commission Not Calculating

**Check:**
1. Sale record has a sale_price
2. @PrePersist method is executing
3. Database columns allow NULL or have defaults

**Debug:**
Check backend logs for: "Sale record created for listing ID: X"

### Category Shows as "Other"

**Check:**
1. Listing has one of the category fields populated:
   - clothingCategory
   - footwearStyle
   - bagStyle
   - accessoryType
2. The field is not null in the database

**Fix:**
Update the listing to have a proper category field set.

## Real Purchase Integration

When you implement actual checkout/purchase functionality, use this pattern:

```java
@PostMapping("/api/purchase/{listingId}")
public ResponseEntity<?> purchaseListing(
        @PathVariable Long listingId,
        Authentication authentication) {
    
    // Get listing
    Listing listing = listingRepository.findById(listingId)
        .orElseThrow(() -> new RuntimeException("Listing not found"));
    
    // Get buyer (current user)
    User buyer = userRepository.findByUsername(authentication.getName())
        .orElseThrow(() -> new RuntimeException("User not found"));
    
    // Create sale record
    Sale sale = new Sale();
    sale.setListing(listing);
    sale.setBuyer(buyer);  // Real buyer
    sale.setReseller(listing.getReseller());
    sale.setSalePrice(listing.getPrice());
    sale.setCategory(determineCategoryFromListing(listing));
    
    saleRepository.save(sale);
    
    // Update listing status
    listing.setStatus(Listing.Status.SOLD);
    listingRepository.save(listing);
    
    // Track buyer for visitor stats
    visitorTrackingService.trackBuyer();
    
    return ResponseEntity.ok(Map.of(
        "message", "Purchase successful",
        "saleId", sale.getId()
    ));
}
```

## Dashboard Updates

After marking listings as SOLD:

1. **Overview Tab** updates:
   - Today's Sales
   - Marketplace Commission
   - Sold Items count

2. **Sales Analytics Tab** updates:
   - Total Sales
   - Commission breakdown
   - Category breakdown
   - Recent Sales table

3. **Listing Management Tab** updates:
   - Sold Items count
   - Listing status badge

## Summary

✅ **Automatic**: Sale records created automatically when marking as SOLD  
✅ **Commission**: 20/80 split calculated automatically  
✅ **Category**: Determined from listing fields  
✅ **Dashboard**: Updates immediately  
✅ **Bulk Support**: Works for single and bulk operations  
✅ **Error Safe**: Graceful failure handling  

---

**Need Help?**
- Check backend logs for "Sale record created"
- Verify database with SQL queries above
- Ensure listing has category fields populated
