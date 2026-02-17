/**
 * Filename: AdminUserInitializer.java
 * Purpose: Initializes the admin user and required roles on application startup.
 * 
 * Author: Wenjuan
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.config;

import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.plusclosetdev.backend.Model.Role;
import com.plusclosetdev.backend.Model.User;
import com.plusclosetdev.backend.Repository.RoleRepository;
import com.plusclosetdev.backend.Repository.UserRepository;

@Component
@Order(1) // Run first to create admin user
public class AdminUserInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Create all required roles first
        Role adminRole = createRoleIfNotExists("ROLE_ADMIN");
        Role userRole = createRoleIfNotExists("ROLE_USER");
        createRoleIfNotExists("ROLE_RESELLER"); // Create but don't assign to variable since not used here

        // Only create admin if no admin exists
        if (!userRepository.existsByUsername("admin")) {

            // Create admin user
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@pluscloset.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setStatus("ACTIVE");  // or whatever status value is appropriate
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setTelephone("555-0123");
            admin.setRoles(Set.of(adminRole, userRole));
            
            userRepository.save(admin);
            
            System.out.println("=================================");
            System.out.println("ADMIN USER CREATED:");
            System.out.println("Username: admin");
            System.out.println("Password: admin123");
            System.out.println("=================================");
        }
    }

    private Role createRoleIfNotExists(String roleName) {
        return roleRepository.findByName(roleName).orElseGet(() -> {
            Role role = new Role();
            role.setName(roleName);
            Role saved = roleRepository.save(role);
            System.out.println("Created role: " + roleName);
            return saved;
        });
    }
}