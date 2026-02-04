from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import and_
from app.database.db import get_db
from app.models.models import FoodItem, User
from app.schemas.schemas import FoodItemCreate, FoodItemResponse, FoodItemUpdate
from app.utils.auth import get_current_user

router = APIRouter(prefix="/food-items", tags=["food"])

# Helper function to check if user is admin
def check_admin_role(current_user: User):
    """Verify user has admin role (role_id = 1)"""
    if current_user.role_id != 1:
        raise HTTPException(status_code=403, detail="Only admins can perform this action")
    return current_user

@router.get("/", response_model=list[FoodItemResponse])
def get_all_food_items(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get all available food items with available quantity > 0"""
    items = db.query(FoodItem).filter(
        and_(FoodItem.is_available == True, FoodItem.available_quantity > 0)
    ).offset(skip).limit(limit).all()
    return items

@router.get("/admin/all", response_model=list[FoodItemResponse])
def get_all_food_items_admin(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all food items including unavailable ones (ADMIN ONLY)"""
    check_admin_role(current_user)
    items = db.query(FoodItem).all()
    return items

@router.get("/{food_id}", response_model=FoodItemResponse)
def get_food_item(food_id: int, db: Session = Depends(get_db)):
    """Get food item by ID"""
    item = db.query(FoodItem).filter(FoodItem.food_id == food_id).first()
    
    if not item:
        raise HTTPException(status_code=404, detail="Food item not found")
    
    return item

@router.post("/", response_model=FoodItemResponse)
def create_food_item(
    item: FoodItemCreate, 
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new food item (ADMIN ONLY)"""
    # Check if user is admin
    check_admin_role(current_user)
    
    # Create new food item
    db_item = FoodItem(
        food_name=item.food_name,
        quantity=item.quantity,
        available_quantity=item.quantity,  # Initially all quantity is available
        ordered_quantity=0,
        price=item.price,
        spice_level=item.spice_level,
        description=item.description,
        created_by=current_user.user_id
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.put("/{food_id}", response_model=FoodItemResponse)
def update_food_item(
    food_id: int, 
    item: FoodItemUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a food item (ADMIN ONLY)"""
    # Check if user is admin
    check_admin_role(current_user)
    
    db_item = db.query(FoodItem).filter(FoodItem.food_id == food_id).first()
    
    if not db_item:
        raise HTTPException(status_code=404, detail="Food item not found")
    
    update_data = item.dict(exclude_unset=True)
    
    # If quantity is updated, recalculate available_quantity
    if "quantity" in update_data:
        new_quantity = update_data["quantity"]
        db_item.quantity = new_quantity
        # available_quantity = new_quantity - already_ordered_quantity
        db_item.available_quantity = new_quantity - db_item.ordered_quantity
    
    for key, value in update_data.items():
        if key != "quantity":
            setattr(db_item, key, value)
    
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.delete("/{food_id}")
def delete_food_item(
    food_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a food item - soft delete (ADMIN ONLY)"""
    # Check if user is admin
    check_admin_role(current_user)
    
    db_item = db.query(FoodItem).filter(FoodItem.food_id == food_id).first()
    
    if not db_item:
        raise HTTPException(status_code=404, detail="Food item not found")
    
    db_item.is_available = False
    db.add(db_item)
    db.commit()
    return {"detail": "Food item deleted successfully"}

@router.get("/search/{search_term}", response_model=list[FoodItemResponse])
def search_food_items(search_term: str, db: Session = Depends(get_db)):
    """Search food items by name or description"""
    items = db.query(FoodItem).filter(
        and_(
            FoodItem.is_available == True,
            FoodItem.available_quantity > 0,
            (FoodItem.food_name.ilike(f"%{search_term}%")) |
            (FoodItem.description.ilike(f"%{search_term}%"))
        )
    ).all()
    return items
