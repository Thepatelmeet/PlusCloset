/**
 * Filename: UserTokenRepository.java
 * Purpose: Repository interface for managing User Verification Tokens.
 *          Used for matching tokens during email verification processes.
 * 
 * Author: Jeff
 * Date: 2025-11-02
 * Version: 1.0
 */

package com.plusclosetdev.backend.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.plusclosetdev.backend.Model.UserVerificationToken;

public interface UserTokenRepository extends JpaRepository<UserVerificationToken, Long> {
    Optional<UserVerificationToken> findByToken(String token);
}
