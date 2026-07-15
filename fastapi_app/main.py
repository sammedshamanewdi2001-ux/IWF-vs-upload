import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from fastapi_app.core.database import Base, engine
from fastapi_app.routes import (
    activity, admin_notification, ai_insights, auth, dashboard, department,
    login_history, my_tasks, orchestration, project, project_teams,
    reports, role_permission, sla_dashboard, system_settings, team, team_member,
    ticket, user_management, user_notification, user_product, users, workflow,
)

app = FastAPI(title="Intelligence Workflow API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"],
)

Base.metadata.create_all(bind=engine)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for route, folder, name in (
    ("/ticket_uploads", "ticket_uploads", "ticket_uploads"),
    ("/profilepic_uploads", "profilepic_uploads", "profilepic_uploads"),
    ("/uploads", "uploads", "uploads"),
):
    directory = os.path.join(BASE_DIR, "fastapi_app", folder)
    os.makedirs(directory, exist_ok=True)
    app.mount(route, StaticFiles(directory=directory), name=name)

for router in (
    auth.router, users.router, ticket.router, login_history.router,
    user_notification.router, role_permission.router,
    user_product.router, project_teams.router, activity.router, my_tasks.router,
    team.router, workflow.router, admin_notification.router,
    orchestration.router, ai_insights.router, reports.router,
    sla_dashboard.router, department.router, project.router,
    user_management.router, team_member.router, dashboard.router,
    system_settings.router,
):
    app.include_router(router)


@app.get("/")
def home():
    return {"message": "IWF Project Running"}
