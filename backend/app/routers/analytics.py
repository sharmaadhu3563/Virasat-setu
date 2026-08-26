import datetime
from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app import models, schemas
from app.routers.auth import get_current_user
from app.routers.screenings import seed_screenings_if_empty

router = APIRouter(tags=["Analytics"])

@router.get("/dashboard-stats", response_model=schemas.DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    # Make sure we have mock data seeded
    seed_screenings_if_empty(db)
    
    today_start = datetime.datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    
    # 1. Screened today
    screened_today = db.query(models.Screening).filter(models.Screening.created_at >= today_start).count()
    
    # 2. Risk counts (overall)
    low_risk = db.query(models.Screening).filter(models.Screening.risk_level == "LOW").count()
    medium_risk = db.query(models.Screening).filter(models.Screening.risk_level == "MEDIUM").count()
    high_risk = db.query(models.Screening).filter(models.Screening.risk_level == "HIGH").count()
    
    # 3. Manual review pending queue
    pending_reviews = db.query(models.Screening).filter(models.Screening.status == "PENDING_REVIEW").count()
    
    # 4. Mock average screening duration (usually 2-5 seconds depending on files processing)
    avg_screening_time = 4.8
    
    # 5. Detection stats details
    tampering_alerts = db.query(models.Screening).filter(models.Screening.tampering_score >= 10.0).count()
    face_mismatch_alerts = db.query(models.Screening).filter(models.Screening.face_match_score < 75.0).count()
    expired_documents = db.query(models.Screening).filter(models.Screening.expired == True).count()
    validation_failures = db.query(models.Screening).filter(models.Screening.mrz_valid == False).count()
    
    # 6. Fetch 10 most recent screenings
    recent_records = db.query(models.Screening).order_by(models.Screening.created_at.desc()).limit(10).all()
    
    recent_screenings = []
    for r in recent_records:
        recent_screenings.append(
            schemas.RecentActivity(
                screening_id=r.id,
                document_type=r.document_type,
                document_number=r.document_number,
                risk_score=r.risk_score,
                risk_level=r.risk_level,
                created_at=r.created_at,
                status=r.status,
                holder_name=f"{r.first_name} {r.last_name}"
            )
        )
        
    return schemas.DashboardStats(
        screened_today=screened_today,
        low_risk=low_risk,
        medium_risk=medium_risk,
        high_risk=high_risk,
        manual_reviews_pending=pending_reviews,
        avg_screening_time_sec=avg_screening_time,
        risk_distribution=schemas.RiskDistribution(
            low=low_risk,
            medium=medium_risk,
            high=high_risk
        ),
        detection_stats=schemas.DetectionStats(
            tampering_alerts=tampering_alerts,
            face_mismatch_alerts=face_mismatch_alerts,
            expired_documents=expired_documents,
            validation_failures=validation_failures
        ),
        recent_screenings=recent_screenings
    )
