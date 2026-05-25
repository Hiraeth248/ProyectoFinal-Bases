-- Create database
CREATE DATABASE IF NOT EXISTS restoadmin_db;
USE restoadmin_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    salt VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create ETL analytics table
CREATE TABLE IF NOT EXISTS etl_reservations_analytics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(100),
    reservation_date DATE,
    reservation_time TIME,
    party_size INT,
    total_amount DECIMAL(10,2),
    firebase_doc_id VARCHAR(100),
    imported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Show tables
SHOW TABLES;-- Create database
CREATE DATABASE IF NOT EXISTS restoadmin_db;
USE restoadmin_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    salt VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create ETL analytics table
CREATE TABLE IF NOT EXISTS etl_reservations_analytics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(100),
    reservation_date DATE,
    reservation_time TIME,
    party_size INT,
    total_amount DECIMAL(10,2),
    firebase_doc_id VARCHAR(100),
    imported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Show tables
SHOW TABLES;