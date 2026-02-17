/**
 * Filename: VisitorTrackingService.java
 * Purpose: Service for tracking visitor statistics
 * 
 * Author: Wenjuan
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Service;

import com.plusclosetdev.backend.Model.VisitorStats;
import com.plusclosetdev.backend.Repository.VisitorStatsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
public class VisitorTrackingService {
    
    @Autowired
    private VisitorStatsRepository visitorStatsRepository;
    
    /**
     * Track a visitor to the site
     * Call this on every page load or in a filter/interceptor
     */
    @Transactional
    public void trackVisitor() {
        LocalDate today = LocalDate.now();
        VisitorStats stats = visitorStatsRepository.findByDate(today)
            .orElse(createNewStats(today));
        
        stats.setVisitorCount(stats.getVisitorCount() + 1);
        visitorStatsRepository.save(stats);
    }
    
    /**
     * Track a buyer (someone who made a purchase)
     * Call this when a purchase is completed
     */
    @Transactional
    public void trackBuyer() {
        LocalDate today = LocalDate.now();
        VisitorStats stats = visitorStatsRepository.findByDate(today)
            .orElse(createNewStats(today));
        
        stats.setBuyerCount(stats.getBuyerCount() + 1);
        visitorStatsRepository.save(stats);
    }
    
    /**
     * Track a new reseller registration
     * Call this when a user registers as a reseller
     */
    @Transactional
    public void trackNewReseller() {
        LocalDate today = LocalDate.now();
        VisitorStats stats = visitorStatsRepository.findByDate(today)
            .orElse(createNewStats(today));
        
        stats.setNewResellerCount(stats.getNewResellerCount() + 1);
        visitorStatsRepository.save(stats);
    }
    
    /**
     * Get or create today's visitor stats
     */
    public VisitorStats getTodayStats() {
        LocalDate today = LocalDate.now();
        return visitorStatsRepository.findByDate(today)
            .orElse(createNewStats(today));
    }
    
    /**
     * Helper method to create new stats for a date
     */
    private VisitorStats createNewStats(LocalDate date) {
        VisitorStats stats = new VisitorStats();
        stats.setDate(date);
        stats.setVisitorCount(0);
        stats.setBuyerCount(0);
        stats.setNewResellerCount(0);
        return stats;
    }
}
