/**
 * Filename: ListingController.java
 * Purpose: Handles CRUD operations and filtering for listings, including draft management and email notifications.
 * 
 * Author: Jeff, Minh, Qinghua, Wenjuan
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.plusclosetdev.backend.DTO.CreateListingRequest;
import com.plusclosetdev.backend.DTO.ListingDTO;
import com.plusclosetdev.backend.Mapper.ListingMapper;
import com.plusclosetdev.backend.Model.AccessoryType;
import com.plusclosetdev.backend.Model.BagStyle;
import com.plusclosetdev.backend.Model.ClothingCategory;
import com.plusclosetdev.backend.Model.ClothingSize;
import com.plusclosetdev.backend.Model.FootwearStyle;
import com.plusclosetdev.backend.Model.Listing;
import com.plusclosetdev.backend.Model.ListingImage;
import com.plusclosetdev.backend.Model.User;
import com.plusclosetdev.backend.Model.WomensShoeSize;
import com.plusclosetdev.backend.Repository.AccessoryTypeRepository;
import com.plusclosetdev.backend.Repository.BagStyleRepository;
import com.plusclosetdev.backend.Repository.ClothingCategoryRepository;
import com.plusclosetdev.backend.Repository.ClothingSizeRepository;
import com.plusclosetdev.backend.Repository.FootwearStyleRepository;
import com.plusclosetdev.backend.Repository.ListingRepository;
import com.plusclosetdev.backend.Repository.UserRepository;
import com.plusclosetdev.backend.Repository.WomensShoeSizeRepository;
import com.plusclosetdev.backend.Service.EmailService;
import com.plusclosetdev.backend.Service.ListingService;

@RestController
@RequestMapping("/api/listings")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176", "http://localhost:5177", "http://localhost:5178", "http://localhost:5179", "http://localhost:5180", "http://127.0.0.1:5173", "http://127.0.0.1:5174", "http://127.0.0.1:5175", "http://127.0.0.1:5176", "http://127.0.0.1:5177", "http://127.0.0.1:5178"}, allowCredentials = "true")
public class ListingController {

    @Autowired
    private final ListingRepository listingRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ClothingSizeRepository clothingSizeRepository;

    @Autowired
    private WomensShoeSizeRepository womensShoeSizeRepository;

    @Autowired
    private ClothingCategoryRepository clothingCategoryRepository;

    @Autowired
    private FootwearStyleRepository footwearStyleRepository;

    @Autowired
    private BagStyleRepository bagStyleRepository;

    @Autowired
    private AccessoryTypeRepository accessoryTypeRepository;

    private final ListingService listingService;

    private final EmailService emailService;

    public ListingController(ListingRepository listingRepository, 
                                UserRepository userRepository,
                                ListingService listingService,
                                EmailService emailService) {
        this.listingRepository = listingRepository;
        this.userRepository = userRepository;
        this.listingService = listingService;
        this.emailService = emailService;
    }

    

    // GET all listings (public endpoint - only show active listings)
    @GetMapping
    public List<ListingDTO> getAllListings(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Long clothingSize,
            @RequestParam(required = false) Long clothingCategory,
            @RequestParam(required = false) Long shoeSize,
            @RequestParam(required = false) Long footwearStyle,
            @RequestParam(required = false) Long bagStyle,
            @RequestParam(required = false) Long accessoryType,
            @RequestParam(required = false) String condition,
            @RequestParam(required = false) String categoryGroup
    ) {
        if (search != null && search.trim().isEmpty()) {
        search = null;
        }
        try {
            List<Listing> listings = listingService.findByFilters(
                    search, 
                    clothingSize, 
                    clothingCategory, 
                    shoeSize,
                    footwearStyle, 
                    bagStyle, 
                    accessoryType, 
                    condition, 
                    categoryGroup
            );

            // Convert to DTO
            return listings.stream()
                    .map(ListingMapper::toDTO)
                    .toList();
        } catch (Exception e) {
            // Log the error and return empty list to prevent 500 errors
            System.err.println("Error fetching listings: " + e.getMessage());
            e.printStackTrace();
            return new java.util.ArrayList<>();
        }
    }

    // GET a single listing by ID
    @GetMapping("/{id}")
    public ListingDTO getListingById(@PathVariable Long id) {
        Listing listing = listingRepository.findByIdWithRelations(id)
                .orElseThrow(() -> new RuntimeException("Listing not found"));
        return ListingMapper.toDTO(listing);
    }

    // POST create a new listing with auto-approval
    @PostMapping
    public Listing createListing(@RequestBody Listing listing) {
        // Auto-approve all new listings (skip pending/approval process)
        if (listing.getStatus() == null || listing.getStatus() == Listing.Status.DRAFT) {
            // If it's a draft, keep it as draft
            // Otherwise, automatically set to ACTIVE for immediate publication
            if (listing.getStatus() != Listing.Status.DRAFT) {
                listing.setStatus(Listing.Status.ACTIVE);
            }
        }
        return listingRepository.save(listing);
    }

    // POST create listing with images
    @PostMapping("/with-images")
    public Listing createListingWithImages(@RequestBody CreateListingRequest request) {
        // Create listing entity
        Listing listing = new Listing();
        listing.setTitle(request.getTitle());
        listing.setBrand(request.getBrand());
        listing.setSize(request.getSize());
        listing.setCategory(request.getCategory());
        listing.setItemType(request.getItemType());
        listing.setCondition(request.getCondition());
        listing.setDescription(request.getDescription());
        listing.setPrice(request.getPrice());

        // Set status
        if ("DRAFT".equals(request.getStatus())) {
            listing.setStatus(Listing.Status.DRAFT);
        } else {
            listing.setStatus(Listing.Status.ACTIVE);
        }

        // Set reseller
        if (request.getResellerId() != null) {
            User reseller = userRepository.findById(request.getResellerId())
                    .orElseThrow(() -> new RuntimeException("Reseller not found"));
            listing.setReseller(reseller);
        }

        // --- Set lookup fields ---
        if (request.getClothingSizeId() != null) {
            ClothingSize clothingSize = clothingSizeRepository.findById(request.getClothingSizeId())
                    .orElseThrow(() -> new RuntimeException("Clothing size not found"));
            listing.setClothingSize(clothingSize);
        }

        if (request.getShoeSizeId() != null) {
            WomensShoeSize shoeSize = womensShoeSizeRepository.findById(request.getShoeSizeId())
                    .orElseThrow(() -> new RuntimeException("Shoe size not found"));
            listing.setShoeSize(shoeSize);
        }

        if (request.getClothingCategoryId() != null) {
            ClothingCategory clothingCategory = clothingCategoryRepository.findById(request.getClothingCategoryId())
                    .orElseThrow(() -> new RuntimeException("Clothing category not found"));
            listing.setClothingCategory(clothingCategory);
        }

        if (request.getFootwearStyleId() != null) {
            FootwearStyle footwearStyle = footwearStyleRepository.findById(request.getFootwearStyleId())
                    .orElseThrow(() -> new RuntimeException("Footwear style not found"));
            listing.setFootwearStyle(footwearStyle);
        }

        if (request.getBagStyleId() != null) {
            BagStyle bagStyle = bagStyleRepository.findById(request.getBagStyleId())
                    .orElseThrow(() -> new RuntimeException("Bag style not found"));
            listing.setBagStyle(bagStyle);
        }

        if (request.getAccessoryTypeId() != null) {
            AccessoryType accessoryType = accessoryTypeRepository.findById(request.getAccessoryTypeId())
                    .orElseThrow(() -> new RuntimeException("Accessory type not found"));
            listing.setAccessoryType(accessoryType);
        }

        // Save listing first to get ID
        Listing savedListing = listingRepository.save(listing);
        
        // only send notification if not a draft
        if (!"DRAFT".equals(savedListing.getStatus().name())) {
            // send email notification to admin for new listing creation (approval is automatic now)
            try {
                String subject = "New Listing Created: " + savedListing.getTitle();
                String body = "A new listing has been created with the following details:\n\n" +
                        "Title: " + savedListing.getTitle() + "\n" +
                        "Brand: " + savedListing.getBrand() + "\n" +
                        "Reseller: " + (savedListing.getReseller() != null ? savedListing.getReseller().getUsername() : "N/A") + "\n" +
                        "Status: " + savedListing.getStatus() + "\n\n" +
                        "Please review the listing in the admin panel.";
                // use the app.admin.email value from the application.properties configuration file

                emailService.sendAdminNotification(subject, body);
            } catch (Exception e) {
                System.err.println("Error sending new listing notification email: " + e.getMessage());
            }
        }

        // Create and associate images
        if (request.getImagePaths() != null && !request.getImagePaths().isEmpty()) {
            List<ListingImage> images = new ArrayList<>();
            for (String path : request.getImagePaths()) {
                ListingImage image = new ListingImage(path, savedListing);
                images.add(image);
            }
            savedListing.setImages(images);
            savedListing = listingRepository.save(savedListing);
        }
        return savedListing;
    }

    // PUT update an existing listing
    @PutMapping("/{id}")
    public Listing updateListing(@PathVariable Long id, @RequestBody Listing updated) {
        return listingRepository.findById(id)
                .map(listing -> {
                    listing.setTitle(updated.getTitle());
                    listing.setBrand(updated.getBrand());           // SWF7
                    listing.setSize(updated.getSize());             // SWF7
                    listing.setCategory(updated.getCategory());     // SWF7
                    listing.setItemType(updated.getItemType());
                    listing.setCondition(updated.getCondition());
                    listing.setDescription(updated.getDescription());
                    listing.setPrice(updated.getPrice());
                    listing.setStatus(updated.getStatus());

                    // Fetch the User object for the new resellerId
                    if (updated.getReseller() != null && updated.getReseller().getId() != null) {
                        User reseller = userRepository.findById(updated.getReseller().getId())
                                .orElseThrow(() -> new RuntimeException("Reseller not found"));
                        listing.setReseller(reseller);
                    }

                    return listingRepository.save(listing);
                })
                .orElseThrow(() -> new RuntimeException("Listing not found"));
    }

    // DELETE a listing
    @DeleteMapping("/{id}")
    public void deleteListing(@PathVariable Long id) {
        listingRepository.deleteById(id);

        // Notify the reseller about the deletion
        try {
            String subject = "Your listing Deactivated: ID " + id;
            String body = "Your listing with ID " + id + " has been deactivated from the platform.";
            // Fetch listing to get reseller email
            Listing listing = listingRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Listing not found"));
            User reseller = listing.getReseller();
            if (reseller != null) {
                emailService.sendEmail(reseller.getEmail(), subject, body);
            }
        } catch (Exception e) {
            System.err.println("Error sending listing deletion notification email: " + e.getMessage());
        }
    }

    // ========================================
    // SWF5: Get listings by status (filtered by reseller)
    // ========================================

    // GET active listings by reseller
    @GetMapping("/active")
    public List<Listing> getActiveListings(@RequestParam(required = false) Long resellerId) {
        if (resellerId != null) {
            User reseller = userRepository.findById(resellerId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            return listingRepository.findByResellerAndStatus(reseller, Listing.Status.ACTIVE);
        }
        return listingRepository.findByStatus(Listing.Status.ACTIVE);
    }

    // Note: Pending listings endpoint removed - auto-approval system in place

    // GET sold items by reseller
    @GetMapping("/sold")
    public List<Listing> getSoldListings(@RequestParam(required = false) Long resellerId) {
        if (resellerId != null) {
            User reseller = userRepository.findById(resellerId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            return listingRepository.findByResellerAndStatus(reseller, Listing.Status.SOLD);
        }
        return listingRepository.findByStatus(Listing.Status.SOLD);
    }

    // ========================================
    // SWF9: Draft functionality
    // ========================================

    // GET all drafts by reseller
    @GetMapping("/drafts")
    public List<Listing> getDraftListings(@RequestParam(required = false) Long resellerId) {
        if (resellerId != null) {
            User reseller = userRepository.findById(resellerId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            return listingRepository.findByResellerAndStatus(reseller, Listing.Status.DRAFT);
        }
        return listingRepository.findByStatus(Listing.Status.DRAFT);
    }

    // POST create or save a draft
    @PostMapping("/draft")
    public Listing saveDraft(@RequestBody Listing listing) {
        // Set status to DRAFT
        listing.setStatus(Listing.Status.DRAFT);
        return listingRepository.save(listing);
    }

    // POST submit a draft for publication (auto-approved)
    @PostMapping("/draft/{id}/submit")
    public Listing submitDraft(@PathVariable Long id) {
        return listingRepository.findById(id)
                .map(listing -> {
                    if (listing.getStatus() == Listing.Status.DRAFT) {
                        // Auto-approve: directly set to ACTIVE
                        listing.setStatus(Listing.Status.ACTIVE);
                        listing.setUpdatedAt(java.time.LocalDateTime.now());
                        Listing savedListing = listingRepository.save(listing);
                        // send email notification to admin for this listing going live
                        try {
                            String subject = "Draft Listing Submitted: " + savedListing.getTitle();
                            String body = "A draft listing has been submitted for publication with the following details:\n\n" +
                                    "Title: " + savedListing.getTitle() + "\n" +
                                    "Brand: " + savedListing.getBrand() + "\n" +
                                    "Reseller: " + (savedListing.getReseller() != null ? savedListing.getReseller().getUsername() : "N/A") + "\n" +
                                    "Status: " + savedListing.getStatus() + "\n\n" +
                                    "Please review the listing in the admin panel.";
                            // use the app.admin.email value from the application.properties configuration file

                            emailService.sendAdminNotification(subject, body);
                        } catch (Exception e) {
                            System.err.println("Error sending draft submission notification email: " + e.getMessage());
                        }
                        // return the saved listing as a response
                        return savedListing;
                    } else {
                        throw new RuntimeException("Only drafts can be submitted");
                    }
                })
                .orElseThrow(() -> new RuntimeException("Draft not found"));
    }

    // DELETE a draft
    @DeleteMapping("/draft/{id}")
    public void deleteDraft(@PathVariable Long id) {
        // Optional: check if it's actually a draft before deleting
        Listing listing = listingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Draft not found"));

        if (listing.getStatus() == Listing.Status.DRAFT) {
            listingRepository.deleteById(id);
        } else {
            throw new RuntimeException("This is not a draft");
        }
    }
    
}
