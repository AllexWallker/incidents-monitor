from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError
from typing import Optional
from app.database import get_db
from app.models import Incident
from app.schemas import IncidentsListResponse, IncidentResponse

router = APIRouter(prefix="/incidents", tags=["incidents"])


@router.get("", response_model=IncidentsListResponse)
def get_incidents(
    limit: int = Query(default=50, ge=1, le=100, description="Number of incidents to return"),
    offset: int = Query(default=0, ge=0, description="Number of incidents to skip"),
    type: Optional[str] = Query(default=None, description="Filter by incident type (Fire, Medical, Police, Traffic)"),
    db: Session = Depends(get_db)
):
    """
    Get incidents with pagination and optional filtering.

    - **limit**: Number of results to return (1-100, default: 50)
    - **offset**: Number of results to skip (default: 0)
    - **type**: Optional filter by incident type
    """

    try:
        # Build base query
        query = db.query(Incident)

        # Apply type filter if provided
        if type:
            query = query.filter(Incident.type == type)

        # Get total count (before pagination)
        total = query.count()

        # Apply pagination and ordering
        incidents = query.order_by(Incident.timestamp.desc()).limit(limit).offset(offset).all()

        return IncidentsListResponse(
            total=total,
            limit=limit,
            offset=offset,
            incidents=incidents
        )

    except SQLAlchemyError:
        raise HTTPException(status_code=500, detail="Database error")
    except Exception:
        raise HTTPException(status_code=500, detail="Internal server error")
