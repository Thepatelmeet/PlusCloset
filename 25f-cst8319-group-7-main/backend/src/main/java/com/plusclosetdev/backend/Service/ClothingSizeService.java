/**
 * Filename: ClothingSizeService.java
 * Purpose: Service class for ClothingSize entity
 * 
 * Author: Jeff
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Service;

import com.plusclosetdev.backend.Model.ClothingSize;
import com.plusclosetdev.backend.Repository.ClothingSizeRepository;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class ClothingSizeService {
    private final ClothingSizeRepository repo;

    public ClothingSizeService(ClothingSizeRepository repo) {
        this.repo = repo;
    }

    public List<ClothingSize> getAll() {
        return repo.findAll(Sort.by("id"));
    }
}
