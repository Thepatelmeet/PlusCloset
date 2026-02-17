-- Plus Closet: create database for the Spring Boot app
-- Run this in MySQL (Workbench, command line, or any client) before starting the backend.

CREATE DATABASE IF NOT EXISTS plusclosetdb
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Optional: create a dedicated user (if you don't want to use root)
-- CREATE USER IF NOT EXISTS 'plusclosetadmin'@'localhost' IDENTIFIED BY 'password';
-- GRANT ALL PRIVILEGES ON plusclosetdb.* TO 'plusclosetadmin'@'localhost';
-- FLUSH PRIVILEGES;

-- Tables are created automatically by Spring Boot (JPA) when the app starts.
