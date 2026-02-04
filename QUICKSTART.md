# QUICK START GUIDE

## Prerequisites Checklist

- [ ] Node.js 16+ installed (`node --version`)
- [ ] Python 3.8+ installed (`python --version`)
- [ ] PostgreSQL 12+ installed and running (`psql --version`)
- [ ] Git installed (`git --version`)

## 1. Database Setup (First Time Only)

### On macOS/Linux:

```bash
cd /Users/nesacharles/Documents/apps/github-repo/Food\ Mela\ 2026
bash setup_db.sh
```

### On Windows:

```cmd
cd C:\Users\nesacharles\Documents\apps\github-repo\Food Mela 2026
setup_db.bat
```

### Manual Setup (If scripts don't work):

```bash
# Create database
createdb foodmela2026

# Create user
createuser foodmela -P
# When prompted for password, enter: foodmela

# Grant privileges
psql foodmela2026 -c "GRANT ALL PRIVILEGES ON DATABASE foodmela2026 TO foodmela;"
```

## 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
source venv/bin/activate  # On macOS/Linux
# OR
venv\Scripts\activate  # On Windows

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn app.main:app --reload
```

Backend will be at: **http://localhost:8000**

- Swagger Docs: http://localhost:8000/docs

## 3. Frontend Setup (In a new terminal)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend will be at: **http://localhost:3000**

## 4. Test the Application

1. Open http://localhost:3000 in your browser
2. You should see the Food Mela 2026 landing page
3. Try navigating to Events and Vendors pages
4. Check backend at http://localhost:8000/docs for API testing

## Available Endpoints

### Events

- GET `/events` - List all events
- POST `/events` - Create event
- GET `/events/{id}` - Get event details
- PUT `/events/{id}` - Update event
- DELETE `/events/{id}` - Delete event

### Vendors

- GET `/vendors` - List all vendors
- POST `/vendors` - Create vendor
- GET `/vendors/{id}` - Get vendor details
- PUT `/vendors/{id}` - Update vendor
- DELETE `/vendors/{id}` - Delete vendor

### Reviews

- GET `/reviews` - List all reviews
- POST `/reviews` - Create review
- GET `/reviews/{id}` - Get review details
- DELETE `/reviews/{id}` - Delete review

## Project Structure Overview

```
Food Mela 2026/
├── frontend/
│   ├── src/
│   │   ├── pages/        (Home, Events, Vendors)
│   │   ├── components/   (Reusable components)
│   │   └── services/     (API integration)
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── app/
│   │   ├── models/       (Database models)
│   │   ├── routes/       (API endpoints)
│   │   ├── schemas/      (Validation)
│   │   └── main.py
│   ├── requirements.txt
│   └── config.py
├── README.md             (Full documentation)
├── FRONTEND_GUIDE.md     (Frontend details)
├── BACKEND_GUIDE.md      (Backend details)
└── setup_db.sh          (Database setup)
```

## Common Commands

### Backend

```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm run dev
```

### Build for Production

```bash
# Frontend
cd frontend
npm run build

# Backend (no build needed, run with production settings)
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## Troubleshooting

### Port already in use?

```bash
# Kill process on port 8000 (backend)
lsof -i :8000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Kill process on port 3000 (frontend)
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### Database connection error?

- Verify PostgreSQL is running
- Check .env file has correct DATABASE_URL
- Ensure user 'foodmela' exists and password is 'foodmela'

### Frontend can't reach backend?

- Verify backend is running on http://localhost:8000
- Check VITE_API_URL in frontend/.env.local
- Check browser console for CORS errors

## Next Steps

1. ✅ **Created**: Full project structure with all files
2. ⏳ **Install dependencies**: Run `npm install` in frontend and `pip install -r requirements.txt` in backend
3. ⏳ **Set up database**: Run `setup_db.sh` or `setup_db.bat`
4. ⏳ **Start development**: Run both frontend and backend servers
5. ⏳ **Test API**: Visit http://localhost:8000/docs for interactive API testing
6. ⏳ **Customize**: Add your own features, styles, and business logic

## Resources

- [React Documentation](https://react.dev)
- [FastAPI Documentation](https://fastapi.tiangolo.com)
- [SQLAlchemy Documentation](https://www.sqlalchemy.org)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)

## Support

For issues or questions:

1. Check the respective GUIDE files
2. Review API documentation at http://localhost:8000/docs
3. Check browser console for frontend errors
4. Check terminal for backend errors
