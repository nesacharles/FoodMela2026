# 🏗️ Food Mela 2026 - Architecture & Project Structure

## 📁 Complete Project Structure

```
Food Mela 2026/
│
├── 📄 2026 Food Mela Schema.xlsx           # Original Excel schema file
│
├── 📚 Documentation Files
│   ├── README.md                           # Main project readme
│   ├── QUICKSTART.md                       # Original quick start guide
│   ├── QUICKSTART_UPDATED.md               # Updated quick start (THIS ONE)
│   ├── IMPLEMENTATION_GUIDE.md             # Complete implementation guide
│   ├── DB_SETUP.md                         # Database setup guide
│   ├── BACKEND_GUIDE.md                    # Backend development guide
│   ├── FRONTEND_GUIDE.md                   # Frontend development guide
│   ├── PROJECT_SUMMARY.md                  # Project overview
│   └── DELIVERY_SUMMARY.md                 # What's been delivered
│
├── 🛢️ backend/
│   │
│   ├── 📂 db_scripts/                      # Database SQL scripts
│   │   ├── 01_create_tables.sql            # Create User, FoodItems, Orders tables
│   │   ├── 02_insert_sample_data.sql       # 5 users, 15 foods, 10 orders
│   │   └── 03_create_stored_procedures.sql # 8 PostgreSQL functions
│   │
│   ├── 📂 app/                             # Main FastAPI application
│   │   │
│   │   ├── 📂 models/
│   │   │   ├── __init__.py
│   │   │   └── models.py                   # SQLAlchemy ORM models
│   │   │       ├── User
│   │   │       ├── FoodItem
│   │   │       ├── Order
│   │   │       ├── Event (legacy)
│   │   │       ├── Vendor (legacy)
│   │   │       └── Review (legacy)
│   │   │
│   │   ├── 📂 routes/                      # API endpoint routes
│   │   │   ├── __init__.py
│   │   │   ├── auth.py                     # Authentication endpoints
│   │   │   │   ├── POST /auth/register
│   │   │   │   ├── POST /auth/login
│   │   │   │   ├── GET /auth/profile/{id}
│   │   │   │   └── PUT /auth/profile/{id}
│   │   │   ├── food_items.py               # Food menu endpoints
│   │   │   │   ├── GET /food-items/
│   │   │   │   ├── GET /food-items/{id}
│   │   │   │   ├── POST /food-items/
│   │   │   │   ├── PUT /food-items/{id}
│   │   │   │   ├── DELETE /food-items/{id}
│   │   │   │   └── GET /food-items/search/{term}
│   │   │   ├── orders.py                   # Order management endpoints
│   │   │   │   ├── GET /orders/
│   │   │   │   ├── GET /orders/user/{id}
│   │   │   │   ├── GET /orders/{id}
│   │   │   │   ├── POST /orders/
│   │   │   │   ├── PUT /orders/{id}
│   │   │   │   ├── DELETE /orders/{id}
│   │   │   │   └── GET /orders/user/{id}/stats
│   │   │   ├── events.py                   # Event endpoints (legacy)
│   │   │   ├── vendors.py                  # Vendor endpoints (legacy)
│   │   │   └── reviews.py                  # Review endpoints (legacy)
│   │   │
│   │   ├── 📂 schemas/                     # Pydantic validation schemas
│   │   │   ├── __init__.py
│   │   │   └── schemas.py
│   │   │       ├── User schemas
│   │   │       ├── Token schemas
│   │   │       ├── FoodItem schemas
│   │   │       ├── Order schemas
│   │   │       └── Legacy schemas
│   │   │
│   │   ├── 📂 database/                    # Database configuration
│   │   │   ├── __init__.py
│   │   │   └── db.py                       # SQLAlchemy setup
│   │   │
│   │   ├── 📂 utils/                       # Utility functions
│   │   │   ├── __init__.py
│   │   │   └── auth.py                     # JWT and password utilities
│   │   │       ├── hash_password()
│   │   │       ├── verify_password()
│   │   │       ├── create_access_token()
│   │   │       └── decode_token()
│   │   │
│   │   ├── __init__.py
│   │   └── main.py                         # FastAPI application entry point
│   │
│   ├── config.py                           # Configuration settings
│   ├── requirements.txt                    # Python dependencies
│   ├── .env                                # Environment variables
│   ├── .env.example                        # Environment template
│   └── .gitignore                          # Git ignore rules
│
├── 🎨 frontend/
│   │
│   ├── 📂 src/
│   │   │
│   │   ├── 📂 pages/                       # Page components
│   │   │   ├── Login.jsx                   # User login page
│   │   │   ├── Register.jsx                # User registration page
│   │   │   ├── FoodMenu.jsx                # Food browsing & ordering
│   │   │   ├── Orders.jsx                  # View order history
│   │   │   ├── Profile.jsx                 # User profile management
│   │   │   ├── Home.jsx                    # Home page (legacy)
│   │   │   ├── Events.jsx                  # Events page (legacy)
│   │   │   └── Vendors.jsx                 # Vendors page (legacy)
│   │   │
│   │   ├── 📂 components/                  # Reusable components
│   │   │   └── Navigation.jsx              # Top navigation bar
│   │   │
│   │   ├── 📂 services/                    # API services
│   │   │   └── api.js                      # Axios HTTP client
│   │   │
│   │   ├── App.jsx                         # Main app component
│   │   │   ├── Routing logic
│   │   │   ├── Authentication state
│   │   │   └── Login/logout handlers
│   │   │
│   │   ├── main.jsx                        # React entry point
│   │   ├── App.css                         # Global styles
│   │   └── index.css                       # Tailwind CSS imports
│   │
│   ├── index.html                          # HTML entry point
│   ├── package.json                        # Node dependencies
│   ├── vite.config.js                      # Vite configuration
│   ├── tailwind.config.js                  # Tailwind CSS config
│   ├── postcss.config.js                   # PostCSS config
│   ├── .env.example                        # Environment template
│   ├── .gitignore                          # Git ignore rules
│   └── node_modules/                       # Dependencies (after npm install)
│
├── 🔧 Setup Scripts
│   ├── setup_db.sh                         # Database setup (macOS/Linux)
│   └── setup_db.bat                        # Database setup (Windows)
│
└── 📝 Git Files (optional)
    ├── .gitignore                          # Root git ignore
    └── .gitattributes                      # Git attributes (optional)
```

## 🏛️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT SIDE                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────┐       │
│  │          React + Vite Application                  │       │
│  │                                                     │       │
│  │  ┌──────────────┐  ┌──────────────┐              │       │
│  │  │   Login      │  │  Register    │              │       │
│  │  └──────────────┘  └──────────────┘              │       │
│  │         ↓                ↓                        │       │
│  │  ┌──────────────────────────────────┐            │       │
│  │  │    JWT Token Management          │            │       │
│  │  │    (localStorage)                │            │       │
│  │  └──────────────────────────────────┘            │       │
│  │         ↓                ↓                        │       │
│  │  ┌──────────────┐  ┌──────────────┐              │       │
│  │  │   FoodMenu   │  │   Orders     │              │       │
│  │  ├──────────────┤  ├──────────────┤              │       │
│  │  │  Search      │  │  Statistics  │              │       │
│  │  │  Add to Cart │  │  Status      │              │       │
│  │  │  Order       │  │  History     │              │       │
│  │  └──────────────┘  └──────────────┘              │       │
│  │                                                   │       │
│  └─────────────────────────────────────────────────────┘       │
│                                                                 │
│              (Tailwind CSS - Facebook Blue Theme)              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                              ↕
                    (HTTPS/REST API)
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                         SERVER SIDE                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────┐       │
│  │         FastAPI Application                        │       │
│  │                                                     │       │
│  │  ┌──────────────────────────────────────┐         │       │
│  │  │   CORS Middleware                   │         │       │
│  │  └──────────────────────────────────────┘         │       │
│  │                ↓                                    │       │
│  │  ┌──────────────────────────────────────┐         │       │
│  │  │   JWT Token Verification            │         │       │
│  │  └──────────────────────────────────────┘         │       │
│  │                ↓                                    │       │
│  │  ┌──────────────────────────────────────┐         │       │
│  │  │   Route Handlers                     │         │       │
│  │  ├──────────────────────────────────────┤         │       │
│  │  │  • auth.py (Login/Register)         │         │       │
│  │  │  • food_items.py (Menu)             │         │       │
│  │  │  • orders.py (Orders)               │         │       │
│  │  └──────────────────────────────────────┘         │       │
│  │                ↓                                    │       │
│  │  ┌──────────────────────────────────────┐         │       │
│  │  │   Pydantic Validation                │         │       │
│  │  └──────────────────────────────────────┘         │       │
│  │                ↓                                    │       │
│  │  ┌──────────────────────────────────────┐         │       │
│  │  │   Business Logic                     │         │       │
│  │  └──────────────────────────────────────┘         │       │
│  │                                                     │       │
│  └─────────────────────────────────────────────────────┘       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                              ↕
                    (SQLAlchemy ORM)
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                       DATABASE SIDE                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────┐       │
│  │         PostgreSQL Database                        │       │
│  │                                                     │       │
│  │  ┌──────────────┐  ┌──────────────┐              │       │
│  │  │   user       │  │ food_items   │              │       │
│  │  ├──────────────┤  ├──────────────┤              │       │
│  │  │ user_id      │  │ food_id      │              │       │
│  │  │ email_id     │  │ food_name    │              │       │
│  │  │ password     │  │ price        │              │       │
│  │  │ name         │  │ spice_level  │              │       │
│  │  │ phone        │  │ description  │              │       │
│  │  │ gender       │  │ is_available │              │       │
│  │  └──────────────┘  └──────────────┘              │       │
│  │                                                   │       │
│  │          ┌──────────────┐                        │       │
│  │          │   orders     │                        │       │
│  │          ├──────────────┤                        │       │
│  │          │ order_id     │                        │       │
│  │          │ user_id  ────┼─────→ user            │       │
│  │          │ food_id  ────┼─────→ food_items      │       │
│  │          │ quantity     │                        │       │
│  │          │ total_price  │                        │       │
│  │          │ status       │                        │       │
│  │          └──────────────┘                        │       │
│  │                                                   │       │
│  │  ┌──────────────────────────────────┐           │       │
│  │  │   Stored Procedures (8 total)   │           │       │
│  │  ├──────────────────────────────────┤           │       │
│  │  │ • get_available_foods()          │           │       │
│  │  │ • get_user_orders()              │           │       │
│  │  │ • get_user_by_email()            │           │       │
│  │  │ • create_order()                 │           │       │
│  │  │ • get_all_orders()               │           │       │
│  │  │ • update_order_status()          │           │       │
│  │  │ • get_user_order_stats()         │           │       │
│  │  │ • search_food()                  │           │       │
│  │  └──────────────────────────────────┘           │       │
│  │                                                   │       │
│  └─────────────────────────────────────────────────────┘       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 🔐 Authentication Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    REGISTRATION FLOW                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  User fills form                                           │
│         ↓                                                  │
│  POST /auth/register with credentials                      │
│         ↓                                                  │
│  Backend validates input                                  │
│         ↓                                                  │
│  Check if email exists (NO)                               │
│         ↓                                                  │
│  Hash password with bcrypt                                │
│         ↓                                                  │
│  Save user to database                                    │
│         ↓                                                  │
│  Auto-login user (POST /auth/login)                        │
│         ↓                                                  │
│  Generate JWT token                                       │
│         ↓                                                  │
│  Store token in localStorage                              │
│         ↓                                                  │
│  Redirect to /menu                                        │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      LOGIN FLOW                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  User enters email & password                              │
│         ↓                                                  │
│  POST /auth/login                                          │
│         ↓                                                  │
│  Find user by email                                       │
│         ↓                                                  │
│  Verify password against hash                             │
│         ↓                                                  │
│  Generate JWT token                                       │
│         ↓                                                  │
│  Return token + user data                                 │
│         ↓                                                  │
│  Frontend stores token in localStorage                    │
│         ↓                                                  │
│  Add token to all future requests                         │
│         ↓                                                  │
│  Server verifies token before processing                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 🍔 Ordering Flow Diagram

```
┌────────────────────────────────────────────────────────┐
│              FOOD ORDERING FLOW                        │
├────────────────────────────────────────────────────────┤
│                                                        │
│  1. User Views Food Menu                             │
│     GET /food-items/ → Database → 15 food items      │
│         ↓                                             │
│  2. User Searches (optional)                         │
│     GET /food-items/search/{term}                    │
│         ↓                                             │
│  3. User Adds to Cart                                │
│     Stored in component state (local)                │
│         ↓                                             │
│  4. User Places Order                                │
│     POST /orders/?user_id=123                        │
│     { food_id: 5, quantity: 2 }                      │
│         ↓                                             │
│  5. Backend Processing                               │
│     - Validate user exists                           │
│     - Validate food item exists                      │
│     - Get food price from DB                         │
│     - Calculate: total_price = price × quantity      │
│     - Create order record                            │
│     - Return confirmation                            │
│         ↓                                             │
│  6. Frontend Shows Confirmation                      │
│     Success message + redirect options               │
│         ↓                                             │
│  7. User Views Orders                                │
│     GET /orders/user/{user_id}                       │
│     Display order history with status                │
│         ↓                                             │
│  8. Order Status Updates (Admin)                      │
│     PUT /orders/{order_id}                           │
│     { status: "confirmed" }                          │
│                                                        │
└────────────────────────────────────────────────────────┘
```

## 📊 Data Model Relationships

```
User (1) ──────── (M) Orders ──────── (1) FoodItem
  ├─ user_id            ├─ order_id            ├─ food_id
  ├─ email_id           ├─ user_id (FK)        ├─ food_name
  ├─ password           ├─ food_id (FK)        ├─ price
  ├─ name               ├─ quantity            ├─ spice_level
  ├─ phone_number       ├─ total_price         ├─ description
  ├─ gender             ├─ order_date          └─ is_available
  └─ timestamps         ├─ status
                        └─ timestamps
```

## 🔄 Component Hierarchy

```
App (Main)
├── App.jsx
│   ├── Authentication Check
│   ├── Route Configuration
│   └── Navigation Provider
│
├── Authentication Routes (Not Logged In)
│   ├── /login → Login.jsx
│   └── /register → Register.jsx
│
└── Protected Routes (Logged In)
    ├── Navigation (Global)
    │   └── Navigation.jsx
    │
    ├── /menu → FoodMenu.jsx
    │   ├── Search Component
    │   ├── Food Grid
    │   └── Cart Management
    │
    ├── /orders → Orders.jsx
    │   ├── Statistics Cards
    │   └── Order List
    │
    └── /profile → Profile.jsx
        └── User Info Editor
```

## 📡 API Communication

```
Frontend (React)          HTTP/REST              Backend (FastAPI)
     ↓                                               ↓
  Axios Client ─────────────────────────→  Route Handlers
     ↓                                               ↓
  JWT Token (Header) ──────────────────→  CORS Middleware
     ↓                                               ↓
  Request Body (JSON) ─────────────────→  JWT Verification
     ↓                                               ↓
  Error Handling ←──────────────────────  Pydantic Validation
     ↓                                               ↓
  Response Storage ←──────────────────────  Database Query
     ↓                                               ↓
  State Update                               SQLAlchemy ORM
     ↓                                               ↓
  UI Re-render                                      ↓
                                         Stored Procedure (optional)
                                                     ↓
                                             PostgreSQL Database
```

---

**This architecture provides**:

- ✅ Clear separation of concerns
- ✅ Scalable modular design
- ✅ Reusable components and utilities
- ✅ Secure authentication flow
- ✅ Efficient database operations
- ✅ Professional UI/UX

**Status**: ✅ Production-Ready Architecture
