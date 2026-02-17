/**
 * Filename: ClothingSize.java
 * Purpose: Entity class for ClothingSize
 * 
 * Author: Jeff
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Model;

import jakarta.persistence.*;

// --- ClothingSize (clothing_sizes table) ---
@Entity
@Table(name = "clothing_sizes")
public class ClothingSize {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "alpha_label", nullable = false, length = 10)
    private String alphaLabel; // e.g. "1X"

    @Column(name = "numeric_label", nullable = false, length = 20)
    private String numericLabel; // e.g. "16" or "18/20"

    @Column(name = "display_name", nullable = false, length = 50)
    private String displayName; // e.g. "1X 16"

    @Version
    @Column(name = "version", nullable = false)
    private Integer version;

    private String name;

    // Constructors
    public ClothingSize() {}

    public ClothingSize(String alphaLabel, String numericLabel, String displayName) {
        this.alphaLabel = alphaLabel;
        this.numericLabel = numericLabel;
        this.displayName = displayName;
        this.version = 0;
    }

    // Getters
    public Long getId() { return id; }
    public String getAlphaLabel() { return alphaLabel; }
    public String getNumericLabel() { return numericLabel; }
    public String getDisplayName() { return displayName; }
    public Integer getVersion() { return version; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

}