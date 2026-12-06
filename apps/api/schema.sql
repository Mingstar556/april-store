CREATE DATABASE IF NOT EXISTS april_store
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE april_store;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(180) NOT NULL,
  category ENUM('suit', 'tuxedo', 'business-suit', 'tie', 'loafer') NOT NULL,
  subtitle VARCHAR(255) NOT NULL,
  price_cents INT NOT NULL,
  fabric VARCHAR(180) NOT NULL,
  fit VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  editorial_note TEXT NOT NULL,
  sizes_json TEXT NOT NULL,
  model_variant VARCHAR(60) NULL,
  featured TINYINT(1) NOT NULL DEFAULT 0,
  stock INT NOT NULL DEFAULT 10,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_number VARCHAR(32) NOT NULL UNIQUE,
  customer_name VARCHAR(160) NOT NULL,
  customer_email VARCHAR(180) NOT NULL,
  shipping_address VARCHAR(255) NOT NULL,
  city VARCHAR(120) NOT NULL,
  country VARCHAR(120) NOT NULL,
  total_cents INT NOT NULL,
  status VARCHAR(40) NOT NULL DEFAULT 'confirmed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  product_name VARCHAR(180) NOT NULL,
  size VARCHAR(32) NOT NULL,
  quantity INT NOT NULL,
  unit_price_cents INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);
