/**
 * Filename: Listing.java
 * Purpose: Entity class for Listing
 * 
 * Author: Group 7
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "listings")
public class Listing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    // SWF7: Required fields for creating listings
    private String brand;

    private String size;

    private String category;

    // Item type (e.g., for Clothing: "Dresses", for Shoes: "Heels", for Bags: "Handbag")
    private String itemType;

    // Item condition (NWT, New without Tags (NWT), Excellent Used Condition (EUC))
    // Use backticks because 'condition' is a MySQL reserved keyword
    @Column(name = "`condition`")
    private String condition;

    @Column(columnDefinition = "TEXT")
    private String description;

    private Double price;

    @Enumerated(EnumType.STRING)
    private Status status = Status.ACTIVE; // Auto-approved: Default to ACTIVE

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "reseller_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "roles", "password", "email", "telephone"})
    private User reseller;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "approved_by", nullable = true)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "roles", "password"})
    private User approvedBy;

    @OneToMany(mappedBy = "listing", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnoreProperties({"listing"})
    private List<ListingImage> images;

    // --- Lookup fields ---
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "clothing_size_id")
    private ClothingSize clothingSize;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "shoe_size_id")
    private WomensShoeSize shoeSize;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "clothing_category_id")
    private ClothingCategory clothingCategory;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "footwear_style_id")
    private FootwearStyle footwearStyle;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "bag_style_id")
    private BagStyle bagStyle;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "accessory_type_id")
    private AccessoryType accessoryType;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();

    public enum Status {
        DRAFT, PENDING, APPROVED, REJECTED, ACTIVE, SOLD  // Keep all statuses for backward compatibility
    }

    public Long getId() { return id; }

    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }

    public void setTitle(String title) { this.title = title; }

    public String getBrand() { return brand; }

    public void setBrand(String brand) { this.brand = brand; }

    public String getSize() { return size; }

    public void setSize(String size) { this.size = size; }

    public String getCategory() { return category; }

    public void setCategory(String category) { this.category = category; }

    public String getDescription() { return description; }

    public void setDescription(String description) { this.description = description; }

    public Double getPrice() { return price; }

    public void setPrice(Double price) { this.price = price; }

    public Status getStatus() { return status; }

    public void setStatus(Status status) { this.status = status; }

    public User getReseller() { return reseller; }

    public void setReseller(User reseller) { this.reseller = reseller; }

    public User getApprovedBy() { return approvedBy; }

    public void setApprovedBy(User approvedBy) { this.approvedBy = approvedBy; }

    public LocalDateTime getCreatedAt() { return createdAt; }

    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }

    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public String getItemType() { return itemType; }

    public void setItemType(String itemType) { this.itemType = itemType; }

    public String getCondition() { return condition; }

    public void setCondition(String condition) { this.condition = condition; }

    public List<ListingImage> getImages() { return images; }

    public void setImages(List<ListingImage> images) { this.images = images; }

    // --- Lookup getters/setters ---
    public ClothingSize getClothingSize() { return clothingSize; }

    public void setClothingSize(ClothingSize clothingSize) { this.clothingSize = clothingSize; }

    public WomensShoeSize getShoeSize() { return shoeSize; }

    public void setShoeSize(WomensShoeSize shoeSize) { this.shoeSize = shoeSize; }

    public ClothingCategory getClothingCategory() { return clothingCategory; }

    public void setClothingCategory(ClothingCategory clothingCategory) { this.clothingCategory = clothingCategory; }

    public FootwearStyle getFootwearStyle() { return footwearStyle; }

    public void setFootwearStyle(FootwearStyle footwearStyle) { this.footwearStyle = footwearStyle; }

    public BagStyle getBagStyle() { return bagStyle; }

    public void setBagStyle(BagStyle bagStyle) { this.bagStyle = bagStyle; }

    public AccessoryType getAccessoryType() { return accessoryType; }

    public void setAccessoryType(AccessoryType accessoryType) { this.accessoryType = accessoryType; }

}