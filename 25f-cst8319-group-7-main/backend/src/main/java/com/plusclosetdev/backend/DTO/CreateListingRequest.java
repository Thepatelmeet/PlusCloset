/**
 * Filename: CreateListingRequest.java
 * Purpose: Data Transfer Object for creating a new listing with all necessary details.
 * 
 * Author: Han, Wenjuan
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.DTO;

import java.util.List;

public class CreateListingRequest {
    private String title;
    private String brand;
    private String size;
    private String category;
    private String itemType;
    private String condition;
    private String description;
    private Double price;
    private String status;
    private Long resellerId;
    private List<String> imagePaths;

    private Long clothingSizeId;
    private Long shoeSizeId;
    private Long clothingCategoryId;
    private Long footwearStyleId;
    private Long bagStyleId;
    private Long accessoryTypeId;

    // Getters and Setters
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

    public Long getResellerId() { return resellerId; }

    public void setResellerId(Long resellerId) { this.resellerId = resellerId; }

    public List<String> getImagePaths() { return imagePaths; }

    public void setImagePaths(List<String> imagePaths) { this.imagePaths = imagePaths; }

    public Long getClothingSizeId() { return clothingSizeId; }

    public void setClothingSizeId(Long clothingSizeId) { this.clothingSizeId = clothingSizeId; }

    public Long getShoeSizeId() { return shoeSizeId; }

    public void setShoeSizeId(Long shoeSizeId) { this.shoeSizeId = shoeSizeId; }

    public Long getClothingCategoryId() { return clothingCategoryId; }

    public void setClothingCategoryId(Long clothingCategoryId) { this.clothingCategoryId = clothingCategoryId; }

    public Long getFootwearStyleId() { return footwearStyleId; }

    public void setFootwearStyleId(Long footwearStyleId) { this.footwearStyleId = footwearStyleId; }

    public Long getBagStyleId() { return bagStyleId; }

    public void setBagStyleId(Long bagStyleId) { this.bagStyleId = bagStyleId; }

    public Long getAccessoryTypeId() { return accessoryTypeId; }

    public void setAccessoryTypeId(Long accessoryTypeId) { this.accessoryTypeId = accessoryTypeId; }

}
