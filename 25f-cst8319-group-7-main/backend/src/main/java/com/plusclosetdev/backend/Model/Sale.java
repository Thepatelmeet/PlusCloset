/**
 * Filename: Sale.java
 * Purpose: Entity class for Sale
 * 
 * Author: Wenjuan
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "sales")
public class Sale {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "listing_id", nullable = false)
    private Listing listing;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "buyer_id", nullable = false)
    private User buyer;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "reseller_id", nullable = false)
    private User reseller;
    
    @Column(nullable = false)
    private Double salePrice;
    
    @Column(nullable = false)
    private Double marketplaceCommission; // 20% of sale price
    
    @Column(nullable = false)
    private Double resellerCommission; // 80% of sale price
    
    @Column(name = "sale_date", nullable = false)
    private LocalDateTime saleDate;
    
    @Column(length = 50)
    private String category; // Fashion, Shoes, Bags, Accessories
    
    @PrePersist
    protected void onCreate() {
        saleDate = LocalDateTime.now();
        // Calculate commissions: 20% marketplace, 80% reseller
        marketplaceCommission = salePrice * 0.20;
        resellerCommission = salePrice * 0.80;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    
    public void setId(Long id) { this.id = id; }
    
    public Listing getListing() { return listing; }
    
    public void setListing(Listing listing) { this.listing = listing; }
    
    public User getBuyer() { return buyer; }
    
    public void setBuyer(User buyer) { this.buyer = buyer; }
    
    public User getReseller() { return reseller; }
    
    public void setReseller(User reseller) { this.reseller = reseller; }
    
    public Double getSalePrice() { return salePrice; }
    
    public void setSalePrice(Double salePrice) { this.salePrice = salePrice; }
    
    public Double getMarketplaceCommission() { return marketplaceCommission; }
    
    public void setMarketplaceCommission(Double marketplaceCommission) { this.marketplaceCommission = marketplaceCommission; }
    
    public Double getResellerCommission() { return resellerCommission; }
    
    public void setResellerCommission(Double resellerCommission) { this.resellerCommission = resellerCommission; }
    
    public LocalDateTime getSaleDate() { return saleDate; }
    
    public void setSaleDate(LocalDateTime saleDate) { this.saleDate = saleDate; }
    
    public String getCategory() { return category; }
    
    public void setCategory(String category) { this.category = category; }

}
