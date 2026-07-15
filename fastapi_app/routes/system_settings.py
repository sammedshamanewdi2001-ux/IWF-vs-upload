from typing import Any

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from fastapi_app.core.database import get_db
from fastapi_app.models.system_settings import SystemSettings
from fastapi_app.routes.auth import get_current_user

router = APIRouter(prefix="/system-settings", tags=["System Settings"])


class SystemSettingsPayload(BaseModel):
    configuration: dict[str, Any]


def require_super_admin(current_user=Depends(get_current_user)):
    if current_user.role.lower() != "super_admin":
        raise HTTPException(status_code=403, detail="Only Super Admin can manage system settings")
    return current_user


@router.get("")
def get_system_settings(
    db: Session = Depends(get_db),
    _current_user=Depends(require_super_admin),
):
    settings = db.get(SystemSettings, 1)
    return {"configuration": settings.configuration if settings else {}}


@router.put("")
def update_system_settings(
    payload: SystemSettingsPayload,
    db: Session = Depends(get_db),
    _current_user=Depends(require_super_admin),
):
    settings = db.get(SystemSettings, 1)
    if not settings:
        settings = SystemSettings(id=1, configuration=payload.configuration)
        db.add(settings)
    else:
        settings.configuration = payload.configuration

    db.commit()
    db.refresh(settings)
    return {"message": "System settings updated successfully", "configuration": settings.configuration}
