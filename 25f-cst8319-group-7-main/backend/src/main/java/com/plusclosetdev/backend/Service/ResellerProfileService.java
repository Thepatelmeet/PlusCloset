/**
 * Filename: ResellerProfileService.java
 * Purpose: Service class for managing ResellerProfile entities
 * 
 * Author: Minh
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Service;

import com.plusclosetdev.backend.Repository.ResellerProfileRepository;
import com.plusclosetdev.backend.Repository.UserRepository;
import com.plusclosetdev.backend.Model.ResellerProfile;
import com.plusclosetdev.backend.Model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import java.util.Optional;
import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class ResellerProfileService {

    @Autowired
    private ResellerProfileRepository repository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Create a new reseller profile
    public ResellerProfile createProfile(ResellerProfile profile) {
        return repository.save(profile);
    }

    // Update profile using user ID
    @Transactional
    public ResellerProfile updateProfile(Long userId, ResellerProfile updatedProfile) {

        // Fetch existing profile or throw 404 if not found
        ResellerProfile existing = repository.findByUserId(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Profile not found"));

        // Update reseller profile fields
        existing.setState(updatedProfile.getState());
        existing.setAboutMe(updatedProfile.getAboutMe());

        User existingUser = existing.getUser();
        User updatedUser = updatedProfile.getUser();

        if (existingUser != null && updatedUser != null) {

            // Check for duplicate username
            if (!existingUser.getUsername().equals(updatedUser.getUsername())) {
                if (userRepository.existsByUsername(updatedUser.getUsername())) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Username already exists");
                }
            }

            // Update basic user details
            existingUser.setUsername(updatedUser.getUsername());
            existingUser.setEmail(updatedUser.getEmail());
            existingUser.setFirstName(updatedUser.getFirstName());
            existingUser.setLastName(updatedUser.getLastName());
            existingUser.setTelephone(updatedUser.getTelephone());

            // Check if password update requested
            if (updatedUser.getPassword() != null && !updatedUser.getPassword().isEmpty()) {
                // Verify old password before allowing update
                if (updatedUser.getOldPassword() == null ||
                    !passwordEncoder.matches(updatedUser.getOldPassword(), existingUser.getPassword())) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Old password is incorrect");
                }
                // Encode and save the new password
                existingUser.setPassword(passwordEncoder.encode(updatedUser.getPassword()));
            }
            // Save updated user data
            userRepository.save(existingUser);
        }
        // Save updated profile data
        return repository.save(existing);
    }


    // Get profile by user ID
    public Optional<ResellerProfile> getProfile(Long userId) {
        return repository.findByUserId(userId);
    }

    // Get profile by username
    public Optional<ResellerProfile> getProfileByUsername(String username) {
        return repository.findByUserUsername(username);
    }


    // Update profile using username instead of user ID
    @Transactional
    public ResellerProfile updateProfileByUsername(String username, ResellerProfile updatedProfile) {
        // Find existing profile for the given username
        ResellerProfile existing = repository.findByUserUsername(username)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Profile not found"));

        // Update reseller info fields
        existing.setState(updatedProfile.getState());
        existing.setAboutMe(updatedProfile.getAboutMe());

        User existingUser = existing.getUser();
        User updatedUser = updatedProfile.getUser();

        // Update associated user data
        if (existingUser != null && updatedUser != null) {

            // Prevent duplicate username if changed
            if (!existingUser.getUsername().equals(updatedUser.getUsername())) {
                if (userRepository.existsByUsername(updatedUser.getUsername())) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Username already exists");
                }
            }

            // Update contact and profile info
            existingUser.setUsername(updatedUser.getUsername());
            existingUser.setEmail(updatedUser.getEmail());
            existingUser.setFirstName(updatedUser.getFirstName());
            existingUser.setLastName(updatedUser.getLastName());
            existingUser.setTelephone(updatedUser.getTelephone());

            // Handle password update securely
            if (updatedUser.getPassword() != null && !updatedUser.getPassword().isEmpty()) {
                if (updatedUser.getOldPassword() == null ||
                    !passwordEncoder.matches(updatedUser.getOldPassword(), existingUser.getPassword())) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Old password is incorrect");
                }

                existingUser.setPassword(passwordEncoder.encode(updatedUser.getPassword()));
            }
            // Save user changes
            userRepository.save(existingUser);
        }
        // Save updated reseller profile
        return repository.save(existing);
    }
}
