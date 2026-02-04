# Food Mela 2026 - Full Stack Application

A comprehensive food festival management platform built with React, FastAPI, and PostgreSQL.

## 📋 Project Structure

```
Food Mela 2026/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/                  # FastAPI backend
│   ├── app/
│   │   ├── models/          # SQLAlchemy models
│   │   ├── routes/          # API endpoints
│   │   ├── schemas/         # Pydantic schemas
│   │   ├── database/        # Database configuration
│   │   └── main.py          # FastAPI app
│   ├── config.py            # Configuration
│   ├── requirements.txt
│   └── .env                 # Environment variables
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- Python 3.8+
- PostgreSQL 12+

### Backend Setup

1. Navigate to backend directory:

   ```bash
   cd backend
   ```

2. Create a virtual environment:

   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Set up PostgreSQL database:

   ```bash
   # Create database
   createdb foodmela2026

   # Create user
   createuser foodmela -P
   # Enter password: foodmela

   # Grant privileges
   psql foodmela2026 -c "GRANT ALL PRIVILEGES ON DATABASE foodmela2026 TO foodmela;"
   ```

5. Update `.env` file with your database credentials (if needed)

6. Run the server:

   ```bash
   uvicorn app.main:app --reload
   ```

   Backend will be available at: `http://localhost:8000`
   - API Docs: `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env.local` file:

   ```
   VITE_API_URL=http://localhost:8000/api
   ```

4. Run development server:

   ```bash
   npm run dev
   ```

   Frontend will be available at: `http://localhost:3000`

## 📚 API Endpoints

### Events

- `GET /events` - Get all events
- `GET /events/{event_id}` - Get event by ID
- `POST /events` - Create new event
- `PUT /events/{event_id}` - Update event
- `DELETE /events/{event_id}` - Delete event

### Vendors

- `GET /vendors` - Get all vendors
- `GET /vendors/{vendor_id}` - Get vendor by ID
- `POST /vendors` - Create new vendor
- `PUT /vendors/{vendor_id}` - Update vendor
- `DELETE /vendors/{vendor_id}` - Delete vendor

### Reviews

- `GET /reviews` - Get all reviews
- `GET /reviews/{review_id}` - Get review by ID
- `POST /reviews` - Create new review
- `DELETE /reviews/{review_id}` - Delete review

## 📦 Database Models

### Events

- id, name, description, date, location, capacity, created_at, updated_at

### Vendors

- id, name, cuisine, location, rating, description, phone, email, is_active, created_at, updated_at

### Reviews

- id, vendor_id, rating, comment, created_at, updated_at

### Users

- id, username, email, hashed_password, is_active, is_admin, created_at, updated_at

## 🛠️ Tech Stack

**Frontend:**

- React 18
- Vite
- React Router
- Axios
- Tailwind CSS
- Zustand (state management)

**Backend:**

- FastAPI
- SQLAlchemy
- Pydantic
- PostgreSQL
- Uvicorn

## 🔐 Security Features

- CORS enabled for development
- Password hashing with bcrypt
- JWT token support (to be implemented)
- Input validation with Pydantic

## 📝 Next Steps

1. ✅ Project structure created
2. ⏳ Implement authentication (JWT)
3. ⏳ Add image uploads for vendors
4. ⏳ Implement search and filtering
5. ⏳ Add user reviews and ratings
6. ⏳ Deploy to production

## 📄 License

This project is licensed under the MIT License.

## 👥 Contact

For more information, contact the development team.
