/**
 * Filename: VisitorStats.java
 * Purpose: Entity model for tracking daily visitor statistics
 * 
 * Author: Wenjuan
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "visitor_stats")
public class VisitorStats {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, unique = true)
    private LocalDate date;
    
    @Column(nullable = false)
    private Integer visitorCount = 0;
    
    @Column(nullable = false)
    private Integer buyerCount = 0;
    
    @Column(nullable = false)
    private Integer newResellerCount = 0;
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public LocalDate getDate() {
        return date;
    }
    
    public void setDate(LocalDate date) {
        this.date = date;
    }
    
    public Integer getVisitorCount() {
        return visitorCount;
    }
    
    public void setVisitorCount(Integer visitorCount) {
        this.visitorCount = visitorCount;
    }
    
    public Integer getBuyerCount() {
        return buyerCount;
    }
    
    public void setBuyerCount(Integer buyerCount) {
        this.buyerCount = buyerCount;
    }
    
    public Integer getNewResellerCount() {
        return newResellerCount;
    }
    
    public void setNewResellerCount(Integer newResellerCount) {
        this.newResellerCount = newResellerCount;
    }
}
