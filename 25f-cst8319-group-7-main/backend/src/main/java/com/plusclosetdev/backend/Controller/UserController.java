/**
 * Filename: UserController.java
 * Purpose: Controller for user registration, login, logout, and email verification.
 * 
 * Author: Group 7
 * Date: 2025-11-30
 * Version: 1.1
 */

package com.plusclosetdev.backend.Controller;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.plusclosetdev.backend.Model.User;
import com.plusclosetdev.backend.Service.UserService;
import com.plusclosetdev.backend.Service.UserVerificationService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176", "http://localhost:5177", "http://localhost:5178", "http://localhost:5179", "http://localhost:5180", "http://127.0.0.1:5173", "http://127.0.0.1:5174", "http://127.0.0.1:5175", "http://127.0.0.1:5176", "http://127.0.0.1:5177", "http://127.0.0.1:5178"}, allowCredentials = "true")
public class UserController {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    // user verification service for email verification
    private final UserVerificationService userVerificationService;
    private static final Logger logger = LoggerFactory.getLogger(UserService.class);

    public UserController(UserService userService, AuthenticationManager authenticationManager, UserVerificationService userVerificationService) {
        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.userVerificationService = userVerificationService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody Map<String, String> request) {
        try {
            String username = request.get("username");
            String email = request.get("email");
            String password = request.get("password");
            String userType = request.get("userType");
            String firstName = request.get("firstName");
            String lastName = request.get("lastName");
            String telephone = request.get("telephone");
            // default status is UNVERIFIED
            String status = "UNVERIFIED";
            
            // only accept user types: buyer or reseller
            if (userType == null || (!userType.equalsIgnoreCase("buyer") && !userType.equalsIgnoreCase("reseller"))) {
                return ResponseEntity.badRequest().body(Map.of("error", "Invalid user type specified."));
            }

            // register new user
            User newUser = userService.registerNewUser(username, email, password, userType, firstName, lastName,
                    telephone, status);

            // send verification email after successful registration
            try {
                userVerificationService.createAndSendVerificationToken(newUser);
            } catch (Exception e) {
                logger.error("Failed to send verification email to {}: {}", newUser.getEmail(), e.getMessage());
                // proceed without failing registration
            }

            return ResponseEntity.ok(Map.of(
                    "message", "User registered successfully",
                    "username", newUser.getUsername()));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody Map<String, String> request, HttpServletRequest httpRequest) {
        String username = request.get("username");
        String password = request.get("password");

        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(username, password));
            SecurityContextHolder.getContext().setAuthentication(authentication);

            // Persist authentication in session
            HttpSession session = httpRequest.getSession(true);
            session.setAttribute(HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY,
                    SecurityContextHolder.getContext());

            return ResponseEntity.ok(Map.of("message", "Login successful", "username", username));
        } catch (Exception e) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid username or password"));
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(Authentication authentication) {
        if (authentication == null) {
            return ResponseEntity.status(401).body(Map.of("error", "Not authenticated"));
        }

        List<String> roles = authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList());

        String principalName;
        String email = null;

        if (authentication instanceof OAuth2AuthenticationToken oAuth2Token) {
            Map<String, Object> attributes = oAuth2Token.getPrincipal().getAttributes();
            email = (String) attributes.get("email");
            principalName = (String) attributes.get("username"); // set by CustomOAuth2UserService
            if (principalName == null) {
                principalName = email;
            }
        } else {
            principalName = authentication.getName();
        }

        // Lookup in database
        User user = userService.findByUsername(principalName);
        if (user == null && email != null) {
            user = userService.findByEmail(email);
        }

        return ResponseEntity.ok(Map.of(
            "id", user != null ? user.getId() : 0L,
            "username", user != null ? user.getUsername() : principalName,
            "roles", roles,
            "email", user != null ? user.getEmail() : email,
            "status", user != null ? user.getStatus() : "UNKNOWN"
        ));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        SecurityContextHolder.clearContext();
        return ResponseEntity.ok(Map.of("message", "Logged out successfully"));
    }

    // TEMPORARY: Reset admin password - REMOVE THIS IN PRODUCTION
    @RequestMapping(value = "/reset-admin-password", method = {RequestMethod.GET, RequestMethod.POST})
    public ResponseEntity<?> resetAdminPassword() {
        try {
            userService.resetAdminPassword();
            return ResponseEntity.ok(Map.of("message", "Admin password reset to 'admin123'"));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    // emil verification endpoint
    @GetMapping("/verify-email")
    public ResponseEntity<?> verifyEmail(@RequestParam String token) {
        try {
            User verifiedUser = userVerificationService.verifyUserToken(token);

            // Always return JSON
            return ResponseEntity.ok(Map.of(
                "message", "Email verified successfully!",
                "username", verifiedUser.getUsername(),
                "status", verifiedUser.getStatus() // Should be VERIFIED
            ));

        } catch (IllegalArgumentException e) {
            // Distinguish between expired token vs token not found (already consumed)
            String msg = e.getMessage() == null ? "" : e.getMessage();
            if (msg.contains("Invalid verification token")) {
                // Token not found - might be already verified
                // Try to find if there's a user that was associated with this token
                return ResponseEntity.ok(Map.of(
                    "message", "Your email has already been verified or this link has expired. Please try logging in."
                ));
            } else {
                // Token expired or other client error
                return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
            }
        } catch (Exception e) {
            // Unexpected server error
            return ResponseEntity.internalServerError().body(
                Map.of("error", "An unexpected error occurred during verification.")
            );
        }
    }

    // Resend verification email endpoint
    @PostMapping("/resend-verification")
    public ResponseEntity<?> resendVerification(@RequestBody Map<String, String> request) {
        try {
            String username = request.get("username");
            if (username == null || username.isBlank()) {
                return ResponseEntity.badRequest().body(Map.of("error", "Username is required."));
            }

            User user = userService.findByUsername(username);
            if (user == null) {
                return ResponseEntity.status(404).body(Map.of("error", "User not found."));
            }

            if (user.getStatus() != null && user.getStatus().equalsIgnoreCase("VERIFIED")) {
                return ResponseEntity.badRequest().body(Map.of("error", "Account already verified."));
            }

            // Create and send a new verification token. If this fails, return 500
            try {
                userVerificationService.createAndSendVerificationToken(user);
                return ResponseEntity.ok(Map.of("message", "Verification email resent. Please check your inbox."));
            } catch (Exception e) {
                logger.error("Failed to resend verification for user {}: {}", username, e.getMessage());
                return ResponseEntity.internalServerError().body(Map.of("error", "Failed to resend verification email."));
            }

        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "An unexpected error occurred."));
        }
    }

    // Request new verification email
    @PostMapping("/request-email")
    public ResponseEntity<?> requestNewVerificationEmail(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        User user = userService.findByUsername(username);
        if (user == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "User not found."));
        }
        // user shouldn't be able to request email if they are verified but check just in case
        if (user.getStatus() != null && user.getStatus().equalsIgnoreCase("VERIFIED")) {
            return ResponseEntity.badRequest().body(Map.of("error", "Account already verified."));
        }

        try {
            userVerificationService.createAndSendVerificationToken(user);
            return ResponseEntity.ok(Map.of("message", "Verification email sent successfully."));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Failed to send verification email."));
        }
    }

}