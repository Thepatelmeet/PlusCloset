/**
 * Filename: BagStyle.java
 * Purpose: Entity class for BagStyle
 * 
 * Author: Jeff
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Model;

import jakarta.persistence.*;

// --- BagStyle (bag_styles table) ---
@Entity
@Table(name = "bag_styles")
public class BagStyle {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, length = 100)
    private String name; // e.g. "Handbags", "Totes"

    @Version
    @Column(name = "version", nullable = false)
    private Integer version;

    // Constructors
    public BagStyle() {}
    public BagStyle(String name) {
        this.name = name;
        this.version = 0;
    }

    // Getters
    public Long getId() { return id; }
    public String getName() { return name; }
    public Integer getVersion() { return version; }
    public void setName(String name) { this.name = name; }
}
