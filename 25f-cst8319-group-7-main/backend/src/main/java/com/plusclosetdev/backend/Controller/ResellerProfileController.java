/**
 * Filename: ResellerProfileController.java
 * Purpose: Endpoints for managing reseller profiles including viewing, creating, and updating profiles.
 * 
 * Author: Minh
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Controller;

import com.plusclosetdev.backend.Service.ResellerProfileService;
import com.plusclosetdev.backend.Model.ResellerProfile;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import java.util.Collections;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import jakarta.servlet.http.HttpServletRequest;


/**
 * Controller class that handles HTTP requests related to Reseller Profiles.
 * This includes viewing, creating, and updating the reseller profile 
 * for the currently authenticated user.
 */
@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "*") // allow React frontend
public class ResellerProfileController {

    @Autowired
    private ResellerProfileService service;  // Injects the service layer that manages business logic


    /**
     * Retrieves the profile of the currently logged-in user.
     * 
     * @param userDetails - injected user information from Spring Security context
     * @return ResponseEntity containing the user's profile or 404 if not found
     */
    @GetMapping("/me")
    public ResponseEntity<ResellerProfile> getMyProfile(@AuthenticationPrincipal UserDetails userDetails) {

        if (userDetails == null) {
            return ResponseEntity.status(401).build();
        }
        
        return service.getProfileByUsername(userDetails.getUsername())
                .<ResponseEntity<ResellerProfile>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }


    /**
     * Creates a new reseller profile.
     * 
     * @param profile - profile information provided in the request body
     * @return ResponseEntity containing the created profile
     */
    @PostMapping
    public ResponseEntity<ResellerProfile> createProfile(@RequestBody ResellerProfile profile) {
        return ResponseEntity.ok(service.createProfile(profile));
    }

    
    /**
     * Updates the reseller profile for the currently logged-in user.
     * 
     * @param userDetails - current user details from authentication
     * @param profile - updated profile data sent from frontend
     * @return ResponseEntity with updated profile or an error message if update fails
     */
    @PutMapping("/me")
    public ResponseEntity<?> updateMyProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody ResellerProfile profile,
            HttpServletRequest request) {

        if (userDetails == null) {
            return ResponseEntity.status(401).body("Not logged in");
        }        

        try {
            String oldUsername = userDetails.getUsername();
            ResellerProfile updatedProfile = service.updateProfileByUsername(oldUsername, profile);

            // If username changed, invalidate session
            if (!oldUsername.equals(profile.getUser().getUsername())) {
                // Invalidate current session
                request.getSession().invalidate();

                // Optionally, you can return a special status to frontend
                return ResponseEntity
                        .status(200)
                        .body(Collections.singletonMap("redirectToLogin", true));
            }

            return ResponseEntity.ok(updatedProfile);
        } catch (org.springframework.dao.DataIntegrityViolationException e) {
            // Handle duplicate username or database integrity constraint violations
            if (e.getMessage().contains("users.username")) {
                return ResponseEntity
                        .badRequest()
                        .body(Collections.singletonMap("message", "Username already exists"));
            }
            // General server-side error
            return ResponseEntity
                    .status(500)
                    .body(Collections.singletonMap("message", "Failed to update profile"));
        }
    }

}
