CREATE DATABASE IF NOT EXISTS inventory_db;
USE inventory_db;

DROP TABLE IF EXISTS transactions;
DROP TABLE IF EXISTS products;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    category VARCHAR(100),
    quantity INT,
    price DECIMAL(10,2),
    supplier VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, category, quantity, price, supplier) VALUES
('Wireless Mouse', 'Electronics', 42, 899, 'Logitech'),
('USB-C Hub', 'Electronics', 7, 1499, 'Amazon Basics'),
('A4 Paper Pack', 'Stationery', 180, 280, 'JK Paper'),
('Ballpoint Pen Box', 'Stationery', 4, 120, 'Cello'),
('Copper Wire Roll', 'Raw Materials', 0, 320, 'Tata Metals'),
('Office Chair', 'Furniture', 11, 8500, 'Nilkamal');

select * from products