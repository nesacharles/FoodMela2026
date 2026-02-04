-- Food Mela 2026 - Sample Data Insertion

-- Insert user roles
INSERT INTO user_role (role_name, description) VALUES
('Admin', 'Administrator - can add and manage food items'),
('Customer', 'Customer - can browse and order food');

-- Insert sample users (Admin and Customers)
-- Note: passwords should be hashed in production
INSERT INTO "user" (email_id, password, name, phone_number, gender, role_id) VALUES
('admin@foodmela.com', 'hashed_password_admin', 'Admin User', '9999999999', 'Male', 1),
('user1@example.com', 'hashed_password_1', 'Raj Kumar', '9876543210', 'Male', 2),
('user2@example.com', 'hashed_password_2', 'Priya Singh', '9876543211', 'Female', 2),
('user3@example.com', 'hashed_password_3', 'Amit Patel', '9876543212', 'Male', 2),
('user4@example.com', 'hashed_password_4', 'Sneha Reddy', '9876543213', 'Female', 2),
('user5@example.com', 'hashed_password_5', 'John Doe', '9876543214', 'Male', 2);

-- Insert sample food items with quantity tracking
INSERT INTO food_items (food_name, quantity, ordered_quantity, available_quantity, price, spice_level, description, is_available, created_by) VALUES
('Butter Chicken', 50, 0, 50, 280.00, 'Medium', 'Creamy butter chicken curry with naan', TRUE, 1),
('Tandoori Chicken', 40, 0, 40, 320.00, 'Hot', 'Spiced tandoori chicken with lemon', TRUE, 1),
('Biryani Rice', 60, 0, 60, 250.00, 'Medium', 'Fragrant biryani with basmati rice and meat', TRUE, 1),
('Samosas', 100, 0, 100, 80.00, 'Mild', 'Crispy samosas with potato and spices', TRUE, 1),
('Paneer Tikka', 45, 0, 45, 220.00, 'Medium', 'Marinated paneer cheese pieces grilled', TRUE, 1),
('Dosa', 70, 0, 70, 120.00, 'Mild', 'South Indian crispy dosa with sambar', TRUE, 1),
('Idli', 80, 0, 80, 100.00, 'Mild', 'Steamed rice cakes with coconut chutney', TRUE, 1),
('Chaat Papdi', 50, 0, 50, 90.00, 'Hot', 'Traditional Indian street food snack', TRUE, 1),
('Masala Chai', 200, 0, 200, 40.00, 'Mild', 'Hot spiced Indian tea', TRUE, 1),
('Gulab Jamun', 75, 0, 75, 120.00, 'Mild', 'Sweet fried dough balls in sugar syrup', TRUE, 1),
('Jalebi', 60, 0, 60, 100.00, 'Mild', 'Spiral shaped sweet dessert', TRUE, 1),
('Kheer', 50, 0, 50, 110.00, 'Mild', 'Rice pudding with milk and nuts', TRUE, 1),
('Pakora Mix', 65, 0, 65, 110.00, 'Medium', 'Assorted vegetable fritters', TRUE, 1),
('Kebab', 40, 0, 40, 200.00, 'Hot', 'Grilled meat kebab with spices', TRUE, 1),
('Naan Bread', 90, 0, 90, 50.00, 'Mild', 'Traditional Indian bread', TRUE, 1);

-- Insert sample orders
INSERT INTO orders (user_id, food_id, quantity, total_price, status) VALUES
(2, 1, 2, 560.00, 'completed'),
(2, 3, 1, 250.00, 'completed'),
(3, 2, 1, 320.00, 'confirmed'),
(3, 5, 2, 440.00, 'pending'),
(4, 1, 3, 840.00, 'completed'),
(4, 10, 2, 240.00, 'completed'),
(5, 4, 4, 360.00, 'pending'),
(5, 6, 1, 120.00, 'confirmed'),
(6, 8, 2, 200.00, 'completed'),
(6, 11, 1, 100.00, 'pending');

-- Update ordered_quantity and available_quantity based on orders
UPDATE food_items SET
    ordered_quantity = COALESCE((SELECT SUM(quantity) FROM orders WHERE orders.food_id = food_items.food_id AND orders.status IN ('pending', 'confirmed', 'completed')), 0),
    available_quantity = quantity - COALESCE((SELECT SUM(quantity) FROM orders WHERE orders.food_id = food_items.food_id AND orders.status IN ('pending', 'confirmed', 'completed')), 0);

-- Verify data insertion
SELECT 'Roles inserted:' as info, COUNT(*) as count FROM user_role
UNION ALL
SELECT 'Users inserted:' as info, COUNT(*) as count FROM "user"
UNION ALL
SELECT 'Food Items inserted:' as info, COUNT(*) as count FROM food_items
UNION ALL
SELECT 'Orders inserted:' as info, COUNT(*) as count FROM orders;

COMMIT;
