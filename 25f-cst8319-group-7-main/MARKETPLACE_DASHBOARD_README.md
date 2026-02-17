# Marketplace Operator Dashboard - Setup & Usage Guide

## 🎯 Overview

The Marketplace Operator Dashboard provides comprehensive analytics and management tools for the Plus Closet marketplace, including:

- **Sales Analytics**: Track daily sales with automatic 20/80 commission split
- **Visitor Statistics**: Monitor site traffic and buyer conversion rates
- **Reseller Onboarding**: Track new reseller registrations
- **Listing Management**: Manage all marketplace listings

## 📋 Prerequisites

- MySQL database running
- Backend Spring Boot application
- Frontend React application
- Admin user with ROLE_ADMIN

## 🚀 Quick Setup

### Step 1: Database Setup

Run the SQL setup script in MySQL Workbench:

```bash
# Navigate to the database folder
cd database

# Run the setup script in MySQL Workbench
# File: marketplace_dashboard_setup.sql
```

Or manually execute:

```sql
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
    FOREIGN KEY (listing_id) REFERENCES listings(id),
    FOREIGN KEY (buyer_id) REFERENCES users(id),
    FOREIGN KEY (reseller_id) REFERENCES users(id)
);

-- Create visitor_stats table
CREATE TABLE IF NOT EXISTS visitor_stats (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    date DATE NOT NULL UNIQUE,
    visitor_count INT NOT NULL DEFAULT 0,
    buyer_count INT NOT NULL DEFAULT 0,
    new_reseller_count INT NOT NULL DEFAULT 0
);

-- Create indexes
CREATE INDEX idx_sales_date ON sales(sale_date);
CREATE INDEX idx_sales_category ON sales(category);
CREATE INDEX idx_visitor_stats_date ON visitor_stats(date);
```

### Step 2: Restart Backend

Restart your Spring Boot application to load the new models and repositories.

```bash
# Stop the backend if running
# Restart using your IDE or:
cd backend
mvn spring-boot:run
```

### Step 3: Verify Setup

1. Log in as admin (username: `admin`, password: `admin123`)
2. Click "Marketplace Operator Dashboard" button
3. You should see the new dashboard with 4 tabs

## 📊 Dashboard Features

### 1. Overview Tab

**Quick Stats:**
- Today's total sales
- Marketplace commission (20%)
- Visitor count
- Total resellers

**Listing Statistics:**
- Total listings
- Active listings
- Draft listings
- Sold items

### 2. Sales Analytics Tab

**Sales Summary:**
- Total sales today
- Marketplace commission (20%)
- Reseller commission (80%)
- Average sale price

**Category Breakdown:**
- Fashion sales
- Shoes sales
- Bags sales
- Accessories sales

**Recent Sales Table:**
- Item details
- Sale price
- Commission split
- Reseller information
- Sale date/time

### 3. Visitors & Resellers Tab

**Visitor Statistics:**
- Total visitors today
- Buyers today
- Conversion rate

**Reseller Onboarding:**
- Total resellers
- New resellers this week
- New resellers today

### 4. Listing Management Tab

**Features:**
- Search listings
- Filter by status
- Sort by various fields
- Bulk actions (Activate, Mark as Sold)
- Individual listing actions
- Pagination

## 🔧 API Endpoints

### Dashboard Overview
```
GET /api/admin/dashboard/overview
```
Returns comprehensive dashboard data.

### Sales Analytics
```
GET /api/admin/dashboard/sales-today
GET /api/admin/dashboard/sales?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
```

### Visitor Statistics
```
GET /api/admin/dashboard/visitors-today
GET /api/admin/dashboard/visitors?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
```

### Reseller Statistics
```
GET /api/admin/dashboard/reseller-stats
```

## 💰 Commission Calculation

### Automatic Split (20/80)

When an item is sold:
- **Marketplace**: 20% of sale price
- **Reseller**: 80% of sale price

Example:
```
Sale Price: $100.00
├── Marketplace Commission: $20.00 (20%)
└── Reseller Commission: $80.00 (80%)
```

### Implementation

The commission split is calculated automatically in the `Sale` model's `@PrePersist` method:

```java
@PrePersist
protected void onCreate() {
    saleDate = LocalDateTime.now();
    marketplaceCommission = salePrice * 0.20;
    resellerCommission = salePrice * 0.80;
}
```

## 📝 Creating Sales Records

### When a Purchase is Completed

You need to create a Sale record when a listing is sold. Add this to your purchase/checkout controller:

```java
@PostMapping("/api/purchase/{listingId}")
public ResponseEntity<?> purchaseListing(
        @PathVariable Long listingId,
        Authentication authentication) {
    
    // Get listing
    Listing listing = listingRepository.findById(listingId)
        .orElseThrow(() -> new RuntimeException("Listing not found"));
    
    // Get buyer
    User buyer = userRepository.findByUsername(authentication.getName())
        .orElseThrow(() -> new RuntimeException("User not found"));
    
    // Create sale record
    Sale sale = new Sale();
    sale.setListing(listing);
    sale.setBuyer(buyer);
    sale.setReseller(listing.getReseller());
    sale.setSalePrice(listing.getPrice());
    sale.setCategory(determineCategoryFromListing(listing));
    
    saleRepository.save(sale);
    
    // Update listing status
    listing.setStatus(Listing.Status.SOLD);
    listingRepository.save(listing);
    
    return ResponseEntity.ok(Map.of("message", "Purchase successful"));
}

private String determineCategoryFromListing(Listing listing) {
    if (listing.getClothingCategory() != null) return "Fashion";
    if (listing.getFootwearStyle() != null) return "Shoes";
    if (listing.getBagStyle() != null) return "Bags";
    if (listing.getAccessoryType() != null) return "Accessories";
    return "Other";
}
```

## 📈 Tracking Visitors

### Visitor Tracking Service

Create a service to track visitors:

```java
@Component
public class VisitorTrackingService {
    
    @Autowired
    private VisitorStatsRepository visitorStatsRepository;
    
    public void trackVisitor() {
        LocalDate today = LocalDate.now();
        VisitorStats stats = visitorStatsRepository.findByDate(today)
            .orElse(new VisitorStats());
        
        if (stats.getDate() == null) {
            stats.setDate(today);
        }
        
        stats.setVisitorCount(stats.getVisitorCount() + 1);
        visitorStatsRepository.save(stats);
    }
    
    public void trackBuyer() {
        LocalDate today = LocalDate.now();
        VisitorStats stats = visitorStatsRepository.findByDate(today)
            .orElseThrow(() -> new RuntimeException("Stats not found"));
        
        stats.setBuyerCount(stats.getBuyerCount() + 1);
        visitorStatsRepository.save(stats);
    }
    
    public void trackNewReseller() {
        LocalDate today = LocalDate.now();
        VisitorStats stats = visitorStatsRepository.findByDate(today)
            .orElse(new VisitorStats());
        
        if (stats.getDate() == null) {
            stats.setDate(today);
        }
        
        stats.setNewResellerCount(stats.getNewResellerCount() + 1);
        visitorStatsRepository.save(stats);
    }
}
```

### When to Call Tracking Methods

- `trackVisitor()` - On every page load (use interceptor or filter)
- `trackBuyer()` - When a purchase is completed
- `trackNewReseller()` - When a user registers as a reseller

## 🧪 Testing

### Test Checklist

- [ ] Database tables created successfully
- [ ] Backend starts without errors
- [ ] All API endpoints return data
- [ ] Dashboard displays all 4 tabs
- [ ] Overview tab shows statistics
- [ ] Sales tab shows category breakdown
- [ ] Visitors tab shows traffic data
- [ ] Listings tab has full functionality
- [ ] Commission split calculates correctly (20/80)

### Sample Test Data

To add test data for development:

```sql
-- Add sample visitor stats
INSERT INTO visitor_stats (date, visitor_count, buyer_count, new_reseller_count)
VALUES (CURDATE(), 150, 25, 3);

-- Add sample sales (requires existing listings and users)
-- See marketplace_dashboard_setup.sql for examples
```

## 🎨 UI Components

### Navigation Tabs
- Overview
- Sales Analytics
- Visitors & Resellers
- Listing Management

### Color Scheme
- Primary: Blue (#667eea)
- Success: Green
- Info: Cyan
- Warning: Yellow

### Icons (Bootstrap Icons)
- `bi-speedometer2` - Overview
- `bi-cash-coin` - Sales
- `bi-people` - Visitors
- `bi-list-ul` - Listings

## 🔒 Security

### Access Control
- Only users with `ROLE_ADMIN` can access the dashboard
- Session-based authentication required
- CORS protection enabled
- Automatic redirect for unauthorized users

## 📱 Responsive Design

The dashboard is fully responsive and works on:
- Desktop (1920px+)
- Laptop (1366px+)
- Tablet (768px+)
- Mobile (375px+)

## 🐛 Troubleshooting

### Dashboard Not Loading
1. Check backend is running on port 8080
2. Verify database tables exist
3. Check browser console for errors
4. Verify admin user has ROLE_ADMIN

### No Sales Data Showing
1. Ensure sales table has data
2. Check Sale records are being created on purchase
3. Verify category field is populated

### Visitor Count Not Updating
1. Implement visitor tracking service
2. Call tracking methods at appropriate times
3. Check visitor_stats table for today's date

## 📚 Additional Resources

- [Backend Implementation Guide](MARKETPLACE_DASHBOARD_IMPLEMENTATION_GUIDE.md)
- [Feature Documentation](MARKETPLACE_OPERATOR_DASHBOARD.md)
- [Test Cases](ADMIN_PORTAL_TEST_CASES.md)

## 🆘 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the implementation guide
3. Contact the development team

---

**Version**: 1.0  
**Last Updated**: November 20, 2025  
**Status**: Production Ready
