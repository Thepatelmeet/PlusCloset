/**
 * Filename: AccessoryTypeRepository.java
 * Purpose: Repository interface for AccessoryType entity
 * 
 * Author: Jeff
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.plusclosetdev.backend.Model.AccessoryType;

@Repository
public interface AccessoryTypeRepository extends JpaRepository<AccessoryType, Long> {}
