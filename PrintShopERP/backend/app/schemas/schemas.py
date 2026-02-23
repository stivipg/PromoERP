from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from .models import UserRole, OrderStatus, WorkOrderStatus, OperationType

# -- Auth & Users --
class UserBase(BaseModel):
    email: str
    role: UserRole

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    user: Optional[dict] = None

# -- Work Orders & Operations --
class OperationBase(BaseModel):
    type: OperationType

class OperationCreate(OperationBase):
    pass

class OperationResponse(OperationBase):
    id: int
    work_order_id: int
    is_done: bool
    time_spent_minutes: int
    class Config:
        from_attributes = True

class WorkOrderBase(BaseModel):
    assigned_to_id: Optional[int] = None
    specifications: Optional[str] = None
    file_url: Optional[str] = None

class WorkOrderCreate(WorkOrderBase):
    operations: List[OperationCreate] = []

class WorkOrderResponse(WorkOrderBase):
    id: int
    order_id: int
    status: WorkOrderStatus
    operations: List[OperationResponse] = []
    class Config:
        from_attributes = True

# -- Orders --
class OrderBase(BaseModel):
    customer_id: int
    deadline: Optional[datetime] = None
    price: Optional[float] = None
    description: Optional[str] = None

class OrderCreate(OrderBase):
    work_orders: List[WorkOrderCreate] = []

class OrderResponse(OrderBase):
    id: int
    created_by_id: int
    status: OrderStatus
    created_at: datetime
    work_orders: List[WorkOrderResponse] = []
    class Config:
        from_attributes = True

# -- Materials --
class MaterialConsumption(BaseModel):
    material_id: int
    quantity_used: float

class WorkOrderAction(BaseModel):
    action: str  # start, stop, block, done
    consumption: Optional[List[MaterialConsumption]] = None
