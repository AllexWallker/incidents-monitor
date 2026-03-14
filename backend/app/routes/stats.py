from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from sqlalchemy.exc import SQLAlchemyError
from app.database import get_db
from app.models import Incident
from app.schemas import StatsResponse

router = APIRouter(prefix="/stats", tags=["stats"])


@router.get("", response_model=StatsResponse)
def get_stats(db: Session = Depends(get_db)):
    """
    Get incident statistics:
    - Total number of incidents
    - Average call answer time (global)
    - Average response time by incident type

    Uses 2 SQL queries for clarity.
    """

    try:
        # Query 1: Average response time grouped by type
        response_time_by_type = db.query(
            Incident.type,
            func.avg(Incident.response_time_seconds).label('avg_response_time')
        ).group_by(Incident.type).all()

        # Query 2: Global stats (total count, avg response time, avg call answer time)
        global_stats = db.query(
            func.count(Incident.id).label('total'),
            func.avg(Incident.response_time_seconds).label('avg_response_time'),
            func.avg(Incident.call_answer_time_seconds).label('avg_call_answer')
        ).one()

        # Build response time dictionary
        avg_response_time_dict = {
            row.type: round(row.avg_response_time, 2)
            for row in response_time_by_type
        }

        return StatsResponse(
            total_incidents=global_stats.total,
            avg_response_time=round(global_stats.avg_response_time or 0, 2),
            avg_call_answer_time=round(global_stats.avg_call_answer or 0, 2),
            avg_response_time_by_type=avg_response_time_dict
        )

    except HTTPException:
        raise  # Re-raise HTTP exceptions
    except SQLAlchemyError:
        raise HTTPException(status_code=500, detail="Database error")
    except Exception:
        raise HTTPException(status_code=500, detail="Internal server error")
