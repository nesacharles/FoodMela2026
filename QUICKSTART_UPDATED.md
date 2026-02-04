# 🚀 Food Mela 2026 - Quick Start (Updated)

## What's New ✨

✅ **Complete Authentication System**

- User registration and login
- JWT token-based authentication
- Password hashing with bcrypt

✅ **Food Ordering System**

- Browse food menu with search
- Add items to cart
- Place orders with auto-calculated prices
- View order history and status

✅ **Database from Schema**

- 3 main tables: User, Food Items, Orders
- 8 PostgreSQL stored procedures
- Sample data pre-populated

✅ **Facebook Blue Theme**

- Primary color: #1877F2
- Professional UI design
- Responsive mobile layout

## 📊 Sample Users (for testing)

```
Email: user1@example.com
Email: user2@example.com
Email: user3@example.com
(Passwords: See backend/db_scripts/02_insert_sample_data.sql)
```

## 🎯 Database Setup (IMPORTANT!)

```bash
# 1. Create database
createdb foodmela2026
createuser foodmela -P
# Password: foodmela
psql foodmela2026 -c "GRANT ALL PRIVILEGES ON DATABASE foodmela2026 TO foodmela;"

# 2. Connect and run SQL scripts
psql -U foodmela -d foodmela2026

# Inside psql:
\i backend/db_scripts/01_create_tables.sql
\i backend/db_scripts/02_insert_sample_data.sql
\i backend/db_scripts/03_create_stored_procedures.sql

# 3. Verify
\dt
SELECT COUNT(*) FROM food_items;
```

## 🔧 Installation & Running

### Terminal 1: Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
# http://localhost:8000
# Docs: http://localhost:8000/docs
```

### Terminal 2: Frontend

```bash
cd frontend
npm install
npm run dev
# http://localhost:3000
```

## 🌐 Access Points

| Component   | URL                         | Purpose               |
| ----------- | --------------------------- | --------------------- |
| Frontend    | http://localhost:3000       | User interface        |
| Backend API | http://localhost:8000       | REST API              |
| API Docs    | http://localhost:8000/docs  | Swagger documentation |
| API ReDoc   | http://localhost:8000/redoc | Alternative API docs  |

## 🔑 Key Features

### Pages Available:

- **Login** - User authentication
- **Register** - New user registration
- **Food Menu** - Browse & order food
- **Orders** - Track order history
- **Profile** - Manage user information

### API Endpoints:

**Authentication:**

```
POST /auth/register
POST /auth/login
GET /auth/profile/{user_id}
PUT /auth/profile/{user_id}
```

**Food Items:**

```
GET /food-items/
GET /food-items/{food_id}
GET /food-items/search/{term}
POST /food-items/
PUT /food-items/{food_id}
DELETE /food-items/{food_id}
```

**Orders:**

```
GET /orders/
GET /orders/user/{user_id}
GET /orders/{order_id}
POST /orders/?user_id={id}
PUT /orders/{order_id}
DELETE /orders/{order_id}
GET /orders/user/{user_id}/stats
```

## 📋 Database Tables

### User Table

```
user_id | email_id | password | name | phone_number | gender | created_at | updated_at
```

### Food Items Table

```
food_id | food_name | quantity | price | spice_level | description | is_available | created_at | updated_at
```

### Orders Table

```
order_id | user_id | food_id | quantity | total_price | order_date | status | created_at | updated_at
```

## 🗄️ Stored Procedures (8 Total)

1. `get_available_foods()` - List all active food items
2. `get_user_orders(user_id)` - User's order history
3. `get_user_by_email(email)` - Get user for login
4. `create_order(user_id, food_id, qty)` - Create new order
5. `get_all_orders()` - All orders with details
6. `update_order_status(order_id, status)` - Update order
7. `get_user_order_stats(user_id)` - User statistics
8. `search_food(search_term)` - Search food items

## 🎨 UI Theme

**Facebook Blue Color Scheme:**

- Primary Blue: #1877F2
- Dark Blue: #0A66C2
- Light Blue: #E7F3FF
- Green Accent: #31A24C
- Light Background: #F0F2F5

**Design Features:**

- Cards with colored left borders
- Smooth transitions and animations
- Responsive grid layouts
- Mobile-friendly navigation
- Professional shadows and spacing

## 🔐 Security Features

- Passwords hashed with bcrypt
- JWT token authentication
- CORS enabled for development
- SQL injection prevention (SQLAlchemy)
- Input validation (Pydantic)

## 📁 File Structure

```
backend/
├── db_scripts/              # SQL scripts
│   ├── 01_create_tables.sql
│   ├── 02_insert_sample_data.sql
│   └── 03_create_stored_procedures.sql
├── app/
│   ├── models/models.py
│   ├── routes/
│   │   ├── auth.py
│   │   ├── food_items.py
│   │   └── orders.py
│   ├── utils/auth.py
│   └── main.py
└── requirements.txt

frontend/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── FoodMenu.jsx
│   │   ├── Orders.jsx
│   │   └── Profile.jsx
│   ├── components/Navigation.jsx
│   ├── services/api.js
│   └── App.jsx
├── package.json
└── tailwind.config.js
```

## ✅ Checklist

- [x] Database tables created from schema
- [x] Sample data inserted
- [x] Stored procedures created (8 total)
- [x] User authentication (JWT)
- [x] Food menu system
- [x] Order management
- [x] User profile management
- [x] Facebook blue theme applied
- [x] Responsive UI
- [x] API documentation

## 🐛 Troubleshooting

### Database Connection Error

```bash
# Verify connection
psql -U foodmela -d foodmela2026 -c "SELECT 1;"

# Check credentials in backend/.env
DATABASE_URL=postgresql://foodmela:foodmela@localhost/foodmela2026
```

### Port Already in Use

```bash
# Kill process on port
lsof -i :8000  # Backend
lsof -i :3000  # Frontend
kill -9 <PID>
```

### Tables Not Found

```bash
# Re-run SQL scripts
psql -U foodmela -d foodmela2026 < backend/db_scripts/01_create_tables.sql
psql -U foodmela -d foodmela2026 < backend/db_scripts/02_insert_sample_data.sql
psql -U foodmela -d foodmela2026 < backend/db_scripts/03_create_stored_procedures.sql
```

## 📚 Documentation Files

- `IMPLEMENTATION_GUIDE.md` - Complete implementation guide
- `DB_SETUP.md` - Database setup instructions
- `QUICKSTART.md` - Quick start guide
- `BACKEND_GUIDE.md` - Backend development guide
- `FRONTEND_GUIDE.md` - Frontend development guide

## 🎯 Test Flow

1. **Open Frontend** → http://localhost:3000
2. **Register or Login** → Use sample email/password
3. **Browse Menu** → See 15 food items
4. **Add to Cart** → Click "Add to Cart" button
5. **Place Order** → Click "Order" button
6. **View Orders** → Navigate to Orders page
7. **Check Profile** → View and edit user info

## 🚀 Deployment Ready

- Production-grade code structure
- Security best practices implemented
- Scalable architecture
- Comprehensive error handling
- Full documentation included

## 📞 API Testing

Use Swagger UI at: **http://localhost:8000/docs**

- Interactive API testing
- Request/response visualization
- Authentication headers included

## 🎉 You're All Set!

Your Food Mela 2026 system is ready to use:

- ✅ Full authentication system
- ✅ Complete food ordering flow
- ✅ Database with 8 procedures
- ✅ Facebook-themed UI
- ✅ Production-ready code

**Next:** Database setup → Backend → Frontend → Test! 🚀
