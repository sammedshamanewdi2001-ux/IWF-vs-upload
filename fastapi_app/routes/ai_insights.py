from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from fastapi_app.core.database import get_db

from fastapi_app.models.ai_insights import (
    AISettings,
    AIRoutingRule,
    AIAssignmentLog
)

router = APIRouter(
    prefix="/admin/ai-insights",
    tags=["AI Insights"]
)


# ✅ GET AI SETTINGS
@router.get("/settings")
def get_settings(db: Session = Depends(get_db)):

    settings = db.query(AISettings).first()

    if not settings:

        settings = AISettings()

        db.add(settings)
        db.commit()
        db.refresh(settings)

    return settings


# ✅ UPDATE AI SETTINGS
@router.put("/settings")
def update_settings(
    ai_enabled: bool,
    auto_assignment: bool,
    learning_enabled: bool,
    priority_based_routing: bool,
    confidence_threshold: float,
    db: Session = Depends(get_db)
):

    settings = db.query(AISettings).first()

    if not settings:
        settings = AISettings()

    settings.ai_enabled = ai_enabled
    settings.auto_assignment = auto_assignment
    settings.learning_enabled = learning_enabled
    settings.priority_based_routing = priority_based_routing
    settings.confidence_threshold = confidence_threshold

    db.add(settings)
    db.commit()
    db.refresh(settings)

    return {
        "message": "AI settings updated successfully"
    }


# ✅ CREATE ROUTING RULE
@router.post("/rules")
def create_rule(
    priority: str,
    auto_assign: bool,
    sla_hours: int,
    queue_type: str,
    db: Session = Depends(get_db)
):

    rule = AIRoutingRule(
        priority=priority,
        auto_assign=auto_assign,
        sla_hours=sla_hours,
        queue_type=queue_type
    )

    db.add(rule)
    db.commit()
    db.refresh(rule)

    return rule


# ✅ GET ROUTING RULES
@router.get("/rules")
def get_rules(db: Session = Depends(get_db)):

    return db.query(AIRoutingRule).all()


# ✅ CREATE AI ASSIGNMENT LOG
@router.post("/assignments")
def create_assignment(
    ticket_category: str,
    assigned_agent: str,
    confidence_score: float,
    reason: str,
    db: Session = Depends(get_db)
):

    assignment = AIAssignmentLog(
        ticket_category=ticket_category,
        assigned_agent=assigned_agent,
        confidence_score=confidence_score,
        reason=reason
    )

    db.add(assignment)
    db.commit()
    db.refresh(assignment)

    return assignment


# ✅ GET AI ASSIGNMENTS
@router.get("/assignments")
def get_assignments(db: Session = Depends(get_db)):

    return db.query(AIAssignmentLog)\
        .order_by(AIAssignmentLog.id.desc())\
        .all()


# ✅ AI STATS
@router.get("/stats")
def get_stats(db: Session = Depends(get_db)):

    assignments_today = db.query(AIAssignmentLog).count()

    avg_confidence = db.query(
        AIAssignmentLog
    ).all()

    if avg_confidence:
        average = sum(
            a.confidence_score for a in avg_confidence
        ) / len(avg_confidence)
    else:
        average = 0

    return {
        "assignments_today": assignments_today,
        "avg_confidence": round(average, 2),
        "time_saved": "3.2h"
    }