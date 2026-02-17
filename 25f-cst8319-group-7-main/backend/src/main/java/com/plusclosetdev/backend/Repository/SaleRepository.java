/**
 * Filename: SaleRepository.java
 * Purpose: Repository interface for Sale entity
 * 
 * Author: Wenjuan
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Repository;

import com.plusclosetdev.backend.Model.Sale;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface SaleRepository extends JpaRepository<Sale, Long> {
    
    // Find sales by date range
    List<Sale> findBySaleDateBetween(LocalDateTime startDate, LocalDateTime endDate);
    
    // Find sales by category
    List<Sale> findByCategory(String category);
    
    // Find sales by category and date range
    List<Sale> findByCategoryAndSaleDateBetween(String category, LocalDateTime startDate, LocalDateTime endDate);
    
    // Get total sales for a specific day
    @Query("SELECT SUM(s.salePrice) FROM Sale s WHERE DATE(s.saleDate) = DATE(:date)")
    Double getTotalSalesForDay(@Param("date") LocalDateTime date);
    
    // Get total sales by category for a specific day
    @Query("SELECT SUM(s.salePrice) FROM Sale s WHERE s.category = :category AND DATE(s.saleDate) = DATE(:date)")
    Double getTotalSalesByCategoryForDay(@Param("category") String category, @Param("date") LocalDateTime date);
    
    // Get marketplace commission for a specific day
    @Query("SELECT SUM(s.marketplaceCommission) FROM Sale s WHERE DATE(s.saleDate) = DATE(:date)")
    Double getMarketplaceCommissionForDay(@Param("date") LocalDateTime date);
    
    // Get reseller commission for a specific day
    @Query("SELECT SUM(s.resellerCommission) FROM Sale s WHERE DATE(s.saleDate) = DATE(:date)")
    Double getResellerCommissionForDay(@Param("date") LocalDateTime date);
    
    // Count sales for a specific day
    @Query("SELECT COUNT(s) FROM Sale s WHERE DATE(s.saleDate) = DATE(:date)")
    Long countSalesForDay(@Param("date") LocalDateTime date);
}
