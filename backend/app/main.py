from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from app.database.db import engine, Base
from app.models.models import Event, Vendor, Review, User, FoodItem, Order
from app.routes import events, vendors, reviews, auth, food_items, orders

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Food Mela 2026 API", version="2.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "version": "2.0.0",
        "message": "Food Mela 2026 API is running with authentication"
    }

# Include routers
app.include_router(auth.router)
app.include_router(food_items.router)
app.include_router(orders.router)
app.include_router(events.router)
app.include_router(vendors.router)
app.include_router(reviews.router)

@app.get("/")
def read_root():
    return {
        "message": "Welcome to Food Mela 2026 API v2.0",
        "docs": "/docs",
        "openapi": "/openapi.json",
        "features": [
            "User authentication with JWT",
            "Food item management",
            "Order management",
            "User profiles"
        ]
    }
