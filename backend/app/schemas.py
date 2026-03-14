"""
Pydantic schemas (request/response models)
"""
from pydantic import BaseModel
from typing import Dict, List, Optional
from datetime import datetime


class StatsResponse(BaseModel):
    """Response model for /stats endpoint"""
    total_incidents: int
    avg_response_time: float
    avg_call_answer_time: float
    avg_response_time_by_type: Dict[str, float]


class IncidentResponse(BaseModel):
    """Response model for a single incident"""
    id: str
    timestamp: datetime
    type: str
    severity: str
    response_time_seconds: int
    call_answer_time_seconds: int
    ai_summary: str

    class Config:
        from_attributes = True  # Allows Pydantic to work with SQLAlchemy models


class IncidentsListResponse(BaseModel):
    """Response model for /incidents endpoint with pagination"""
    total: int
    limit: int
    offset: int
    incidents: List[IncidentResponse]
