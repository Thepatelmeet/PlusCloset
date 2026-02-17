/**
 * Filename: ListingService.java
 * Purpose: Service class for handling Listing-related operations
 * 
 * Author: Minh
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;
import java.util.stream.Collectors;
import com.plusclosetdev.backend.Repository.ListingRepository;
import com.plusclosetdev.backend.Model.Listing;
import com.plusclosetdev.backend.Model.ClothingSize;
import com.plusclosetdev.backend.Model.WomensShoeSize;
import com.plusclosetdev.backend.Model.ClothingCategory;
import com.plusclosetdev.backend.Model.FootwearStyle;
import com.plusclosetdev.backend.Model.BagStyle;
import com.plusclosetdev.backend.Model.AccessoryType;

@Service
public class ListingService {

    @Autowired
    private ListingRepository listingRepository;

    public List<Listing> findByFilters(
            String search,
            Long clothingSizeId,
            Long clothingCategoryId,
            Long shoeSizeId,
            Long footwearStyleId,
            Long bagStyleId,
            Long accessoryTypeId,
            String condition,
            String categoryGroup
    ) {
        return listingRepository.findByFilters(
                search,
                clothingSizeId,
                clothingCategoryId,
                shoeSizeId,
                footwearStyleId,
                bagStyleId,
                accessoryTypeId,
                condition,
                categoryGroup
        );
    }
}
