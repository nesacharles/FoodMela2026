-- Food Mela 2026 - Stored Procedures
-- These procedures help with common operations

-- 1. Procedure to get all available food items
CREATE OR REPLACE FUNCTION get_available_foods()
RETURNS TABLE(
    food_id INT,
    food_name VARCHAR,
    price DECIMAL,
    spice_level VARCHAR,
    description TEXT,
    quantity INT,
    is_available BOOLEAN
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        f.food_id,
        f.food_name,
        f.price,
        f.spice_level,
        f.description,
        f.quantity,
        f.is_available
    FROM food_items f
    WHERE f.is_available = TRUE
    ORDER BY f.food_name;
END;
$$ LANGUAGE plpgsql;

-- 2. Procedure to get user order history
CREATE OR REPLACE FUNCTION get_user_orders(p_user_id INT)
RETURNS TABLE(
    order_id INT,
    food_name VARCHAR,
    quantity INT,
    total_price DECIMAL,
    order_date TIMESTAMP,
    status VARCHAR
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        o.order_id,
        f.food_name,
        o.quantity,
        o.total_price,
        o.order_date,
        o.status
    FROM orders o
    JOIN food_items f ON o.food_id = f.food_id
    WHERE o.user_id = p_user_id
    ORDER BY o.order_date DESC;
END;
$$ LANGUAGE plpgsql;

-- 3. Function to get user by email (for login)
CREATE OR REPLACE FUNCTION get_user_by_email(p_email VARCHAR)
RETURNS TABLE(
    user_id INT,
    email_id VARCHAR,
    password VARCHAR,
    name VARCHAR,
    phone_number VARCHAR,
    gender VARCHAR
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        u.user_id,
        u.email_id,
        u.password,
        u.name,
        u.phone_number,
        u.gender
    FROM "user" u
    WHERE u.email_id = p_email;
END;
$$ LANGUAGE plpgsql;

-- 4. Function to create new order
CREATE OR REPLACE FUNCTION create_order(
    p_user_id INT,
    p_food_id INT,
    p_quantity INT
)
RETURNS TABLE(
    order_id INT,
    status VARCHAR,
    message VARCHAR
) AS $$
DECLARE
    v_order_id INT;
    v_price DECIMAL;
    v_total DECIMAL;
BEGIN
    -- Get food price
    SELECT price INTO v_price FROM food_items WHERE food_id = p_food_id;
    
    IF v_price IS NULL THEN
        RETURN QUERY SELECT NULL::INT, 'error'::VARCHAR, 'Food item not found'::VARCHAR;
        RETURN;
    END IF;
    
    -- Calculate total
    v_total := v_price * p_quantity;
    
    -- Insert order
    INSERT INTO orders (user_id, food_id, quantity, total_price, status)
    VALUES (p_user_id, p_food_id, p_quantity, v_total, 'pending')
    RETURNING orders.order_id INTO v_order_id;
    
    RETURN QUERY SELECT v_order_id, 'success'::VARCHAR, 'Order created successfully'::VARCHAR;
END;
$$ LANGUAGE plpgsql;

-- 5. Function to get all orders with user and food details
CREATE OR REPLACE FUNCTION get_all_orders()
RETURNS TABLE(
    order_id INT,
    username VARCHAR,
    food_name VARCHAR,
    quantity INT,
    total_price DECIMAL,
    order_date TIMESTAMP,
    status VARCHAR
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        o.order_id,
        u.email_id,
        f.food_name,
        o.quantity,
        o.total_price,
        o.order_date,
        o.status
    FROM orders o
    JOIN "user" u ON o.user_id = u.user_id
    JOIN food_items f ON o.food_id = f.food_id
    ORDER BY o.order_date DESC;
END;
$$ LANGUAGE plpgsql;

-- 6. Function to update order status
CREATE OR REPLACE FUNCTION update_order_status(
    p_order_id INT,
    p_status VARCHAR
)
RETURNS TABLE(
    success BOOLEAN,
    message VARCHAR
) AS $$
DECLARE
    v_count INT;
BEGIN
    UPDATE orders
    SET status = p_status, updated_at = CURRENT_TIMESTAMP
    WHERE order_id = p_order_id;
    
    GET DIAGNOSTICS v_count = ROW_COUNT;
    
    IF v_count > 0 THEN
        RETURN QUERY SELECT TRUE, 'Order status updated successfully'::VARCHAR;
    ELSE
        RETURN QUERY SELECT FALSE, 'Order not found'::VARCHAR;
    END IF;
END;
$$ LANGUAGE plpgsql;

-- 7. Function to get user order statistics
CREATE OR REPLACE FUNCTION get_user_order_stats(p_user_id INT)
RETURNS TABLE(
    total_orders INT,
    total_spent DECIMAL,
    completed_orders INT,
    pending_orders INT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(*)::INT as total_orders,
        COALESCE(SUM(total_price), 0)::DECIMAL as total_spent,
        COUNT(*) FILTER (WHERE status = 'completed')::INT as completed_orders,
        COUNT(*) FILTER (WHERE status = 'pending')::INT as pending_orders
    FROM orders
    WHERE user_id = p_user_id;
END;
$$ LANGUAGE plpgsql;

-- 8. Function to search food items
CREATE OR REPLACE FUNCTION search_food(p_search_term VARCHAR)
RETURNS TABLE(
    food_id INT,
    food_name VARCHAR,
    price DECIMAL,
    spice_level VARCHAR,
    description TEXT,
    quantity INT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        f.food_id,
        f.food_name,
        f.price,
        f.spice_level,
        f.description,
        f.quantity
    FROM food_items f
    WHERE f.is_available = TRUE 
        AND (LOWER(f.food_name) LIKE '%' || LOWER(p_search_term) || '%'
        OR LOWER(f.description) LIKE '%' || LOWER(p_search_term) || '%')
    ORDER BY f.food_name;
END;
$$ LANGUAGE plpgsql;

COMMIT;
