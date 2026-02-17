/**
 * Filename: UserService.java
 * Purpose: Service class for managing user-related operations
 * 
 * Author: Group 7
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Service;

import com.plusclosetdev.backend.Repository.UserRepository;
import com.plusclosetdev.backend.Repository.RoleRepository;
import com.plusclosetdev.backend.Model.User;
import com.plusclosetdev.backend.Model.Role;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.plusclosetdev.backend.Repository.ResellerProfileRepository;
import com.plusclosetdev.backend.Model.ResellerProfile;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final ResellerProfileRepository resellerProfileRepository;
    private final VisitorTrackingService visitorTrackingService;

    public UserService(UserRepository userRepository, RoleRepository roleRepository, PasswordEncoder passwordEncoder, 
                      ResellerProfileRepository resellerProfileRepository, VisitorTrackingService visitorTrackingService) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.resellerProfileRepository = resellerProfileRepository;
        this.visitorTrackingService = visitorTrackingService;
    }

    @Transactional
    public User registerNewUser(String username, String email, String rawPassword, String userType,
            String firstName, String lastName, String telephone, String status) {

        if (userRepository.findByUsername(username).isPresent()) {
            throw new IllegalArgumentException("Username already taken");
        }

        if (!telephone.matches("^\\+?1?[-.\\s]?\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}$")) {
            throw new IllegalArgumentException("Invalid North American telephone number.");
        }

        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setTelephone(telephone);
        user.setStatus(status);

        String roleName = switch (userType.toLowerCase()) {
            case "buyer" -> "ROLE_USER";
            case "reseller" -> "ROLE_RESELLER";
            default -> throw new IllegalArgumentException("Invalid user type");
        };

        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new RuntimeException("Role not found: " + roleName));

        user.getRoles().add(role);

        // First save the user
        User savedUser = userRepository.save(user);

        // Create ResellerProfile if user is a reseller
        if ("reseller".equalsIgnoreCase(userType)) {
            ResellerProfile profile = new ResellerProfile();
            profile.setUser(savedUser);  // use the saved user
            profile.setState("");       // default value
            profile.setAboutMe("");     // default value
            resellerProfileRepository.save(profile);
            
            // Track new reseller registration
            try {
                visitorTrackingService.trackNewReseller();
            } catch (Exception e) {
                // Log but don't fail registration if tracking fails
                System.err.println("Failed to track new reseller: " + e.getMessage());
            }
        }
        return savedUser;
    }

    public User findByUsername(String username) {
        return userRepository.findByUsername(username).orElse(null);
    }

    public User findByEmail(String email) {
        return userRepository.findByEmail(email).orElse(null);
    }

    @Transactional
    public void resetAdminPassword() {
        User admin = userRepository.findByUsername("admin")
                .orElseThrow(() -> new RuntimeException("Admin user not found"));
        admin.setPassword(passwordEncoder.encode("admin123"));
        userRepository.save(admin);
    }
    
}
