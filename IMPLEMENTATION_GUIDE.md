# Food Mela 2026 - Complete Implementation Guide

## 🎯 Project Overview

Food Mela 2026 is a complete food festival management system with:

- User authentication (login/register)
- Food menu browsing and ordering
- Order management with status tracking
- User profiles
- Facebook-themed blue UI

## 📊 Database Schema (From Excel)

### Tables Created:

1. **User** - User accounts for authentication
   - email_id (username)
   - password (hashed)
   - name, phone_number, gender

2. **Food Items** - Available food items at the festival
   - food_id, food_name
   - price, quantity
   - spice_level, description
   - is_available flag

3. **Orders** - User food orders
   - order_id, user_id, food_id
   - quantity, total_price
   - order_date, status

## 🚀 Setup Instructions

### Phase 1: Database Setup

1. **Create database and user:**

   ```bash
   createdb foodmela2026
   createuser foodmela -P
   # Enter password: foodmela
   psql foodmela2026 -c "GRANT ALL PRIVILEGES ON DATABASE foodmela2026 TO foodmela;"
   ```

2. **Run SQL scripts in order:**

   ```bash
   # Connect to database
   psql -U foodmela -d foodmela2026

   # Run scripts
   \i backend/db_scripts/01_create_tables.sql
   \i backend/db_scripts/02_insert_sample_data.sql
   \i backend/db_scripts/03_create_stored_procedures.sql
   ```

3. **Verify tables:**
   ```sql
   SELECT * FROM "user";
   SELECT * FROM food_items;
   SELECT * FROM orders;
   ```

### Phase 2: Backend Setup

1. **Install dependencies:**

   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Run FastAPI server:**

   ```bash
   uvicorn app.main:app --reload
   ```

   Backend available at: `http://localhost:8000`
   - API Docs: `http://localhost:8000/docs`

### Phase 3: Frontend Setup

1. **Install dependencies:**

   ```bash
   cd frontend
   npm install
   ```

2. **Run development server:**

   ```bash
   npm run dev
   ```

   Frontend available at: `http://localhost:3000`

## 🔐 Authentication Flow

### Registration

```
User submits registration → Backend hashes password → Saves to DB → Auto-login
```

### Login

```
User enters email & password → Backend verifies → Returns JWT token → Stores in localStorage
```

### JWT Token

- Stored in localStorage
- Sent with each API request
- Used for authorization

## 🍔 Food Ordering Flow

### 1. User Registration/Login

- User creates account or logs in with credentials
- JWT token is stored in browser

### 2. Browse Food Menu

- User views all available food items
- Can search by food name or description
- Displays: name, price, spice level, description

### 3. Add to Cart

- Click "Add to Cart" button
- Item quantity tracked locally

### 4. Place Order

- Click "Order" button
- Order sent to backend with user_id, food_id, quantity
- Backend calculates total_price and creates order
- Order status: "pending" → "confirmed" → "completed"

### 5. View Orders

- User can view all their orders
- See order date, status, total amount
- Track pending and completed orders

## 📱 Frontend Pages

### Login Page (`/login`)

- Email and password input
- Links to register and demo credentials
- Facebook blue theme

### Register Page (`/register`)

- Full registration form
- Email, password, name, phone, gender
- Auto-login after registration

### Food Menu Page (`/menu`)

- Browse all food items
- Search functionality
- Add to cart and order
- Real-time quantity tracking

### Orders Page (`/orders`)

- View all user orders
- Statistics: total orders, spent, completed, pending
- Order status badges
- Order date and amount display

### Profile Page (`/profile`)

- View/edit user information
- Change name, phone, gender
- Member since date
- Edit and save functionality

## 🎨 UI Theme (Facebook Blue)

### Colors Used:

- Primary Blue: `#1877F2`
- Dark Blue: `#0A66C2`
- Light Blue: `#E7F3FF`
- Green (Accent): `#31A24C`
- Background: `#F0F2F5`

### Components:

- Cards with left border in blue
- Rounded corners (8px default)
- Shadow effects
- Responsive grid layouts
- Mobile-friendly navigation

## 📡 API Endpoints

### Authentication (`/auth`)

- POST `/auth/register` - Create new user
- POST `/auth/login` - Login user
- GET `/auth/profile/{user_id}` - Get user profile
- PUT `/auth/profile/{user_id}` - Update user profile

### Food Items (`/food-items`)

- GET `/food-items/` - List all items
- GET `/food-items/{food_id}` - Get item details
- POST `/food-items/` - Create item (admin)
- PUT `/food-items/{food_id}` - Update item (admin)
- DELETE `/food-items/{food_id}` - Delete item (admin)
- GET `/food-items/search/{search_term}` - Search items

### Orders (`/orders`)

- GET `/orders/` - Get all orders
- GET `/orders/user/{user_id}` - Get user orders
- GET `/orders/{order_id}` - Get order details
- POST `/orders/?user_id={id}` - Create order
- PUT `/orders/{order_id}` - Update order
- DELETE `/orders/{order_id}` - Delete order
- GET `/orders/user/{user_id}/stats` - Get user stats

### Legacy Endpoints

- `/events` - Event management
- `/vendors` - Vendor management
- `/reviews` - Review management

## 📊 Stored Procedures

8 PostgreSQL functions for data access:

1. `get_available_foods()` - List active food items
2. `get_user_orders(user_id)` - User's order history
3. `get_user_by_email(email)` - Login verification
4. `create_order(user_id, food_id, qty)` - Create new order
5. `get_all_orders()` - All orders with details
6. `update_order_status(order_id, status)` - Change status
7. `get_user_order_stats(user_id)` - User statistics
8. `search_food(term)` - Food search function

## 🧪 Testing

### Test with Demo User:

- Email: `user1@example.com`
- Password: Check backend sample data (must be hashed in production)

### Sample Food Items Available:

- Butter Chicken (₹280)
- Tandoori Chicken (₹320)
- Biryani Rice (₹250)
- ... and 12 more items

### Test Flow:

1. Login with demo credentials
2. Browse food menu
3. Add items to cart
4. Place orders
5. View orders on Orders page
6. Update profile

## 🔧 Project Structure

```
Food Mela 2026/
├── backend/
│   ├── db_scripts/
│   │   ├── 01_create_tables.sql
│   │   ├── 02_insert_sample_data.sql
│   │   └── 03_create_stored_procedures.sql
│   ├── app/
│   │   ├── models/models.py (User, FoodItem, Order)
│   │   ├── routes/
│   │   │   ├── auth.py (Login/Register)
│   │   │   ├── food_items.py (Menu)
│   │   │   └── orders.py (Orders)
│   │   ├── utils/auth.py (JWT, Hashing)
│   │   └── main.py (FastAPI app)
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── FoodMenu.jsx
│   │   │   ├── Orders.jsx
│   │   │   └── Profile.jsx
│   │   ├── components/
│   │   │   └── Navigation.jsx
│   │   ├── App.jsx (Main routing)
│   │   └── services/api.js (Axios client)
│   ├── tailwind.config.js (Facebook colors)
│   └── package.json
│
├── db_scripts/ (SQL setup)
└── Documentation files
```

## 🚨 Important Notes

1. **Password Hashing**: Passwords are hashed using bcrypt before storing
2. **JWT Tokens**: Valid for 30 minutes (configurable)
3. **CORS**: Enabled for development (restrict in production)
4. **Database**: PostgreSQL required
5. **Authentication**: Required for all user endpoints except login/register

## 🔄 Data Flow Diagram

```
User Registration
    ↓
User fills form → Backend hashes password → Saves to DB → Returns user data
    ↓
Frontend stores in localStorage

User Login
    ↓
User enters credentials → Backend verifies → Returns JWT token
    ↓
Frontend stores token in localStorage

Browse Food
    ↓
Frontend sends GET /food-items → Backend queries DB → Returns list
    ↓
User sees menu

Place Order
    ↓
User clicks order → Frontend sends POST /orders with user_id, food_id
    ↓
Backend calculates price → Creates order in DB → Returns confirmation
    ↓
Frontend redirects to orders page

View Orders
    ↓
Frontend sends GET /orders/user/{user_id} → Backend fetches orders → Returns list
    ↓
User sees their orders with status
```

## 📝 Next Steps

1. ✅ Database schema created from Excel
2. ✅ SQL scripts for table creation and data insertion
3. ✅ Stored procedures for data access
4. ✅ Authentication system implemented
5. ✅ Food ordering system implemented
6. ✅ Facebook blue theme applied
7. ⏳ Deploy to production server
8. ⏳ Add payment gateway integration
9. ⏳ Add email notifications
10. ⏳ Add admin dashboard

## 📚 Files Added/Modified

### Backend:

- `db_scripts/01_create_tables.sql` - Table creation
- `db_scripts/02_insert_sample_data.sql` - Sample data
- `db_scripts/03_create_stored_procedures.sql` - 8 stored procedures
- `app/models/models.py` - Updated with User, FoodItem, Order models
- `app/routes/auth.py` - Authentication endpoints
- `app/routes/food_items.py` - Food menu endpoints
- `app/routes/orders.py` - Order management endpoints
- `app/utils/auth.py` - JWT and password utilities
- `requirements.txt` - Added JWT and crypto dependencies

### Frontend:

- `src/pages/Login.jsx` - Login form
- `src/pages/Register.jsx` - Registration form
- `src/pages/FoodMenu.jsx` - Food browsing and ordering
- `src/pages/Orders.jsx` - Order history and tracking
- `src/pages/Profile.jsx` - User profile management
- `src/components/Navigation.jsx` - Top navigation bar
- `src/App.jsx` - Updated with authentication flow
- `tailwind.config.js` - Facebook blue color theme
- `src/App.css` - Facebook theme styling

### Documentation:

- `DB_SETUP.md` - Database setup guide
- `IMPLEMENTATION_GUIDE.md` - This file

## 🎉 Summary

You now have a complete food ordering system with:

- ✅ User authentication (registration & login)
- ✅ Food menu browsing with search
- ✅ Order placement and management
- ✅ Order history tracking
- ✅ User profile management
- ✅ 8 stored procedures for efficient data access
- ✅ Facebook blue theme UI
- ✅ Responsive mobile design
- ✅ Production-ready code structure

Ready to deploy! 🚀
