/**
 * Filename: ListingMapper.java
 * Purpose: Mapper class to convert Listing entity to ListingDTO
 * 
 * Author: Minh
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Mapper;

import com.plusclosetdev.backend.DTO.ListingDTO;
import com.plusclosetdev.backend.Model.Listing;

import java.util.stream.Collectors;

public class ListingMapper {

    public static ListingDTO toDTO(Listing listing) {
        if (listing == null) return null;

        ListingDTO dto = new ListingDTO();

        // Basic fields
        dto.setId(listing.getId());
        dto.setTitle(listing.getTitle());
        dto.setBrand(listing.getBrand());
        dto.setSize(listing.getSize());
        dto.setCategory(listing.getCategory());
        dto.setItemType(listing.getItemType());
        dto.setCondition(listing.getCondition());
        dto.setDescription(listing.getDescription());
        dto.setPrice(listing.getPrice());
        dto.setStatus(listing.getStatus().name());
        dto.setCreatedAt(listing.getCreatedAt());
        dto.setUpdatedAt(listing.getUpdatedAt());

        // Reseller
        if (listing.getReseller() != null) {
            dto.setReseller(new ListingDTO.SimpleUser(
                listing.getReseller().getId(),
                listing.getReseller().getUsername(),
                listing.getReseller().getFirstName(),
                listing.getReseller().getLastName()
            ));
        }

        // Approved By
        if (listing.getApprovedBy() != null) {
            dto.setApprovedBy(new ListingDTO.SimpleUser(
                listing.getApprovedBy().getId(),
                listing.getApprovedBy().getUsername(),
                listing.getApprovedBy().getFirstName(),
                listing.getApprovedBy().getLastName()
            ));
        }

        // Lookup fields
        if (listing.getClothingSize() != null)
            dto.setClothingSize(new ListingDTO.SimpleLookup(
                listing.getClothingSize().getId(),
                listing.getClothingSize().getDisplayName()
            ));

        if (listing.getShoeSize() != null)
            dto.setShoeSize(new ListingDTO.SimpleLookup(
                listing.getShoeSize().getId(),
                listing.getShoeSize().getDisplayName()
            ));

        if (listing.getClothingCategory() != null)
            dto.setClothingCategory(new ListingDTO.SimpleLookup(
                listing.getClothingCategory().getId(),
                listing.getClothingCategory().getName()
            ));

        if (listing.getFootwearStyle() != null)
            dto.setFootwearStyle(new ListingDTO.SimpleLookup(
                listing.getFootwearStyle().getId(),
                listing.getFootwearStyle().getName()
            ));

        if (listing.getBagStyle() != null)
            dto.setBagStyle(new ListingDTO.SimpleLookup(
                listing.getBagStyle().getId(),
                listing.getBagStyle().getName()
            ));

        if (listing.getAccessoryType() != null)
            dto.setAccessoryType(new ListingDTO.SimpleLookup(
                listing.getAccessoryType().getId(),
                listing.getAccessoryType().getName()
            ));

        // Images
        if (listing.getImages() != null) {
            dto.setImages(
                listing.getImages().stream()
                        .map(img -> new ListingDTO.ListingImageDTO(img.getId(), img.getPath()))
                        .collect(Collectors.toList())
            );
        }

        return dto;
    }
}
