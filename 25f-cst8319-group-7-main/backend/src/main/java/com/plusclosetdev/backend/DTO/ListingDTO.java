/**
 * Filename: ListingDTO.java
 * Purpose: Data Transfer Object for Listing entity
 * 
 * Author: Minh
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.DTO;

import java.time.LocalDateTime;
import java.util.List;

public class ListingDTO {

    private Long id;
    private String title;
    private String brand;
    private String size;
    private String category;
    private String itemType;
    private String condition;
    private String description;
    private Double price;
    private String status;
    private SimpleUser reseller;
    private SimpleUser approvedBy;
    private List<ListingImageDTO> images;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Lookup fields
    private SimpleLookup clothingSize;
    private SimpleLookup shoeSize;
    private SimpleLookup clothingCategory;
    private SimpleLookup footwearStyle;
    private SimpleLookup bagStyle;
    private SimpleLookup accessoryType;

    // --- Inner Classes ---
    public static class SimpleUser {
        private Long id;
        private String username;
        private String firstName;
        private String lastName;

        public SimpleUser() {}

        public SimpleUser(Long id, String username, String firstName, String lastName) {
            this.id = id;
            this.username = username;
            this.firstName = firstName;
            this.lastName = lastName;
        }

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }
        public String getFirstName() { return firstName; }
        public void setFirstName(String firstName) { this.firstName = firstName; }
        public String getLastName() { return lastName; }
        public void setLastName(String lastName) { this.lastName = lastName; }
    }

    public static class SimpleLookup {
        private Object id;
        private String name;

        public SimpleLookup() {}

        public SimpleLookup(Object id, String name) {
            this.id = id;
            this.name = name;
        }

        public Object getId() { return id; }
        public void setId(Object id) { this.id = id; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
    }

    public static class ListingImageDTO {
        private Long id;
        private String path;

        public ListingImageDTO() {}

        public ListingImageDTO(Long id, String path) {
            this.id = id;
            this.path = path;
        }

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public String getPath() { return path; }
        public void setPath(String path) { this.path = path; }
    }

    // --- Getters and Setters for ListingDTO ---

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
    public String getItemType() { return itemType; }
    public void setItemType(String itemType) { this.itemType = itemType; }
    public String getCondition() { return condition; }
    public void setCondition(String condition) { this.condition = condition; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public SimpleUser getReseller() { return reseller; }
    public void setReseller(SimpleUser reseller) { this.reseller = reseller; }
    public SimpleUser getApprovedBy() { return approvedBy; }
    public void setApprovedBy(SimpleUser approvedBy) { this.approvedBy = approvedBy; }
    public List<ListingImageDTO> getImages() { return images; }
    public void setImages(List<ListingImageDTO> images) { this.images = images; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public SimpleLookup getClothingSize() { return clothingSize; }
    public void setClothingSize(SimpleLookup clothingSize) { this.clothingSize = clothingSize; }
    public SimpleLookup getShoeSize() { return shoeSize; }
    public void setShoeSize(SimpleLookup shoeSize) { this.shoeSize = shoeSize; }
    public SimpleLookup getClothingCategory() { return clothingCategory; }
    public void setClothingCategory(SimpleLookup clothingCategory) { this.clothingCategory = clothingCategory; }
    public SimpleLookup getFootwearStyle() { return footwearStyle; }
    public void setFootwearStyle(SimpleLookup footwearStyle) { this.footwearStyle = footwearStyle; }
    public SimpleLookup getBagStyle() { return bagStyle; }
    public void setBagStyle(SimpleLookup bagStyle) { this.bagStyle = bagStyle; }
    public SimpleLookup getAccessoryType() { return accessoryType; }
    public void setAccessoryType(SimpleLookup accessoryType) { this.accessoryType = accessoryType; }
}
