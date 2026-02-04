# Backend Development Guide

## Installation

1. Create virtual environment:

   ```bash
   python -m venv venv
   source venv/bin/activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## Running the Server

```bash
uvicorn app.main:app --reload
```

Server will run on `http://localhost:8000`

## Project Structure

### Models

- **Event**: Food events/festivals
- **Vendor**: Food vendors/restaurants
- **Review**: User reviews for vendors
- **User**: User accounts (for future auth)

### Routes

- **events.py**: Event CRUD operations
- **vendors.py**: Vendor CRUD operations
- **reviews.py**: Review CRUD operations

### Database

- **db.py**: Database connection and session management
- Uses SQLAlchemy ORM
- PostgreSQL database

### Schemas

- **schemas.py**: Pydantic models for request/response validation

## Creating New Endpoints

1. Create models in `app/models/models.py`
2. Create schemas in `app/schemas/schemas.py`
3. Create routes in `app/routes/`
4. Import and include router in `app/main.py`

Example:

```python
from fastapi import APIRouter
from app.database.db import get_db
from sqlalchemy.orm import Session

router = APIRouter(prefix="/items", tags=["items"])

@router.get("/")
def get_items(db: Session = Depends(get_db)):
    # Implementation
    pass
```

## Database Migrations

Tables are auto-created via SQLAlchemy on app startup. For production migrations, consider using Alembic.

## API Documentation

Available at: `http://localhost:8000/docs` (Swagger UI)

## Environment Variables

- `DATABASE_URL`: PostgreSQL connection string
- `SECRET_KEY`: For JWT tokens
- `ALGORITHM`: JWT algorithm
- `ACCESS_TOKEN_EXPIRE_MINUTES`: Token expiration time

## CORS

CORS is enabled for all origins in development. Update in `app/main.py` for production.

## Error Handling

All endpoints include proper error handling with HTTP status codes:

- 200: Success
- 201: Created
- 400: Bad request
- 404: Not found
- 500: Server error
