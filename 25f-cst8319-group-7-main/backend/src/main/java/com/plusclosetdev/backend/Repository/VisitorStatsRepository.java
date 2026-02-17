/**
 * Filename: VisitorStatsRepository.java
 * Purpose: Repository interface for VisitorStats entity
 * 
 * Author: Wenjuan
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Repository;

import com.plusclosetdev.backend.Model.VisitorStats;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface VisitorStatsRepository extends JpaRepository<VisitorStats, Long> {
    
    Optional<VisitorStats> findByDate(LocalDate date);
    
    List<VisitorStats> findByDateBetween(LocalDate startDate, LocalDate endDate);
}
