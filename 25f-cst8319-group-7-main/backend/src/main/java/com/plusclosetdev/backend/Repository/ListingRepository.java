/**
 * Filename: ListingRepository.java
 * Purpose: Repository interface for Listing entity
 * 
 * Author: Group 7
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Repository;

import com.plusclosetdev.backend.Model.Listing;
import com.plusclosetdev.backend.Model.Listing.Status;
import com.plusclosetdev.backend.Model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

@Repository
public interface ListingRepository extends JpaRepository<Listing, Long> {
    // Find listings by status
    List<Listing> findByStatus(Listing.Status status);

    // Find listings by reseller and status (for My Listings page)
    List<Listing> findByResellerAndStatus(User reseller, Status status);

    // Find all listings by reseller (for My Drafts, My Listings, etc.)
    List<Listing> findByReseller(User reseller);

    // Admin search functionality
    Page<Listing> findByTitleContainingIgnoreCaseOrBrandContainingIgnoreCaseOrDescriptionContainingIgnoreCase(
        String title, String brand, String description, Pageable pageable);

    // Filter by status with pagination
    Page<Listing> findByStatus(Status status, Pageable pageable);

    // Count by status for admin stats
    long countByStatus(Status status);

    @Query("SELECT l FROM Listing l " +
        "LEFT JOIN FETCH l.clothingSize " +
        "LEFT JOIN FETCH l.clothingCategory " +
        "LEFT JOIN FETCH l.shoeSize " +
        "LEFT JOIN FETCH l.footwearStyle " +
        "LEFT JOIN FETCH l.bagStyle " +
        "LEFT JOIN FETCH l.accessoryType " +
        "WHERE l.id = :id")
    Optional<Listing> findByIdWithRelations(@Param("id") Long id);

    @Query("SELECT l FROM Listing l " +
        "LEFT JOIN FETCH l.clothingSize " +
        "LEFT JOIN FETCH l.clothingCategory " +
        "LEFT JOIN FETCH l.shoeSize " +
        "LEFT JOIN FETCH l.footwearStyle " +
        "LEFT JOIN FETCH l.bagStyle " +  
        "LEFT JOIN FETCH l.accessoryType " +
        "LEFT JOIN FETCH l.reseller r " +
        "WHERE l.status = com.plusclosetdev.backend.Model.Listing.Status.ACTIVE " +
        "AND (:search IS NULL OR " +
        "(LOWER(l.title) LIKE CONCAT('%', LOWER(:search), '%') " +
        "   OR LOWER(l.description) LIKE CONCAT('%', LOWER(:search), '%') " +
        "   OR LOWER(l.brand) LIKE CONCAT('%', LOWER(:search), '%') " +
        "   OR LOWER(l.clothingCategory.name) LIKE CONCAT('%', LOWER(:search), '%') " +
        "   OR LOWER(l.footwearStyle.name) LIKE CONCAT('%', LOWER(:search), '%') " +
        "   OR LOWER(l.bagStyle.name) LIKE CONCAT('%', LOWER(:search), '%') " +
        "   OR LOWER(l.accessoryType.name) LIKE CONCAT('%', LOWER(:search), '%') " +
        "   OR LOWER(r.username) LIKE CONCAT('%', LOWER(:search), '%') " +
        "   OR LOWER(l.condition) LIKE CONCAT('%', LOWER(:search), '%'))) " +
        "AND (:clothingSizeId IS NULL OR l.clothingSize.id = :clothingSizeId) " +
        "AND (:clothingCategoryId IS NULL OR l.clothingCategory.id = :clothingCategoryId) " +
        "AND (:shoeSizeId IS NULL OR l.shoeSize.id = :shoeSizeId) " +
        "AND (:footwearStyleId IS NULL OR l.footwearStyle.id = :footwearStyleId) " +
        "AND (:bagStyleId IS NULL OR l.bagStyle.id = :bagStyleId) " +
        "AND (:accessoryTypeId IS NULL OR l.accessoryType.id = :accessoryTypeId) " +
        "AND (:condition IS NULL OR l.condition = :condition) " +
        "AND (:categoryGroup IS NULL OR " +
        "     (:categoryGroup = 'CLOTHING' AND l.clothingCategory IS NOT NULL) OR " +
        "     (:categoryGroup = 'FOOTWEAR' AND l.footwearStyle IS NOT NULL) OR " +
        "     (:categoryGroup = 'BAGS' AND l.bagStyle IS NOT NULL) OR " +
        "     (:categoryGroup = 'ACCESSORIES' AND l.accessoryType IS NOT NULL))"
        )
    List<Listing> findByFilters(
        @Param("search") String search,
        @Param("clothingSizeId") Long clothingSizeId,
        @Param("clothingCategoryId") Long clothingCategoryId,
        @Param("shoeSizeId") Long shoeSizeId,
        @Param("footwearStyleId") Long footwearStyleId,
        @Param("bagStyleId") Long bagStyleId,
        @Param("accessoryTypeId") Long accessoryTypeId,
        @Param("condition") String condition,
        @Param("categoryGroup") String categoryGroup
    );

}
