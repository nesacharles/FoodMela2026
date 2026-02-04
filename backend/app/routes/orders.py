from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.db import get_db
from app.models.models import Order, FoodItem, User
from app.schemas.schemas import OrderCreate, OrderResponse, OrderWithDetails, OrderUpdate
from app.utils.auth import get_current_user
from decimal import Decimal

router = APIRouter(prefix="/orders", tags=["orders"])

@router.get("/", response_model=list[OrderWithDetails])
def get_all_orders(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get all orders"""
    orders = db.query(Order).offset(skip).limit(limit).all()
    
    result = []
    for order in orders:
        food = db.query(FoodItem).filter(FoodItem.food_id == order.food_id).first()
        result.append(OrderWithDetails(
            order_id=order.order_id,
            food_name=food.food_name if food else "Unknown",
            quantity=order.quantity,
            total_price=order.total_price,
            order_date=order.order_date,
            status=order.status
        ))
    
    return result

@router.get("/user/{user_id}", response_model=list[OrderWithDetails])
def get_user_orders(user_id: int, skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get orders for a specific user"""
    orders = db.query(Order).filter(Order.user_id == user_id).offset(skip).limit(limit).all()
    
    result = []
    for order in orders:
        food = db.query(FoodItem).filter(FoodItem.food_id == order.food_id).first()
        result.append(OrderWithDetails(
            order_id=order.order_id,
            food_name=food.food_name if food else "Unknown",
            quantity=order.quantity,
            total_price=order.total_price,
            order_date=order.order_date,
            status=order.status
        ))
    
    return result

@router.get("/{order_id}", response_model=OrderWithDetails)
def get_order(order_id: int, db: Session = Depends(get_db)):
    """Get order by ID"""
    order = db.query(Order).filter(Order.order_id == order_id).first()
    
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    food = db.query(FoodItem).filter(FoodItem.food_id == order.food_id).first()
    
    return OrderWithDetails(
        order_id=order.order_id,
        food_name=food.food_name if food else "Unknown",
        quantity=order.quantity,
        total_price=order.total_price,
        order_date=order.order_date,
        status=order.status
    )

@router.post("/", response_model=OrderResponse)
def create_order(
    user_id: int, 
    order: OrderCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new order - Automatically updates available_quantity"""
    # Verify the user is ordering for themselves or is admin
    if current_user.user_id != user_id and current_user.role_id != 1:
        raise HTTPException(status_code=403, detail="You can only order for yourself")
    
    # Get food item to calculate total price and check availability
    food_item = db.query(FoodItem).filter(FoodItem.food_id == order.food_id).first()
    
    if not food_item:
        raise HTTPException(status_code=404, detail="Food item not found")
    
    if not food_item.is_available:
        raise HTTPException(status_code=400, detail="Food item is not available")
    
    # Check if requested quantity is available
    if order.quantity > food_item.available_quantity:
        raise HTTPException(
            status_code=400, 
            detail=f"Only {food_item.available_quantity} items available. Requested: {order.quantity}"
        )
    
    # Calculate total price
    total_price = Decimal(food_item.price) * order.quantity
    
    # Create order
    db_order = Order(
        user_id=user_id,
        food_id=order.food_id,
        quantity=order.quantity,
        total_price=total_price,
        status="pending"
    )
    
    # Update food item quantities
    food_item.ordered_quantity += order.quantity
    food_item.available_quantity -= order.quantity
    
    # If no items left, mark as unavailable
    if food_item.available_quantity <= 0:
        food_item.is_available = False
    
    db.add(db_order)
    db.add(food_item)
    db.commit()
    db.refresh(db_order)
    
    return db_order

@router.put("/{order_id}", response_model=OrderResponse)
def update_order(
    order_id: int, 
    order_update: OrderUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update an order status"""
    db_order = db.query(Order).filter(Order.order_id == order_id).first()
    
    if not db_order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    # Only admins can update orders
    if current_user.role_id != 1:
        raise HTTPException(status_code=403, detail="Only admins can update orders")
    
    update_data = order_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_order, key, value)
    
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    
    return db_order

@router.delete("/{order_id}")
def delete_order(
    order_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete an order and restore quantity to available"""
    db_order = db.query(Order).filter(Order.order_id == order_id).first()
    
    if not db_order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    # Only admins or the order owner can delete
    if current_user.user_id != db_order.user_id and current_user.role_id != 1:
        raise HTTPException(status_code=403, detail="You can only delete your own orders")
    
    # Restore food item quantity
    food_item = db.query(FoodItem).filter(FoodItem.food_id == db_order.food_id).first()
    if food_item:
        food_item.ordered_quantity -= db_order.quantity
        food_item.available_quantity += db_order.quantity
        food_item.is_available = True
        db.add(food_item)
    
    db.delete(db_order)
    db.commit()
    
    return {"detail": "Order deleted successfully"}

@router.get("/user/{user_id}/stats", response_model=dict)
def get_user_order_stats(user_id: int, db: Session = Depends(get_db)):
    """Get user order statistics"""
    orders = db.query(Order).filter(Order.user_id == user_id).all()
    
    total_orders = len(orders)
    total_spent = sum(Decimal(order.total_price or 0) for order in orders)
    completed_orders = len([o for o in orders if o.status == "completed"])
    pending_orders = len([o for o in orders if o.status == "pending"])
    
    return {
        "total_orders": total_orders,
        "total_spent": float(total_spent),
        "completed_orders": completed_orders,
        "pending_orders": pending_orders
    }
