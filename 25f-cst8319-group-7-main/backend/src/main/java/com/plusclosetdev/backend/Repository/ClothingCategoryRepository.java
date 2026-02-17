/**
 * Filename: ClothingCategoryRepository.java
 * Purpose: Repository interface for ClothingCategory entity
 * 
 * Author: Jeff
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.plusclosetdev.backend.Model.ClothingCategory;

@Repository
public interface ClothingCategoryRepository extends JpaRepository<ClothingCategory, Long> {}
