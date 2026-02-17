/**
 * Filename: FootwearStyle.java
 * Purpose: Entity class for FootwearStyle
 * 
 * Author: Jeff
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Model;

import jakarta.persistence.*;

// --- FootwearStyle (footwear_styles table) ---
@Entity
@Table(name = "footwear_styles")
public class FootwearStyle {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, length = 100)
    private String name; // e.g. "Heels", "Boots"

    @Version
    @Column(name = "version", nullable = false)
    private Integer version;

    // Constructors
    public FootwearStyle() {}
    public FootwearStyle(String name) {
        this.name = name;
        this.version = 0;
    }

    // Getters
    public Long getId() { return id; }
    public String getName() { return name; }
    public Integer getVersion() { return version; }
    public void setName(String name) { this.name = name; }
}
