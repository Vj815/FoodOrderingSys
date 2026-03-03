-- Drop and recreate database
DROP DATABASE IF EXISTS miniP;
CREATE DATABASE miniP;
USE miniP;

-- Users table
CREATE TABLE users (
    uid INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    mobile CHAR(10),
    role ENUM('admin','customer') DEFAULT 'customer'  -- added role column
);

-- Food items table
CREATE TABLE foodItems (
    fid INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(7,2) NOT NULL,
    description VARCHAR(300),
    image VARCHAR(255)
);

CREATE TABLE orders(
    oid INT PRIMARY KEY AUTO_INCREMENT,
    uid INT,
    odate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deldate TIMESTAMP,
    total_amount DECIMAL(9,2),
    status ENUM('PENDING','PROCESSING','CANCELLED','DELIVERED') DEFAULT 'PENDING',
    FOREIGN KEY (uid) REFERENCES users(uid) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE orderdetails(
    oid INT,
    fid INT,
    quantity INT,
    FOREIGN KEY (oid) REFERENCES orders(oid) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (fid) REFERENCES foodItems(fid) ON DELETE CASCADE ON UPDATE CASCADE
);