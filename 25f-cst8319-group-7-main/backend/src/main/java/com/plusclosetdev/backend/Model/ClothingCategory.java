/**
 * Filename: ClothingCategory.java
 * Purpose: Entity class for ClothingCategory
 * 
 * Author: Jeff
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Model;

import jakarta.persistence.*;

@Entity
@Table(name = "clothing_categories")
public class ClothingCategory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, length = 100)
    private String name; // e.g. "Dresses", "Tops"

    @Version
    @Column(name = "version", nullable = false)
    private Integer version;

    // Constructors
    public ClothingCategory() {}
    public ClothingCategory(String name) {
        this.name = name;
        this.version = 0;
    }

    // Getters
    public Long getId() { return id; }
    public String getName() { return name; }
    public Integer getVersion() { return version; }
    public void setName(String name) { this.name = name; }
}
