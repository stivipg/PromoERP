from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from ..db.database import get_db
from ..db import models
from ..schemas import schemas
from .deps import get_current_user

router = APIRouter()


def require_role(allowed_roles: List[models.UserRole]):
    def role_checker(current_user: models.User = Depends(get_current_user)):
        if current_user.role not in allowed_roles and current_user.role != models.UserRole.ADMIN:
            raise HTTPException(status_code=403, detail="Not enough permissions")
        return current_user
    return role_checker

# --- ORDER ROUTES ---
@router.post("/orders/", response_model=schemas.OrderResponse)
def create_order(
    order: schemas.OrderCreate, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(require_role([models.UserRole.SALES]))
):
    # Kreiraj order
    db_order = models.Order(
        customer_id=order.customer_id,
        created_by_id=current_user.id,
        deadline=order.deadline,
        price=order.price,
        description=order.description,
        status=models.OrderStatus.DRAFT
    )
    db.add(db_order)
    db.commit()
    db.refresh(db_order)

    # Kreiraj radne naloge i operacije
    for wo in order.work_orders:
        db_wo = models.WorkOrder(
            order_id=db_order.id,
            assigned_to_id=wo.assigned_to_id,
            specifications=wo.specifications,
            file_url=wo.file_url,
            status=models.WorkOrderStatus.CREATED
        )
        db.add(db_wo)
        db.commit()
        db.refresh(db_wo)

        for op in wo.operations:
            db_op = models.Operation(
                work_order_id=db_wo.id,
                type=op.type
            )
            db.add(db_op)
    
    db.commit()
    db.refresh(db_order)
    
    # Audit log
    audit = models.AuditLog(
        user_id=current_user.id,
        action="CREATE_ORDER",
        new_value=f"Order {db_order.id} created"
    )
    db.add(audit)
    db.commit()

    return db_order

# --- PRODUCTION ROUTES ---
@router.post("/work-orders/{wo_id}/action")
def update_work_order_status(
    wo_id: int, 
    action_data: schemas.WorkOrderAction,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(require_role([models.UserRole.PRODUCTION]))
):
    wo = db.query(models.WorkOrder).filter(models.WorkOrder.id == wo_id).first()
    if not wo:
        raise HTTPException(status_code=404, detail="WorkOrder not found")

    # Production može vidjeti samo svoje zadatke
    if current_user.role == models.UserRole.PRODUCTION and wo.assigned_to_id != current_user.id:
         raise HTTPException(status_code=403, detail="Unassigned WorkOrder")

    old_status = wo.status
    
    if action_data.action == "start":
        wo.status = models.WorkOrderStatus.STARTED
        # Može se pratiti vrijeme ovdje u realnom sistemu
    elif action_data.action == "block":
        wo.status = models.WorkOrderStatus.BLOCKED
    elif action_data.action == "done":
        wo.status = models.WorkOrderStatus.COMPLETED
        # Material deduction logic
        if action_data.consumption:
            for cons in action_data.consumption:
                mat = db.query(models.Material).filter(models.Material.id == cons.material_id).first()
                if mat:
                    mat.quantity -= cons.quantity_used
                    audit_mat = models.AuditLog(
                        user_id=current_user.id,
                        action="CONSUME_MATERIAL",
                        old_value=str(mat.quantity + cons.quantity_used),
                        new_value=str(mat.quantity)
                    )
                    db.add(audit_mat)

    db.add(wo)
    
    # Audit log
    audit = models.AuditLog(
        user_id=current_user.id,
        action=f"WORK_ORDER_{action_data.action.upper()}",
        old_value=old_status,
        new_value=wo.status
    )
    db.add(audit)
    db.commit()
    
    return {"status": "success", "new_status": wo.status}

@router.get("/work-orders/my-tasks", response_model=List[schemas.WorkOrderResponse])
def get_my_tasks(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(require_role([models.UserRole.PRODUCTION]))
):
    if current_user.role == models.UserRole.ADMIN:
        # Admin vidi sve
        wos = db.query(models.WorkOrder).all()
    else:
        # Proizvodnja vidi samo svoje
        wos = db.query(models.WorkOrder).filter(models.WorkOrder.assigned_to_id == current_user.id).all()
    return wos
