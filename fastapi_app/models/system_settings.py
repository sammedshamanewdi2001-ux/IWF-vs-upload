from sqlalchemy import Column, DateTime, Integer
from sqlalchemy.dialects.mysql import JSON
from sqlalchemy.sql import func

from fastapi_app.core.database import Base


class SystemSettings(Base):
    __tablename__ = "system_settings"

    id = Column(Integer, primary_key=True, default=1)
    configuration = Column(JSON, nullable=False, default=dict)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
