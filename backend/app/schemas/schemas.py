from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional
from decimal import Decimal

# ==================== User Role Schemas ====================
class UserRoleResponse(BaseModel):
    role_id: int
    role_name: str
    description: Optional[str]
    
    class Config:
        from_attributes = True

# ==================== User Schemas ====================
class UserBase(BaseModel):
    email_id: EmailStr
    name: str
    phone_number: Optional[str] = None
    gender: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email_id: EmailStr
    password: str

class UserResponse(UserBase):
    user_id: int
    role_id: Optional[int] = 2
    created_at: datetime
    
    class Config:
        from_attributes = True

class UserProfile(UserResponse):
    phone_number: Optional[str]
    gender: Optional[str]
    role: Optional[UserRoleResponse] = None

# ==================== Token Schemas ====================
class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

class TokenData(BaseModel):
    email_id: Optional[str] = None

# ==================== Food Item Schemas ====================
class FoodItemBase(BaseModel):
    food_name: str
    quantity: int = 0
    price: Decimal
    spice_level: Optional[str] = None
    description: Optional[str] = None

class FoodItemCreate(FoodItemBase):
    pass

class FoodItemUpdate(BaseModel):
    food_name: Optional[str] = None
    quantity: Optional[int] = None
    price: Optional[Decimal] = None
    spice_level: Optional[str] = None
    description: Optional[str] = None
    is_available: Optional[bool] = None

class FoodItemResponse(FoodItemBase):
    food_id: int
    ordered_quantity: int
    available_quantity: int
    is_available: bool
    created_by: int
    created_at: datetime
    
    class Config:
        from_attributes = True

# ==================== Order Schemas ====================
class OrderBase(BaseModel):
    food_id: int
    quantity: int = 1

class OrderCreate(OrderBase):
    pass

class OrderUpdate(BaseModel):
    quantity: Optional[int] = None
    status: Optional[str] = None

class OrderResponse(BaseModel):
    order_id: int
    user_id: int
    food_id: int
    quantity: int
    total_price: Optional[Decimal]
    order_date: datetime
    status: str
    
    class Config:
        from_attributes = True

class OrderWithDetails(BaseModel):
    order_id: int
    food_name: str
    quantity: int
    total_price: Optional[Decimal]
    order_date: datetime
    status: str
    
    class Config:
        from_attributes = True

# ==================== Event Schemas (Legacy) ====================
class EventBase(BaseModel):
    name: str
    description: Optional[str] = None
    date: datetime
    location: str
    capacity: int = 100

class EventCreate(EventBase):
    pass

class EventUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    date: Optional[datetime] = None
    location: Optional[str] = None
    capacity: Optional[int] = None

class EventResponse(EventBase):
    id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# ==================== Vendor Schemas (Legacy) ====================
class VendorBase(BaseModel):
    name: str
    cuisine: str
    location: str
    description: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[EmailStr] = None

class VendorCreate(VendorBase):
    pass

class VendorUpdate(BaseModel):
    name: Optional[str] = None
    cuisine: Optional[str] = None
    location: Optional[str] = None
    description: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[EmailStr] = None
    is_active: Optional[bool] = None

class VendorResponse(VendorBase):
    id: int
    rating: float
    is_active: bool
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# ==================== Review Schemas (Legacy) ====================
class ReviewBase(BaseModel):
    vendor_id: int
    rating: float
    comment: Optional[str] = None

class ReviewCreate(ReviewBase):
    pass

class ReviewResponse(ReviewBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True
