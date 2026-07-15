from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from fastapi_app.core.database import get_db
from fastapi_app.models.workflow import Workflow
from datetime import datetime
from fastapi_app.models.workflow_execution_log import WorkflowExecutionLog
from fastapi_app.models.user_activity_log import UserActivityLog
from fastapi_app.models.user import User
from fastapi_app.routes.auth import get_current_user
from pydantic import BaseModel


class WorkflowCreate(BaseModel):
    name: str
    workflow_code: str
    trigger_type: str
    owner_team: str

router = APIRouter(
    prefix="/workflows",
    tags=["Workflows"]
)

@router.post("/")
def create_workflow(
    workflow_data: WorkflowCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    workflow = Workflow(
        name=workflow_data.name,
        workflow_code=workflow_data.workflow_code,
        trigger_type=workflow_data.trigger_type,
        owner_team=workflow_data.owner_team,
        status="active"
    )

    db.add(workflow)
    db.commit()
    db.refresh(workflow)

    db.add(UserActivityLog(
        user_id=current_user.id,
        action_type="workflow_create",
        description=f"Workflow '{workflow.name}' saved - Trigger: {workflow.trigger_type.value if hasattr(workflow.trigger_type, 'value') else workflow.trigger_type}"
    ))
    db.commit()

    return {
        "message": "Workflow created successfully",
        "data": workflow
    }
    
@router.get("/")
def get_workflows(
    search: str = None,
    status: str = None,
    db: Session = Depends(get_db)
):
    query = db.query(Workflow)

    if search:
        query = query.filter(
            Workflow.name.ilike(f"%{search}%")
        )

    if status:
        query = query.filter(
            Workflow.status == status
        )

    workflows = query.all()

    return workflows

@router.get("/stats")
def workflow_stats(db: Session = Depends(get_db)):
    total = db.query(Workflow).count()

    active = db.query(Workflow).filter(
        Workflow.status == "active"
    ).count()

    paused = db.query(Workflow).filter(
        Workflow.status == "paused"
    ).count()

    total_executions = sum(
        [w.execution_count for w in db.query(Workflow).all()]
    )

    return {
        "total_workflows": total,
        "active": active,
        "paused": paused,
        "total_executions": total_executions
    }

@router.post("/{workflow_id}/run")
def run_workflow(
    workflow_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    workflow = db.query(Workflow).filter(
        Workflow.id == workflow_id
    ).first()

    if not workflow:
        return {"message": "Workflow not found"}

    workflow.execution_count += 1
    workflow.last_run = datetime.utcnow()

    log = WorkflowExecutionLog(
        workflow_id=workflow.id,
        status="success"
    )

    db.add(log)
    db.add(UserActivityLog(
        user_id=current_user.id,
        action_type="workflow_run",
        description=f"Workflow '{workflow.name}' test run completed successfully"
    ))
    db.commit()

    return {"message": "Workflow executed successfully"}

@router.put("/{workflow_id}/pause")
def pause_workflow(
    workflow_id: int,
    db: Session = Depends(get_db)
):
    workflow = db.query(Workflow).filter(
        Workflow.id == workflow_id
    ).first()

    if not workflow:
        return {"message": "Workflow not found"}

    workflow.status = "paused"

    db.commit()

    return {"message": "Workflow paused successfully"}

@router.put("/{workflow_id}/activate")
def activate_workflow(
    workflow_id: int,
    db: Session = Depends(get_db)
):
    workflow = db.query(Workflow).filter(
        Workflow.id == workflow_id
    ).first()

    if not workflow:
        return {"message": "Workflow not found"}

    workflow.status = "active"

    db.commit()

    return {"message": "Workflow activated successfully"}

@router.get("/{workflow_id}/logs")
def get_logs(
    workflow_id: int,
    db: Session = Depends(get_db)
):
    logs = db.query(
        WorkflowExecutionLog
    ).filter(
        WorkflowExecutionLog.workflow_id == workflow_id
    ).all()

    return logs
