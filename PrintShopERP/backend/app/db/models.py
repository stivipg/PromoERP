from sqlalchemy import Column, Integer, String, Enum, ForeignKey, DateTime, Float, Boolean, Text
from sqlalchemy.orm import relationship
import enum
from datetime import datetime, timezone

from .database import Base

class UserRole(str, enum.Enum):
    ADMIN = "Admin"
    SALES = "Sales"
    PRODUCTION = "Production"
    WAREHOUSE = "Warehouse"
    ACCOUNTING = "Accounting"

class OrderStatus(str, enum.Enum):
    DRAFT = "Draft"
    SENT = "Sent"
    APPROVED = "Approved"
    IN_PRODUCTION = "In Production"
    READY = "Ready"
    DELIVERED = "Delivered"
    INVOICED = "Invoiced"

class WorkOrderStatus(str, enum.Enum):
    CREATED = "Created"
    ASSIGNED = "Assigned"
    STARTED = "Started"
    BLOCKED = "Blocked"
    COMPLETED = "Completed"

class OperationType(str, enum.Enum):
    DESIGN = "Design"
    CTP = "CTP"
    PRINT = "Print"
    LAMINATION = "Lamination"
    CUTTING = "Cutting"

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(Enum(UserRole), nullable=False)
    is_active = Column(Boolean, default=True)

class Customer(Base):
    __tablename__ = "customers"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String)
    phone = Column(String)
    address = Column(String)
    orders = relationship("Order", back_populates="customer")

class Order(Base):
    __tablename__ = "orders"
    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id"), nullable=False)
    created_by_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    status = Column(Enum(OrderStatus), default=OrderStatus.DRAFT, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    deadline = Column(DateTime)
    price = Column(Float)
    description = Column(Text)
    
    customer = relationship("Customer", back_populates="orders")
    work_orders = relationship("WorkOrder", back_populates="order")
    creator = relationship("User")

class WorkOrder(Base):
    __tablename__ = "work_orders"
    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("orders.id"), nullable=False)
    assigned_to_id = Column(Integer, ForeignKey("users.id"))
    status = Column(Enum(WorkOrderStatus), default=WorkOrderStatus.CREATED, nullable=False)
    specifications = Column(Text)  # format, gramaža, boja, etc.
    file_url = Column(String)
    
    order = relationship("Order", back_populates="work_orders")
    assigned_to = relationship("User")
    operations = relationship("Operation", back_populates="work_order")

class Operation(Base):
    __tablename__ = "operations"
    id = Column(Integer, primary_key=True, index=True)
    work_order_id = Column(Integer, ForeignKey("work_orders.id"), nullable=False)
    type = Column(Enum(OperationType), nullable=False)
    is_done = Column(Boolean, default=False)
    time_spent_minutes = Column(Integer, default=0)
    
    work_order = relationship("WorkOrder", back_populates="operations")

class Material(Base):
    __tablename__ = "materials"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False) # Paper, Ink, Foil
    quantity = Column(Float, default=0.0)
    unit = Column(String) # kg, sheets, meters

class AuditLog(Base):
    __tablename__ = "audit_logs"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    action = Column(String, nullable=False)
    timestamp = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    old_value = Column(Text)
    new_value = Column(Text)
