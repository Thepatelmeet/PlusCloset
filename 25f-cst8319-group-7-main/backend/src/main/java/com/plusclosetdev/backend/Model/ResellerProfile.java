/**
 * Filename: ResellerProfile.java
 * Purpose: Entity class for ResellerProfile
 *
 * Author: Minh
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Model;

import jakarta.persistence.*;
import java.time.LocalDateTime;


/**
 * Represents a reseller's profile in the Plus Closet application.
 * This entity is linked one-to-one with the authenticated User entity.
 * It stores reseller-specific details such as name, state, contact info, and bio.
 */
@Entity
@Table(name = "reseller_profile")
public class ResellerProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Each reseller profile belongs to one user account.
     * The user handles authentication (username, password, roles),
     * while this profile contains business and personal information.
     */
    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(name = "state", length = 50)
    private String state;

    @Column(name = "about_me", length = 255)
    private String aboutMe;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt = LocalDateTime.now();

    @PreUpdate
    public void preUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // ---------- Constructors ----------

    public ResellerProfile() {}

    public ResellerProfile(User user, String state, String aboutMe) {
        this.user = user;
        this.state = state;
        this.aboutMe = aboutMe;
    }

    // ---------- Getters and Setters ----------

    public Long getId() { return id; }

    public User getUser() { return user; }

    public void setUser(User user) { this.user = user; }

    public String getState() { return state; }

    public void setState(String state) { this.state = state; }

    public String getAboutMe() { return aboutMe; }

    public void setAboutMe(String aboutMe) { this.aboutMe = aboutMe; }

    public LocalDateTime getCreatedAt() { return createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }

    // ---------- Utility Methods ----------

    @Override
    public String toString() {
        return "ResellerProfile{" +
                "id=" + id +
                ", user=" + (user != null ? user.getUsername() : "null") +
                ", user=" + (user != null ? user.getFirstName() : "null") +
                ", user=" + (user != null ? user.getLastName() : "null") +
                ", user=" + (user != null ? user.getEmail() : "null") +
                ", user=" + (user != null ? user.getPassword() : "null") +
                ", user=" + (user != null ? user.getTelephone() : "null") +
                ", state='" + state + '\'' +
                ", aboutMe='" + aboutMe + '\'' +
                ", createdAt=" + createdAt +
                ", updatedAt=" + updatedAt +
                '}';
    }
}
