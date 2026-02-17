/**
 * Filename: AdminController.java
 * Purpose: Provides admin functionalities such as managing listings, viewing stats, and handling dashboard analytics.
 * 
 * Author: Wenjuan
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Controller;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.plusclosetdev.backend.Model.Listing;
import com.plusclosetdev.backend.Model.Sale;
import com.plusclosetdev.backend.Model.VisitorStats;
import com.plusclosetdev.backend.Repository.ListingRepository;
import com.plusclosetdev.backend.Repository.SaleRepository;
import com.plusclosetdev.backend.Repository.UserRepository;
import com.plusclosetdev.backend.Repository.VisitorStatsRepository;
import com.plusclosetdev.backend.Service.EmailService;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176", "http://localhost:5177", "http://localhost:5178", "http://localhost:5179", "http://localhost:5180", "http://127.0.0.1:5173", "http://127.0.0.1:5174", "http://127.0.0.1:5175", "http://127.0.0.1:5176", "http://127.0.0.1:5177", "http://127.0.0.1:5178"}, allowCredentials = "true")
public class AdminController {

    @Autowired
    private ListingRepository listingRepository;
    
    @Autowired
    private SaleRepository saleRepository;
    
    @Autowired
    private VisitorStatsRepository visitorStatsRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private EmailService emailService;

    // GET all listings with pagination, search, and status filter
    @GetMapping("/listings")
    public ResponseEntity<Map<String, Object>> getAllListingsForAdmin(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status) {
        
        System.out.println("Admin listings request - page: " + page + ", size: " + size + 
                            ", sortBy: " + sortBy + ", sortDir: " + sortDir + 
                            ", search: " + search + ", status: " + status);
        
        // Validate and sanitize sort field to prevent errors
        String validSortBy = sortBy;
        if (!isValidSortField(sortBy)) {
            System.out.println("Invalid sort field: " + sortBy + ", defaulting to 'id'");
            validSortBy = "id";
        }
        
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(validSortBy).descending() : 
            Sort.by(validSortBy).ascending();
        
        Pageable pageable = PageRequest.of(page, size, sort);
        Page<Listing> listingsPage;
        
        try {
            // Filter by status if provided
            if (status != null && !status.trim().isEmpty()) {
                System.out.println("Filtering by status: " + status);
                Listing.Status listingStatus = Listing.Status.valueOf(status.toUpperCase());
                listingsPage = listingRepository.findByStatus(listingStatus, pageable);
            } else if (search != null && !search.trim().isEmpty()) {
                System.out.println("Searching with term: " + search);
                listingsPage = listingRepository.findByTitleContainingIgnoreCaseOrBrandContainingIgnoreCaseOrDescriptionContainingIgnoreCase(
                    search, search, search, pageable);
            } else {
                System.out.println("Fetching all listings with sort: " + validSortBy + " " + sortDir);
                listingsPage = listingRepository.findAll(pageable);
            }
            System.out.println("Successfully fetched " + listingsPage.getContent().size() + " listings");
        } catch (Exception e) {
            System.err.println("ERROR fetching listings: " + e.getMessage());
            System.err.println("Sort field: " + validSortBy + ", Sort direction: " + sortDir);
            e.printStackTrace();
            // Return empty page on error
            listingsPage = Page.empty(pageable);
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("listings", listingsPage.getContent());
        response.put("currentPage", listingsPage.getNumber());
        response.put("totalItems", listingsPage.getTotalElements());
        response.put("totalPages", listingsPage.getTotalPages());
        
        System.out.println("Returning " + listingsPage.getContent().size() + " listings out of " + 
                            listingsPage.getTotalElements() + " total");
        
        return ResponseEntity.ok(response);
    }

    // GET listing statistics
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getListingStats() {
        Map<String, Object> stats = new HashMap<>();
        
        stats.put("totalListings", listingRepository.count());
        stats.put("activeListings", listingRepository.countByStatus(Listing.Status.ACTIVE));
        stats.put("draftListings", listingRepository.countByStatus(Listing.Status.DRAFT));
        stats.put("soldListings", listingRepository.countByStatus(Listing.Status.SOLD));
        
        return ResponseEntity.ok(stats);
    }

    // PUT update listing status (approve/reject)
    @PutMapping("/listings/{id}/status")
    public ResponseEntity<Listing> updateListingStatus(
            @PathVariable Long id, 
            @RequestBody Map<String, String> statusUpdate) {
        
        return listingRepository.findById(id)
                .map(listing -> {
                    String newStatus = statusUpdate.get("status");
                    String reason = statusUpdate.get("reason");
                    Listing.Status oldStatus = listing.getStatus();
                    listing.setStatus(Listing.Status.valueOf(newStatus));
                    listing.setUpdatedAt(LocalDateTime.now());
                    
                    // If deactivating (ACTIVE -> DRAFT), send notification email
                    if ("DRAFT".equals(newStatus) && oldStatus == Listing.Status.ACTIVE) {
                        sendDeactivationEmail(listing, reason);
                    }
                    
                    // If marking as SOLD, create a Sale record
                    if ("SOLD".equals(newStatus) && oldStatus != Listing.Status.SOLD) {
                        createSaleRecord(listing);
                    }
                    
                    return ResponseEntity.ok(listingRepository.save(listing));
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    /**
     * Send deactivation notification email to reseller
     */
    private void sendDeactivationEmail(Listing listing, String reason) {
        if (listing.getReseller() != null && listing.getReseller().getEmail() != null) {
            try {
                String resellerEmail = listing.getReseller().getEmail();
                String resellerName = listing.getReseller().getUsername();
                String listingTitle = listing.getTitle();
                
                String subject = "Plus Closet - Listing Deactivated: " + listingTitle;
                String body = buildDeactivationEmailBody(resellerName, listingTitle, reason);
                
                emailService.sendEmail(resellerEmail, subject, body);
                System.out.println("Deactivation notification sent to: " + resellerEmail);
            } catch (Exception e) {
                System.err.println("Failed to send deactivation notification: " + e.getMessage());
                // Continue with status update even if email fails
            }
        }
    }
    
    /**
     * Build the email body for listing deactivation notification
     */
    private String buildDeactivationEmailBody(String resellerName, String listingTitle, String reason) {
        StringBuilder body = new StringBuilder();
        body.append("Dear ").append(resellerName).append(",\n\n");
        body.append("Your listing '").append(listingTitle).append("' has been deactivated by the marketplace administrator.\n\n");
        
        if (reason != null && !reason.trim().isEmpty()) {
            body.append("Reason: ").append(reason).append("\n\n");
        } else {
            body.append("No specific reason was provided.\n\n");
        }
        
        body.append("Your listing is now in draft status. You may review and update it to address any concerns, ");
        body.append("then resubmit it.\n\n");
        body.append("If you have any questions about this action, please contact our support team.\n\n");
        body.append("Thank you for using Curve Friendly Closets.\n\n");
        body.append("Best regards,\n");
        body.append("The Curve Friendly Closet Team");
        
        return body.toString();
    }
    
    /**
     * Create a sale record when a listing is marked as sold
     * This tracks the sale for analytics and commission calculation
     */
    private void createSaleRecord(Listing listing) {
        try {
            Sale sale = new Sale();
            sale.setListing(listing);
            sale.setReseller(listing.getReseller());
            
            // For admin-marked sales, buyer is the reseller (placeholder)
            // In a real purchase flow, this would be the actual buyer
            sale.setBuyer(listing.getReseller());
            
            sale.setSalePrice(listing.getPrice());
            sale.setCategory(determineCategoryFromListing(listing));
            // Commission is calculated automatically in Sale @PrePersist
            
            saleRepository.save(sale);
            
            System.out.println("Sale record created for listing ID: " + listing.getId() + 
                                ", Price: $" + listing.getPrice() + 
                                ", Category: " + sale.getCategory());
        } catch (Exception e) {
            System.err.println("Failed to create sale record: " + e.getMessage());
            e.printStackTrace();
            // Don't fail the status update if sale creation fails
        }
    }
    
    /**
     * Determine the category from listing fields
     */
    private String determineCategoryFromListing(Listing listing) {
        if (listing.getClothingCategory() != null) {
            return "Clothing";
        } else if (listing.getFootwearStyle() != null) {
            return "Shoes";
        } else if (listing.getBagStyle() != null) {
            return "Bags";
        } else if (listing.getAccessoryType() != null) {
            return "Accessories";
        } else {
            return "Other";
        }
    }

    // DELETE listing (admin can delete any listing)
    @DeleteMapping("/listings/{id}")
    public ResponseEntity<?> deleteListing(
            @PathVariable Long id,
            @RequestParam(required = false) String reason) {
        return listingRepository.findById(id)
                .map(listing -> {
                    // Send email notification to reseller before deleting
                    if (listing.getReseller() != null && listing.getReseller().getEmail() != null) {
                        try {
                            String resellerEmail = listing.getReseller().getEmail();
                            String resellerName = listing.getReseller().getUsername();
                            String listingTitle = listing.getTitle();
                            
                            String subject = "Curve Friendly Closet - Listing Deleted: " + listingTitle;
                            String body = buildDeletionEmailBody(resellerName, listingTitle, reason);
                            
                            emailService.sendEmail(resellerEmail, subject, body);
                            System.out.println("Deletion notification sent to: " + resellerEmail);
                        } catch (Exception e) {
                            System.err.println("Failed to send deletion notification: " + e.getMessage());
                            // Continue with deletion even if email fails
                        }
                    }
                    
                    listingRepository.delete(listing);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    /**
     * Build the email body for listing deletion notification
     */
    private String buildDeletionEmailBody(String resellerName, String listingTitle, String reason) {
        StringBuilder body = new StringBuilder();
        body.append("Dear ").append(resellerName).append(",\n\n");
        body.append("Your listing '").append(listingTitle).append("' has been deleted by the marketplace administrator.\n\n");
        
        if (reason != null && !reason.trim().isEmpty()) {
            body.append("Reason: ").append(reason).append("\n\n");
        } else {
            body.append("No specific reason was provided.\n\n");
        }
        
        body.append("If you have any questions or concerns about this action, please contact our support team.\n\n");
        body.append("Thank you for using Curve Friendly Closet.\n\n");
        body.append("Best regards,\n");
        body.append("The Curve Friendly Closet Team");
        
        return body.toString();
    }

    // GET listings by status for admin
    @GetMapping("/listings/status/{status}")
    public ResponseEntity<List<Listing>> getListingsByStatus(@PathVariable String status) {
        try {
            Listing.Status listingStatus = Listing.Status.valueOf(status.toUpperCase());
            List<Listing> listings = listingRepository.findByStatus(listingStatus);
            return ResponseEntity.ok(listings);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // PUT bulk update listing status
    @PutMapping("/listings/bulk-status")
    public ResponseEntity<Map<String, Object>> bulkUpdateStatus(
            @RequestBody Map<String, Object> request) {
        
        @SuppressWarnings("unchecked")
        List<Long> listingIds = (List<Long>) request.get("listingIds");
        String newStatus = (String) request.get("status");
        
        try {
            Listing.Status status = Listing.Status.valueOf(newStatus);
            List<Listing> listings = listingRepository.findAllById(listingIds);
            
            int salesCreated = 0;
            for (Listing listing : listings) {
                Listing.Status oldStatus = listing.getStatus();
                listing.setStatus(status);
                listing.setUpdatedAt(LocalDateTime.now());
                
                // If marking as SOLD, create a Sale record
                if ("SOLD".equals(newStatus) && oldStatus != Listing.Status.SOLD) {
                    createSaleRecord(listing);
                    salesCreated++;
                }
            }
            
            listingRepository.saveAll(listings);
            
            Map<String, Object> response = new HashMap<>();
            response.put("updated", listings.size());
            response.put("salesCreated", salesCreated);
            response.put("message", "Successfully updated " + listings.size() + " listings" +
                        (salesCreated > 0 ? " and created " + salesCreated + " sale records" : ""));
            
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // ==================== MARKETPLACE OPERATOR DASHBOARD ANALYTICS ====================
    
    // GET sales analytics for today
    @GetMapping("/dashboard/sales-today")
    public ResponseEntity<Map<String, Object>> getSalesToday() {
        LocalDateTime today = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        LocalDateTime tomorrow = today.plusDays(1);
        
        List<Sale> todaySales = saleRepository.findBySaleDateBetween(today, tomorrow);
        
        Map<String, Object> salesData = new HashMap<>();
        salesData.put("totalSales", todaySales.stream().mapToDouble(Sale::getSalePrice).sum());
        salesData.put("totalTransactions", todaySales.size());
        salesData.put("marketplaceCommission", todaySales.stream().mapToDouble(Sale::getMarketplaceCommission).sum());
        salesData.put("resellerCommission", todaySales.stream().mapToDouble(Sale::getResellerCommission).sum());
        
        // Sales by category
        Map<String, Double> categoryBreakdown = new HashMap<>();
        categoryBreakdown.put("Clothing", todaySales.stream()
            .filter(s -> "Clothing".equalsIgnoreCase(s.getCategory()))
            .mapToDouble(Sale::getSalePrice).sum());
        categoryBreakdown.put("Shoes", todaySales.stream()
            .filter(s -> "Shoes".equalsIgnoreCase(s.getCategory()))
            .mapToDouble(Sale::getSalePrice).sum());
        categoryBreakdown.put("Bags", todaySales.stream()
            .filter(s -> "Bags".equalsIgnoreCase(s.getCategory()))
            .mapToDouble(Sale::getSalePrice).sum());
        categoryBreakdown.put("Accessories", todaySales.stream()
            .filter(s -> "Accessories".equalsIgnoreCase(s.getCategory()))
            .mapToDouble(Sale::getSalePrice).sum());
        
        salesData.put("categoryBreakdown", categoryBreakdown);
        salesData.put("recentSales", todaySales.stream()
            .limit(10)
            .map(this::mapSaleToDTO)
            .collect(Collectors.toList()));
        
        return ResponseEntity.ok(salesData);
    }
    
    // GET sales analytics for date range
    @GetMapping("/dashboard/sales")
    public ResponseEntity<Map<String, Object>> getSales(
            @RequestParam(required = false) String startDate,
            @RequestParam(required = false) String endDate) {
        
        LocalDateTime start = startDate != null ? 
            LocalDate.parse(startDate).atStartOfDay() : 
            LocalDateTime.now().minusDays(30).withHour(0).withMinute(0).withSecond(0);
        LocalDateTime end = endDate != null ? 
            LocalDate.parse(endDate).atTime(23, 59, 59) : 
            LocalDateTime.now().withHour(23).withMinute(59).withSecond(59);
        
        List<Sale> sales = saleRepository.findBySaleDateBetween(start, end);
        
        Map<String, Object> salesData = new HashMap<>();
        salesData.put("totalSales", sales.stream().mapToDouble(Sale::getSalePrice).sum());
        salesData.put("totalTransactions", sales.size());
        salesData.put("marketplaceCommission", sales.stream().mapToDouble(Sale::getMarketplaceCommission).sum());
        salesData.put("resellerCommission", sales.stream().mapToDouble(Sale::getResellerCommission).sum());
        salesData.put("sales", sales.stream().map(this::mapSaleToDTO).collect(Collectors.toList()));
        
        return ResponseEntity.ok(salesData);
    }
    
    // GET visitor statistics for today
    @GetMapping("/dashboard/visitors-today")
    public ResponseEntity<Map<String, Object>> getVisitorsToday() {
        LocalDate today = LocalDate.now();
        VisitorStats stats = visitorStatsRepository.findByDate(today)
            .orElse(new VisitorStats());
        
        Map<String, Object> visitorData = new HashMap<>();
        visitorData.put("date", today);
        visitorData.put("visitorCount", stats.getVisitorCount());
        visitorData.put("buyerCount", stats.getBuyerCount());
        visitorData.put("newResellerCount", stats.getNewResellerCount());
        
        return ResponseEntity.ok(visitorData);
    }
    
    // GET visitor statistics for date range
    @GetMapping("/dashboard/visitors")
    public ResponseEntity<List<VisitorStats>> getVisitors(
            @RequestParam(required = false) String startDate,
            @RequestParam(required = false) String endDate) {
        
        LocalDate start = startDate != null ? LocalDate.parse(startDate) : LocalDate.now().minusDays(30);
        LocalDate end = endDate != null ? LocalDate.parse(endDate) : LocalDate.now();
        
        List<VisitorStats> stats = visitorStatsRepository.findByDateBetween(start, end);
        return ResponseEntity.ok(stats);
    }
    
    // GET reseller onboarding stats
    @GetMapping("/dashboard/reseller-stats")
    public ResponseEntity<Map<String, Object>> getResellerStats() {
        Map<String, Object> stats = new HashMap<>();
        
        // Total resellers
        long totalResellers = userRepository.countByRolesName("ROLE_RESELLER");
        stats.put("totalResellers", totalResellers);
        
        // New resellers today
        LocalDate today = LocalDate.now();
        VisitorStats todayStats = visitorStatsRepository.findByDate(today).orElse(new VisitorStats());
        stats.put("newResellersToday", todayStats.getNewResellerCount());
        
        // New resellers this week
        LocalDate weekAgo = today.minusDays(7);
        List<VisitorStats> weekStats = visitorStatsRepository.findByDateBetween(weekAgo, today);
        int newResellersThisWeek = weekStats.stream().mapToInt(VisitorStats::getNewResellerCount).sum();
        stats.put("newResellersThisWeek", newResellersThisWeek);
        
        return ResponseEntity.ok(stats);
    }
    
    // GET comprehensive dashboard overview
    @GetMapping("/dashboard/overview")
    public ResponseEntity<Map<String, Object>> getDashboardOverview() {
        Map<String, Object> overview = new HashMap<>();
        
        // Listing stats
        overview.put("totalListings", listingRepository.count());
        overview.put("activeListings", listingRepository.countByStatus(Listing.Status.ACTIVE));
        overview.put("draftListings", listingRepository.countByStatus(Listing.Status.DRAFT));
        overview.put("soldListings", listingRepository.countByStatus(Listing.Status.SOLD));
        
        // Sales stats for today
        LocalDateTime today = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0);
        LocalDateTime tomorrow = today.plusDays(1);
        List<Sale> todaySales = saleRepository.findBySaleDateBetween(today, tomorrow);
        
        overview.put("salesToday", todaySales.stream().mapToDouble(Sale::getSalePrice).sum());
        overview.put("transactionsToday", todaySales.size());
        overview.put("marketplaceCommissionToday", todaySales.stream().mapToDouble(Sale::getMarketplaceCommission).sum());
        
        // Visitor stats for today
        LocalDate todayDate = LocalDate.now();
        VisitorStats visitorStats = visitorStatsRepository.findByDate(todayDate).orElse(new VisitorStats());
        overview.put("visitorsToday", visitorStats.getVisitorCount());
        overview.put("buyersToday", visitorStats.getBuyerCount());
        
        // Reseller stats
        overview.put("totalResellers", userRepository.countByRolesName("ROLE_RESELLER"));
        overview.put("newResellersToday", visitorStats.getNewResellerCount());
        
        return ResponseEntity.ok(overview);
    }
    
    // Helper method to map Sale to DTO
    private Map<String, Object> mapSaleToDTO(Sale sale) {
        Map<String, Object> dto = new HashMap<>();
        dto.put("id", sale.getId());
        dto.put("listingTitle", sale.getListing().getTitle());
        dto.put("listingId", sale.getListing().getId());
        dto.put("salePrice", sale.getSalePrice());
        dto.put("category", sale.getCategory());
        dto.put("marketplaceCommission", sale.getMarketplaceCommission());
        dto.put("resellerCommission", sale.getResellerCommission());
        dto.put("resellerName", sale.getReseller().getUsername());
        dto.put("buyerName", sale.getBuyer().getUsername());
        dto.put("saleDate", sale.getSaleDate());
        return dto;
    }
    
    // Helper method to validate sort fields
    private boolean isValidSortField(String field) {
        // Only allow sorting by fields that exist in the Listing entity
        return field != null && (
            field.equals("id") ||
            field.equals("title") ||
            field.equals("brand") ||
            field.equals("price") ||
            field.equals("status") ||
            field.equals("createdAt") ||
            field.equals("updatedAt")
        );
    }

}
