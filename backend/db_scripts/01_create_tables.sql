-- Food Mela 2026 Database Schema
-- PostgreSQL Script for table creation

-- Drop tables if they exist (for fresh setup)
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS food_items CASCADE;
DROP TABLE IF EXISTS "user" CASCADE;
DROP TABLE IF EXISTS user_role CASCADE;

-- Create User Role table
CREATE TABLE user_role (
    role_id SERIAL PRIMARY KEY,
    role_name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create User table with role support
CREATE TABLE "user" (
    user_id SERIAL PRIMARY KEY,
    email_id VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20),
    gender VARCHAR(50),
    role_id INT DEFAULT 2,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES user_role(role_id) ON DELETE SET DEFAULT
);

-- Create Food Items table with ordered quantity tracking
CREATE TABLE food_items (
    food_id SERIAL PRIMARY KEY,
    food_name VARCHAR(255) NOT NULL,
    quantity INT DEFAULT 0,
    ordered_quantity INT DEFAULT 0,
    available_quantity INT DEFAULT 0,
    price DECIMAL(10, 2) NOT NULL,
    spice_level VARCHAR(50),
    description TEXT,
    is_available BOOLEAN DEFAULT TRUE,
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES "user"(user_id) ON DELETE CASCADE
);

-- Create Orders table
CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    food_id INT NOT NULL,
    quantity INT DEFAULT 1,
    total_price DECIMAL(10, 2),
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES "user"(user_id) ON DELETE CASCADE,
    FOREIGN KEY (food_id) REFERENCES food_items(food_id) ON DELETE CASCADE
);

-- Create indexes for better query performance
CREATE INDEX idx_user_email ON "user"(email_id);
CREATE INDEX idx_user_role ON "user"(role_id);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_food ON orders(food_id);
CREATE INDEX idx_orders_date ON orders(order_date);
CREATE INDEX idx_food_items_available ON food_items(is_available);

-- Add comments to tables
COMMENT ON TABLE user_role IS 'User roles: Admin, Customer';
COMMENT ON TABLE "user" IS 'User account information for Food Mela 2026 with role support';
COMMENT ON TABLE food_items IS 'Available food items in the festival with quantity tracking';
COMMENT ON TABLE orders IS 'User food orders';

COMMENT ON COLUMN user_role.role_name IS 'Role types: Admin, Customer';
COMMENT ON COLUMN "user".role_id IS 'Foreign key to user_role table';
COMMENT ON COLUMN "user".email_id IS 'Email used as username for login';
COMMENT ON COLUMN food_items.quantity IS 'Total quantity of food added to inventory';
COMMENT ON COLUMN food_items.ordered_quantity IS 'Quantity already ordered by customers';
COMMENT ON COLUMN food_items.available_quantity IS 'Quantity available for ordering (quantity - ordered_quantity)';
COMMENT ON COLUMN food_items.spice_level IS 'Spice level: Mild, Medium, Hot, Extra Hot';
COMMENT ON COLUMN orders.status IS 'Order status: pending, confirmed, completed, cancelled';

-- Grant permissions to foodmela user
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO foodmela;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO foodmela;

COMMIT;
