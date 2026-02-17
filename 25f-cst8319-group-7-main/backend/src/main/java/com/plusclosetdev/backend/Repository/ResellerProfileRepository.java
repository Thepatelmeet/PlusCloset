/**
 * Filename: ResellerProfileRepository.java
 * Purpose: Repository interface for ResellerProfile entity
 * 
 * Author: Minh
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.plusclosetdev.backend.Model.ResellerProfile;
import java.util.Optional;
import org.springframework.data.jpa.repository.Query;

@Repository
public interface ResellerProfileRepository extends JpaRepository<ResellerProfile, Long> {
    
    @Query("SELECT r FROM ResellerProfile r WHERE r.user.id = :userId")
    Optional<ResellerProfile> findByUserId(Long userId);
    Optional<ResellerProfile> findByUserUsername(String username);
}
