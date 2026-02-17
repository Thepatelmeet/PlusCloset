/**
 * Filename: ListingImage.java
 * Purpose: Entity class for ListingImage
 * 
 * Author: Minh
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
@Table(name = "listing_images")
public class ListingImage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Store relative or absolute path to the image file
    @Column(nullable = false)
    private String path;

    // Many images can belong to one listing
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "listing_id", nullable = false)
    @JsonIgnoreProperties({"images", "hibernateLazyInitializer", "handler"})
    private Listing listing;

    // Constructors
    public ListingImage() {}

    public ListingImage(String path, Listing listing) {
        this.path = path;
        this.listing = listing;
    }

    // Getters & Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPath() {
        return path;
    }

    public void setPath(String path) {
        this.path = path;
    }

    public Listing getListing() {
        return listing;
    }

    public void setListing(Listing listing) {
        this.listing = listing;
    }
}
