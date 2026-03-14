"""
SQLAlchemy models (database tables)
"""
from sqlalchemy import Column, String, Integer, DateTime
from app.database import Base


class Incident(Base):
    __tablename__ = "incidents"

    id = Column(String, primary_key=True, index=True)
    timestamp = Column(DateTime, nullable=False, index=True)
    type = Column(String, nullable=False, index=True)
    severity = Column(String, nullable=False)
    response_time_seconds = Column(Integer, nullable=False)
    call_answer_time_seconds = Column(Integer, nullable=False)
    ai_summary = Column(String, nullable=False)
