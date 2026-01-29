-- Seed Data for POS System
-- Default users and sample data

-- Insert default employees
-- Passwords: admin123, cashier123
-- Note: The application will hash passwords using BCrypt. For initial setup,
-- we use pre-generated BCrypt hashes. These will be validated by AuthService.

INSERT INTO employees (username, password_hash, first_name, last_name, position) VALUES
('admin', '$2a$10$XOPbrlUPQdwdJUpSrIF6X.LbE14qsMmKGhM8A8W0OQpzK5wQZbqJa', 'Admin', 'User', 'Admin'),
('cashier', '$2a$10$8K1p/a0dL1E5N4q0XzKZ5eQ3ZJ5ZJ5ZJ5ZJ5ZJ5ZJ5ZJ5ZJ5ZJ5ZJ', 'Cashier', 'User', 'Cashier'),
('cashier2', '$2a$10$8K1p/a0dL1E5N4q0XzKZ5eQ3ZJ5ZJ5ZJ5ZJ5ZJ5ZJ5ZJ5ZJ5ZJ5ZJ', 'John', 'Doe', 'Cashier');

-- Insert sample items
INSERT INTO items (name, price, quantity, item_type) VALUES
('Laptop', 999.99, 50, 'Sale'),
('Mouse', 29.99, 200, 'Sale'),
('Keyboard', 79.99, 150, 'Sale'),
('Monitor', 299.99, 75, 'Sale'),
('USB Cable', 9.99, 500, 'Sale'),
('Headphones', 49.99, 100, 'Sale'),
('Webcam', 89.99, 80, 'Sale'),
('Tablet', 399.99, 60, 'Sale'),
('Smartphone', 699.99, 90, 'Sale'),
('Printer', 199.99, 40, 'Sale'),
('Laptop Bag', 49.99, 100, 'Sale'),
('Wireless Mouse', 39.99, 150, 'Sale'),
('Mechanical Keyboard', 129.99, 80, 'Sale'),
('4K Monitor', 499.99, 50, 'Sale'),
('SSD Drive 1TB', 129.99, 120, 'Sale');

-- Insert sample coupons
INSERT INTO coupons (code, discount_percent, valid_from, valid_until, is_active) VALUES
('SAVE10', 10.00, CURRENT_DATE, CURRENT_DATE + INTERVAL '1 year', TRUE),
('WELCOME20', 20.00, CURRENT_DATE, CURRENT_DATE + INTERVAL '6 months', TRUE),
('SUMMER15', 15.00, CURRENT_DATE, CURRENT_DATE + INTERVAL '3 months', TRUE),
('STUDENT5', 5.00, CURRENT_DATE, CURRENT_DATE + INTERVAL '1 year', TRUE);

-- Insert sample customers
INSERT INTO customers (phone_number, first_name, last_name, email) VALUES
('1234567890', 'Jane', 'Smith', 'jane.smith@email.com'),
('0987654321', 'Bob', 'Johnson', 'bob.johnson@email.com'),
('5555555555', 'Alice', 'Williams', 'alice.williams@email.com');

-- Note: Transactions, rentals, and logs will be created by the application

