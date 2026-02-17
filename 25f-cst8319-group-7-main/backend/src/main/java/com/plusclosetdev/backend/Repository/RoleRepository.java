/**
 * Filename: RoleRepository.java
 * Purpose: Repository interface for Role entity
 * 
 * Author: Qinghua
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Repository;

import com.plusclosetdev.backend.Model.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepository extends JpaRepository<Role, Long> {
    Optional<Role> findByName(String name);
}