/**
 * Filename: AccessoryType.java
 * Purpose: Entity class for AccessoryType
 * 
 * Author: Jeff
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Model;

import jakarta.persistence.*;

// --- AccessoryType (accessory_types table) ---
@Entity
@Table(name = "accessory_types")
public class AccessoryType {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, length = 100)
    private String name; // e.g. "Sunglasses", "Jewelry"

    @Version
    @Column(name = "version", nullable = false)
    private Integer version;

    // Constructors
    public AccessoryType() {}
    public AccessoryType(String name) {
        this.name = name;
        this.version = 0;
    }

    // Getters
    public Long getId() { return id; }
    public String getName() { return name; }
    public Integer getVersion() { return version; }
    public void setName(String name) { this.name = name; }
}
