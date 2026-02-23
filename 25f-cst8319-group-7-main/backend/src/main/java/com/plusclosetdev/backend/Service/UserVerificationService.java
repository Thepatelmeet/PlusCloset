/**
 * File: UserVerificationService.java
 * Purpose: Service class for general user verification token.
 * 
 * Author: Jeff
 * Date: 2025-11-02
 * Version: 1.0
 */

package com.plusclosetdev.backend.Service;
import java.time.LocalDateTime;
import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.plusclosetdev.backend.Model.User;
import com.plusclosetdev.backend.Model.UserVerificationToken;
import com.plusclosetdev.backend.Repository.UserRepository;
import com.plusclosetdev.backend.Repository.UserTokenRepository;

@Service
public class UserVerificationService {
    
    private final UserTokenRepository userTokenRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;

    @Value("${app.frontend.url:http://localhost:5173}")
    private String frontendUrl;

    public UserVerificationService(UserTokenRepository userTokenRepository, UserRepository userRepository, EmailService emailService) {
        this.userTokenRepository = userTokenRepository;
        this.userRepository = userRepository;
        this.emailService = emailService;
    }

    private static final Logger logger = LoggerFactory.getLogger(UserVerificationService.class);

    // Invoke token creation and email sending in a separate transaction
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void createAndSendVerificationToken(User user) {
        UserVerificationToken token = createVerificationToken(user);
        sendVerificationEmail(user, token.getToken());
    }

    // Create a new verification token for the user
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public UserVerificationToken createVerificationToken(User user) {
        String token = java.util.UUID.randomUUID().toString();
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime expiresAt = now.plusHours(24); // Token valid for 24 hours

        UserVerificationToken verificationToken = new UserVerificationToken(token, user, now, expiresAt);
        logger.info("Creating verification token {} for user {}", token, user.getId());
        return userTokenRepository.save(verificationToken);
    }

    // Send verification email to the user
    public void sendVerificationEmail(User user, String token) {
        String subject = "Email Verification";
        String verificationLink = frontendUrl + "/verify-email?token=" + token;
        String body = "Dear " + user.getFirstName() + ",\n\n"
                + "Please verify your email by clicking the link below:\n"
                + verificationLink + "\n\n"
                + "This link will expire in 24 hours.\n\n"
                + "Best regards,\n"
                + "Curvy Friendly Closets Team";

        emailService.sendEmail(user.getEmail(), subject, body);
    }

    // Verify the user token and update user status
    @Transactional
    public User verifyUserToken(String token) {
        logger.info("Verifying token: {}", token);
        // 1. Fetch token. Assuming findByToken returns Optional<UserVerificationToken> for safety.
        Optional<UserVerificationToken> tokenOptional = userTokenRepository.findByToken(token);
        
        if (tokenOptional.isEmpty()) {
            logger.warn("Verification token not found: {}. Token may have already been used.", token);
            throw new IllegalArgumentException("Invalid verification token.");
        }
        
        UserVerificationToken verificationToken = tokenOptional.get();

        // check if token is expired i.e. if expiresAt is less than current time
        if (verificationToken.getExpiresAt().isBefore(LocalDateTime.now())) {
            // Token is expired, delete it and throw exception
            logger.warn("Verification token expired for user id {}: {}", verificationToken.getUser().getId(), token);
            userTokenRepository.delete(verificationToken); 
            throw new IllegalArgumentException("Verification token has expired.");
        }
        
        // 2. Status Update (Persistence)
        User user = verificationToken.getUser();
        user.setStatus("VERIFIED"); 
        userRepository.save(user); // <--- CRITICAL DATABASE PERSISTENCE CALL
        logger.info("User {} (id={}) marked VERIFIED via token {}", user.getUsername(), user.getId(), token);
            
        // 3. Cleanup (Delete token)
        userTokenRepository.delete(verificationToken);
        logger.info("Deleted verification token {} after successful verification", token);
        
        return user;
    }

}
