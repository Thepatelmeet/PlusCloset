/**
 * Filename: LookupController.java
 * Purpose: Endpoint for retrieving lookup data such as sizes, categories, and styles.
 * 
 * Author: Jeff
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Controller;

import com.plusclosetdev.backend.Repository.ClothingSizeRepository;
import com.plusclosetdev.backend.Repository.WomensShoeSizeRepository;
import com.plusclosetdev.backend.Repository.ClothingCategoryRepository;
import com.plusclosetdev.backend.Repository.FootwearStyleRepository;
import com.plusclosetdev.backend.Repository.BagStyleRepository;
import com.plusclosetdev.backend.Repository.AccessoryTypeRepository;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.plusclosetdev.backend.Model.ClothingSize;
import com.plusclosetdev.backend.Model.FootwearStyle;
import com.plusclosetdev.backend.Model.WomensShoeSize;
import com.plusclosetdev.backend.Model.AccessoryType;
import com.plusclosetdev.backend.Model.BagStyle;
import com.plusclosetdev.backend.Model.ClothingCategory;

@RestController
@RequestMapping("/api/lookups")
@CrossOrigin(origins = "*")
public class LookupController {

    private final ClothingSizeRepository clothingSizeRepo;
    private final WomensShoeSizeRepository shoeSizeRepo;
    private final ClothingCategoryRepository clothingCategoryRepo;
    private final FootwearStyleRepository footwearRepo;
    private final BagStyleRepository bagRepo;
    private final AccessoryTypeRepository accessoryRepo;

    public LookupController(
        ClothingSizeRepository clothingSizeRepo,
        WomensShoeSizeRepository shoeSizeRepo,
        ClothingCategoryRepository clothingCategoryRepo,
        FootwearStyleRepository footwearRepo,
        BagStyleRepository bagRepo,
        AccessoryTypeRepository accessoryRepo
    ) {
        this.clothingSizeRepo = clothingSizeRepo;
        this.shoeSizeRepo = shoeSizeRepo;
        this.clothingCategoryRepo = clothingCategoryRepo;
        this.footwearRepo = footwearRepo;
        this.bagRepo = bagRepo;
        this.accessoryRepo = accessoryRepo;
    }

    @GetMapping("/clothing-sizes")
    public List<ClothingSize> getClothingSizes() {
        return clothingSizeRepo.findAll(Sort.by("id"));
    }

    @GetMapping("/shoe-sizes")
    public List<WomensShoeSize> getShoeSizes() {
        return shoeSizeRepo.findAll(Sort.by("id"));
    }

    @GetMapping("/clothing-categories")
    public List<ClothingCategory> getClothingCategories() {
        return clothingCategoryRepo.findAll(Sort.by("id"));
    }

    @GetMapping("/footwear-styles")
    public List<FootwearStyle> getFootwearStyles() {
        return footwearRepo.findAll(Sort.by("id"));
    }

    @GetMapping("/bag-styles")
    public List<BagStyle> getBagStyles() {
        return bagRepo.findAll(Sort.by("id"));
    }

    @GetMapping("/accessory-types")
    public List<AccessoryType> getAccessoryTypes() {
        return accessoryRepo.findAll(Sort.by("id"));
    }

    @GetMapping("/all")
    public Map<String, Object> getAllLookups() {
        Map<String, Object> result = new HashMap<>();
        result.put("clothingSizes", clothingSizeRepo.findAll(Sort.by("id")));
        result.put("shoeSizes", shoeSizeRepo.findAll(Sort.by("id")));
        result.put("clothingCategories", clothingCategoryRepo.findAll(Sort.by("id")));
        result.put("footwearStyles", footwearRepo.findAll(Sort.by("id")));
        result.put("bagStyles", bagRepo.findAll(Sort.by("id")));
        result.put("accessoryTypes", accessoryRepo.findAll(Sort.by("id")));
        return result;
    }
}
