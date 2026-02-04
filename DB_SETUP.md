# Food Mela 2026 - Database Setup Guide

## Running SQL Scripts

### Prerequisites

- PostgreSQL installed and running
- Database 'foodmela2026' created
- User 'foodmela' created with password 'foodmela'

### Step-by-Step Setup

#### 1. Connect to PostgreSQL

```bash
psql -U foodmela -d foodmela2026
```

#### 2. Run Table Creation Script

```bash
\i /path/to/01_create_tables.sql
```

Or copy and paste the contents directly in psql.

#### 3. Run Sample Data Insertion

```bash
\i /path/to/02_insert_sample_data.sql
```

Or copy and paste the contents directly in psql.

#### 4. Run Stored Procedures

```bash
\i /path/to/03_create_stored_procedures.sql
```

Or copy and paste the contents directly in psql.

### Verify Installation

```sql
-- Check tables created
\dt

-- View users
SELECT * FROM "user";

-- View food items
SELECT * FROM food_items;

-- View orders
SELECT * FROM orders;

-- Test stored procedures
SELECT * FROM get_available_foods();
SELECT * FROM get_user_orders(1);
SELECT * FROM get_user_by_email('user1@example.com');
```

## Database Schema

### User Table

```sql
CREATE TABLE "user" (
    user_id SERIAL PRIMARY KEY,
    email_id VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20),
    gender VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Food Items Table

```sql
CREATE TABLE food_items (
    food_id SERIAL PRIMARY KEY,
    food_name VARCHAR(255) NOT NULL,
    quantity INT DEFAULT 0,
    price DECIMAL(10, 2) NOT NULL,
    spice_level VARCHAR(50),
    description TEXT,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Orders Table

```sql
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
```

## Stored Procedures & Functions

### 1. Get Available Foods

```sql
SELECT * FROM get_available_foods();
```

### 2. Get User Orders

```sql
SELECT * FROM get_user_orders(user_id);
```

### 3. Get User by Email (Login)

```sql
SELECT * FROM get_user_by_email('email@example.com');
```

### 4. Create Order

```sql
SELECT * FROM create_order(user_id, food_id, quantity);
```

### 5. Get All Orders

```sql
SELECT * FROM get_all_orders();
```

### 6. Update Order Status

```sql
SELECT * FROM update_order_status(order_id, 'completed');
```

### 7. Get User Order Statistics

```sql
SELECT * FROM get_user_order_stats(user_id);
```

### 8. Search Food

```sql
SELECT * FROM search_food('search_term');
```

## Sample Data

### Users

- user1@example.com (Raj Kumar)
- user2@example.com (Priya Singh)
- user3@example.com (Amit Patel)
- user4@example.com (Sneha Reddy)
- user5@example.com (John Doe)

### Food Items (15 items)

- Butter Chicken - ₹280
- Tandoori Chicken - ₹320
- Biryani Rice - ₹250
- Samosas - ₹80
- Paneer Tikka - ₹220
- Dosa - ₹120
- Idli - ₹100
- Chaat Papdi - ₹90
- Masala Chai - ₹40
- Gulab Jamun - ₹120
- Jalebi - ₹100
- Kheer - ₹110
- Pakora Mix - ₹110
- Kebab - ₹200
- Naan Bread - ₹50

### Orders (10 sample orders)

Pre-populated orders for testing

## Backup & Restore

### Create Backup

```bash
pg_dump -U foodmela -d foodmela2026 -f backup.sql
```

### Restore Backup

```bash
psql -U foodmela -d foodmela2026 -f backup.sql
```

## Troubleshooting

### Connection Issues

```bash
# Test connection
psql -U foodmela -d foodmela2026 -c "SELECT 1;"
```

### Permission Denied

```sql
-- Grant all privileges
GRANT ALL PRIVILEGES ON DATABASE foodmela2026 TO foodmela;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO foodmela;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO foodmela;
```

### Reset Database (Warning: Deletes all data)

```sql
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS food_items CASCADE;
DROP TABLE IF EXISTS "user" CASCADE;
DROP FUNCTION IF EXISTS get_available_foods();
DROP FUNCTION IF EXISTS get_user_orders(INT);
DROP FUNCTION IF EXISTS get_user_by_email(VARCHAR);
DROP FUNCTION IF EXISTS create_order(INT, INT, INT);
DROP FUNCTION IF EXISTS get_all_orders();
DROP FUNCTION IF EXISTS update_order_status(INT, VARCHAR);
DROP FUNCTION IF EXISTS get_user_order_stats(INT);
DROP FUNCTION IF EXISTS search_food(VARCHAR);
```

Then re-run the create and insert scripts.

## Next Steps

1. Run the SQL scripts to set up your database
2. Start the backend server
3. Start the frontend application
4. Login with sample credentials
5. Test ordering functionality
