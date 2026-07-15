from datetime import date, datetime, timedelta

from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session

from fastapi_app.core.database import get_db
from fastapi_app.models.ai_insights import AIAssignmentLog
from fastapi_app.models.ticket import Ticket
from fastapi_app.models.user_activity_log import UserActivityLog
from fastapi_app.models.workflow import Workflow
from fastapi_app.models.workflow_execution_log import WorkflowExecutionLog


router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


def format_number(value):
    return f"{value:,}"


def normalize_status(value):
    return (value or "").replace(" ", "").replace("_", "").lower()


def time_ago(value, local_time=False):
    if not value:
        return "Never"

    timestamp = value.replace(tzinfo=None)
    now = datetime.now() if local_time else datetime.utcnow()
    diff = now - timestamp

    if diff.total_seconds() <= 0:
        return "Now"

    if diff.days > 0:
        return f"{diff.days} day{'s' if diff.days != 1 else ''} ago"

    hours = diff.seconds // 3600
    if hours:
        return f"{hours} hour{'s' if hours != 1 else ''} ago"

    minutes = diff.seconds // 60
    if minutes:
        return f"{minutes} min ago"

    return "Now"


def ticket_status_count(tickets, *statuses):
    normalized = {normalize_status(status) for status in statuses}
    return sum(1 for ticket in tickets if normalize_status(ticket.status) in normalized)


def build_weekly_chart(db):
    today = date.today()
    start_day = today - timedelta(days=today.weekday())
    end_day = start_day + timedelta(days=6)
    labels = []
    values_by_day = {start_day + timedelta(days=i): 0 for i in range(7)}

    rows = (
        db.query(
            func.date(WorkflowExecutionLog.executed_at).label("day"),
            func.count(WorkflowExecutionLog.id).label("count"),
        )
        .filter(
            func.date(WorkflowExecutionLog.executed_at) >= start_day,
            func.date(WorkflowExecutionLog.executed_at) <= end_day,
        )
        .group_by(func.date(WorkflowExecutionLog.executed_at))
        .all()
    )

    for row in rows:
        row_day = row.day
        if isinstance(row_day, str):
            row_day = datetime.strptime(row_day, "%Y-%m-%d").date()
        values_by_day[row_day] = row.count

    for i in range(7):
        day = start_day + timedelta(days=i)
        labels.append(day.strftime("%a"))

    values = [values_by_day[start_day + timedelta(days=i)] for i in range(7)]
    peak_value = max(values) if values else 0

    return {
        "labels": labels,
        "dates": [(start_day + timedelta(days=i)).isoformat() for i in range(7)],
        "values": values,
        "peakValue": peak_value,
        "peakIndex": values.index(peak_value) if values else 0,
    }


def build_insights(db):
    assignments = (
        db.query(AIAssignmentLog)
        .order_by(AIAssignmentLog.created_at.desc())
        .limit(3)
        .all()
    )

    if not assignments:
        return []

    colors = [
        ("Brain", "bg-gradient-to-br from-purple-500 to-pink-500", "text-purple-600 dark:text-purple-300"),
        ("AlertTriangle", "bg-gradient-to-br from-red-500 to-orange-500", "text-red-500 dark:text-red-300"),
        ("Lightbulb", "bg-gradient-to-br from-blue-500 to-cyan-500", "text-blue-600 dark:text-blue-300"),
    ]

    result = []
    for index, item in enumerate(assignments):
        icon, bg, desc_color = colors[index % len(colors)]
        confidence = round(item.confidence_score or 0)
        impact = "High Impact" if confidence >= 85 else "Medium Impact" if confidence >= 60 else "Low Impact"

        result.append({
            "icon": icon,
            "title": f"AI Assignment: {item.ticket_category or 'Ticket'}",
            "desc": item.reason or f"Assigned to {item.assigned_agent or 'available team member'}.",
            "descColor": desc_color,
            "bg": bg,
            "impact": impact,
            "impactColor": {
                "High Impact": "text-red-500",
                "Medium Impact": "text-yellow-500",
                "Low Impact": "text-green-500",
            }[impact],
            "confidence": f"{confidence}%",
        })

    return result


def build_activities(db):
    activities = (
        db.query(UserActivityLog)
        .order_by(UserActivityLog.created_at.desc())
        .limit(10)
        .all()
    )

    color_by_action = {
        "create": "bg-blue-500",
        "update": "bg-orange-500",
        "assign": "bg-green-500",
        "unassign": "bg-orange-500",
        "delete": "bg-red-500",
    }

    return [
        {
            "title": (activity.action_type or "Activity").replace("_", " ").title(),
            "desc": activity.description or (f"Ticket #{activity.ticket_id}" if activity.ticket_id else ""),
            "time": time_ago(activity.created_at, local_time=True),
            "color": color_by_action.get(normalize_status(activity.action_type), "bg-blue-500"),
        }
        for activity in activities
    ]


@router.get("/overview")
def get_dashboard_overview(db: Session = Depends(get_db)):
    workflows = db.query(Workflow).all()
    tickets = db.query(Ticket).all()

    total_workflows = len(workflows)
    active_workflows = sum(1 for workflow in workflows if normalize_status(workflow.status) == "active")
    completed_today = (
        db.query(WorkflowExecutionLog)
        .filter(
            func.lower(WorkflowExecutionLog.status) == "success",
            func.date(WorkflowExecutionLog.executed_at) == date.today(),
        )
        .count()
    )
    failed_workflows = (
        db.query(WorkflowExecutionLog)
        .filter(func.lower(WorkflowExecutionLog.status).in_(["failed", "failure", "error"]))
        .count()
    )

    total_execution_count = sum(workflow.execution_count or 0 for workflow in workflows)
    success_rate = round(
        sum(workflow.success_rate or 0 for workflow in workflows) / total_workflows,
        1,
    ) if total_workflows else 0

    open_tickets = ticket_status_count(tickets, "Pending", "Open")
    in_progress_tickets = ticket_status_count(tickets, "InProgress", "In Progress")
    critical_tickets = sum(
        1
        for ticket in tickets
        if normalize_status(ticket.priority) == "critical"
        and normalize_status(ticket.status) not in {"completed", "closed", "resolved"}
    )

    chart_data = build_weekly_chart(db)

    active_workflows_list = (
        db.query(Workflow)
        .filter(Workflow.status == "active")
        .order_by(Workflow.last_run.is_(None), Workflow.last_run.desc())
        .limit(3)
        .all()
    )

    return {
        "success": True,
        "data": {
            "topCards": {
                "activeWorkflows": {
                    "title": "Active Workflows",
                    "value": str(active_workflows),
                    "change": format_number(total_workflows),
                    "trend": "up",
                    "color": "text-green-500",
                    "iconBg": "bg-blue-500",
                    "icon": "Workflow",
                },
                "completedToday": {
                    "title": "Completed Today",
                    "value": str(completed_today),
                    "change": "today",
                    "trend": "up",
                    "color": "text-green-500",
                    "iconBg": "bg-green-500",
                    "icon": "CheckCircle",
                },
                "failedWorkflows": {
                    "title": "Failed Workflows",
                    "value": str(failed_workflows),
                    "change": "logs",
                    "trend": "down",
                    "color": "text-red-500",
                    "iconBg": "bg-pink-500",
                    "icon": "AlertCircle",
                },
                "successRate": {
                    "title": "Success Rate",
                    "value": f"{success_rate}%",
                    "change": format_number(total_execution_count),
                    "trend": "up",
                    "color": "text-green-500",
                    "iconBg": "bg-gradient-to-r from-pink-500 to-purple-500",
                    "icon": "TrendingUp",
                },
            },
            "chartData": chart_data,
            "activeWorkflows": [
                {
                    "name": workflow.name,
                    "time": time_ago(workflow.last_run),
                    "runs": format_number(workflow.execution_count or 0),
                }
                for workflow in active_workflows_list
            ],
            "ticketOverview": {
                "cards": [
                    {
                        "title": "Total Tickets",
                        "value": str(len(tickets)),
                        "color": "bg-gradient-to-b from-blue-500 via-blue-600 to-gray-700",
                    },
                    {
                        "title": "Open",
                        "value": str(open_tickets),
                        "color": "bg-gradient-to-b from-green-400 via-green-500 to-gray-700",
                    },
                    {
                        "title": "In Progress",
                        "value": str(in_progress_tickets),
                        "color": "bg-gradient-to-b from-orange-400 via-orange-500 to-gray-700",
                    },
                    {
                        "title": "Critical Open",
                        "value": str(critical_tickets),
                        "color": "bg-gradient-to-b from-red-500 via-red-600 to-gray-800",
                    },
                ],
                "total": len(tickets),
                "open": open_tickets,
                "inProgress": in_progress_tickets,
                "critical": critical_tickets,
            },
            "insights": build_insights(db),
            "activities": build_activities(db),
        },
    }
