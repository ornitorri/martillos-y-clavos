CREATE DATABASE IF NOT EXISTS martillos_clavos;
USE martillos_clavos;

CREATE TABLE IF NOT EXISTS superusers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  INDEX idx_superusers_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
