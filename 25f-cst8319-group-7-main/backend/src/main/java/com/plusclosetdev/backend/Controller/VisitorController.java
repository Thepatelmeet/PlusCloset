/**
 * Filename: VisitorController.java
 * Purpose: Controller to handle visitor tracking.
 * 
 * Author: Wenjuan
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.plusclosetdev.backend.Service.VisitorTrackingService;

@RestController
@RequestMapping("/api/visitor")
public class VisitorController {
    
    @Autowired
    private VisitorTrackingService visitorTrackingService;
    
    /**
     * Track a page visit
     * Call this from the frontend when a user visits any page
     */
    @PostMapping("/track")
    public ResponseEntity<?> trackVisit() {
        try {
            visitorTrackingService.trackVisitor();
            return ResponseEntity.ok(Map.of("message", "Visit tracked"));
        } catch (Exception e) {
            // Fail silently - don't disrupt user experience
            return ResponseEntity.ok(Map.of("message", "Tracking skipped"));
        }
    }
    
    /**
     * Track a purchase
     * Call this from the frontend when a purchase is completed
     */
    @PostMapping("/track-buyer")
    public ResponseEntity<?> trackBuyer() {
        try {
            visitorTrackingService.trackBuyer();
            return ResponseEntity.ok(Map.of("message", "Buyer tracked"));
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of("message", "Tracking skipped"));
        }
    }
}
