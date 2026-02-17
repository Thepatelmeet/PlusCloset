/**
 * Filename: WomensShoeSize.java
 * Purpose: Entity model for women's shoe sizes
 * 
 * Author: Jeff
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Model;

import jakarta.persistence.*;
import java.math.BigDecimal;
// --- WomensShoeSize (womens_shoe_sizes table) ---
@Entity
@Table(name = "womens_shoe_sizes")
public class WomensShoeSize {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "us_size", nullable = false, length = 10)
    private String usSize; // e.g. "6", "6.5"

    @Column(name = "foot_length_cm", precision = 4, scale = 1)
    private BigDecimal footLengthCm; // optional: approximate cm length

    @Column(name = "display_name", nullable = false, length = 20)
    private String displayName; // e.g. "US 7.5"

    @Version
    @Column(name = "version", nullable = false)
    private Integer version;

    private String name;

    // Constructors
    public WomensShoeSize() {}

    public WomensShoeSize(String usSize, BigDecimal footLengthCm, String displayName) {
        this.usSize = usSize;
        this.footLengthCm = footLengthCm;
        this.displayName = displayName;
        this.version = 0;
    }

    // Getters
    public Long getId() { return id; }
    public String getUsSize() { return usSize; }
    public BigDecimal getFootLengthCm() { return footLengthCm; }
    public String getDisplayName() { return displayName; }
    public Integer getVersion() { return version; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

}
