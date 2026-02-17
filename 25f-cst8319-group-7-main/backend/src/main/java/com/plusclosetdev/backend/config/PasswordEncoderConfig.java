/**
 * Filename: PasswordEncoderConfig.java
 * Purpose: Configures the PasswordEncoder bean for password hashing.
 * 
 * Author: Qinghua
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class PasswordEncoderConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}