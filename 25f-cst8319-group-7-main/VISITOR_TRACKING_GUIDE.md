# Visitor Tracking Implementation Guide

## Overview

This guide explains how to implement visitor tracking in your Plus Closet application to monitor site traffic, buyer conversions, and reseller onboarding.

## Backend Components Created

### 1. VisitorTrackingService.java
Location: `backend/src/main/java/com/plusclosetdev/backend/Service/VisitorTrackingService.java`

**Methods:**
- `trackVisitor()` - Increments daily visitor count
- `trackBuyer()` - Increments daily buyer count
- `trackNewReseller()` - Increments daily new reseller count
- `getTodayStats()` - Returns today's statistics

### 2. VisitorController.java
Location: `backend/src/main/java/com/plusclosetdev/backend/Controller/VisitorController.java`

**Endpoints:**
- `POST /api/visitor/track` - Track a page visit
- `POST /api/visitor/track-buyer` - Track a purchase

### 3. UserService.java (Updated)
Automatically tracks new reseller registrations when a user registers as a reseller.

## Frontend Components Created

### useVisitorTracking.js Hook
Location: `frontend/src/hooks/useVisitorTracking.js`

Custom React hook that:
- Automatically tracks visitors when component mounts
- Provides `trackBuyer()` function for purchase tracking

## Implementation Steps

### Step 1: Track Visitors on Main Pages

Add visitor tracking to your main pages (Home, Listings, etc.):

```jsx
import { useVisitorTracking } from '../hooks/useVisitorTracking';

function HomePage() {
  // This will automatically track the visitor when the page loads
  useVisitorTracking();

  return (
    <div>
      {/* Your page content */}
    </div>
  );
}
```

### Step 2: Track Buyers on Purchase

When a purchase is completed, call the `trackBuyer()` function:

```jsx
import { useVisitorTracking } from '../hooks/useVisitorTracking';

function CheckoutPage() {
  const { trackBuyer } = useVisitorTracking();

  const handlePurchase = async () => {
    try {
      // Your purchase logic here
      await completePurchase();
      
      // Track the buyer
      await trackBuyer();
      
      toast.success('Purchase completed!');
    } catch (error) {
      toast.error('Purchase failed');
    }
  };

  return (
    <button onClick={handlePurchase}>Complete Purchase</button>
  );
}
```

### Step 3: Reseller Tracking (Automatic)

Reseller tracking is already implemented! When a user registers as a reseller through your registration form, the tracking happens automatically in `UserService.java`.

No additional code needed.

## Where to Add Visitor Tracking

### Recommended Pages to Track:

1. **Home Page** (`HomePage.jsx`)
   ```jsx
   import { useVisitorTracking } from '../hooks/useVisitorTracking';
   
   function HomePage() {
     useVisitorTracking();
     // ... rest of component
   }
   ```

2. **Listings Page** (`ListingsPage.jsx` or similar)
   ```jsx
   import { useVisitorTracking } from '../hooks/useVisitorTracking';
   
   function ListingsPage() {
     useVisitorTracking();
     // ... rest of component
   }
   ```

3. **Product Detail Page**
   ```jsx
   import { useVisitorTracking } from '../hooks/useVisitorTracking';
   
   function ProductDetailPage() {
     useVisitorTracking();
     // ... rest of component
   }
   ```

4. **Any Public-Facing Page**
   - About page
   - Contact page
   - Category pages

### Pages NOT to Track:

- Admin/Operator Dashboard (internal use)
- Login/Register pages (tracked separately)
- Error pages

## Example: Complete Implementation

### HomePage.jsx
```jsx
import { useVisitorTracking } from '../hooks/useVisitorTracking';

function HomePage() {
  useVisitorTracking(); // Tracks visitor automatically

  return (
    <div className="home-page">
      <h1>Welcome to Plus Closet</h1>
      {/* Your content */}
    </div>
  );
}

export default HomePage;
```

### CheckoutPage.jsx
```jsx
import { useState } from 'react';
import { useVisitorTracking } from '../hooks/useVisitorTracking';
import axios from 'axios';
import { toast } from 'react-toastify';

function CheckoutPage() {
  const { trackBuyer } = useVisitorTracking();
  const [loading, setLoading] = useState(false);

  const handleCompletePurchase = async (listingId) => {
    setLoading(true);
    try {
      // Complete the purchase
      await axios.post(`/api/purchase/${listingId}`, {}, {
        withCredentials: true
      });

      // Track the buyer
      await trackBuyer();

      toast.success('Purchase completed successfully!');
      // Redirect or update UI
    } catch (error) {
      toast.error('Purchase failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <button 
        onClick={() => handleCompletePurchase(123)}
        disabled={loading}
      >
        {loading ? 'Processing...' : 'Complete Purchase'}
      </button>
    </div>
  );
}

export default CheckoutPage;
```

## Testing Visitor Tracking

### 1. Test Visitor Tracking

1. Restart your backend
2. Open your browser to the home page
3. Check the database:
   ```sql
   SELECT * FROM visitor_stats WHERE date = CURDATE();
   ```
4. You should see `visitor_count` increment

### 2. Test Buyer Tracking

1. Complete a purchase
2. Check the database:
   ```sql
   SELECT * FROM visitor_stats WHERE date = CURDATE();
   ```
3. You should see `buyer_count` increment

### 3. Test Reseller Tracking

1. Register a new user as a reseller
2. Check the database:
   ```sql
   SELECT * FROM visitor_stats WHERE date = CURDATE();
   ```
3. You should see `new_reseller_count` increment

### 4. View in Dashboard

1. Log in as admin
2. Go to Marketplace Operator Dashboard
3. Click "Visitors & Resellers" tab
4. You should see today's statistics

## Advanced: Track Unique Visitors

If you want to track unique visitors (not count the same person multiple times), you can:

### Option 1: Use Session Storage (Frontend)
```jsx
import { useEffect } from 'react';
import axios from 'axios';

export const useVisitorTracking = () => {
  useEffect(() => {
    // Check if already tracked today
    const lastTracked = sessionStorage.getItem('visitor_tracked');
    const today = new Date().toDateString();

    if (lastTracked !== today) {
      trackVisitor();
      sessionStorage.setItem('visitor_tracked', today);
    }
  }, []);

  const trackVisitor = async () => {
    try {
      await axios.post('/api/visitor/track', {}, {
        withCredentials: true
      });
    } catch (error) {
      console.debug('Visitor tracking skipped');
    }
  };
};
```

### Option 2: Use Cookies (Backend)
Modify `VisitorController.java` to check for a tracking cookie before incrementing.

## Troubleshooting

### Visitor Count Not Incrementing

**Check:**
1. Backend is running
2. Database table `visitor_stats` exists
3. No errors in browser console
4. No errors in backend logs
5. CORS is configured correctly

**Solution:**
```bash
# Check backend logs for errors
# Verify database connection
# Test endpoint manually:
curl -X POST http://localhost:8080/api/visitor/track
```

### Buyer Count Not Incrementing

**Check:**
1. `trackBuyer()` is being called after purchase
2. Purchase is completing successfully
3. No errors in console

**Debug:**
```jsx
const handlePurchase = async () => {
  try {
    await completePurchase();
    console.log('Purchase completed, tracking buyer...');
    await trackBuyer();
    console.log('Buyer tracked successfully');
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### Reseller Count Not Incrementing

**Check:**
1. User is registering as "reseller" (not "buyer")
2. Registration is completing successfully
3. `VisitorTrackingService` is being injected into `UserService`

**Verify:**
Check backend logs for: "Failed to track new reseller"

## Performance Considerations

### Tracking is Asynchronous
- Tracking failures don't affect user experience
- Errors are caught and logged silently
- No blocking operations

### Database Impact
- One INSERT or UPDATE per visitor
- Indexed by date for fast queries
- Minimal storage (one row per day)

### Optimization Tips
1. Use session storage to avoid duplicate tracking
2. Batch tracking calls if needed
3. Consider using a queue for high traffic

## Privacy Considerations

### What We Track
- Daily visitor count (anonymous)
- Daily buyer count (anonymous)
- Daily new reseller count (anonymous)

### What We DON'T Track
- Individual user identities
- IP addresses
- Browsing history
- Personal information

### GDPR Compliance
This tracking is anonymous and aggregated, so it's generally GDPR-compliant. However:
- Add a privacy policy
- Inform users about analytics
- Provide opt-out if required

## Summary

### Quick Start Checklist
- [x] Backend service created (`VisitorTrackingService.java`)
- [x] Backend controller created (`VisitorController.java`)
- [x] Frontend hook created (`useVisitorTracking.js`)
- [x] Reseller tracking integrated (`UserService.java`)
- [ ] Add `useVisitorTracking()` to main pages
- [ ] Add `trackBuyer()` to purchase flow
- [ ] Test all tracking functions
- [ ] Verify dashboard displays data

### Files to Modify

**Add visitor tracking to:**
1. `frontend/src/pages/HomePage.jsx` (or your home page)
2. `frontend/src/pages/ListingsPage.jsx` (or your listings page)
3. Any other public pages

**Add buyer tracking to:**
1. Your checkout/purchase component
2. Call `trackBuyer()` after successful purchase

That's it! Visitor tracking is now ready to use.

---

**Need Help?**
- Check the troubleshooting section
- Review the example implementations
- Test with the provided SQL queries
