/**
 * Filename: UserRepository.java
 * Purpose: Repository interface for User entity
 * 
 * Author: Wenjuan
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Repository;

import com.plusclosetdev.backend.Model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    boolean existsByUsername(String username);

    Optional<User> findByUsername(String username);

    Optional<User> findByEmail(String email);
    
    @Query("SELECT COUNT(u) FROM User u JOIN u.roles r WHERE r.name = :roleName")
    long countByRolesName(@Param("roleName") String roleName);

}