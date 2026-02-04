from sqlalchemy import Column, Integer, String, Float, DateTime, Text, Boolean, ForeignKey, Numeric
from sqlalchemy.sql import func
from app.database.db import Base

# User Role table
class UserRole(Base):
    __tablename__ = "user_role"
    
    role_id = Column(Integer, primary_key=True, index=True)
    role_name = Column(String(50), unique=True, nullable=False)
    description = Column(Text, nullable=True)
    created_at = Column(DateTime, server_default=func.now())

# User table - for authentication with role support
class User(Base):
    __tablename__ = "user"
    
    user_id = Column(Integer, primary_key=True, index=True)
    email_id = Column(String(255), unique=True, nullable=False, index=True)
    password = Column(String(255), nullable=False)
    name = Column(String(255), nullable=False)
    phone_number = Column(String(20), nullable=True)
    gender = Column(String(50), nullable=True)
    role_id = Column(Integer, ForeignKey("user_role.role_id"), default=2, index=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

# Food Items table with quantity tracking
class FoodItem(Base):
    __tablename__ = "food_items"
    
    food_id = Column(Integer, primary_key=True, index=True)
    food_name = Column(String(255), nullable=False, index=True)
    quantity = Column(Integer, default=0)
    ordered_quantity = Column(Integer, default=0)
    available_quantity = Column(Integer, default=0)
    price = Column(Numeric(10, 2), nullable=False)
    spice_level = Column(String(50), nullable=True)
    description = Column(Text, nullable=True)
    is_available = Column(Boolean, default=True)
    created_by = Column(Integer, ForeignKey("user.user_id"), nullable=False)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

# Orders table
class Order(Base):
    __tablename__ = "orders"
    
    order_id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("user.user_id"), nullable=False, index=True)
    food_id = Column(Integer, ForeignKey("food_items.food_id"), nullable=False, index=True)
    quantity = Column(Integer, default=1)
    total_price = Column(Numeric(10, 2), nullable=True)
    order_date = Column(DateTime, server_default=func.now())
    status = Column(String(50), default="pending")
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

# Legacy tables - keeping for backward compatibility
class Event(Base):
    __tablename__ = "events"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    description = Column(Text, nullable=True)
    date = Column(DateTime, nullable=False)
    location = Column(String(255), nullable=False)
    capacity = Column(Integer, default=100)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

class Vendor(Base):
    __tablename__ = "vendors"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    cuisine = Column(String(255), nullable=False)
    location = Column(String(255), nullable=False)
    rating = Column(Float, default=0.0)
    description = Column(Text, nullable=True)
    phone = Column(String(20), nullable=True)
    email = Column(String(255), nullable=True, unique=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

class Review(Base):
    __tablename__ = "reviews"
    
    id = Column(Integer, primary_key=True, index=True)
    vendor_id = Column(Integer, nullable=False, index=True)
    rating = Column(Float, nullable=False)
    comment = Column(Text, nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
