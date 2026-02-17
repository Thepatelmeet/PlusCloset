/**
 * Filename: FileStorageService.java
 * Purpose: Service for handling file storage operations
 * 
 * Author: Han
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class FileStorageService {

    @Value("${file.upload-dir:../frontend/public/images/listings}")
    private String uploadDir;

    /**
     * Store an uploaded file and return its relative path
     */
    public String storeFile(MultipartFile file) throws IOException {
        if (file.isEmpty()) {
            throw new IOException("Failed to store empty file");
        }

        // Resolve to absolute path so save and serve use the same location
        Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        // Generate unique filename to avoid conflicts
        String originalFilename = file.getOriginalFilename();
        String extension = "";
        if (originalFilename != null && originalFilename.contains(".")) {
            extension = originalFilename.substring(originalFilename.lastIndexOf("."));
        }
        String filename = UUID.randomUUID().toString() + extension;

        // Store file
        Path targetLocation = uploadPath.resolve(filename);
        Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

        // Return relative path for frontend
        return "/images/listings/" + filename;
    }

    /**
     * Delete a file by its path
     */
    public void deleteFile(String filePath) throws IOException {
        if (filePath == null || filePath.isEmpty()) {
            return;
        }

        // Extract filename from path
        String filename = filePath.substring(filePath.lastIndexOf("/") + 1);
        Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();
        Path fileToDelete = uploadPath.resolve(filename);

        if (Files.exists(fileToDelete)) {
            Files.delete(fileToDelete);
        }
    }
}
